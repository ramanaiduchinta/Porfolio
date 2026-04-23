import { useReveal } from '../hooks/useAnimations'
import './Certifications.css'

const certs = [
  { icon: 'fas fa-code', title: 'C++ Programming', sub: 'OOPS and DSA', date: 'Jul 2025', color: 'var(--indigo)', link: '/certificates.pdf' },
  { icon: 'fas fa-robot', title: 'Generative AI Apps', sub: 'No-Code Tools · Udemy', date: 'Aug 2025', color: 'var(--violet)', link: '/certificates.pdf' },
  { icon: 'fas fa-brain', title: 'Master Generative AI', sub: 'ChatGPT & more · Udemy', date: 'Aug 2025', color: 'var(--rose)', link: '/certificates.pdf' },
  { icon: 'fas fa-laptop-code', title: 'Responsive Web Design', sub: 'FreeCodeCamp', date: 'Nov 2023', color: 'var(--sky)', link: '/certificates.pdf' },
  { icon: 'fas fa-graduation-cap', title: 'NPTEL Certification', sub: 'NPTEL · SWAYAM', date: '2025', color: 'var(--emerald)', link: '/certificates.pdf' },
]

function Certifications() {
  const [tRef, tVis] = useReveal()
  return (
    <section id="certifications" className="section certs">
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-award" /> Certifications</div>
          <h2 className="sh__title">Skills <span className="hl">validated</span></h2>
        </div>
        <div className="certs__grid">
          {certs.map((c, i) => {
            const [ref, vis] = useReveal()
            return (
              <a
                key={c.title}
                ref={ref}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`cert card rv d${i + 1} ${vis ? 'vis' : ''}`}
                style={{ '--cc': c.color }}
              >
                <div className="cert__glow" />
                <div className="cert__icon"><i className={c.icon} /></div>
                <h4>{c.title}</h4>
                <p>{c.sub}</p>
                <span className="cert__date">{c.date}</span>
                <span className="cert__view"><i className="fas fa-external-link-alt" /> View Certificate</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certifications
