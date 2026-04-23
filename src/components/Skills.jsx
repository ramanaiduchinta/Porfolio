import { useReveal, useTilt } from '../hooks/useAnimations'
import './Skills.css'

const skills = [
  { name: 'HTML', icon: 'fab fa-html5', color: '#f97316' },
  { name: 'CSS', icon: 'fab fa-css3-alt', color: '#3b82f6' },
  { name: 'JavaScript', icon: 'fab fa-js-square', color: '#fbbf24' },
  { name: 'React', icon: 'fab fa-react', color: '#00d4ff' },
  { name: 'Node.js', icon: 'fab fa-node-js', color: '#34d399' },
  { name: 'PHP', icon: 'fab fa-php', color: '#8b5cf6' },
  { name: 'Python', icon: 'fab fa-python', color: '#3b82f6' },
  { name: 'MySQL', icon: 'fas fa-database', color: '#00d4ff' },
  { name: 'MongoDB', icon: 'fas fa-leaf', color: '#34d399' },
  { name: 'Git', icon: 'fab fa-git-alt', color: '#f97316' },
  { name: 'GitHub', icon: 'fab fa-github', color: '#a78bfa' },
]

function SkillCard({ skill, idx }) {
  const [rvRef, vis] = useReveal()

  return (
    <div
      ref={rvRef}
      className={`skill-card-wrapper rv d${idx + 1} ${vis ? 'vis' : ''}`}
      style={{ '--sc': skill.color }}
    >
      <div className="tilt-wrapper">
        <div className="skill-card">
          <div className="skill-card__spotlight" />
          <div className="skill-card__glow" />
          <div className="skill-card__icon">
            <i className={skill.icon} />
          </div>
          <span className="skill-card__name">{skill.name}</span>
        </div>
      </div>
    </div>
  )
}

function Skills() {
  const [tRef, tVis] = useReveal()
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-code" /> Skills</div>
          <h2 className="sh__title">My <span className="hl">tech stack</span></h2>
          <p className="sh__sub">Technologies and tools I use to bring ideas to life.</p>
        </div>
        <div className="skills__grid">
          {skills.map((s, i) => <SkillCard key={s.name} skill={s} idx={i} />)}
        </div>
      </div>
    </section>
  )
}

export default Skills
