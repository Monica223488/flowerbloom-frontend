import styles from  './PlantContainer.module.css';
import PlantCard from '../PlantCard/PlantCard.jsx';

function PlantContainer({plants}) {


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