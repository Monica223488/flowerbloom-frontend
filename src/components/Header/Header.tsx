import styles from  './Header.module.css';

type HeaderProps = {
    title: string;
}

function Header({title}:HeaderProps) {


    return (
        <div className={styles['header-container']}>
            <h1>{title}</h1>
        </div>
    )
}

export default Header;