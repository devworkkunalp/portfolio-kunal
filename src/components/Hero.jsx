import { useState, useEffect } from 'react'
import styles from './Hero.module.css'

const phrases = ['architect platforms.', 'ship AI systems.', 'build SaaS 0→1.', 'revamp legacy stacks.', 'solve hard problems.']
const SPEED = 65, ERASE = 38, PAUSE = 1900

export default function Hero() {
  const [text, setText] = useState('')
  const [idx, setIdx] = useState(0)
  const [erasing, setErasing] = useState(false)
  const [counted, setCounted] = useState(false)
  const [counts, setCounts] = useState({ y: 0, c: 0, p: 0, i: 0 })

  // Typewriter
  useEffect(() => {
    const phrase = phrases[idx]
    if (!erasing) {
      if (text.length < phrase.length) {
        const t = setTimeout(() => setText(phrase.slice(0, text.length + 1)), SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setErasing(true), PAUSE)
        return () => clearTimeout(t)
      }
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), ERASE)
        return () => clearTimeout(t)
      } else {
        setErasing(false)
        setIdx(p => (p + 1) % phrases.length)
      }
    }
  }, [text, idx, erasing])

  // Count-up
  useEffect(() => {
    if (counted) return
    const targets = { y: 3, c: 5, p: 2, i: 3 }
    const duration = 1200
    const steps = 40
    const interval = duration / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setCounts({
        y: Math.round(targets.y * progress),
        c: Math.round(targets.c * progress),
        p: Math.round(targets.p * progress),
        i: Math.round(targets.i * progress),
      })
      if (step >= steps) { clearInterval(timer); setCounted(true) }
    }, interval)
    return () => clearInterval(timer)
  }, [counted])

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for Freelance
        </div>
        <p className={styles.greeting}>Hi, I'm</p>
        <h1 className={styles.name}>Kunal Patil</h1>
        <div className={styles.roleLine}>
          <span className={styles.prefix}>I </span>
          <span className={styles.typed}>{text}</span>
          <span className={styles.cursor}>|</span>
        </div>
        <p className={styles.tagline}>
          I architect systems that scale —<br />
          from contract AI to enterprise planning platforms.
        </p>
        <div className={styles.ctaGroup}>
          <a href="#work" className={styles.btnPrimary} id="hero-see-work">
            <ArrowIcon /> See My Work
          </a>
          <a href="mailto:devwork.kunalp@gmail.com" className={styles.btnGhost} id="hero-talk">
            <MailIcon /> Let's Talk
          </a>
        </div>
        <div className={styles.stats}>
          {[
            { val: counts.y, suffix: '+', label: 'Years Building' },
            { val: counts.c, suffix: '+', label: 'Enterprise Clients' },
            { val: counts.p, suffix: '', label: 'SaaS Products Shipped' },
            { val: counts.i, suffix: '', label: 'Industries Served' },
          ].map((s, i, arr) => (
            <>
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statNum}>{s.val}<span className={styles.statSuffix}>{s.suffix}</span></span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
              {i < arr.length - 1 && <div key={`d${i}`} className={styles.divider} />}
            </>
          ))}
        </div>
      </div>
      <div className={styles.scrollHint}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}

const ArrowIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
const MailIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
