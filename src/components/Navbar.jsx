import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { navLinks, resume } from '../links'
import { lenis } from '../lenis'

const toTop = (e) => {
  e.preventDefault()
  history.replaceState(null, '', location.pathname + location.search)
  lenis.scrollTo(0, { immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches })
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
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
      <header className={`fixed top-0 z-50 w-full border-b transition-colors ${scrolled ? 'border-neutral-800 bg-[#0f0f0f]' : 'border-transparent'}`}>
        <div className="container-page flex h-16 items-center justify-between">
          <a href="#top" onClick={toTop} className="font-medium text-neutral-100">Narayan Dura</a>

          <nav aria-label="Main" className="hidden items-center gap-8 text-neutral-400 md:flex">
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="transition-colors hover:text-neutral-100">{label}</a>
            ))}
            <a href={resume} target="_blank" rel="noreferrer" className="text-link">Resume</a>
          </nav>

          <button type="button" className="-mr-3 p-3 text-neutral-100 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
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
              <nav aria-label="Mobile" className="mt-8 flex flex-col gap-6 text-4xl font-medium tracking-[-0.03em] text-neutral-100">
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
