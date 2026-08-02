'use client';

import React, { useMemo } from "react";

function Footer() {
  const stars = useMemo(() => Array.from({ length: 35 }).map(() => ({
    top: Math.random() * 100 + "%",
    left: Math.random() * 100 + "%",
    size: Math.random() * 2 + 1 + "px",
    opacity: Math.random() * 0.1 + 0.05
  })), []);

  return (
    <footer className="bg-[#030308] relative overflow-hidden">
      {/* Background Layer 1: PCB */}
      <img
        src="/assets/cy-chip-pcb.jpeg"
        alt="Background"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.04] brightness-[0.3] saturate-[0.5] filter pointer-events-none"
      />

      {/* Background Layer 2: Constellation Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none transform-gpu">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full transform-gpu"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
        {/* Connecting Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5 transform-gpu"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="10%" y1="20%" x2="40%" y2="50%" stroke="white" strokeWidth="0.3" />
          <line x1="40%" y1="50%" x2="70%" y2="30%" stroke="white" strokeWidth="0.3" />
          <line x1="70%" y1="30%" x2="90%" y2="80%" stroke="white" strokeWidth="0.3" />
          <line x1="20%" y1="80%" x2="40%" y2="50%" stroke="white" strokeWidth="0.3" />
          <line x1="50%" y1="90%" x2="70%" y2="30%" stroke="white" strokeWidth="0.3" />
        </svg>
      </div>

      {/* TOP HERO BAND */}
      <div className="relative z-10 py-24 flex flex-col items-center">
        <div className="animate-[float_6s_ease-in-out_infinite] transform-gpu">
          <img
            src="/assets/cy-logo-wordmark.jpeg"
            alt="CYMATECH Logo"
            loading="lazy"
            decoding="async"
            className="w-[280px] md:w-[400px] object-contain mx-auto filter brightness-[0.7]"
          />
        </div>
        <p className="text-xs tracking-[0.5em] text-white/25 uppercase text-center mt-6">
          The Intelligence Inside Machines
        </p>
        <div className="w-24 h-[1px] bg-gradient-to-r from-[#0066FF]/30 via-[#0066FF]/30 to-transparent mx-auto mt-8" />
      </div>

      {/* NAVIGATION GRID */}
      <div className="relative z-10 py-16 border-t border-white/[0.04] container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-mono">
              Company
            </h4>
            <a href="#about" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">
              About
            </a>
            <a href="#vision" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">
              Vision
            </a>
            <a href="#manufacturing" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">
              Manufacturing
            </a>
            <a href="#contact" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">
              Contact
            </a>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-mono">
              Technology
            </h4>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Embedded AI</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Edge Computing</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">PCB Design</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Semiconductors</a>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-mono">
              Industries
            </h4>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Aerospace</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Space Tech</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Robotics</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Autonomous</a>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-6 font-mono">
              Connect
            </h4>
            <a href="mailto:engineering@cymatech.in" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">engineering@cymatech.in</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">LinkedIn</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 block mb-3 transition-colors duration-300">Twitter</a>
            <span className="text-sm text-white/40 block mb-3">Bengaluru, India</span>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 py-8 border-t border-white/[0.04] container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="text-xs text-white/20">
            © 2025 CYMATECH. All rights reserved.
          </div>
          <div className="text-[10px] text-white/10 tracking-[0.4em] hidden md:block uppercase font-mono">
            Research / Engineer / Manufacture / Integrate
          </div>
          <div className="text-xs text-white/20">Engineered in India 🇮🇳</div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
