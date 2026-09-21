import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import styles from './Stack.module.css'

const categories = [
  { id:'fe', title:'Frontend', pills:['React','Next.js','TypeScript','Vite','CSS / Animations'] },
  { id:'be', title:'Backend', pills:['.NET / C#','Node.js','REST APIs','WebSockets','GraphQL'] },
  { id:'db', title:'Data', pills:['PostgreSQL','MySQL','Redis','Prisma / EF Core'] },
  { id:'cloud', title:'Cloud & DevOps', pills:['Azure','Docker','CI/CD Pipelines','GitHub Actions'] },
  { id:'ai', title:'AI & Agents', pills:['LLM Integration','RAG Systems','AI Agents','Document Processing','OpenAI / Azure AI','Prompt Engineering'], wide: true, glow: true },
]

export default function Stack() {
  const [ref, visible] = useReveal()
  return (
    <section id="stack" ref={ref} className={`${styles.section} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <SectionHeader label="// Tech Stack" title={'Tools I <span class="g">Work With</span>'} />
        <div className={styles.grid}>
          {categories.map(c => (
            <div key={c.id} className={`${styles.cat} ${c.wide ? styles.wide : ''} ${c.glow ? styles.glowCat : ''}`} id={`stack-${c.id}`}>
              <h4 className={styles.catTitle}>{c.title}</h4>
              <div className={styles.pills}>
                {c.pills.map(p => <span key={p} className={`${styles.pill} ${c.glow ? styles.pillGlow : ''}`}>{p}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
