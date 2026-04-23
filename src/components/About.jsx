import { useReveal } from '../hooks/useAnimations'
import './About.css'

function R({ className, children, delay, dir }) {
  const [ref, vis] = useReveal()
  const cls = dir === 'l' ? 'rv-l' : dir === 'r' ? 'rv-r' : dir === 's' ? 'rv-s' : 'rv'
  return <div ref={ref} className={`${className} ${cls} ${delay ? `d${delay}` : ''} ${vis ? 'vis' : ''}`}>{children}</div>
}

function About() {
  const [tRef, tVis] = useReveal()
  return (
    <section id="about" className="section about">
      <div className="about__glow ambient" />
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-user" /> About</div>
          <h2 className="sh__title">Get to know <span className="hl">who I am</span></h2>
          <p className="sh__sub">A blend of engineering mindset and creative problem-solving.</p>
        </div>

        {/* Bento grid */}
        <div className="about__bento">
          <R className="about__story card" dir="l">
            <div className="about__ico"><i className="fas fa-terminal" /></div>
            <h3>My Story</h3>
            <p>CS student at Lovely Professional University with real-world experience in full-stack development. I enjoy architecting scalable backends and crafting pixel-perfect UIs.</p>
            <p>Currently building dashboard applications for government projects using PHP, MySQL, and JavaScript at Varahi IT Solutions.</p>
          </R>

          <R className="about__card card" delay={1}>
            <div className="about__card-ico" style={{'--c': 'var(--violet)'}}><i className="fas fa-graduation-cap" /></div>
            <span className="about__label">Education</span>
            <strong>B.Tech – CSE</strong>
            <p>LPU, Punjab · Since Aug 2023</p>
          </R>

          <R className="about__card card" delay={2}>
            <div className="about__card-ico" style={{'--c': 'var(--sky)'}}><i className="fas fa-chart-bar" /></div>
            <span className="about__label">CGPA</span>
            <strong className="about__cgpa-val">6.25</strong>
            <CgpaBar />
          </R>

          <R className="about__card card" delay={3}>
            <div className="about__card-ico" style={{'--c': 'var(--rose)'}}><i className="fas fa-map-pin" /></div>
            <span className="about__label">Location</span>
            <strong>Bhimavaram, AP</strong>
            <p>Open to remote & on-site</p>
          </R>

          <R className="about__card card" delay={4}>
            <div className="about__card-ico" style={{'--c': 'var(--amber)'}}><i className="fas fa-school" /></div>
            <span className="about__label">Schooling</span>
            <strong>Tirumala Institutions</strong>
            <p>Inter: 95% · Matric: 100%</p>
          </R>
        </div>
      </div>
    </section>
  )
}

function CgpaBar() {
  const [ref, vis] = useReveal()
  return (
    <div className="about__bar" ref={ref}>
      <div className="about__bar-fill" style={{ width: vis ? '62.5%' : '0%' }} />
    </div>
  )
}

export default About
