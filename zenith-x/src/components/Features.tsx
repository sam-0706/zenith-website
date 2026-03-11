"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "36,000 VpH",
    subtitle: "Frequency",
    description: "The highest frequency in any series-made chronograph, delivering 1/10th of a second precision.",
    highlight: true,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: "142 Parts",
    subtitle: "Components",
    description: "Each component hand-finished with Côtes de Genève, perlage, and beveled edges.",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "50 Hours",
    subtitle: "Power Reserve",
    description: "Reliable timekeeping for over two days on a single full wind of the mainspring.",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "COSC",
    subtitle: "Certified",
    description: "Every movement is tested and certified by the Swiss Official Chronometer Testing Institute.",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
    title: "Swiss Made",
    subtitle: "Origin",
    description: "Crafted at the Manufacture Zenith in Le Locle since 1865. Over 150 years of heritage.",
    highlight: false,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Lifetime",
    subtitle: "Warranty",
    description: "An international warranty backed by 150+ years of watchmaking excellence and service.",
    highlight: false,
  },
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <section id="features" className="relative py-32 px-6" ref={containerRef}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,168,76,0.03)_0%,_transparent_50%)]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4">
            Specifications
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white/90">
            Engineered to Perfection
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Every detail of the El Primero movement represents the pinnacle of 
            Swiss watchmaking innovation.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={`relative p-8 md:p-10 bg-[#050505] group hover:bg-[#0a0a0a] transition-colors duration-500 ${
                feature.highlight ? "ring-1 ring-[#c9a84c]/20" : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {feature.highlight && (
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/50 to-transparent" />
              )}
              
              <div className={`inline-flex p-2.5 mb-6 ${
                feature.highlight ? "text-[#c9a84c]" : "text-white/40"
              } group-hover:text-[#c9a84c] transition-colors duration-300`}>
                {feature.icon}
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <h3 className="text-2xl font-bold text-white/90 tracking-tight">
                  {feature.title}
                </h3>
              </div>
              <p className="text-[#c9a84c] text-xs tracking-[0.2em] uppercase mb-3">
                {feature.subtitle}
              </p>
              <p className="text-white/40 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
