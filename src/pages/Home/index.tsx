import NamePhoto from './NamePhoto'
import styles from './style.module.scss'
import HyperSpeed from './HyperSpeed'

const Home = () => {
  return <section className={styles.wrapper} id="top">
    <div className={styles.scene} aria-hidden="true">
      <HyperSpeed />
    </div>
    <div className={styles.content}>
      <NamePhoto />
    </div>
  </section>
}

export default Home
