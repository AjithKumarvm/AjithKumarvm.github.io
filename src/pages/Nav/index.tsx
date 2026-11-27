import styles from './style.module.scss'

const Nav = () => <header className={styles.nav}>
  <div className={styles.inner}>
    <a href="#top" className={styles.brand}>Ajith Kumar</a>
    <nav className={styles.links}>
      <a href="#projects">Projects</a>
      <a href="#certifications">Certifications</a>
      <a href="#contact" className={styles.cta}>Contact</a>
    </nav>
  </div>
</header>

export default Nav
