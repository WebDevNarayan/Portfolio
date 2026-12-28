import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { flicker, longFlicker } from "../flicker";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const portraitReady = () => {
  const image = new Image();
  image.src = "./images/portrait.jpg";
  return image.decode().catch(() => {});
};

const LoadingPreloader = ({ onReveal, onDone }) => {
  const panel = useRef(null);
  const reduced = useReducedMotion();
  const callbacks = useRef({});
  useEffect(() => { callbacks.current = { onReveal, onDone }; });

  useEffect(() => {
    let cancelled = false;
    const ready = Promise.race([Promise.all([document.fonts.ready, portraitReady()]), wait(3500)]);
    const leave = () => {
      if (cancelled) return;
      timeline.to(panel.current, reduced ? {} : { yPercent: -100, duration: 3, ease: "power2.inOut" }, 0.3);
      timeline.to(panel.current, { opacity: 0, duration: 0.3 }, 0.7);
      timeline.call(() => callbacks.current.onReveal(), null, 0.7);
      timeline.call(() => callbacks.current.onDone(), null, 1.1);
      timeline.play();
    };

    // Read the panel's position now; doing it on exit restarts the line drawing
    gsap.set(panel.current, { yPercent: 0 });
    const timeline = gsap.timeline({ paused: true });
    const intro = gsap.timeline({ onComplete: () => ready.then(leave) });
    if (reduced) {
      gsap.set("[data-blink]", { opacity: 1 });
      intro.to({}, { duration: 1 });
    } else {
      intro
        .fromTo("[data-blink=logo]", { opacity: 0 }, { opacity: 1, duration: 2.2, ease: longFlicker }, 0.2)
        .fromTo("[data-blink=name]", { opacity: 0 }, { opacity: 1, duration: 1.2, ease: flicker }, 1.2)
        .to({}, { duration: 0.4 });
    }

    return () => {
      cancelled = true;
      intro.kill();
      timeline.kill();
    };
  }, [reduced]);

  return (
    <div ref={panel} role="status" aria-label="Loading" className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0f0f0f]">
      <div aria-hidden="true" className="flex flex-col items-center gap-1 text-white">
        <svg data-blink="logo" viewBox="0 0 512 512" className="loading-lines h-[150px] w-[150px] fill-none stroke-white stroke-[3] opacity-0">
          <path d="M415.44 512h-95.11L212.12 357.46v91.1L125.69 512H28V29.82L68.47 0h108.05l123.74 176.13V63.45L386.69 0h97.69v461.5zM38.77 35.27V496l72-52.88V194l215.5 307.64h84.79l52.35-38.17h-78.27L69 13zm82.54 466.61l80-58.78v-101l-79.76-114.4v220.94L49 501.89h72.34zM80.63 10.77l310.6 442.57h82.37V10.77h-79.75v317.56L170.91 10.77zM311 191.65l72 102.81V15.93l-72 53v122.72z" />
        </svg>
        <p data-blink="name" className="loading-name opacity-0">n.dura</p>
      </div>
    </div>
  );
};

export default LoadingPreloader;
