import { useEffect, useState } from "react";
import axios from "axios";
import styles from './Homepage.module.css';
import PlantContainer from '../../components/PlantContainer/PlantContainer';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import type { Plant } from '../../types/Plant';

type PlantsResponse = {
    data: Plant[];
};

function Homepage() {
    const [plants, setPlants] = useState<Plant[]>([]);
    const [error, toggleError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchPlants() {
            try {
                toggleError(false);

                const { data } = await axios.get<PlantsResponse>(
                    "http://localhost:8080/api/plants",
                    {
                        signal: controller.signal
                    }
                );

                console.log(data);
                setPlants(data.data);
            } catch (e) {
                if (axios.isAxiosError(e) && e.code === "ERR_CANCELED") return;

                console.error(e);
                toggleError(true);
            }
        }

        fetchPlants();

        return () => controller.abort();
    }, []);

    return (
        <>
            <Header title="Planten"></Header>
            <main>
                {error && <p>De planten konden niet worden geladen.</p>}
                <PlantContainer plants={plants} />
            </main>
            <Footer/>
        </>
    );
}

export default Homepage;