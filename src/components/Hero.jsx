import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Tilt from 'react-parallax-tilt'
import { useReveal, useCountUp } from '../hooks/useAnimations'
import './Hero.css'

const roles = ['Full Stack Developer', 'CS Engineering Student', 'Problem Solver', 'Backend Engineer', 'UI Craftsman']

const floatingIcons = [
  { cls: 'fab fa-react', x: '85%', y: '15%', delay: 0, size: 28, color: '#00d4ff' },
  { cls: 'fab fa-node-js', x: '90%', y: '55%', delay: 1, size: 24, color: '#34d399' },
  { cls: 'fab fa-python', x: '80%', y: '80%', delay: 2, size: 22, color: '#3b82f6' },
  { cls: 'fab fa-js-square', x: '10%', y: '75%', delay: 3, size: 20, color: '#fbbf24' },
  { cls: 'fab fa-php', x: '5%', y: '25%', delay: 4, size: 22, color: '#8b5cf6' },
  { cls: 'fab fa-html5', x: '92%', y: '35%', delay: 5, size: 20, color: '#f97316' },
  { cls: 'fab fa-css3-alt', x: '3%', y: '50%', delay: 6, size: 20, color: '#3b82f6' },
  { cls: 'fab fa-git-alt', x: '15%', y: '90%', delay: 7, size: 18, color: '#f97316' },
]

function Hero() {
  const [typed, setTyped] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [del, setDel] = useState(false)
  const [statsRef, statsVis] = useReveal(0.2)
  const p = useCountUp(2, 2200, statsVis)
  const s = useCountUp(10, 2200, statsVis)
  const c = useCountUp(3, 2200, statsVis)

  useEffect(() => {
    const cur = roles[roleIdx]
    const t = setTimeout(() => {
      if (!del) {
        setTyped(cur.slice(0, charIdx + 1))
        setCharIdx(charIdx + 1)
        if (charIdx + 1 === cur.length) setTimeout(() => setDel(true), 2500)
      } else {
        setTyped(cur.slice(0, charIdx - 1))
        setCharIdx(charIdx - 1)
        if (charIdx - 1 === 0) { setDel(false); setRoleIdx((roleIdx + 1) % roles.length) }
      }
    }, del ? 35 : 70)
    return () => clearTimeout(t)
  }, [charIdx, del, roleIdx])

  const go = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      {/* Ambient lights */}
      <div className="hero__orb hero__orb--a" />
      <div className="hero__orb hero__orb--b" />
      <div className="hero__orb hero__orb--c" />

      {/* Floating tech icons */}
      {floatingIcons.map((ic, i) => (
        <i
          key={i}
          className={`hero__float-icon ${ic.cls}`}
          style={{
            left: ic.x, top: ic.y,
            fontSize: ic.size,
            color: ic.color,
            animationDelay: `${ic.delay * 0.5}s`,
          }}
        />
      ))}

      <div className="hero__inner">
        {/* Left — text */}
        <div className="hero__text">
          <div className="hero__status anim anim-d1">
            <span className="hero__dot" />
            Open to work
          </div>

          <h1 className="hero__h1 anim anim-d2">
            <span className="hero__hi">Hi, I'm</span>
            Chinta Mani Durga
            <br />
            <span className="hero__hl">Ramanaidu</span>
          </h1>

          <div className="hero__role anim anim-d3">
            <span>{typed}</span>
            <span className="hero__caret" />
          </div>

          <p className="hero__p anim anim-d4">
            CS Engineering student who builds modern web apps—from clean APIs to polished UIs.
            Currently a Junior Full Stack Developer at Varahi IT Solutions.
          </p>

          <div className="hero__btns anim anim-d5">
            <button className="btn btn--primary" onClick={() => go('projects')}><i className="fas fa-rocket" /> Projects</button>
            <button className="btn btn--ghost" onClick={() => go('contact')}><i className="fas fa-envelope" /> Contact</button>
            <a className="btn btn--accent" href="/resume.pdf" target="_blank" rel="noopener noreferrer"><i className="fas fa-download" /> Resume</a>
          </div>
        </div>

        {/* Right — Know about me (replaces 3D bubble) */}
        <div className="hero__3d-wrap anim anim-d4">
          <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} glareEnable={false}>
            <div className="hero__about card">
              <div className="hero__about-top">
                <div className="hero__about-badge">
                  <i className="fas fa-user" />
                  Know about me
                </div>
                <button className="hero__about-link" onClick={() => go('about')} aria-label="Go to About section">
                  About <i className="fas fa-arrow-right" />
                </button>
              </div>

              <h3 className="hero__about-title">
                Engineering mindset, <span className="hero__about-hl">polished UI</span>.
              </h3>
              <p className="hero__about-p">
                CS student at Lovely Professional University with real-world full‑stack experience. I enjoy architecting scalable backends and crafting pixel‑perfect interfaces.
              </p>

              <div className="hero__about-facts">
                {[
                  { icon: 'fas fa-graduation-cap', k: 'Education', v: 'B.Tech – CSE (LPU)' },
                  { icon: 'fas fa-briefcase', k: 'Current', v: 'Junior Full Stack Developer (Varahi IT Solutions)' },
                  { icon: 'fas fa-map-pin', k: 'Location', v: 'Bhimavaram, AP · Open to remote & on‑site' },
                ].map((it) => (
                  <div key={it.k} className="hero__about-fact">
                    <i className={it.icon} />
                    <div>
                      <span>{it.k}</span>
                      <strong>{it.v}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hero__about-cta">
                <button className="btn btn--ghost" onClick={() => go('contact')}>
                  <i className="fas fa-paper-plane" /> Let’s talk
                </button>
                <button className="btn btn--primary" onClick={() => go('projects')}>
                  <i className="fas fa-rocket" /> See work
                </button>
              </div>
            </div>
          </Tilt>
        </div>
      </div>

      {/* Stats */}
      <div className="hero__stats anim anim-d6" ref={statsRef}>
        {[
          { n: p, label: 'Projects', icon: 'fas fa-code-branch' },
          { n: s, label: 'Technologies', icon: 'fas fa-layer-group' },
          { n: c, label: 'Certifications', icon: 'fas fa-certificate' },
        ].map((st) => (
          <div key={st.label} className="hero__stat card">
            <i className={st.icon} />
            <strong>{st.n}+</strong>
            <span>{st.label}</span>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <button onClick={() => go('about')}>
          <div className="hero__mouse"><div className="hero__wheel" /></div>
          <span>Scroll</span>
        </button>
      </div>
    </section>
  )
}

export default Hero
