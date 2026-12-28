import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { lenis } from "./lenis";
import { Ready } from "./useShown";
import Navbar from "./components/Navbar";
import LoadingPreloader from "./components/LoadingPreloader";
import AboutMe from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Divider from "./components/Divider";
import Work from "./components/Work.jsx";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";

function App() {
  const [loaded, setLoaded] = useState(false);
  const [preloading, setPreloading] = useState(true);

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
    <Ready.Provider value={loaded}>
    <MotionConfig reducedMotion="user">
      <div className={`overflow-x-clip font-sans ${loaded ? "" : "invisible"}`}>
        <a href="#main" className="sr-only z-[60] rounded bg-neutral-100 px-5 py-3 text-neutral-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <HeroSection />
          <Divider />
          <AboutMe />
          <Divider />
          <Work />
          <Divider />
          <Experience />
        </main>
        <Footer />
      </div>
      {preloading && <LoadingPreloader onReveal={() => setLoaded(true)} onDone={() => setPreloading(false)} />}
    </MotionConfig>
    </Ready.Provider>
  );
}

export default App;
