import {Link} from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
    return (
        <nav>
            <ul className={styles.list}>
                <li className={styles.item}><Link to="/">Campeões</Link></li>
                <li className={styles.item}><Link to="/empresa">Empresa</Link></li>
                <li className={styles.item}><Link to="/contato">Contato</Link></li>
                <li className={styles.item}><Link to="/builds">Builds</Link></li>
            </ul>
        </nav>
    )
}
export default Navbar