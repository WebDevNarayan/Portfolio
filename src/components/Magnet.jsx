import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const MAX = 12
const clamp = gsap.utils.clamp(-MAX, MAX)

// Leans towards the mouse while it is within the element's own width
const Magnet = ({ children, className = '' }) => {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const el = ref.current
    const mouse = { x: -9999, y: -9999 }
    const now = { x: 0, y: 0 }
    let running = false

    const tick = (time, delta) => {
      const box = el.getBoundingClientRect()
      const dx = mouse.x - (box.left - now.x + box.width / 2)
      const dy = mouse.y - (box.top - now.y + box.height / 2)
      const near = Math.hypot(dx, dy) < box.width
      const to = near ? { x: clamp(dx * 0.3), y: clamp(dy * 0.3) } : { x: 0, y: 0 }
      const step = 1 - Math.pow(0.9, delta / 16.67)
      now.x += (to.x - now.x) * step
      now.y += (to.y - now.y) * step
      if (Math.abs(to.x - now.x) + Math.abs(to.y - now.y) < 0.05) {
        now.x = to.x
        now.y = to.y
        gsap.ticker.remove(tick)
        running = false
      }
      el.style.transform = now.x || now.y ? `translate3d(${now.x}px, ${now.y}px, 0)` : ''
    }
    const wake = () => {
      if (running) return
      running = true
      gsap.ticker.add(tick)
    }
    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      wake()
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('scroll', wake, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', wake)
      gsap.ticker.remove(tick)
    }
  }, [])

  return <span ref={ref} className={`inline-block will-change-transform ${className}`}>{children}</span>
}

export default Magnet
