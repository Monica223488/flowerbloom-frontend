import { NavLink } from 'react-router-dom';
import styles from './Navigator.module.css';

function Navigator() {
    return (
        <nav className={styles.navigator} aria-label="Hoofdnavigatie">
            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                }
            >
                Planten
            </NavLink>
        </nav>
    );
}

export default Navigator;
