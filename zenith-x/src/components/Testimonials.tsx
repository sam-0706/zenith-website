"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote:
      "The El Primero remains one of the most important movements in horological history. The Zenith X elevates it to new heights.",
    source: "Hodinkee",
    author: "Benjamin Clymer",
    role: "Founder",
  },
  {
    quote:
      "A masterclass in precision. 36,000 vibrations per hour isn't just a specification — it's a philosophy.",
    source: "Revolution Watch",
    author: "Wei Koh",
    role: "Editor-in-Chief",
  },
  {
    quote:
      "Zenith has done what few manufactures dare: reinvent their icon without losing its soul. The X is extraordinary.",
    source: "Monochrome Watches",
    author: "Frank Geelen",
    role: "Founder",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <section id="testimonials" className="relative py-32 px-6" ref={containerRef}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4">
            Press & Heritage
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white/90">
            What Experts Say
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.source}
              className="relative p-8 md:p-10 border border-white/5 bg-[#080808] group hover:border-[#c9a84c]/20 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Quote mark */}
              <div className="text-[#c9a84c]/20 text-6xl font-serif leading-none mb-4">
                &ldquo;
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-8">
                {t.quote}
              </p>

              <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                <div className="w-10 h-10 bg-[#111] flex items-center justify-center text-[#c9a84c] text-xs font-bold">
                  {t.source[0]}
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium">{t.author}</p>
                  <p className="text-white/30 text-xs">
                    {t.role}, {t.source}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Heritage Bar */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-white/5"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {[
            { num: "1865", label: "Founded" },
            { num: "600+", label: "Patents" },
            { num: "2,333", label: "Prizes Won" },
            { num: "156", label: "Years of Mastery" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#050505] p-6 md:p-8 text-center group hover:bg-[#0a0a0a] transition-colors duration-300"
            >
              <p className="text-2xl md:text-3xl font-bold text-white/90 tracking-tight group-hover:text-[#c9a84c] transition-colors duration-300">
                {stat.num}
              </p>
              <p className="text-white/30 text-xs tracking-[0.2em] uppercase mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
