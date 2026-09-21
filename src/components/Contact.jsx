import { useReveal } from '../hooks/useReveal'
import styles from './Contact.module.css'

export default function Contact() {
  const [ref, visible] = useReveal()
  return (
    <section id="contact" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <div className={styles.card} id="contact-card">
          <div className={styles.bgGrid} />
          <div className={styles.inner}>
            <div className={styles.badge}><span className={styles.dot}/>Open to new projects</div>
            <h2 className={styles.title}>Let's Build<br/><span className={styles.g}>Something Serious.</span></h2>
            <p className={styles.desc}>If you have an enterprise platform to build, a legacy system to revamp, or an AI product to launch — let's talk. I take on a small number of projects where I can go all-in on quality.</p>
            <div className={styles.actions}>
              <a href="mailto:devwork.kunalp@gmail.com" className={styles.btnPrimary} id="contact-email">
                ✉ devwork.kunalp@gmail.com
              </a>
              <a href="https://www.scopeline.in" target="_blank" rel="noopener" className={styles.btnGhost} id="contact-scopeline">
                🔗 See Scopeline
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
