import { useEffect, useState } from 'react'
import { motion, useIsPresent, useReducedMotion } from 'framer-motion'
import { email, navLinks, resume, socials } from '../links'
import { lenis } from '../lenis'
import { projects } from '../projects'
import Divider from './Divider'
import Split from './Split'

const currentSection = () =>
  navLinks.filter(({ href }) => document.querySelector(href)?.getBoundingClientRect().top <= window.innerHeight / 2).at(-1)?.href

const curtain = { duration: 0.9, ease: [0.76, 0, 0.24, 1] }

const Menu = ({ onClose }) => {
  const reduced = useReducedMotion()
  const present = useIsPresent()
  const [current] = useState(currentSection)
  const [tapped, setTapped] = useState(null)

  useEffect(() => {
    if (!present) return
    const root = document.documentElement
    const page = document.querySelectorAll('main, footer')
    root.style.overflow = 'hidden'
    lenis.stop()
    page.forEach((el) => { el.inert = true })
    return () => {
      root.style.overflow = ''
      lenis.start()
      page.forEach((el) => { el.inert = false })
    }
  }, [present])

  useEffect(() => {
    if (!tapped) return
    // Let the tap effect play, then move the page while the panel still covers it
    const timer = setTimeout(() => {
      const target = document.querySelector(tapped)
      document.documentElement.style.overflow = ''
      target.closest('main, footer').inert = false
      target.tabIndex = -1
      target.focus({ preventScroll: true })
      lenis.start()
      lenis.scrollTo(target, { immediate: true, force: true })
      history.pushState(null, '', tapped)
      onClose()
    }, reduced ? 0 : 380)
    return () => clearTimeout(timer)
  }, [tapped, reduced, onClose])

  return (
    <motion.div
      id="menu"
      initial={{ y: '-100%' }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={curtain}
      className="fixed inset-0 z-40 overflow-hidden border-b border-line bg-[#0f0f0f] lg:hidden"
    >
      <motion.div
        initial={{ y: '65%' }}
        animate={{ y: 0 }}
        exit={{ y: '65%' }}
        transition={curtain}
        data-lenis-prevent
        className="flex h-full flex-col overflow-y-auto overscroll-contain pb-8 pt-24"
      >
        <nav aria-label="Menu" className="thin my-auto flex flex-col items-start gap-[min(1.6rem,2.6svh)] px-6 py-6 text-[min(12vw,9svh,5.5rem)] uppercase leading-none text-white">
          {navLinks.map(({ label, href }, i) => (
            <a
              key={label}
              href={href}
              onClick={(e) => { e.preventDefault(); setTapped(href) }}
              aria-current={current === href ? 'true' : undefined}
              className={`link ${tapped === href ? 'tapped' : ''}`}
            >
              <Split text={label} effect="chars" each={0.05} delay={0.4 + i * 0.09} />
              {href === '#work' && <motion.sup initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.4 }} aria-hidden="true" className="absolute -right-6 top-0 font-sans text-xs font-medium leading-none">{String(projects.length).padStart(2, '0')}</motion.sup>}
            </a>
          ))}
        </nav>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.7 }}>
          <Divider />
          <div className="flex flex-col gap-6 px-6 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <a href={`mailto:${email}`} className="link self-start text-white sm:self-auto"><span>{email}</span></a>
            <ul className="flex flex-wrap justify-between gap-x-3 gap-y-3 text-sm min-[360px]:gap-x-6 min-[360px]:text-base text-neutral-300">
              {[...socials, { label: 'Resume', href: resume }].map(({ label, href }) => (
                <li key={label}><a href={href} target="_blank" rel="noreferrer" className="link"><span>{label}</span></a></li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default Menu
