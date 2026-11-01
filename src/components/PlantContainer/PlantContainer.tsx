import styles from  './PlantContainer.module.css';
import PlantCard from '../PlantCard/PlantCard';
import type {Plant} from '../../types/Plant';

type PlantContainerProps= {
    plants: Plant[];
}

function PlantContainer({plants}:PlantContainerProps) {


    return (
        <>
            <article className={styles['plant-container']}>
                {plants.map((plant, index) => (
                    <PlantCard
                        key={plant.id}
                        plant={plant}
                        index={index}
                    />
                ))}
            </article>
        </>
    )
}

export default PlantContainer;