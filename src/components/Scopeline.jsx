import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import styles from './Scopeline.module.css'

export default function Scopeline() {
  const [ref, visible] = useReveal()
  return (
    <section id="scopeline" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <SectionHeader
          label="// Flagship Product"
          title={'Scopeline — <span class="g">AI SaaS Platform</span>'}
          subtitle="My own venture. Two products. Live and generating revenue."
        />
        <div className={styles.card}>
          <div className={styles.cardBg} />
          <div className={styles.cardInner}>
            <div className={styles.header}>
              <div className={styles.logoBlock}>
                <div className={styles.icon}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                </div>
                <div>
                  <h3 className={styles.name}>Scopeline</h3>
                  <p className={styles.sub}>Scope &amp; Revenue Recovery AI</p>
                </div>
              </div>
              <div className={styles.badges}>
                <span className={styles.live}><span className={styles.liveDot}/>Live</span>
                <span className={styles.ai}>AI-Powered</span>
              </div>
            </div>
            <p className={styles.desc}>Scopeline bridges the gap between executed contracts and commercial delivery. It ingests SOWs, Slack messages, emails, milestone deliverables, and Git commits to automatically identify billable scope creep, generate signable change orders, and prevent invoice overbilling — protecting both agencies and founders.</p>
            <div className={styles.products}>
              <div className={styles.product} id="vanguard">
                <div className={`${styles.productIcon} ${styles.indigo}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div>
                  <h4>Vanguard™</h4>
                  <p>Scope Recovery AI for agencies. Auto-detects unbilled work and generates change orders from your SOWs.</p>
                </div>
                <span className={styles.arr}>→</span>
              </div>
              <div className={styles.product} id="sentinel">
                <div className={`${styles.productIcon} ${styles.cyan}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <h4>Sentinel™</h4>
                  <p>Budget Defense AI for founders. Audits milestone invoices and blocks deliverable overbilling.</p>
                </div>
                <span className={styles.arr}>→</span>
              </div>
            </div>
            <div className={styles.footer}>
              <div className={styles.pills}>
                {['React','Node.js','PostgreSQL','Azure','AI Agents','LLM / RAG'].map(t => <span key={t} className={styles.pill}>{t}</span>)}
              </div>
              <a href="https://www.scopeline.in" target="_blank" rel="noopener" className={styles.btn} id="scopeline-visit">
                🔗 Visit Scopeline
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
