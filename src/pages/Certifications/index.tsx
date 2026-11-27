import { CredlyBadge } from './CredlyBadge'
import styles from './style.module.scss'

const BADGE_ID = '1622d7b1-3c16-4515-8848-8e40085fc85d'

const Certifications = () => <section className={styles.wrapper} id="certifications">
  <div className={styles.inner}>
    <div className={styles.eyebrow}>Credentials</div>
    <h2 className={styles.header}>Certifications</h2>
    <div className={styles.card}>
      <CredlyBadge badgeId={BADGE_ID} />
      <div className={styles.details}>
        <div className={styles.issuer}>Issued by Meta</div>
        <h3 className={styles.name}>Meta Certified WhatsApp for Business Technical Implementation</h3>
        <p className={styles.note}>A verified credential, issued through Credly.</p>
        <a
          className={styles.verify}
          href={`https://www.credly.com/badges/${BADGE_ID}/public_url`}
          target="_blank"
          rel="noreferrer"
        >
          Verify on Credly <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </div>
</section>

export default Certifications
