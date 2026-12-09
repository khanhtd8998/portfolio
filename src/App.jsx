import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Header from "./components/Header";
import Introduction from "./components/Introduction";
import Project from "./components/Project";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import TerminalBackground from "./components/TerminalBackground";
import Footer from "./components/Footer";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SelectLanguage } from "./components/ui/component/SelectLanguage";
import { ScrollToTop } from "./components/ui/component/ScrollToTop";
import { RainbowButton } from "./components/ui/rainbow-button";
import { Play } from "lucide-react";

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isIntroDone, setIsIntroDone] = useState(() => {
    return localStorage.getItem("hasSeenIntro") === "true";
  });

  const experienceRef = useRef(null);

  useEffect(() => {
    if (!isIntroDone) return;

    const handleScroll = () => {
      if (experienceRef.current) {
        const rect = experienceRef.current.getBoundingClientRect();
        setShowScrollTop(rect.top <= window.innerHeight * 0.85);
      } else {
        setShowScrollTop(window.scrollY > 400);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isIntroDone]);

  const handleIntroEnd = () => {
    setIsIntroDone(true);
    localStorage.setItem("hasSeenIntro", "true");
  };

  return (
    <>
      <div className="min-h-screen w-full bg-white dark:bg-black relative overflow-x-clip">
        <div
          className="
    absolute inset-0 z-0
    bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#f3f4f6_2px,#f3f4f6_4px)]
    dark:bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#1f2937_2px,#1f2937_4px)]
  "
        />
        <AnimatePresence>
          {!isIntroDone && <TerminalBackground onComplete={handleIntroEnd} />}
        </AnimatePresence>

        {isIntroDone && (
          <>
            <div className="relative z-10 p-6 md:p-10">
              <Header />

              <section id="home">
                <Introduction />
              </section>

              <section id="about">
                <AboutMe />
              </section>

              <section id="experience" ref={experienceRef}>
                <Experience />
              </section>

              <section id="project">
                <Project />
              </section>

              <section id="skill">
                <Skills />
              </section>

              <section id="contact">
                <Contact />
              </section>
            </div>
            <Footer />
            <AnimatePresence>
              {showScrollTop && <ScrollToTop />}
            </AnimatePresence>
            <div className="size-10 hidden md:flex items-center justify-center fixed bottom-30 right-4 z-50 bg-white/95 dark:bg-black backdrop-blur-md dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-lg shadow-[var(--shadow-glow)] rounded-full">
              <SelectLanguage />
            </div>
            <div className="size-10 hidden md:flex items-center justify-center fixed bottom-18 right-4 z-50 bg-white/95 dark:bg-black backdrop-blur-md dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-lg shadow-[var(--shadow-glow)] rounded-full">
              <AnimatedThemeToggler />
            </div>
            <div className="size-10 hidden md:flex items-center justify-center fixed bottom-6 right-4 z-50 bg-white/95 dark:bg-black backdrop-blur-md dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] hover:shadow-lg shadow-[var(--shadow-glow)] rounded-full">
              <RainbowButton asChild className="size-10 rounded-full" variant="outline">
                <a
                  href="https://game.miss.io.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Play game"
                >
                  <Play />
                </a>
              </RainbowButton>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default App;
