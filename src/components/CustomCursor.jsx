import { useEffect, useRef } from 'react'
import './CustomCursor.css'

function CustomCursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const posRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })
  const hoveredRef = useRef(false)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    const onMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
    }

    // Smooth follow animation
    let raf
    const animate = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.12
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.12
      follower.style.left = posRef.current.x + 'px'
      follower.style.top = posRef.current.y + 'px'
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    // Hover detection for links, buttons, interactive elements
    const addHover = () => {
      cursor.classList.add('cursor--hover')
      follower.classList.add('follower--hover')
    }
    const removeHover = () => {
      cursor.classList.remove('cursor--hover')
      follower.classList.remove('follower--hover')
    }

    const onMouseDown = () => {
      cursor.classList.add('cursor--click')
      follower.classList.add('follower--click')
    }
    const onMouseUp = () => {
      cursor.classList.remove('cursor--click')
      follower.classList.remove('follower--click')
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)

    // Observe DOM for interactive elements
    const attachHoverListeners = () => {
      document.querySelectorAll('a, button, .card, .skill-card, .cert, .social-btn, .nav__item, .btn, .nav__cta, .nav__logo').forEach(el => {
        el.addEventListener('mouseenter', addHover)
        el.addEventListener('mouseleave', removeHover)
      })
    }

    // Initial + observe mutations  
    attachHoverListeners()
    const observer = new MutationObserver(attachHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    // Hide on touch devices
    const mediaQuery = window.matchMedia('(pointer: fine)')
    if (!mediaQuery.matches) {
      cursor.style.display = 'none'
      follower.style.display = 'none'
    }

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  )
}

export default CustomCursor
