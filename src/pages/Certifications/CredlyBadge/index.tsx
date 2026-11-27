import { useEffect } from 'react'
import styles from './style.module.scss'

const EMBED_SRC = 'https://cdn.credly.com/assets/utilities/embed.js'

export const CredlyBadge = ({ badgeId }: { badgeId: string }) => {
  useEffect(() => {
    // Credly's script scans the page for badge placeholders when it runs,
    // so it has to be (re)added after the placeholder is mounted.
    const script = document.createElement('script')
    script.src = EMBED_SRC
    script.async = true
    document.body.appendChild(script)
    return () => {
      script.remove()
    }
  }, [badgeId])

  return <div className={styles.badge}>
    <div
      data-iframe-width="150"
      data-iframe-height="270"
      data-share-badge-id={badgeId}
      data-share-badge-host="https://www.credly.com"
    />
  </div>
}
