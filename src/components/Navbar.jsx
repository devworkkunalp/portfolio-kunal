import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#scopeline', label: 'Scopeline' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#stack', label: 'Stack' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo}>
          <span className={styles.bracket}>&lt;</span>KP<span className={styles.bracket}>/&gt;</span>
        </a>
        <ul className={styles.links}>
          {links.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          <li><a href="#contact" className={styles.cta}>Let's Talk</a></li>
        </ul>
        <button className={`${styles.hamburger} ${open ? styles.open : ''}`} onClick={() => setOpen(p => !p)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
      {open && (
        <div className={styles.mobile}>
          {links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className={styles.mobileCta}>Let's Talk</a>
        </div>
      )}
    </nav>
  )
}
