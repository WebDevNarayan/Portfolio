import Reveal from "./Reveal";
import Split from "./Split";

const experiences = [
  {
    year: "Feb 2024",
    duration: "Present",
    company: "Asarfi Technologies Pvt. Ltd.",
    role: "Frontend Engineer",
    description: [
      "Build and maintain production features across Angular, React and Next.js applications, including financial/internal platforms and Crewingo, an HR/payroll product for Arabic-speaking markets.",
      "Turn business requirements into frontend workflows: reusable components, forms and validation, loading and error states, and REST API integration.",
      "Implement Arabic localisation and RTL interfaces, and work through complex HR/payroll workflows.",
      "Work closely with Java/Spring Boot developers, investigating frontend and cross-stack defects, including production issues.",
      "Take part in code reviews and Agile delivery, and support testing and release/deployment.",
    ],
    projects: [
      "Bank Settlements Dashboard",
      "PaymentsLake Dashboard",
      "Simulator UI",
      "Crewingo (HR/Payroll)",
    ],
    tech: [
      "Angular",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "REST APIs",
      "Spring Boot",
    ],
  },
  {
    year: "2022",
    duration: "3 Months",
    company: "Nep Tech Pal Ltd.",
    role: "Frontend Developer",
    description:
      "Worked in a cross-functional team with designers and backend developers to deliver production web applications, including a Loksewa platform.",
    projects: ["Nep Tech Pal", "Loksewa Platform"],
    tech: ["React", "JavaScript", "Styled Components", "Figma"],
  },
  {
    year: "2022",
    duration: "3 Months",
    company: "Rangin Technology",
    role: "Frontend Intern",
    description:
      "Worked on a production e-commerce application, gaining early professional experience with React and JavaScript.",
    projects: ["Duk@an E-Commerce"],
    tech: ["React", "Styled Components", "JavaScript"],
  },
];

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-page">
      <h2 className="section-title">
        <span className="thin block"><Split text="Experience" effect="chars" /></span>
        <span className="tuck block"><Split text="and education" effect="chars" /></span>
      </h2>

      <div className="mt-12 lg:mt-16">
        {experiences.map(({ year, duration, company, role, description, projects, tech }) => (
          <Reveal key={company} className="grid gap-4 border-t border-line py-10 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-14">
            <p className="label text-neutral-400 lg:pt-3">
              <Split effect="chars" text={duration === "Present" ? `${year} to present` : `${year}, ${duration.toLowerCase()}`} />
            </p>
            <div className="max-w-3xl">
              <h3 className="text-3xl tracking-[-0.02em] text-neutral-100"><Split text={role} /></h3>
              <p className="mt-1 text-lg text-neutral-300">{company}</p>

              {Array.isArray(description) ? (
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-neutral-300 marker:text-neutral-600">
                  {description.map((point) => <li key={point}>{point}</li>)}
                </ul>
              ) : (
                <p className="mt-5 leading-relaxed text-neutral-300">{description}</p>
              )}

              <dl className="mt-6 space-y-2 leading-relaxed text-neutral-400">
                <div>
                  <dt className="inline font-medium text-neutral-200">Projects: </dt>
                  <dd className="inline">{projects.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-neutral-200">Tools: </dt>
                  <dd className="inline">{tech.join(", ")}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        ))}
        <Reveal className="grid gap-4 border-t border-line py-10 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-14">
          <p className="label text-neutral-400 lg:pt-3"><Split effect="chars" text="2021 to 2023" /></p>
          <div>
            <h3 className="text-3xl tracking-[-0.02em] text-neutral-100"><Split text="Bachelor of Information Technology" /></h3>
            <p className="mt-1 text-lg text-neutral-300">London Metropolitan University, at Informatics College Pokhara</p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Experience;
