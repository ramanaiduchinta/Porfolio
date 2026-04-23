import { useState, useEffect } from 'react'
import './ScrollProgress.css'

function ScrollProgress() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const top = document.documentElement.scrollTop
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setWidth(total > 0 ? (top / total) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="scroll-progress-wrap">
      <div className="scroll-progress-bar" style={{ width: `${width}%` }} />
    </div>
  )
}

export default ScrollProgress
