import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import Split from './Split'

const TimelineRow = ({ year, period, children }) => {
  const row = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: row, offset: ['start end', 'start 40%'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [50, 0])

  return (
    <div ref={row} className="border-t border-line py-10 lg:py-14">
      <motion.div style={{ y }}>
        <Reveal className="grid gap-5 lg:grid-cols-[1fr_2fr] lg:items-baseline lg:gap-16">
          <p>
            <span className="thin block text-[2rem] leading-none text-white lg:text-5xl"><Split effect="chars" text={year} /></span>
            <span className="label mt-2 block text-neutral-400"><Split effect="chars" text={period} /></span>
          </p>
          <div className="max-w-3xl">{children}</div>
        </Reveal>
      </motion.div>
    </div>
  )
}

export default TimelineRow
