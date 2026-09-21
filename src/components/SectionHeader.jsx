import styles from './SectionHeader.module.css'

export default function SectionHeader({ label, title, subtitle }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>
        <span className={styles.line} />
        <span className={styles.text}>{label}</span>
      </div>
      <h2 className={styles.title} dangerouslySetInnerHTML={{ __html: title }} />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}
