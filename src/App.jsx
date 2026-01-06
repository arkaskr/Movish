import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ValuePropositions } from "./components/ValuePropositions";
import { ProcessTimeline } from "./components/ProcessTimeline";
import { CorePillars } from "./components/CorePillars";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

/* ---------------- CUSTOM CURSOR ---------------- */

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (target && target.closest("a, button, input, textarea")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Outer cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 bg-lime-500/20 border border-lime-500/50 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 2 : 1,
        }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 200,
          restDelta: 0.001,
        }}
      />

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-lime-400 rounded-full pointer-events-none z-[9999] hidden lg:block"
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 400 }}
      />
    </>
  );
};

/* ---------------- APP ---------------- */

const App = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-[#020617] text-slate-50 selection:bg-lime-500/30 selection:text-lime-200">
      <CustomCursor />

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-lime-500 origin-left z-[100]"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {isLoaded && (
          <>
            <Navbar />

            <main>
              <section id="home">
                <Hero />
              </section>

              <section
                id="what-we-do"
                className="relative bg-slate-900/20 py-32 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <ValuePropositions />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </section>

              <section id="how-we-work" className="bg-[#020617] py-32">
                <ProcessTimeline />
              </section>

              <section className="bg-slate-900/30 py-32 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lime-500/5 blur-[160px] rounded-full pointer-events-none" />
                <CorePillars />
              </section>

              <section id="lets-talk" className="bg-[#020617] py-32">
                <ContactSection />
              </section>
            </main>

            <Footer />
          </>
        )}
      </AnimatePresence>

      {/* Dynamic background blobs */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-lime-900/10 blur-[120px] rounded-full" />
      </div>
    </div>
  );
};

export default App;
