import { projects } from "../projects";
import Arrow from "./Arrow";
import GridImage from "./GridImage";
import Magnet from "./Magnet";
import Reveal from "./Reveal";
import Split from "./Split";

const Project = ({ id, title, summary, role, year, did, tech, image, alt, live, app, github }) => {
  const links = [
    ["Visit site", live],
    ["Open app", app],
    ["Source code", github],
  ].filter(([, href]) => href);

  return (
    <article id={id} className="scroll-mt-28">
      <a href={links[0][1]} target="_blank" rel="noreferrer" aria-label={`${title}: ${links[0][0].toLowerCase()}`} className="block">
        <GridImage src={image} alt={alt} width={1920} height={1010} loading="lazy" className="rounded-[10px] bg-neutral-900" />
        <div className="label mt-3 flex justify-between gap-6 text-neutral-400">
          <Split text={role} effect="chars" />
          <Split text={year} effect="chars" className="shrink-0" />
        </div>
        <Reveal className="mt-4 flex items-center justify-between gap-6 border-b border-line pb-4 text-[1.9rem] leading-tight text-white">
          <Magnet><h3><Split text={title} /></h3></Magnet>
          <Magnet><Arrow /></Magnet>
        </Reveal>
      </a>

      <Reveal className="pt-5 leading-relaxed text-neutral-300">
        <p className="text-lg leading-snug text-white">{summary}</p>
        <p className="mt-4 max-w-[38rem]">{did}</p>
        <p className="mt-4 max-w-[38rem] text-neutral-400">{tech.join(", ")}</p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {links.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="link text-white"><Split text={label} /></a>
          ))}
        </div>
      </Reveal>
    </article>
  );
};

const Work = () => {
  const [first, second, third, fourth] = projects;

  return (
    <section id="work" className="section">
      <div className="container-page">
        <div className="grid items-start gap-y-20 lg:grid-cols-[7fr_5fr] lg:gap-x-[8%]">
          <div>
            <h2 className="section-title mb-14 lg:mb-16 lg:ml-[14%]">
              <span className="thin block"><Split text="Selected" effect="chars" /></span>
              <span className="tuck block"><Split text="work" effect="chars" /></span>
            </h2>
            <Project {...first} />
          </div>
          <Project {...second} />
        </div>
        <div className="mt-20 grid items-start gap-y-20 lg:grid-cols-[5fr_7fr] lg:gap-x-[8%]">
          <div className="lg:mt-60"><Project {...third} /></div>
          <Project {...fourth} />
        </div>
        <p className="mt-20 text-lg text-neutral-400">
          More projects are on <a href="https://github.com/WebDevNarayan" target="_blank" rel="noreferrer" className="link text-white"><span>my GitHub</span></a>
        </p>
      </div>
    </section>
  );
};

export default Work;
