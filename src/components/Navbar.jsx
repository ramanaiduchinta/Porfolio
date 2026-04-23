import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [open, setOpen] = useState(false)
  const [hide, setHide] = useState(false)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      setHide(y > lastY && y > 500)
      setLastY(y)

      document.querySelectorAll('section[id]').forEach((s) => {
        if (y + 300 >= s.offsetTop && y + 300 < s.offsetTop + s.offsetHeight) setActive(s.id)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  const go = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    // Use Lenis for smooth scrolling if available, fallback to native
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`nav ${scrolled ? 'nav--bg' : ''} ${hide ? 'nav--hide' : ''}`}>
      <div className="nav__wrap">
        <button className="nav__logo" onClick={() => go('hero')}>
          <span className="nav__logo-sym">&lt;</span>Ramanaidu<span className="nav__logo-sym"> /&gt;</span>
        </button>

        {/* Desktop links — floating pill */}
        <nav className="nav__pill">
          {links.map((l) => (
            <button key={l.id} className={`nav__item ${active === l.id ? 'nav__item--active' : ''}`} onClick={() => go(l.id)}>
              {active === l.id && (
                <motion.div
                  layoutId="activeTab"
                  className="nav__item-bg"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <span className="nav__item-text">{l.label}</span>
            </button>
          ))}
        </nav>

        <button className="nav__cta" onClick={() => go('contact')}>Let's Talk</button>

        {/* Mobile */}
        <button className={`nav__burger ${open ? 'active' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>
        <div className={`nav__mobile ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <button key={l.id} className={`nav__mobile-link ${active === l.id ? 'act' : ''}`} onClick={() => go(l.id)}>
              {l.label}
            </button>
          ))}
          <button className="btn btn--primary" onClick={() => go('contact')} style={{ width: '100%', marginTop: 12 }}>Let's Talk</button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
