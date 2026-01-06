import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    title: "Diagnose",
    subtitle: "48–72 hour rapid audit",
    duration: "3 Days",
    items: [
      "SOP audit",
      "Stock & shrinkage check",
      "Report audit",
      "Staff interviews",
    ],
    win: "Top 5 impact fixes",
    color: "bg-indigo-500",
  },
  {
    title: "Design",
    subtitle: "Experience & process blueprint",
    duration: "2 Weeks",
    items: ["Guest journey mapping", "Menu engineering", "Service flow design"],
    win: "Complete system design",
    color: "bg-fuchsia-500",
  },
  {
    title: "Systemize",
    subtitle: "SOPs & training modules",
    duration: "3 Weeks",
    items: [
      "Role-specific playbooks",
      "30-60-90 training cycles",
      "Quality checklists",
    ],
    win: "Repeatable standards",
    color: "bg-purple-500",
  },
  {
    title: "Deploy",
    subtitle: "Launch & team activation",
    duration: "3 Weeks",
    items: [
      "Live training sessions",
      "On-floor coaching",
      "Real-time adjustments",
    ],
    win: "Immediate impact",
    color: "bg-lime-500",
  },
  {
    title: "Measure",
    subtitle: "KPI tracking & optimization",
    duration: "Ongoing",
    items: [
      "Dashboard setup",
      "Weekly reviews",
      "Continuous improvement",
    ],
    win: "Predictable growth",
    color: "bg-teal-500",
  },
];

export const ProcessTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="container mx-auto px-6">
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          How Movish Works
        </h2>
        <p className="text-slate-500 uppercase tracking-widest text-sm font-semibold">
          From Audit to Impact
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Step Navigation */}
        <div className="w-full lg:w-1/3 flex lg:flex-col space-x-4 lg:space-x-0 lg:space-y-4 overflow-x-auto pb-6 lg:pb-0 scrollbar-hide">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`flex-shrink-0 text-left px-8 py-6 rounded-2xl transition-all duration-300 border ${
                activeStep === idx
                  ? "bg-white/5 border-lime-500 shadow-[0_0_20px_rgba(132,204,22,0.1)]"
                  : "border-transparent hover:bg-white/5"
              }`}
            >
              <div className="flex items-center space-x-4">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    activeStep === idx
                      ? "bg-lime-500 text-slate-900"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {idx + 1}
                </span>
                <div>
                  <h4
                    className={`font-bold tracking-tight ${
                      activeStep === idx
                        ? "text-white"
                        : "text-slate-500"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <span className="text-[10px] uppercase tracking-widest text-slate-600 font-bold">
                    {step.duration}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Step Details */}
        <div className="w-full lg:w-2/3 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-slate-900 border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <div
                className={`absolute top-0 right-0 w-32 h-32 blur-[80px] -z-10 ${steps[activeStep].color}/20`}
              />

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">
                    {steps[activeStep].title}
                  </h3>
                  <p className="text-lime-400 font-medium">
                    {steps[activeStep].subtitle}
                  </p>
                </div>

                <div className="px-6 py-3 bg-slate-800 rounded-full border border-white/5 inline-block self-start md:self-center">
                  <span className="text-sm font-bold text-slate-400">
                    DURATION:{" "}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {steps[activeStep].duration}
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 mb-6">
                    Execution Path
                  </h4>
                  <ul className="space-y-5">
                    {steps[activeStep].items.map((item, i) => (
                      <li key={i} className="flex items-center text-slate-300">
                        <svg
                          className="w-5 h-5 mr-3 text-lime-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-800/50 p-8 rounded-2xl border border-white/5">
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-lime-500/80 mb-4">
                    Quick Win Outcome
                  </h4>
                  <p className="text-2xl font-bold text-white leading-tight mb-2">
                    {steps[activeStep].win}
                  </p>
                  <p className="text-sm text-slate-500">
                    Immediate value delivered within the{" "}
                    {steps[activeStep].duration.toLowerCase()} cycle.
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
