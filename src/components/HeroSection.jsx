import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Lines from './Lines'
import TypedRole from './TypedRole'
import { email, resume } from '../links'

const HeroSection = ({ loaded }) => {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '18%'])
  const portraitOpacity = useTransform(scrollYProgress, [0.25, 0.95], [1, 0.1])
  const textY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '-22%'])

  return (
    <section ref={ref} className="container-page grid min-h-[100svh] content-center items-center gap-6 pb-14 pt-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-4 lg:pb-8">
      <motion.div style={{ y: portraitY, opacity: portraitOpacity }} className="lg:order-2">
        <motion.img
          src="./images/portrait.jpg"
          alt="Black and white portrait of Narayan Dura"
          width="864"
          height="960"
          fetchpriority="high"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={loaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[17rem] sm:max-w-[22rem] lg:max-w-[min(36rem,76svh)]"
        />
      </motion.div>

      <motion.div style={{ y: textY }}>
        <Lines
          as="h1"
          play={loaded}
          className="text-[clamp(2rem,4.7vw,4.75rem)] font-medium leading-[1.12] tracking-[-0.04em] text-neutral-100"
          lines={[
            'Hi, I’m Narayan Dura',
            <span key="role" className="text-neutral-500"><TypedRole start={loaded} /></span>,
          ]}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className="mt-7 max-w-[34rem] text-pretty text-lg leading-relaxed text-neutral-300 lg:mt-9 lg:text-xl lg:leading-relaxed">
            I design and build web apps for HR, payroll and finance, using React, Next.js, Angular and TypeScript. Based in Pokhara, Nepal.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
            <a href="#work" className="button">See my work</a>
            <a href={`mailto:${email}`} className="text-link">Email me</a>
            <a href={resume} target="_blank" rel="noreferrer" className="text-link">Resume</a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
