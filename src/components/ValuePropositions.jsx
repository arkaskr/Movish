import React from "react";
import { motion } from "framer-motion";

const ValueCard = ({
  number,
  title,
  description,
  bullets,
  delay,
  image,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col lg:flex-row gap-8 p-8 md:p-12 rounded-[3rem] bg-slate-900/40 border border-white/5 hover:border-lime-500/20 transition-all duration-700 hover:bg-slate-900/60 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute top-0 right-0 w-1/2 h-full -z-10 opacity-10 group-hover:opacity-20 transition-opacity grayscale group-hover:grayscale-0 duration-700">
        <img src={image} className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/80 to-slate-900" />
      </div>

      <div className="lg:w-1/2">
        {/* Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "60px" }}
          transition={{ duration: 1, delay: delay + 0.3 }}
          className="h-1 bg-lime-500 mb-8"
        />

        <div className="text-lime-500/40 font-black text-4xl mb-6 font-sans group-hover:text-lime-500 transition-colors">
          {number}
        </div>

        <h3 className="text-4xl md:text-5xl font-bold mb-8 text-white leading-tight">
          {title}
        </h3>

        <p className="text-xl text-slate-300 mb-10 leading-relaxed font-light">
          {description}
        </p>

        <ul className="space-y-6">
          {bullets.map((bullet, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.5 + idx * 0.1 }}
              className="flex items-start text-base text-slate-400 group-hover:text-slate-200 transition-colors"
            >
              <div className="mt-2.5 mr-4 shrink-0 w-2 h-2 rounded-full bg-lime-500 shadow-[0_0_10px_rgba(132,204,22,0.5)]" />
              {bullet}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export const ValuePropositions = () => {
  return (
    <div className="container mx-auto px-6">
      {/* Header */}
      <div className="text-center max-w-5xl mx-auto mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-bold mb-10 leading-[1.1] tracking-tighter">
            Owners Grow. Teams Shine. <br />
            <span className="text-lime-500 italic heading-serif">
              Guests Remember.
            </span>
          </h2>

          <div className="w-24 h-px bg-lime-500 mx-auto mb-10" />

          <p className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light italic heading-serif">
            "Movish designs brands that are financially sound, human-first, and
            guest-loved. Delivering clarity, systems, and experiences that make
            hospitality thrive."
          </p>
        </motion.div>
      </div>

      {/* Cards */}
      <div className="grid gap-12">
        <ValueCard
          number="01"
          title="The Owner's Edge"
          image="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
          description="We design financially defensible concepts, build leak-proof systems, and create dashboards that matter."
          bullets={[
            "Owners gain clarity on every dollar with real-time financial reporting",
            "Multiple revenue streams optimization for maximum scalability",
            "Leak-proof inventory systems that stop shrinkage in its tracks",
            "Confidence to scale without the typical operational burnout",
          ]}
          delay={0.1}
        />

        <ValueCard
          number="02"
          title="Empowered Teams"
          image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
          description="We simplify roles with clear SOPs, coach teams on the floor, and design recognition systems that stick."
          bullets={[
            "Crystal clear role playbooks that eliminate confusion on day one",
            "On-floor coaching and mentorship that builds high-performance culture",
            "Performance-based recognition systems that boost morale and pride",
            "Sustainable reduction in staff churn through professional growth paths",
          ]}
          delay={0.3}
        />
      </div>
    </div>
  );
};
