import styles from './PlantDetails.module.css';
import { useParams } from 'react-router-dom';

function PlantDetail() {
    const { plantId } = useParams<{plantId: string}>();

    if (!plantId) {
        return <p>Geen plant gevonden.</p>;
    }

    return (
        <main className={styles['plant-detail']}>
            <h1>Plant detail</h1>
        </main>
    );
}

export default PlantDetail;