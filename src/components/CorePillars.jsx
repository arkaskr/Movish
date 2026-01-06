import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  TrendingUp,
  Users,
  Heart,
  Layers,
  BarChart,
} from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Control",
    description:
      "Stop revenue leaks with disciplined systems for inventory, reporting, and accountability.",
    num: "01",
    glow: "group-hover:shadow-[0_0_30px_rgba(79,70,229,0.3)]",
  },
  {
    icon: TrendingUp,
    title: "Margins",
    description:
      "Design concepts and pricing that protect profitability and scale with confidence.",
    num: "02",
    glow: "group-hover:shadow-[0_0_30px_rgba(132,204,22,0.3)]",
  },
  {
    icon: Users,
    title: "Teams",
    description:
      "Give employees clarity, growth paths, and recognition that builds pride and loyalty.",
    num: "03",
    glow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.3)]",
  },
  {
    icon: Heart,
    title: "Rituals",
    description:
      "Create repeatable guest moments that connect emotionally and keep them coming back.",
    num: "04",
    glow: "group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
  },
  {
    icon: Layers,
    title: "Operations",
    description:
      "SOPs, dashboards, and smart tools that cut noise and make work seamless.",
    num: "05",
    glow: "group-hover:shadow-[0_0_30px_rgba(14,165,233,0.3)]",
  },
  {
    icon: BarChart,
    title: "Growth",
    description:
      "Track progress with dashboards and experiments that turn vision into results.",
    num: "06",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
  },
];

export const CorePillars = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-24">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-lime-500 font-black tracking-[0.3em] uppercase text-xs mb-4 block"
        >
          Our Foundation
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-8"
        >
          The Six Pillars
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed"
        >
          Foundational elements that transform a struggling venue into a thriving
          hospitality icon, delivered through meticulous systems.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              delay: idx * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
              scale: 1.02,
              rotateX: -2,
              rotateY: 2,
            }}
            className={`group relative p-12 rounded-[3rem] bg-slate-900/50 border border-white/5 overflow-hidden transition-all duration-500 hover:bg-slate-900 hover:border-white/10 ${pillar.glow}`}
          >
            {/* Ambient Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-lime-500/5 blur-[80px] group-hover:bg-lime-500/10 transition-colors" />

            <div className="absolute top-0 right-0 p-10 text-6xl font-black text-white/[0.03] group-hover:text-lime-500/[0.05] transition-colors">
              {pillar.num}
            </div>

            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-20 h-20 bg-slate-950 rounded-[2rem] flex items-center justify-center mb-10 border border-white/5 shadow-2xl"
            >
              <pillar.icon className="w-10 h-10 text-lime-400" />
            </motion.div>

            <h3 className="text-3xl font-bold mb-6 text-white group-hover:translate-x-1 transition-transform">
              {pillar.title}
            </h3>

            <p className="text-slate-400 leading-relaxed text-base font-light">
              {pillar.description}
            </p>

            <div className="mt-10 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
              <span className="text-xs font-bold text-lime-500 tracking-widest uppercase flex items-center">
                Learn More
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
