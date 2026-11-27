import classNames from 'classnames'
import { Project } from '../constants'
import styles from './style.module.scss'

export const ProjectCard = ({
  name,
  logo,
  tag,
  desc,
  links,
  roundIcon
}: Project) => <article className={styles.card}>
    <div className={styles.top}>
      <img
        className={classNames(styles.logo, { [styles.roundIcon]: roundIcon })}
        src={logo}
        alt=""
        height={56}
        width={56}
      />
      <span className={styles.tag}>{tag}</span>
    </div>
    <h3 className={styles.name}>{name}</h3>
    <p className={styles.desc}>{desc}</p>
    <div className={styles.links}>
      {links.map(({ name, link }) => <a href={link} target='_blank' rel="noreferrer" key={link}>
        {name} <span aria-hidden="true">↗</span>
      </a>)}
    </div>
  </article>
