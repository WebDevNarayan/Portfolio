import Reveal from './Reveal'
import Split from './Split'

const skillGroups = [
  { category: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'Java', 'Spring Boot', 'REST APIs'] },
  { category: 'Data', items: ['PostgreSQL', 'MySQL', 'Prisma'] },
  { category: 'Engineering', items: ['Git', 'Docker', 'Integration Testing', 'API Integration', 'Debugging', 'Component Architecture'] },
  { category: 'Product and UI', items: ['Responsive Design', 'UI/UX', 'Arabic Localisation', 'RTL Interfaces', 'Role-Based Access Control', 'Multi-Tenant SaaS'] },
  { category: 'Creative', items: ['Three.js', 'React Three Fiber', 'GSAP', 'WebGL', 'Framer Motion'] },
]

const statement = 'I take messy business requirements and turn them into something simple to use, from the first design to the live site.'

const AboutMe = () => (
  <section id="about" className="section">
    <div className="container-page">
      <h2 className="label text-neutral-400"><Split text="About ►" effect="chars" /></h2>
      <p className="thin mt-8 max-w-[24em] text-pretty text-[clamp(1.5rem,3.3vw,3.2rem)] uppercase leading-[1.2] text-white lg:mt-10">
        <Split text={statement} />
      </p>

      <div className="mt-14 grid gap-6 text-lg leading-relaxed text-neutral-300 lg:mt-20 lg:grid-cols-2 lg:gap-16">
        <p>
          <Split each={0.02} text="I started in 2022, while studying for my IT degree, with an internship on an online shop and then a frontend role building an exam-preparation platform." />
        </p>
        <p>
          <Split each={0.02} text="Since 2024 I have worked at Asarfi Technologies on financial dashboards and Crewingo, an HR and payroll product for Arabic-speaking markets. Alongside that, I built my own product, SME Business OS." />
        </p>
      </div>

      <h3 className="label mt-20 text-neutral-400 lg:mt-28"><Split text="Skills ►" effect="chars" /></h3>
      <dl className="mt-6 lg:mt-8">
        {skillGroups.map(({ category, items }) => (
          <Reveal key={category} className="grid gap-1 border-t border-line py-5 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-6">
            <dt className="text-lg text-white"><Split text={category} /></dt>
            <dd className="text-lg text-neutral-400"><Split text={items.join(', ')} each={0.02} /></dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
)

export default AboutMe
