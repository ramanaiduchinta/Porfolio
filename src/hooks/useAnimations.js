import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ─── Scroll Reveal ─── */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.unobserve(el) } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, vis]
}

/* ─── CountUp ─── */
export function useCountUp(target, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!trigger) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 4)) * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [trigger, target, duration])
  return count
}

/* ─── Smooth Parallax ─── */
export function useParallax(speed = 0.15) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const tick = () => {
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - window.innerHeight / 2
      el.style.transform = `translateY(${center * speed}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speed])
  return ref
}

/* ─── 3D Tilt on Hover ─── */
export function useTilt(maxDeg = 8) {
  const ref = useRef(null)

  const onMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = (e.clientX - r.left) / r.width - 0.5
    const cy = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(800px) rotateY(${cx * maxDeg}deg) rotateX(${-cy * maxDeg}deg) scale(1.02)`

    // Spotlight
    const sp = el.querySelector('.spotlight')
    if (sp) sp.style.background = `radial-gradient(circle at ${e.clientX - r.left}px ${e.clientY - r.top}px, rgba(108,76,255,0.08), transparent 50%)`
  }, [maxDeg])

  const onLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 0.6s var(--ease)'
    el.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)'
    setTimeout(() => { if (el) el.style.transition = '' }, 600)
    const sp = el.querySelector('.spotlight')
    if (sp) sp.style.background = 'none'
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [onMove, onLeave])

  return ref
}

/* ─── Magnetic Hover ─── */
export function useMagnetic(str = 0.25) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * str}px, ${(e.clientY - r.top - r.height / 2) * str}px)`
    }
    const leave = () => {
      el.style.transition = 'transform 0.5s var(--ease-spring)'
      el.style.transform = 'translate(0,0)'
      setTimeout(() => { if (el) el.style.transition = '' }, 500)
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, [str])
  return ref
}

/* ═══════════════════════════════════════════════
   CINEMATIC GSAP ScrollTrigger Animations
   ═══════════════════════════════════════════════ */
export function useGsapReveal() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px)', () => {

        // ─── Section Title — Word-by-word cinematic reveal ───
        gsap.utils.toArray('.sh__title').forEach(el => {
          // Collect child nodes before modifying
          const childNodes = Array.from(el.childNodes)
          el.innerHTML = ''

          childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
              // Split text node into words  
              const words = node.textContent.split(/(\s+)/)
              words.forEach(word => {
                if (word.trim() === '') {
                  el.appendChild(document.createTextNode(' '))
                } else {
                  const outer = document.createElement('span')
                  outer.style.display = 'inline-block'
                  outer.style.overflow = 'hidden'
                  outer.style.verticalAlign = 'top'
                  const inner = document.createElement('span')
                  inner.textContent = word
                  inner.style.display = 'inline-block'
                  inner.className = 'sh-word'
                  outer.appendChild(inner)
                  el.appendChild(outer)
                }
              })
            } else if (node.nodeType === Node.ELEMENT_NODE) {
              // Preserve HTML elements (like <span class="hl">) — wrap whole
              const outer = document.createElement('span')
              outer.style.display = 'inline-block'
              outer.style.overflow = 'hidden'
              outer.style.verticalAlign = 'top'
              node.style.display = 'inline-block'
              node.classList.add('sh-word')
              outer.appendChild(node.cloneNode(true))
              el.appendChild(outer)
            }
          })

          gsap.fromTo(el.querySelectorAll('.sh-word'),
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0, opacity: 1,
              stagger: 0.06, duration: 1,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              }
            }
          )
        })

        // ─── Section Labels — Slide up with fade ───
        gsap.utils.toArray('.sh__label').forEach(el => {
          gsap.fromTo(el,
            { y: 30, opacity: 0, scale: 0.9 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.8, ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              }
            }
          )
        })

        // ─── Section Subtitles — Fade in with blur ───
        gsap.utils.toArray('.sh__sub').forEach(el => {
          gsap.fromTo(el,
            { y: 20, opacity: 0, filter: 'blur(8px)' },
            {
              y: 0, opacity: 1, filter: 'blur(0px)',
              duration: 1, ease: 'power3.out', delay: 0.3,
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              }
            }
          )
        })

        // ─── Skill cards — Stagger from bottom with scale ───
        const skillCards = gsap.utils.toArray('.skill-card')
        if (skillCards.length) {
          gsap.fromTo(skillCards,
            { y: 80, opacity: 0, scale: 0.8 },
            {
              y: 0, opacity: 1, scale: 1,
              stagger: 0.06, duration: 0.8,
              ease: 'back.out(1.4)',
              scrollTrigger: {
                trigger: '.skills__grid',
                start: 'top 85%',
                once: true,
              }
            }
          )
        }

        // ─── Project cards — Alternating slide ───
        gsap.utils.toArray('.proj').forEach((el, i) => {
          gsap.fromTo(el,
            { x: i % 2 === 0 ? -80 : 80, opacity: 0, rotateY: i % 2 === 0 ? -5 : 5 },
            {
              x: 0, opacity: 1, rotateY: 0,
              duration: 1.2, ease: 'power4.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              }
            }
          )
        })

        // ─── Cert cards — Cascade from top ───
        const certCards = gsap.utils.toArray('.cert')
        if (certCards.length) {
          gsap.fromTo(certCards,
            { y: -60, opacity: 0, scale: 0.85 },
            {
              y: 0, opacity: 1, scale: 1,
              stagger: 0.1, duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.certs__grid',
                start: 'top 85%',
                once: true,
              }
            }
          )
        }

        // ─── Experience card — Cinematic entrance ───
        const expCard = document.querySelector('.exp__card')
        if (expCard) {
          gsap.fromTo(expCard,
            { y: 60, opacity: 0, scale: 0.95, rotateX: 5 },
            {
              y: 0, opacity: 1, scale: 1, rotateX: 0,
              duration: 1.2, ease: 'power4.out',
              scrollTrigger: {
                trigger: expCard,
                start: 'top 85%',
                once: true,
              }
            }
          )
        }

        // ─── About bento cards — Stagger reveal ───
        const bentoCards = gsap.utils.toArray('.about__bento .card')
        if (bentoCards.length) {
          gsap.fromTo(bentoCards,
            { y: 50, opacity: 0, scale: 0.9 },
            {
              y: 0, opacity: 1, scale: 1,
              stagger: 0.1, duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.about__bento',
                start: 'top 82%',
                once: true,
              }
            }
          )
        }

        // ─── Contact info — Slide from left ───
        const contactInfo = document.querySelector('.contact__info')
        if (contactInfo) {
          gsap.fromTo(contactInfo,
            { x: -60, opacity: 0 },
            {
              x: 0, opacity: 1,
              duration: 1, ease: 'power3.out',
              scrollTrigger: {
                trigger: contactInfo,
                start: 'top 85%',
                once: true,
              }
            }
          )
        }

        // ─── Contact form — Slide from right ───
        const contactForm = document.querySelector('.contact__form')
        if (contactForm) {
          gsap.fromTo(contactForm,
            { x: 60, opacity: 0, rotateY: -3 },
            {
              x: 0, opacity: 1, rotateY: 0,
              duration: 1, ease: 'power3.out', delay: 0.2,
              scrollTrigger: {
                trigger: contactForm,
                start: 'top 85%',
                once: true,
              }
            }
          )
        }

        // ─── Achievement items — Stagger ───
        const achItems = gsap.utils.toArray('.ach__item')
        if (achItems.length) {
          gsap.fromTo(achItems,
            { x: -40, opacity: 0 },
            {
              x: 0, opacity: 1,
              stagger: 0.15, duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.ach__list',
                start: 'top 85%',
                once: true,
              }
            }
          )
        }

        // ─── Parallax on ambient glows ───
        gsap.utils.toArray('.ambient').forEach(el => {
          gsap.to(el, {
            y: -100,
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 2,
            }
          })
        })

        // ─── Hero orbs — Deep parallax ───
        gsap.utils.toArray('.hero__orb').forEach((el, i) => {
          gsap.to(el, {
            y: -80 * (i + 1),
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 2,
            }
          })
        })

        // ─── Hero terminal — Parallax scroll away ───
        const terminal = document.querySelector('.hero__terminal')
        if (terminal) {
          gsap.to(terminal, {
            y: -60, opacity: 0.5,
            scrollTrigger: {
              trigger: '.hero',
              start: '60% top',
              end: 'bottom top',
              scrub: 1.5,
            }
          })
        }

        // ─── Stats cards — Parallax ───
        const stats = document.querySelector('.hero__stats')
        if (stats) {
          gsap.to(stats, {
            y: -40,
            scrollTrigger: {
              trigger: '.hero',
              start: '70% top',
              end: 'bottom top',
              scrub: 1.5,
            }
          })
        }

        // ─── Floating icons — Enhanced parallax ───
        gsap.utils.toArray('.hero__float-icon').forEach((el, i) => {
          gsap.to(el, {
            y: -50 - i * 15,
            rotation: i * 5,
            scrollTrigger: {
              trigger: '.hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 2,
            }
          })
        })

        // ─── Mesh background blobs — Scroll parallax ───
        gsap.utils.toArray('.mesh-bg__blob').forEach((el, i) => {
          gsap.to(el, {
            y: -30 * (i + 1),
            scrollTrigger: {
              trigger: 'body',
              start: 'top top',
              end: 'bottom bottom',
              scrub: 3,
            }
          })
        })

      }) // end matchMedia

      // ─── Button ripple on click ───
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn')
        if (!btn) return
        const rect = btn.getBoundingClientRect()
        const ripple = document.createElement('span')
        ripple.className = 'btn-ripple'
        ripple.style.left = (e.clientX - rect.left) + 'px'
        ripple.style.top = (e.clientY - rect.top) + 'px'
        btn.appendChild(ripple)
        gsap.fromTo(ripple,
          { scale: 0, opacity: 0.6 },
          {
            scale: 4, opacity: 0,
            duration: 0.8, ease: 'power2.out',
            onComplete: () => ripple.remove()
          }
        )
      })

      // ─── Magnetic buttons ───
      document.querySelectorAll('.btn, .nav__cta').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect()
          const x = (e.clientX - r.left - r.width / 2) * 0.2
          const y = (e.clientY - r.top - r.height / 2) * 0.2
          gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' })
        })
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
        })
      })

      // ─── Social buttons magnetic ───
      document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect()
          const x = (e.clientX - r.left - r.width / 2) * 0.3
          const y = (e.clientY - r.top - r.height / 2) * 0.3
          gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' })
        })
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
        })
      })

    }, 500) // delay for React mount

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])
}
