import { useEffect, useState } from "react";
import axios from "axios";
import styles from './Homepage.module.css';
import PlantContainer from '../../components/PlantContainer/PlantContainer.jsx';
import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';

function Homepage() {
    const [plants, setPlants] = useState([]);
    const [error, toggleError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchPlants() {
            try {
                toggleError(false);

                const { data } = await axios.get(
                    "http://localhost:8080/api/plants",
                    {
                        signal: controller.signal
                    }
                );

                console.log(data);
                setPlants(data.data);
            } catch (e) {
                if (e.code === "ERR_CANCELED") return;

                console.error(e);
                toggleError(true);
            }
        }

        fetchPlants();

        return () => controller.abort();
    }, []);

    return (
        <>
            <Header title="Plants"></Header>
            <main>
                <PlantContainer plants={plants} />
            </main>
        </>
    );
}

export default Homepage;