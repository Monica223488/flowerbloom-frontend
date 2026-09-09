import styles from './PlantDetail.module.css';
import { useParams } from 'react-router-dom';

function PlantDetail() {
    const { id } = useParams();

    return (
        <main className={styles['plant-detail']}>
            <h1>Plant detail</h1>
            <p>Plant ID: {id}</p>
        </main>
    );
}

export default PlantDetail;