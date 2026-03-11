"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.4 });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="reserve" className="relative py-32 px-6" ref={containerRef}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(201,168,76,0.06)_0%,_transparent_60%)]" />

      <motion.div
        className="max-w-3xl mx-auto text-center relative"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Decorative border */}
        <div className="absolute -inset-12 md:-inset-20 border border-white/[0.03]" />
        <div className="absolute -inset-6 md:-inset-10 border border-white/[0.03]" />

        <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-6">
          Limited Edition
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white/90 mb-4">
          Reserve Your
          <br />
          <span className="gradient-text">Zenith X</span>
        </h2>
        <p className="text-white/40 text-sm md:text-base max-w-md mx-auto leading-relaxed mb-10">
          Only 1,969 pieces will be produced — honoring the year the El Primero
          was born. Join the waitlist to secure yours.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 bg-[#0a0a0a] border border-white/10 text-white/80 text-sm placeholder:text-white/20 focus:outline-none focus:border-[#c9a84c]/40 transition-colors duration-300"
              required
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#c9a84c] text-black font-semibold text-sm tracking-wider uppercase hover:bg-[#e8d48b] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] whitespace-nowrap"
            >
              Join Waitlist
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-3 border border-[#c9a84c]/20 bg-[#c9a84c]/5"
          >
            <svg
              className="w-5 h-5 text-[#c9a84c]"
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
            <span className="text-[#c9a84c] text-sm tracking-wide">
              You&apos;re on the list. We&apos;ll be in touch.
            </span>
          </motion.div>
        )}

        <p className="text-white/20 text-xs mt-6">
          No payment required. Cancel anytime.
        </p>
      </motion.div>
    </section>
  );
}
