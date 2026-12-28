import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import GridImage from './GridImage'
import Magnet from './Magnet'
import Reveal from './Reveal'
import Split from './Split'
import { email, resume } from '../links'

const facts = [
  { label: 'Now', text: 'Asarfi Technologies' },
  { label: 'Building', text: 'SME Business OS', href: 'https://www.smebos.co/' },
  { label: 'Based in', text: 'Pokhara, Nepal' },
]

const Triangle = ({ show }) => (
  <svg viewBox="0 0 8 6" aria-hidden="true" className={`mb-[0.17em] h-[0.09em] min-h-[5px] w-auto shrink-0 fill-current transition-opacity duration-1000 ${show ? 'opacity-100' : 'opacity-0'}`}>
    <path d="m4 0 3.46 6H.54z" />
  </svg>
)

const HeroSection = () => {
  const [roleDone, setRoleDone] = useState(false)
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '18%'])
  const portraitOpacity = useTransform(scrollYProgress, [0.25, 0.95], [1, 0.1])
  const textY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '-22%'])

  return (
    <section ref={ref} className="container-page flex min-h-[100svh] flex-col gap-10 pb-10 pt-24 lg:pb-9 lg:pt-28">
      <div className="grid flex-1 content-center items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-0">
        <motion.div style={{ y: portraitY, opacity: portraitOpacity }} className="lg:order-2">
          <GridImage
            src="./images/portrait.jpg"
            alt="Black and white portrait of Narayan Dura"
            width={864}
            height={960}
            amount={0.6}
            fetchpriority="high"
            className="mx-auto w-full max-w-[16rem] sm:max-w-[21rem] lg:w-[min(29rem,28vw,62svh)] lg:max-w-none"
          />
        </motion.div>

        <motion.div style={{ y: textY }} className="relative z-10">
          <h1 className="text-[clamp(1.25rem,7.2vw,3.25rem)] font-medium uppercase leading-none tracking-[-0.025em] text-white lg:text-[clamp(3.6rem,5.97vw,5.375rem)]">
            <span className="thin block"><Split text="Narayan Dura" effect="chars" /></span>
            <span className="tuck ml-[0.7em] flex w-fit items-end gap-[0.1em] whitespace-nowrap">
              <Triangle show={roleDone || reduced} />
              <Split text="Frontend Engineer" effect="chars" onDone={() => setRoleDone(true)} />
              <Triangle show={roleDone || reduced} />
            </span>
          </h1>
          <p className="mt-8 max-w-[33.5rem] indent-12 text-[0.95rem] uppercase leading-[1.45] text-neutral-400 sm:text-justify lg:ml-[4.2vw] lg:mt-10 xl:ml-[3.75rem]">
            <Split each={0.02} text="I design and build web apps for" />{' '}
            <Split each={0.02} className="text-white" text="HR, payroll and finance" />
            <Split each={0.02} text=", from the first screen to the live site. I work in React, Next.js, Angular and TypeScript." />
          </p>
          <Reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 sm:gap-x-9 lg:ml-[4.2vw] lg:mt-10 xl:ml-[3.75rem]">
            <Magnet><a href="#work" className="button">See my work</a></Magnet>
            <a href={`mailto:${email}`} className="link text-white"><Split text="Email me" /></a>
            <a href={resume} target="_blank" rel="noreferrer" className="link text-white"><Split text="Resume" /></a>
          </Reveal>
        </motion.div>
      </div>

      <dl className="grid gap-4 sm:grid-cols-3 sm:gap-8">
        {facts.map(({ label, text, href }) => (
          <div key={label} className="flex items-baseline justify-between gap-6 sm:block">
            <dt className="label text-neutral-400"><Split text={`${label} ►`} effect="chars" /></dt>
            <dd className="text-right text-white sm:mt-1.5 sm:text-left">
              {href ? <a href={href} target="_blank" rel="noreferrer" className="link"><Split text={text} /></a> : <Split text={text} />}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default HeroSection
