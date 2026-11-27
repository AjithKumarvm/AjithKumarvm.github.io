import styles from './style.module.scss'
import ajithdp from './../../../assets/ajith-dp.png'
import Links from '../Links'

const NamePhoto = () => <div className={styles.hero}>
  <div className={styles.text}>
    <div className={styles.role}>
      <span className={styles.dot} />
      Frontend Lead / Architect
    </div>
    <h1 className={styles.name}>
      <span>Ajith</span>
      <span className={styles.last}>Kumar</span>
    </h1>
    <p className={styles.where}>
      Frontend Architect at ZOKO (YC) <span className={styles.sep}>·</span> <span className={styles.prev}>previously NestAway and GoodBox</span>
    </p>
    <p className={styles.pitch}>
      An adept frontend-focused developer with extensive experience thriving in the dynamic realm of startups. I've excelled by collaborating closely with co-founders, deeply comprehending their vision, and cohesively crafting fast-paced, dynamic products.
    </p>
    <Links />
  </div>
  <div className={styles.photo}>
    <div className={styles.ring}>
      <img src={ajithdp} className={styles.img} alt="Ajith Kumar" width={210} height={210} />
    </div>
  </div>
</div>

export default NamePhoto
