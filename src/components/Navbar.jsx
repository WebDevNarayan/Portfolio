import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { navLinks, resume } from '../links'
import { lenis } from '../lenis'
import { projects } from '../projects'
import Logo from './Logo'
import Magnet from './Magnet'
import Split from './Split'

const toTop = (e) => {
  e.preventDefault()
  history.replaceState(null, '', location.pathname + location.search)
  lenis.scrollTo(0, { immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches })
}

const Navbar = () => {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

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
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 text-white mix-blend-difference transition-transform duration-300 [&:has(:focus-visible)]:translate-y-0 ${hidden ? '-translate-y-full' : ''}`}>
        <div className="mx-auto grid max-w-[97.5rem] grid-cols-[1fr_auto_1fr] items-center px-6 py-5 lg:px-[2.8rem] lg:py-7">
          <a href="#top" onClick={toTop} className="link thin justify-self-start text-xs uppercase min-[360px]:text-[0.95rem] lg:text-[1.1rem]">
            <span className="!inline-flex items-center gap-2"><span aria-hidden="true" className="hidden h-px w-8 bg-current sm:block" /><Split text="Narayan Dura" effect="chars" /></span>
          </a>

          <Magnet>
            <a href="#top" onClick={toTop} aria-label="Back to top" className="block"><Logo className="h-9 w-auto lg:h-10" /></a>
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

          <button type="button" className="-mr-3 justify-self-end p-3 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <FaBars className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-[#0f0f0f]"
          >
            <div className="container-page">
              <div className="flex h-16 items-center justify-end">
                <button type="button" autoFocus className="-mr-3 p-3 text-neutral-100" onClick={() => setOpen(false)} aria-label="Close menu">
                  <FaTimes className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label="Mobile" className="mt-8 flex flex-col gap-6 text-4xl font-medium uppercase tracking-[-0.02em] text-neutral-100">
                {navLinks.map(({ label, href }) => (
                  <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
                ))}
                <a href={resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume</a>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
