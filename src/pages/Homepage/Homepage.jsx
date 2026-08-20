import { useEffect, useState } from "react";
import axios from "axios";
import styles from './Homepage.module.css';
const trefleApiKey = import.meta.env.VITE_TREFLE_API_KEY;

function Homepage() {
    const [plants, setPlants] = useState([]);
    const [error, toggleError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchPlants() {
            try {
                toggleError(false);

                const { data } = await axios.get(
                    `https://trefle.io/api/v1/plants?token=${trefleApiKey}`,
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
            <h2>Planten</h2>
            {plants.map((plant) => (
                <div key={plant.id}>
                    <h3>{plant.common_name}</h3>
                    <p>{plant.scientific_name[0]}</p>

                    {plant.default_image && (
                        <img
                            src={plant.default_image.small_url}
                            alt={plant.common_name}
                        />
                    )}
                </div>
            ))}
        </>
    );
}

export default Homepage;