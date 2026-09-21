import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}><span className={styles.b}>&lt;</span>KP<span className={styles.b}>/&gt;</span></span>
        <span className={styles.copy}>© 2026 Kunal Patil · Built with precision · India</span>
        <div className={styles.links}>
          <a href="https://www.scopeline.in" target="_blank" rel="noopener" id="footer-scopeline">Scopeline</a>
          <a href="mailto:devwork.kunalp@gmail.com" id="footer-email">Email</a>
        </div>
      </div>
    </footer>
  )
}
