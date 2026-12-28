import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import Lines from './Lines'

const skillGroups = [
  { category: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'Java', 'Spring Boot', 'REST APIs'] },
  { category: 'Data', items: ['PostgreSQL', 'MySQL', 'Prisma'] },
  { category: 'Engineering', items: ['Git', 'Docker', 'Integration Testing', 'API Integration', 'Debugging', 'Component Architecture'] },
  { category: 'Product and UI', items: ['Responsive Design', 'UI/UX', 'Arabic Localisation', 'RTL Interfaces', 'Role-Based Access Control', 'Multi-Tenant SaaS'] },
  { category: 'Creative', items: ['Three.js', 'React Three Fiber', 'GSAP', 'WebGL', 'Framer Motion'] },
]

const statement = 'I take messy business requirements and turn them into something simple to use, from the first design to the live site.'

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

const Statement = () => {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = statement.split(' ')

  return (
    <p ref={ref} className="max-w-[19em] text-pretty text-[clamp(1.75rem,3.9vw,3.75rem)] font-medium leading-[1.18] tracking-[-0.035em] text-neutral-100">
      {reduced ? statement : words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>
      ))}
    </p>
  )
}

const AboutMe = () => (
  <section id="about" className="section">
    <div className="container-page">
      <h2 className="sr-only">About</h2>
      <Statement />

      <Reveal className="mt-16 grid gap-6 text-lg leading-relaxed text-neutral-300 lg:mt-24 lg:grid-cols-2 lg:gap-16">
        <p>
          I started in 2022, while studying for my IT degree, with an internship on an online shop and then a frontend role building an exam-preparation platform.
        </p>
        <p>
          Since 2024 I have worked at Asarfi Technologies on financial dashboards and Crewingo, an HR and payroll product for Arabic-speaking markets. Alongside that, I built my own product, SME Business OS.
        </p>
      </Reveal>

      <Lines as="h3" lines={['Skills']} className="mt-24 text-3xl font-medium tracking-[-0.03em] text-neutral-100 lg:mt-36 lg:text-4xl" />
      <dl className="mt-8 lg:mt-12">
        {skillGroups.map(({ category, items }) => (
          <Reveal key={category} className="grid gap-1 border-t border-neutral-800 py-5 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-6">
            <dt className="text-lg text-neutral-100">{category}</dt>
            <dd className="text-lg text-neutral-400">{items.join(', ')}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
)

export default AboutMe
