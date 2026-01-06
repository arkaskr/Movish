import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Hero = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);

  const words = "MOVISH".split("");

  return (
    <div
      ref={containerRef}
      className="relative h-[120vh] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544145945-f904253d0c71?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury Hospitality"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-[#020617]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-6 text-center mt-[-10vh]"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-block px-6 py-2 mb-10 text-xs font-black tracking-[0.4em] text-lime-400 uppercase border border-lime-400/20 bg-lime-400/5 rounded-full backdrop-blur-sm"
          >
            Since 2024 • Hospitality Evolution
          </motion.span>

          <div className="flex justify-center mb-8 overflow-hidden">
            {words.map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: 200, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2 + i * 0.08,
                  type: "spring",
                  damping: 15,
                  stiffness: 100,
                }}
                className="text-7xl md:text-[14rem] font-bold leading-none tracking-tighter inline-block text-white drop-shadow-2xl"
              >
                {char}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xl md:text-4xl text-slate-300 max-w-4xl mx-auto heading-serif mb-10 italic leading-snug"
          >
            Transforming Ideas, Experiences & the People Who Bring Them to Life
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto mb-16 font-light leading-relaxed tracking-wide"
          >
            By blending{" "}
            <span className="text-white font-medium">
              Design, Discipline, and Dignity
            </span>
            , we turn concepts into brands that scale with clarity and connect
            with people.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8"
          >
            <motion.a
              href="#what-we-do"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 40px rgba(132,204,22,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-lime-500 text-slate-950 font-black rounded-full transition-all tracking-widest text-sm"
            >
              START YOUR JOURNEY
            </motion.a>

            <motion.a
              href="#how-we-work"
              whileHover={{ x: 10 }}
              className="text-white font-bold group flex items-center tracking-widest text-sm"
            >
              SEE OUR PROCESS
              <div className="w-12 h-px bg-lime-500 ml-4 transform origin-left transition-transform group-hover:scale-x-150" />
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 left-0 right-0 flex flex-col items-center justify-center pointer-events-none z-20"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-black text-slate-400 mb-4 drop-shadow-sm">
          Scroll to Explore
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-lime-500 via-lime-500/50 to-transparent shadow-[0_0_15px_rgba(132,204,22,0.3)]" />
      </motion.div>
    </div>
  );
};
