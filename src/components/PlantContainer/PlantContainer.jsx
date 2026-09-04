import styles from  './PlantContainer.module.css';
import Plant from '../Plant/Plant.jsx';

function PlantContainer({plants}) {


    return (
        <>
            <article className={styles['plant-container']}>
                {plants.map((plant, index) => (
                    <Plant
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