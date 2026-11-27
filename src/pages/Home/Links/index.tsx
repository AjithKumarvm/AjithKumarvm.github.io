import styles from './style.module.scss'

export const contactLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ajithkumarvm/' },
  { name: 'GitHub', href: 'https://github.com/AjithKumarvm' },
  { name: 'Email', href: 'mailto:ajithkumarvm@gmail.com' },
]

const Links = () => <div className={styles.links}>
  <a href="#projects" className={styles.primary}>View projects</a>
  {contactLinks.map(({ name, href }) => <a
    key={name}
    href={href}
    className={styles.link}
    target={href.startsWith('mailto:') ? undefined : '_blank'}
    rel="noreferrer"
  >
    {name} <span className={styles.arrow} aria-hidden="true">↗</span>
  </a>)}
</div>

export default Links
