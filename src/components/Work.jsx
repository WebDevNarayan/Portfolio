import { useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Lines from "./Lines";
import Reveal from "./Reveal";

const projects = [
  {
    id: "sme-business-os",
    title: "SME Business OS",
    summary: "HR, attendance and payroll for small teams, in one system.",
    role: "Founder and full-stack developer, 2026 to present",
    did: "Designed, built and deployed the whole product on my own. Attendance and leave feed straight into payroll, requests pass through several levels of approval, and each company’s data is kept separate.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "PostgreSQL", "Prisma"],
    image: "./images/smebos-home.jpg",
    alt: "SME Business OS home page with a payroll run",
    aspect: "1280 / 804",
    live: "https://www.smebos.co/",
    app: "https://app.smebos.co/",
  },
  {
    id: "video-doctor-ai",
    title: "Video Doctor AI",
    summary: "Checks a YouTube video and suggests how to improve it.",
    role: "Developer",
    did: "Built a React app that takes a video’s details from the YouTube API and uses AI to suggest better titles, thumbnails, SEO and ways to keep people watching.",
    tech: ["React", "AI/LLM", "YouTube API", "Tailwind CSS"],
    image: "./images/video-doctor-ai.png",
    alt: "Video Doctor AI home page with a box to paste a YouTube link",
    aspect: "2604 / 1600",
    live: "https://yt-assistant.vercel.app/",
  },
  {
    id: "dukaan",
    title: "Duk@an",
    summary: "An online shop for clothes and shoes.",
    role: "Frontend intern at Rangin Technology, 2022",
    did: "Built frontend features in React, covering product browsing, the cart, sign-in and shopping pages that work on any screen size.",
    tech: ["React", "JavaScript", "REST API", "Styled Components"],
    image: "./images/dukaan.png",
    alt: "Duk@an shop with product categories and prices",
    aspect: "1920 / 905",
    github: "https://github.com/WebDevNarayan/dukaan",
  },
];

const Project = ({ id, title, summary, role, did, tech, image, alt, aspect, live, app, github }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-3%", "3%"]);
  const [width, height] = aspect.split(" / ");
  const links = [
    ["Visit site", live],
    ["Open app", app],
    ["Source code", github],
  ].filter(([, href]) => href);

  return (
    <article id={id} className="scroll-mt-28">
      <a
        ref={ref}
        href={links[0][1]}
        target="_blank"
        rel="noreferrer"
        aria-label={`${title}: ${links[0][0].toLowerCase()}`}
        className="group block overflow-hidden rounded-md bg-neutral-900"
        style={{ aspectRatio: aspect }}
      >
        <motion.div
          className="h-full"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ y, scale: reduced ? 1 : 1.06 }} className="h-full">
            <img
              src={image}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              className="h-full w-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </motion.div>
      </a>

      <Reveal className="mt-7 grid gap-6 lg:mt-9 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="text-3xl font-medium tracking-[-0.03em] text-neutral-100">{title}</h3>
          <p className="mt-2 text-lg leading-snug text-neutral-300">{summary}</p>
          <p className="mt-4 text-neutral-400">{role}</p>
        </div>
        <div className="leading-relaxed text-neutral-300">
          <p>{did}</p>
          <p className="mt-4 text-neutral-400">{tech.join(", ")}</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {links.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="text-link">{label}</a>
            ))}
          </div>
        </div>
      </Reveal>
    </article>
  );
};

const Work = () => {
  const list = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.6", "end 0.6"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(projects.length - 1, Math.floor(value * projects.length)));
  });

  return (
    <section id="work" className="section">
      <div className="container-page lg:grid lg:grid-cols-[17rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Lines lines={["Work"]} className="section-title" />
          <nav aria-label="Projects" className="mt-10 hidden flex-col items-start gap-3 text-xl lg:flex">
            {projects.map(({ id, title }, i) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={i === active ? "true" : undefined}
                className={`transition-[color,transform] duration-500 hover:text-neutral-100 ${i === active ? "translate-x-3 text-neutral-100" : "text-neutral-400"}`}
              >
                {title}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <div ref={list} className="mt-12 space-y-24 lg:mt-2 lg:space-y-40">
            {projects.map((project) => <Project key={project.id} {...project} />)}
          </div>
          <p className="mt-20 text-lg text-neutral-300">
            More projects are on{" "}
            <a href="https://github.com/WebDevNarayan" target="_blank" rel="noreferrer" className="text-link">my GitHub</a>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Work;
