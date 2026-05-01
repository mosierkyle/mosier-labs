import ThemeToggle from './ThemeToggle'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <span className={styles.logo}>Mosier Labs</span>
        <ThemeToggle />
      </div>
    </nav>
  )
}
