import { useReveal } from '../hooks/useAnimations'
import './Achievements.css'

const items = [
  { icon: 'fas fa-trophy', title: 'Code-A-Haunt Hackathon', desc: 'Participant — Mar 2024', color: 'var(--amber)' },
  { icon: 'fas fa-shield-alt', title: 'Cyber Security Symposium 2.0', desc: 'Workshop Attendee — Apr 2024', color: 'var(--sky)' },
]

function Achievements() {
  const [tRef, tVis] = useReveal()
  return (
    <section id="achievements" className="section ach">
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-star" /> Activities</div>
          <h2 className="sh__title">Beyond <span className="hl">the code</span></h2>
        </div>
        <div className="ach__list">
          {items.map((item, i) => {
            const [ref, vis] = useReveal()
            return (
              <div key={item.title} ref={ref} className={`ach__item card rv d${i + 1} ${vis ? 'vis' : ''}`}>
                <div className="ach__icon" style={{ '--cc': item.color }}><i className={item.icon} /></div>
                <div><h4>{item.title}</h4><p>{item.desc}</p></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Achievements
