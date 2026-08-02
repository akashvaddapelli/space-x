"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Vision", href: "#vision" },
  { label: "Technology", href: "#technology" },
  { label: "Industries", href: "#industries" },
  { label: "Manufacturing", href: "#manufacturing" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-white/[0.04]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* LEFT: Logo area */}
          <Link href="/" className="flex items-center group">
            <span className="text-[#0066FF] text-lg mr-3 group-hover:text-[#00F0FF] transition-colors duration-300">
              ▲
            </span>
            <span className="font-display font-bold tracking-[0.3em] text-white text-sm">
              CYMATECH
            </span>
          </Link>

          {/* CENTER: Nav links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="relative text-[11px] uppercase tracking-[0.25em] text-white/50 hover:text-white transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#0066FF] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* RIGHT: CTA & Mobile Hamburger */}
          <div className="flex items-center gap-6">
            <Link
              href="#contact"
              className="hidden sm:inline-block font-medium border border-white/20 text-white text-xs tracking-widest uppercase px-5 py-2 rounded-full hover:border-[#0066FF]/50 hover:text-[#00F0FF] transition-all duration-300"
            >
              Contact
            </Link>

            {/* Hamburger Button */}
            <button
              className="lg:hidden flex flex-col justify-center items-center w-[20px] h-[20px] relative z-[60]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              <span
                className={`block absolute h-[2px] w-full bg-white transition-transform duration-300 ease-in-out ${
                  mobileMenuOpen ? "rotate-45" : "-translate-y-[6px]"
                }`}
              />
              <span
                className={`block absolute h-[2px] w-full bg-white transition-opacity duration-300 ease-in-out ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block absolute h-[2px] w-full bg-white transition-transform duration-300 ease-in-out ${
                  mobileMenuOpen ? "-rotate-45" : "translate-y-[6px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#020205]/98 backdrop-blur-2xl flex flex-col items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileMenuOpen(false);
            }}
          >
            {/* Background Image inside menu */}
            <img
              src="/assets/cy-chip-pcb.jpeg"
              alt="PCB Background"
              className="absolute inset-0 w-full h-full object-cover opacity-5 pointer-events-none"
            />

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="mb-12 flex items-center justify-center flex-col pointer-events-none"
            >
              <span className="text-[#0066FF] text-3xl mb-4">▲</span>
              <span className="font-display font-bold tracking-[0.4em] text-white text-xl">
                CYMATECH
              </span>
            </motion.div>

            <nav className="flex flex-col items-center gap-8 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.05,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl font-display font-bold text-white/70 hover:text-white tracking-tight transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 text-[10px] tracking-[0.4em] text-white/20 uppercase pointer-events-none"
            >
              Engineered in India
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
