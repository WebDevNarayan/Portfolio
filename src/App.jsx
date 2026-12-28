import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { MotionConfig } from "framer-motion";
import { lenis } from "./lenis";
import Navbar from "./components/Navbar";
import LoadingPreloader from "./components/LoadingPreloader";
import AboutMe from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Work from "./components/Work.jsx";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";

// Matches the delay and fade in LoadingPreloader
const PRELOAD_SECONDS = 5;

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const finish = gsap.delayedCall(PRELOAD_SECONDS, () => setLoaded(true));
    return () => finish.kill();
  }, []);

  useEffect(() => {
    if (loaded) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis.stop();
    return () => {
      root.style.overflow = "";
      lenis.start();
    };
  }, [loaded]);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`overflow-x-clip font-sans transition-opacity duration-700 ${loaded ? "opacity-100" : "invisible opacity-0"}`}>
        <a href="#main" className="sr-only z-[60] rounded bg-neutral-100 px-5 py-3 text-neutral-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <HeroSection loaded={loaded} />
          <AboutMe />
          <Work />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
      {!loaded && (
        <div className="fixed inset-0 z-[70] font-sans">
          <LoadingPreloader />
        </div>
      )}
    </MotionConfig>
  );
}

export default App;
