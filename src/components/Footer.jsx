import { useEffect, useState } from 'react'
import { email, resume, socials } from '../links'
import Arrow from './Arrow'
import Logo from './Logo'
import Magnet from './Magnet'
import Reveal from './Reveal'
import Split from './Split'

const getTime = () =>
  new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kathmandu' })
    .format(new Date())
    .split(':')

const LocalTime = () => {
  const [[hours, rest], setTime] = useState(getTime)

  useEffect(() => {
    const timer = setInterval(() => setTime(getTime()), 5000)
    return () => clearInterval(timer)
  }, [])

  return <span className="text-white">{hours}<span className="blink">:</span>{rest}</span>
}

const Footer = () => (
  <footer id="contact" className="mx-auto mb-12 mt-5 w-[calc(100%-2.25rem)] max-w-[97.5rem] scroll-mt-28 rounded-[10px] border border-line px-6 pb-8 pt-10 text-neutral-400 sm:px-10 lg:w-[calc(100%-5.625rem)] lg:px-20 lg:pb-10 lg:pt-[5.4rem] xl:px-[8.25rem]">
    <div className="lg:flex lg:justify-between lg:gap-10">
      <div>
        <h2 className="max-w-[25rem] text-[2.1rem] leading-[1.06] text-white lg:text-[3.1rem]">
          <Split text="Let’s build something useful together" each={0.08} />
        </h2>
        <p className="label mt-6 lg:mt-9"><Split text="Based in Pokhara, Nepal — open to new roles" effect="chars" each={0.04} /></p>
      </div>

      <div className="mt-14 flex flex-col items-start gap-5 lg:mt-0 lg:items-end lg:self-end">
        <a href={`mailto:${email}`} className="link thin text-[1.25rem] uppercase min-[360px]:text-[1.6rem] text-white lg:text-[2.1rem]">
          <span><Arrow className="mr-3 inline-block align-middle lg:w-9" /><Split text="Send me an email" /></span>
        </a>
        <a href={`mailto:${email}`} className="link text-neutral-300"><Split text={email} /></a>
        <p className="flex items-center gap-3 leading-none">
          <span className="label leading-none"><Split text="Local time ►" effect="chars" /></span>
          <LocalTime />
        </p>
      </div>
    </div>

    <Reveal className="relative mt-14 flex flex-wrap items-center justify-between gap-y-8 border-t border-line pt-8 lg:mt-[5.6rem] lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <span className="order-2 text-white lg:order-none"><Magnet><Logo className="h-9 w-auto" /></Magnet></span>
      <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-3 text-[1.05rem] text-white sm:flex sm:justify-between lg:w-auto lg:gap-x-14">
        {[...socials, { label: 'Resume', href: resume }].map(({ label, href }) => (
          <li key={label}><a href={href} target="_blank" rel="noreferrer" className="link"><Split text={label} /></a></li>
        ))}
      </ul>
      <p className="order-3 text-right text-sm lg:order-none">© {new Date().getFullYear()} Narayan Dura</p>
    </Reveal>
  </footer>
)

export default Footer
