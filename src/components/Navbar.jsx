import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { navLinks, resume } from '../links'
import { lenis } from '../lenis'
import { projects } from '../projects'
import Logo from './Logo'
import Magnet from './Magnet'
import Menu from './Menu'
import Split from './Split'

const toTop = () => {
  history.replaceState(null, '', location.pathname + location.search)
  lenis.scrollTo(0, { force: true, immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches })
}

const Navbar = () => {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const close = useCallback(() => setOpen(false), [])

  const goTop = (e) => {
    e.preventDefault()
    setOpen(false)
    toTop()
  }

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const now = window.scrollY
      if (now <= window.innerHeight / 2 || now < last) setHidden(false)
      else if (now > last) setHidden(true)
      last = now
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [open, close])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 text-white mix-blend-difference transition-transform duration-300 [&:has(:focus-visible)]:translate-y-0 ${hidden && !open ? '-translate-y-full' : ''}`}>
        <div className="mx-auto grid max-w-[97.5rem] grid-cols-[1fr_auto_1fr] items-center px-6 py-5 lg:px-[2.8rem] lg:py-7">
          <a href="#top" onClick={goTop} className="link thin justify-self-start text-xs uppercase min-[360px]:text-[0.95rem] lg:text-[1.1rem]">
            <span className="!inline-flex items-center gap-2"><span aria-hidden="true" className="hidden h-px w-8 bg-current sm:block" /><Split text="Narayan Dura" effect="chars" /></span>
          </a>

          <Magnet>
            <a href="#top" onClick={goTop} aria-label="Back to top" className="block"><Logo className="h-9 w-auto lg:h-10" /></a>
          </Magnet>

          <nav aria-label="Main" className="hidden items-center gap-6 justify-self-end text-[0.95rem] lg:flex xl:gap-11">
            {navLinks.map(({ label, href }, i) => (
              <a key={label} href={href} className="link">
                <Split text={label} delay={(i + 1) * 0.4} />
                {href === '#work' && <sup aria-hidden="true" className="absolute -right-3 -top-1 text-[0.55rem] font-medium leading-none">{String(projects.length).padStart(2, '0')}</sup>}
              </a>
            ))}
            <Magnet>
              <a href={resume} target="_blank" rel="noreferrer" className="button">Resume</a>
            </Magnet>
          </nav>

          <button
            ref={button}
            type="button"
            className="relative -mr-2.5 h-12 w-12 justify-self-end lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
          >
            <span className={`menu-line ${open ? 'rotate-45' : '-translate-y-1'}`} />
            <span className={`menu-line ${open ? '-rotate-45' : 'translate-y-1'}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>{open && <Menu key="menu" onClose={close} />}</AnimatePresence>
    </>
  )
}

export default Navbar
