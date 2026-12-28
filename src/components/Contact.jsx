import Lines from './Lines'
import Reveal from './Reveal'
import { email, resume, socials } from '../links'

const Contact = () => (
  <section id="contact" className="section">
    <div className="container-page">
      <Lines lines={['Let’s work together']} className="section-title" />
      <Reveal>
      <p className="mt-10 max-w-2xl text-lg leading-relaxed text-neutral-300">
        I’m open to frontend and full-stack roles. Email is the best way to reach me.
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-10 inline-block text-[clamp(1.45rem,5.2vw,3.75rem)] font-medium tracking-[-0.035em] text-neutral-100 underline decoration-neutral-600 decoration-2 underline-offset-8 transition-colors hover:decoration-neutral-100"
      >
        {email}
      </a>
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
        <a href={resume} target="_blank" rel="noreferrer" className="text-link">Resume</a>
        {socials.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="text-link">{label}</a>
        ))}
      </div>
      </Reveal>
    </div>
  </section>
)

export default Contact
