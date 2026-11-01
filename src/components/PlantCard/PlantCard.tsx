import styles from './PlantCard.module.css';
import {Link} from 'react-router-dom';
import type {Plant} from '../../types/Plant';

type PlantCardProps = {
    plant: Plant;
    index: number;
}


function PlantCard({plant, index}:PlantCardProps) {
    const pathId = `leaf-path-${plant.id}`;

    return (
        <>
            <Link to={`/plants/${plant.id}`}>
            <article className={styles['plant-tile']}
                style={{animationDelay: `${index * 0.15}s`}}
                     >
                <h2>{plant.common_name}</h2>
                <p>{plant.scientific_name}</p>
            <img src={plant.image_url ?? undefined} alt={plant.common_name ?? plant.scientific_name}/>

                <svg
                    className={styles['plant-title']}
                    viewBox="0 0 200 300"
                >
                    <defs>
                        <path
                            id={pathId}
                            d="M 15 160 C 20 60, 80 10, 185 20"
                        />
                    </defs>

                    <text>
                        <textPath href={`#${pathId}`}>
                            {plant.common_name}
                        </textPath>
                    </text>
                </svg>
            </article>
            </Link>
        </>
    )
}

export default PlantCard;