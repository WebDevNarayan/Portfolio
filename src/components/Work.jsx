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
    live: "https://www.smebos.co/",
    app: "https://app.smebos.co/",
  },
  {
    id: "kiwitradie",
    title: "KiwiTradie",
    summary: "Turns a tradie’s WhatsApp voice note into a Xero invoice.",
    role: "Full-stack developer, 2026, in development",
    did: "Building the web app, API and background worker. AI listens to the voice note and drafts the invoice, my own code works out the 15% GST to the cent, and nothing goes into Xero until the tradie taps Confirm.",
    tech: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Supabase", "Gemini", "WhatsApp API", "Xero API", "Stripe"],
    image: "./images/kiwitradie-home.jpg",
    alt: "KiwiTradie home page with a voice note turned into an invoice",
    live: "https://kiwi-tradie.vercel.app/",
  },
  {
    id: "retake",
    title: "Retake",
    summary: "Shows YouTube creators what’s holding a video back.",
    role: "Full-stack developer, 2026",
    did: "Built the React app and the API behind it. Paste a YouTube link and it scores the video, lists what to fix first, and uses AI to write new titles, an opening and a description.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "YouTube API", "Groq AI"],
    image: "./images/retake-home.jpg",
    alt: "Retake home page with a box for a YouTube link and an example score",
    live: "https://yt-assistant.vercel.app/",
  },
  {
    id: "dukaan",
    title: "Duk@an",
    summary: "An online shop for clothes and shoes.",
    role: "Frontend intern at Rangin Technology, 2022",
    did: "Built frontend features in React, covering product browsing, the cart, sign-in and shopping pages that work on any screen size.",
    tech: ["React", "JavaScript", "REST API", "Styled Components"],
    image: "./images/dukaan-home.jpg",
    alt: "Duk@an shop with product categories and prices",
    github: "https://github.com/WebDevNarayan/dukaan",
  },
];

const Project = ({ id, title, summary, role, did, tech, image, alt, live, app, github }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-4%", "0%"]);
  const links = [
    ["Visit site", live],
    ["Open app", app],
    ["Source code", github],
  ].filter(([, href]) => href);
  const Frame = links.length > 0 ? "a" : "div";

  return (
    <article id={id} className="scroll-mt-28">
      <Frame
        ref={ref}
        {...(links.length > 0 && {
          href: links[0][1],
          target: "_blank",
          rel: "noreferrer",
          "aria-label": `${title}: ${links[0][0].toLowerCase()}`,
        })}
        className="group block overflow-hidden rounded-md bg-neutral-900"
        style={{ aspectRatio: "1920 / 1010" }}
      >
        <motion.div
          className="h-full"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ y, scale: reduced ? 1 : 1.04, originY: 0 }} className="h-full">
            <img
              src={image}
              alt={alt}
              width={1920}
              height={1010}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </motion.div>
      </Frame>

      <Reveal className="mt-7 grid gap-6 lg:mt-9 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="text-3xl font-medium tracking-[-0.03em] text-neutral-100">{title}</h3>
          <p className="mt-2 text-lg leading-snug text-neutral-300">{summary}</p>
          <p className="mt-4 text-neutral-400">{role}</p>
        </div>
        <div className="leading-relaxed text-neutral-300">
          <p>{did}</p>
          <p className="mt-4 text-neutral-400">{tech.join(", ")}</p>
          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              {links.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="text-link">{label}</a>
              ))}
            </div>
          )}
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
