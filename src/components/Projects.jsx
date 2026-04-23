import Tilt from 'react-parallax-tilt'
import { useReveal, useTilt } from '../hooks/useAnimations'
import './Projects.css'

const projects = [
  {
    id: 'seafood', icon: 'fas fa-shrimp', date: 'Dec 2025',
    title: 'SeaBite — Seafood Platform', color: 'var(--sky)',
    desc: 'E-commerce platform for fresh seafood — browse categories, explore products, connect for inquiries. Responsive and modern design.',
    tech: ['React', 'Node.js', 'MongoDB', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live Demo', icon: 'fas fa-external-link-alt', href: 'https://www.seabite.co.in/', primary: true },
      { label: 'Source', icon: 'fab fa-github', href: 'https://github.com/ramanaiduchinta/SeaBite_website' },
    ],
  },
  {
    id: 'farmer', icon: 'fas fa-seedling', date: 'May 2025',
    title: 'Farmer Management Portal', color: 'var(--emerald)',
    desc: 'Full-stack system for managing farmer data and government schemes. Secure login, admin dashboard, farmer registration.',
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PHP'],
    links: [
      { label: 'GitHub', icon: 'fab fa-github', href: 'https://github.com/ramanaiduchinta' },
    ],
  },
]

function ProjectCard({ project, idx }) {
  const [rvRef, vis] = useReveal()

  return (
    <div
      ref={rvRef}
      className={`proj-wrapper rv d${idx + 1} ${vis ? 'vis' : ''}`}
      style={{ '--pc': project.color }}
    >
      <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={400} className="proj card">
        <div className="spotlight" />

      {/* Thumb */}
      <div className="proj__thumb">
        <i className={project.icon} />
        <div className="proj__overlay"><span><i className="fas fa-arrow-up-right-from-square" /> View</span></div>
      </div>

      {/* Body */}
      <div className="proj__body">
        <span className="proj__date"><i className="fas fa-calendar" /> {project.date}</span>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <div className="proj__tech">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
        <div className="proj__links">
          {project.links.map(l => (
            <a key={l.label} href={l.href} className={`btn btn--sm ${l.primary ? 'btn--primary' : 'btn--ghost'}`} target="_blank" rel="noopener noreferrer">
              <i className={l.icon} /> {l.label}
            </a>
          ))}
        </div>
      </div>
      </Tilt>
    </div>
  )
}

function Projects() {
  const [tRef, tVis] = useReveal()
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-rocket" /> Projects</div>
          <h2 className="sh__title">Things I've <span className="hl">built</span></h2>
          <p className="sh__sub">Featured projects I've worked on recently.</p>
        </div>
        <div className="proj__grid">{projects.map((p, i) => <ProjectCard key={p.id} project={p} idx={i} />)}</div>
      </div>
    </section>
  )
}

export default Projects
