import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useReveal } from '../hooks/useAnimations'
import './Contact.css'

function Contact() {
  const [tRef, tVis] = useReveal()
  const [lRef, lVis] = useReveal()
  const [rRef, rVis] = useReveal()
  const [sent, setSent] = useState(false)
  const btnRef = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 }
  const xSpring = useSpring(x, springConfig)
  const ySpring = useSpring(y, springConfig)

  const handleMouseMove = (e) => {
    if (!btnRef.current) return
    const { left, top, width, height } = btnRef.current.getBoundingClientRect()
    const relativeX = (e.clientX - left - width / 2) * 0.3
    const relativeY = (e.clientY - top - height / 2) * 0.3
    x.set(relativeX)
    y.set(relativeY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setSent(false); e.target.reset() }, 3000)
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact__glow ambient" />
      <div className="container">
        <div ref={tRef} className={`sh rv ${tVis ? 'vis' : ''}`}>
          <div className="sh__label"><i className="fas fa-envelope" /> Contact</div>
          <h2 className="sh__title">Let's <span className="hl">connect</span></h2>
          <p className="sh__sub">Have a project in mind or just want to say hello? I'd love to hear from you.</p>
        </div>

        <div className="contact__grid">
          {/* Left – info */}
          <div ref={lRef} className={`contact__info rv-l ${lVis ? 'vis' : ''}`}>
            {[
              { icon: 'fas fa-envelope', label: 'Email', value: 'ramanaiduchinta8@gmail.com', href: 'mailto:ramanaiduchinta8@gmail.com', color: 'var(--violet)' },
              { icon: 'fas fa-phone', label: 'Phone', value: '+91-7989233951', href: 'tel:+917989233951', color: 'var(--sky)' },
              { icon: 'fas fa-map-pin', label: 'Location', value: 'Punjab, India', color: 'var(--rose)' },
            ].map((c) => (
              <div key={c.label} className="ci card">
                <div className="ci__icon" style={{ '--cc': c.color }}><i className={c.icon} /></div>
                <div>
                  <span className="ci__label">{c.label}</span>
                  {c.href ? <a href={c.href}>{c.value}</a> : <p>{c.value}</p>}
                </div>
              </div>
            ))}

            <div className="contact__socials">
              <a href="http://www.linkedin.com/in/chintaramanaidu2715" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href="https://github.com/ramanaiduchinta" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub"><i className="fab fa-github" /></a>
            </div>
          </div>

          {/* Right – form */}
          <form ref={rRef} className={`contact__form card rv-r d1 ${rVis ? 'vis' : ''}`} onSubmit={submit}>
            <div className="fg"><label htmlFor="name">Name</label><input type="text" id="name" placeholder="John Doe" required /></div>
            <div className="fg"><label htmlFor="email">Email</label><input type="email" id="email" placeholder="john@example.com" required /></div>
            <div className="fg"><label htmlFor="msg">Message</label><textarea id="msg" rows="5" placeholder="Tell me about your project..." required /></div>
            <motion.button
              ref={btnRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ x: xSpring, y: ySpring, width: '100%', justifyContent: 'center' }}
              type="submit"
              className={`btn ${sent ? 'btn--sent' : 'btn--primary'}`}>
              {sent ? <><i className="fas fa-check-circle" /> Sent!</> : <><i className="fas fa-paper-plane" /> Send Message</>}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
