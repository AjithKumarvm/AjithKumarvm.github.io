import { ProjectCard } from './ProjectCard'
import { projects } from './constants'
import styles from './style.module.scss'

const Projects = () => <section className={styles.wrapper} id="projects">
  <div className={styles.inner}>
    <div className={styles.eyebrow}>Selected work</div>
    <h2 className={styles.header}>Projects</h2>
    <p className={styles.lead}>Apps and open-source packages I've designed, built and shipped.</p>
    <div className={styles.cardWrapper}>
      {projects.map((project) => <ProjectCard key={project.name} {...project} />)}
    </div>
  </div>
</section>

export default Projects
