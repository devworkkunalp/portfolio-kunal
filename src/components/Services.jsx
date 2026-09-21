import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import styles from './Services.module.css'

const services = [
  { id:'arch', icon:'□□□□', title:'Platform Architecture', desc:'System design, infrastructure planning, API architecture, and database modelling for complex multi-tenant or enterprise-grade platforms.', items:['System architecture diagrams','API design & contracts','Database schema design','Scalability & reliability planning'] },
  { id:'fullstack', icon:'<>', title:'Full-Stack Development', desc:'End-to-end feature delivery from React frontends to .NET / Node.js backends, wired to PostgreSQL and deployed on Azure.', items:['React / Next.js frontend','.NET / Node.js backend','PostgreSQL data layer','Azure cloud deployment'] },
  { id:'ai', icon:'⊕', title:'AI Agent Integration', desc:'Design and integrate AI agents into your existing product workflows — LLM pipelines, RAG systems, document processing and automation.', items:['LLM / RAG pipeline design','Document ingestion agents','Workflow automation','AI product strategy'] },
  { id:'saas', icon:'◈', title:'SaaS MVP → Production', desc:'Take your SaaS idea from zero to live. I handle architecture, build, launch, and handoff — with production quality from day one.', items:['0 → 1 product build','Multi-tenancy, auth, billing','CI/CD & deployment','Production handoff'] },
  { id:'revamp', icon:'↺', title:'Legacy System Revamp', desc:'Modernise and re-architect legacy platforms without disrupting operations. Done it for oil & gas — can do it for your stack.', items:['Legacy audit & roadmap','Incremental migration','Performance engineering','Zero-downtime cutover'] },
]

export default function Services() {
  const [ref, visible] = useReveal()
  return (
    <section id="services" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <SectionHeader
          label="// Services"
          title={'What I Can <span class="g">Build For You</span>'}
          subtitle="Available for project-based engagements. I take on work where depth and execution quality actually matter."
        />
        <div className={styles.grid}>
          {services.map(s => (
            <div key={s.id} className={styles.card} id={`svc-${s.id}`}>
              <div className={styles.iconWrap}><span className={styles.iconGlyph}>{s.icon}</span></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
          <div className={`${styles.card} ${styles.ctaCard}`} id="svc-consult">
            <div className={styles.iconWrap}><span className={styles.iconGlyph}>💬</span></div>
            <h3>Have a specific problem?</h3>
            <p>Let's talk about your project. I'll tell you if I can help — and if I can't, I'll point you to who can.</p>
            <a href="mailto:devwork.kunalp@gmail.com" className={styles.btn} id="svc-cta-btn">Get in Touch</a>
          </div>
        </div>
      </div>
    </section>
  )
}
