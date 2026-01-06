import React, { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Send, ArrowRight } from "lucide-react";

export const ContactSection = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24">
        {/* Left Content */}
        <div className="lg:w-2/5">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-40"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-lime-500 font-black tracking-[0.4em] uppercase text-xs mb-6 block"
            >
              Get In Touch
            </motion.span>

            <h2 className="text-7xl md:text-9xl font-bold mb-12 leading-[0.85] tracking-tighter">
              Let's <br />
              <span className="italic heading-serif text-lime-500">Talk.</span>
            </h2>

            <p className="text-2xl text-slate-400 mb-16 max-w-sm leading-relaxed font-light italic heading-serif">
              Ready to redefine your hospitality standards? We respond within 24 hours.
            </p>

            <motion.div whileHover={{ scale: 1.02 }} className="space-y-12">
              <a
                href="https://www.instagram.com/movish.in/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center space-x-6 p-8 rounded-[2rem] bg-slate-900/50 border border-white/5 hover:border-lime-500/30 transition-all shadow-2xl"
              >
                <div className="w-16 h-16 bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                  <Instagram className="text-white w-8 h-8" />
                </div>

                <div>
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">
                    Follow Our Journey
                  </div>
                  <div className="text-white text-xl font-bold">@movish.in</div>
                </div>

                <ArrowRight className="w-6 h-6 text-slate-700 group-hover:text-lime-500 transition-colors ml-auto" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Form */}
        <div className="lg:w-3/5">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 bg-slate-900/40 p-10 md:p-16 rounded-[4rem] border border-white/5 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-lime-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="grid md:grid-cols-2 gap-8">
              <div className="group space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2 group-focus-within:text-lime-500 transition-colors">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full bg-slate-950 border border-white/5 rounded-2xl p-6 text-white focus:outline-none focus:border-lime-500/50 transition-all placeholder:text-slate-800"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                />
              </div>

              <div className="group space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2 group-focus-within:text-lime-500 transition-colors">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full bg-slate-950 border border-white/5 rounded-2xl p-6 text-white focus:outline-none focus:border-lime-500/50 transition-all placeholder:text-slate-800"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="group space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2 group-focus-within:text-lime-500 transition-colors">
                Subject
              </label>
              <input
                type="text"
                required
                placeholder="How can we help?"
                className="w-full bg-slate-950 border border-white/5 rounded-2xl p-6 text-white focus:outline-none focus:border-lime-500/50 transition-all placeholder:text-slate-800"
                value={formState.subject}
                onChange={(e) =>
                  setFormState({ ...formState, subject: e.target.value })
                }
              />
            </div>

            <div className="group space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-2 group-focus-within:text-lime-500 transition-colors">
                Message
              </label>
              <textarea
                rows={6}
                required
                placeholder="Tell us more about your hospitality challenges..."
                className="w-full bg-slate-950 border border-white/5 rounded-[2rem] p-8 text-white focus:outline-none focus:border-lime-500/50 transition-all resize-none placeholder:text-slate-800"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting || submitted}
              className={`w-full py-7 rounded-[2rem] font-black tracking-[0.2em] uppercase text-sm flex items-center justify-center space-x-4 shadow-2xl transition-all duration-500 ${
                submitted
                  ? "bg-emerald-500 text-white"
                  : "bg-lime-500 text-slate-950 hover:bg-lime-400"
              }`}
            >
              {isSubmitting ? (
                <div className="w-8 h-8 border-4 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : submitted ? (
                <>
                  <span>Message Dispatched</span>
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </>
              ) : (
                <>
                  <span>SEND MESSAGE</span>
                  <Send className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};
