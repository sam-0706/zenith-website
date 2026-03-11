"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.06)_0%,_transparent_70%)]" />
      
      {/* Subtle lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-white" />
        <div className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-white" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-3 border border-white/10 px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
            <span className="text-white/50 text-xs tracking-[0.2em] uppercase">
              New Release — 2026 Collection
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="gradient-text">Zenith X</span>
        </motion.h1>

        <motion.p
          className="text-white/50 text-lg md:text-xl mt-6 max-w-xl mx-auto leading-relaxed tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          The El Primero movement. Born in 1969. Perfected for tomorrow.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <a
            href="#scroll-animation"
            className="group px-8 py-3.5 bg-[#c9a84c] text-black font-semibold text-sm tracking-wider uppercase hover:bg-[#e8d48b] transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.3)] flex items-center gap-2"
          >
            Explore the Movement
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#features"
            className="px-8 py-3.5 border border-white/10 text-white/60 text-sm tracking-wider uppercase hover:border-white/30 hover:text-white/90 transition-all duration-300"
          >
            Specifications
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
          <motion.div
            className="w-1 h-1.5 bg-[#c9a84c] rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
