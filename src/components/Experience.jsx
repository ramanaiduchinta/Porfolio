import { useReveal } from '../hooks/useAnimations'
import './Experience.css'

function Experience() {
  const [tRef, tVis] = useReveal()
  const [cRef, cVis] = useReveal()

  return (
    <section id="experience" className="section exp">
      <div className="exp__glow ambient" />
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-briefcase" /> Experience</div>
          <h2 className="sh__title">Where I've <span className="hl">worked</span></h2>
        </div>

        <div className="exp__center">
          <div ref={cRef} className={`exp__card card rv-l ${cVis ? 'vis' : ''}`}>
            {/* Accent top stripe */}
            <div className="exp__stripe" />

            <div className="exp__top">
              <div className="exp__badge-live"><span className="exp__live-dot" /> Current Role</div>
              <span className="exp__date"><i className="fas fa-calendar" /> Dec 2025 – Present</span>
            </div>

            <h3 className="exp__role">Junior Full Stack Developer</h3>
            <p className="exp__company"><i className="fas fa-building" /> Varahi IT Solutions</p>

            <ul className="exp__ul">
              <li>Building dashboard web apps for government projects</li>
              <li>Backend development using PHP with secure data handling</li>
              <li>SQL database design, optimization, and management</li>
              <li>Enhancing system performance and user experience</li>
              <li>Creating front-end interfaces with HTML, CSS, JS</li>
            </ul>

            <div className="exp__tags">
              {['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Dashboard'].map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
