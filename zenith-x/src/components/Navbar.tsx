"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Movement", href: "#scroll-animation" },
  { label: "Features", href: "#features" },
  { label: "Heritage", href: "#testimonials" },
  { label: "Reserve", href: "#reserve" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 border border-[#c9a84c] flex items-center justify-center group-hover:bg-[#c9a84c] transition-colors duration-300">
              <span className="text-[#c9a84c] text-xs font-bold group-hover:text-black transition-colors duration-300">
                Z
              </span>
            </div>
            <span className="text-white/90 text-sm tracking-[0.2em] uppercase font-medium">
              Zenith<span className="text-[#c9a84c]"> X</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/50 text-xs tracking-[0.15em] uppercase hover:text-white/90 transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#reserve"
            className="hidden md:block text-xs tracking-[0.15em] uppercase text-[#c9a84c] border border-[#c9a84c]/30 px-5 py-2 hover:bg-[#c9a84c] hover:text-black transition-all duration-300"
          >
            Pre-Order
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-[5px] items-end"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[1px] bg-white/70 transition-all duration-300 ${
                mobileOpen ? "w-6 rotate-45 translate-y-[6px]" : "w-6"
              }`}
            />
            <span
              className={`block h-[1px] bg-white/70 transition-all duration-300 ${
                mobileOpen ? "opacity-0 w-4" : "w-4"
              }`}
            />
            <span
              className={`block h-[1px] bg-white/70 transition-all duration-300 ${
                mobileOpen ? "w-6 -rotate-45 -translate-y-[6px]" : "w-6"
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 glass flex flex-col items-center justify-center gap-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-white/80 text-2xl tracking-[0.2em] uppercase font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
