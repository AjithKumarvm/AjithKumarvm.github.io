import { contactLinks } from '../Home/Links'
import styles from './style.module.scss'

const Footer = () => <footer className={styles.footer} id="contact">
  <div className={styles.inner}>
    <div className={styles.eyebrow}>Contact</div>
    <h2 className={styles.header}>Let's build something.</h2>
    <a className={styles.email} href="mailto:ajithkumarvm@gmail.com">ajithkumarvm@gmail.com</a>
    <div className={styles.bottom}>
      <span>© {new Date().getFullYear()} Ajith Kumar VM</span>
      <div className={styles.links}>
        {contactLinks.filter(({ href }) => !href.startsWith('mailto:')).map(({ name, href }) =>
          <a key={name} href={href} target="_blank" rel="noreferrer">{name} <span aria-hidden="true">↗</span></a>)}
      </div>
    </div>
  </div>
</footer>

export default Footer
