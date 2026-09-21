import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import styles from './Work.module.css'
import workforceImg from '../assets/workforce.jpg'
import healthcareImg from '../assets/healthcare.jpg'
import oilgasImg from '../assets/oilgas.jpg'

const projects = [
  {
    id: 'dutch',
    num: '01',
    industry: '⏱ Workforce Planning · Netherlands',
    title: 'Employee Day-Planning Platform',
    client: 'Confidential — Dutch Enterprise Client',
    image: workforceImg,
    desc: 'Designed and built a comprehensive workforce planning SaaS that automated daily employee scheduling and task distribution for a Dutch company. The platform processed hundreds of employee schedules in real-time, significantly reducing manual planning overhead.',
    highlights: [
      { val: '12+', label: 'Months in Production' },
      { val: 'Real-time', label: 'Schedule Processing' },
      { val: 'Multi-role', label: 'Access Control' },
    ],
    tech: ['React', '.NET', 'PostgreSQL', 'Azure', 'Real-time Sync'],
    featured: true,
    accentClass: 'accentIndigo',
  },
  {
    id: 'healthcare',
    num: '02',
    industry: '💓 Healthcare',
    title: 'Healthcare Services Platform',
    client: 'Confidential — Multiple Healthcare Clients',
    image: healthcareImg,
    desc: 'Delivered multiple full-stack platform engagements in the healthcare sector — spanning patient data systems, service management, and workflow automation. Each engagement required strict compliance awareness and high-reliability architecture.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Azure'],
    featured: false,
    accentClass: 'accentCyan',
  },
  {
    id: 'oilgas',
    num: '03',
    industry: '⚙ Oil & Gas',
    title: 'Enterprise Platform Architecture Revamp',
    client: 'Confidential — Oil & Gas Sector',
    image: oilgasImg,
    desc: 'Architected a complete system revamp for an oil & gas sector client — redesigning core infrastructure, migrating legacy systems, and re-engineering the platform for scale, reliability, and modern operational demands.',
    tech: ['.NET', 'Azure', 'PostgreSQL', 'System Design', 'Migration'],
    featured: false,
    accentClass: 'accentEmerald',
  },
]

export default function Work() {
  const [ref, visible] = useReveal()
  return (
    <section id="work" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <SectionHeader
          label="// Selected Work"
          title={'Client Work &amp; <span class="g">Case Studies</span>'}
          subtitle="Enterprise platforms delivered across three industries. Client identities kept confidential."
        />
        <div className={styles.grid}>
          {projects.map(p => p.featured ? <FeaturedCard key={p.id} p={p} /> : <Card key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}

function FeaturedCard({ p }) {
  return (
    <div className={`${styles.card} ${styles.featured} ${styles[p.accentClass]}`} id={`case-${p.id}`}>
      <div className={styles.glow} />
      <div className={styles.imageWrap}>
        <img src={p.image} alt={p.title} className={styles.image} loading="lazy" />
        <div className={styles.imageOverlay} />
      </div>
      <div className={styles.content}>
        <span className={styles.industryTag}>{p.industry}</span>
        <div className={styles.num}>{p.num}</div>
        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.clientLabel}>{p.client}</p>
        <p className={styles.desc}>{p.desc}</p>
        {p.highlights && (
          <div className={styles.highlights}>
            {p.highlights.map(h => (
              <div key={h.label} className={styles.hl}>
                <span className={styles.hlVal}>{h.val}</span>
                <span className={styles.hlLabel}>{h.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className={styles.techRow}>
          {p.tech.map(t => <span key={t} className={styles.pill}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}

function Card({ p }) {
  return (
    <div className={`${styles.card} ${styles[p.accentClass]}`} id={`case-${p.id}`}>
      <div className={styles.glow} />
      <div className={styles.imageWrap}>
        <img src={p.image} alt={p.title} className={styles.image} loading="lazy" />
        <div className={styles.imageOverlay} />
      </div>
      <div className={styles.content}>
        <span className={styles.industryTag}>{p.industry}</span>
        <div className={styles.num}>{p.num}</div>
        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.clientLabel}>{p.client}</p>
        <p className={styles.desc}>{p.desc}</p>
        <div className={styles.techRow}>
          {p.tech.map(t => <span key={t} className={styles.pill}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}
