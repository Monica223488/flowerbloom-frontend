import styles from  './Plant.module.css';

function Plant({plant, index}) {
    const pathId = `leaf-path-${plant.id}`;

    return (
        <>
            <article className={styles['plant-tile']}
                style={{animationDelay: `${index * 0.15}s`}}
                     >
                <h2>{plant.common_name}</h2>
                <p>{plant.scientific_name}</p>
            <img src={plant.image_url} alt={plant.common_name ?? plant.scientific_name}/>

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
        </>
    )
}

export default Plant;