import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import styles from './About.module.css'

export default function About() {
  const [ref, visible] = useReveal()
  return (
    <section id="about" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <SectionHeader label="// About" title={'From Founder to <span class="g">Freelance Engineer</span>'} />
        <div className={styles.grid}>
          <div className={styles.text}>
            <p>I'm a platform engineer and founder who builds complete software systems — from architecture to deployment. I founded <strong>Scopeline</strong>, an AI SaaS company with two live products serving agencies and founders globally.</p>
            <p>Over several years I've delivered enterprise-grade platforms across healthcare, workforce planning, and energy — working with clients from the Netherlands, India, and beyond. I bring a founder's bias for outcomes, an architect's eye for systems, and an engineer's discipline for execution.</p>
            <p>Based in <strong>India</strong> · Available globally · Remote-first.</p>
            <div className={styles.links}>
              <a href="https://www.scopeline.in" target="_blank" rel="noopener" className={styles.link}>🔗 scopeline.in</a>
              <a href="mailto:devwork.kunalp@gmail.com" className={styles.link}>✉ devwork.kunalp@gmail.com</a>
            </div>
          </div>
          <div className={styles.terminal}>
            <div className={styles.termHeader}>
              <div className={styles.dots}><span className={styles.r}/><span className={styles.y}/><span className={styles.g}/></div>
              <span className={styles.termTitle}>kunal@portfolio ~ </span>
            </div>
            <div className={styles.termBody}>
              <div><span className={styles.prompt}>$</span> <span className={styles.cmd}>whoami</span></div>
              <div className={styles.out}>Senior Platform Engineer &amp; Founder</div>
              <div><span className={styles.prompt}>$</span> <span className={styles.cmd}>cat profile.json</span></div>
              <div className={styles.out}><span className={styles.brace}>{'{'}</span></div>
              <div className={styles.out}>&nbsp;&nbsp;<span className={styles.key}>"name"</span>: <span className={styles.str}>"Kunal Patil"</span>,</div>
              <div className={styles.out}>&nbsp;&nbsp;<span className={styles.key}>"role"</span>: <span className={styles.str}>"Platform Architect"</span>,</div>
              <div className={styles.out}>&nbsp;&nbsp;<span className={styles.key}>"founder"</span>: <span className={styles.str}>"Scopeline"</span>,</div>
              <div className={styles.out}>&nbsp;&nbsp;<span className={styles.key}>"sectors"</span>: [<span className={styles.str}>"AI"</span>, <span className={styles.str}>"Healthcare"</span>,</div>
              <div className={styles.out}>&nbsp;&nbsp;&nbsp;&nbsp;<span className={styles.str}>"Workforce"</span>, <span className={styles.str}>"Oil &amp; Gas"</span>],</div>
              <div className={styles.out}>&nbsp;&nbsp;<span className={styles.key}>"location"</span>: <span className={styles.str}>"India"</span>,</div>
              <div className={styles.out}>&nbsp;&nbsp;<span className={styles.key}>"available"</span>: <span className={styles.bool}>true</span></div>
              <div className={styles.out}><span className={styles.brace}>{'}'}</span></div>
              <div><span className={styles.prompt}>$</span> <span className={styles.cursor}>█</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
