"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const EmbeddedAI = () => {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const statsControls = useAnimation();

  useEffect(() => {
    if (isStatsInView) {
      statsControls.start("visible");
    }
  }, [isStatsInView, statsControls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="embedded-ai" className="relative min-h-screen bg-[#080810] py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/cy-chip-pcb.jpeg"
          alt="Advanced chip PCB"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.18]"
          style={{ filter: "brightness(0.6) saturate(1.4) contrast(1.1)" }}
          loading="lazy"
          decoding="async"
        />
        {/* Simplified Radial Glow - transform-gpu for optimization */}
        <div
          className="absolute inset-0 animate-pulse transform-gpu opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(0,102,255,0.2) 0%, transparent 50%)",
            animationDuration: "4s",
          }}
        />
        {/* Faint Circuit Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center transform-gpu"
        >
          <span className="text-[#0066FF] tracking-[0.4em] font-mono text-xs text-center uppercase mb-4 block">
            EMBEDDED AI
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-center text-white mb-6">
            Intelligence at the Edge
          </h2>
          <p className="text-xl text-white/40 text-center max-w-2xl mx-auto">
            Real-time neural inference. Microsecond response. Zero cloud dependency.
          </p>
        </motion.div>

        {/* Hero Showcase Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mt-12 max-w-5xl mx-auto relative rounded-3xl overflow-hidden border border-[#0066FF]/20 group transform-gpu"
          style={{
            boxShadow:
              "0 0 0 1px rgba(0,102,255,0.3), 0 0 60px rgba(0,102,255,0.15)",
          }}
        >
          <div className="relative w-full overflow-hidden">
            <img
              src="/assets/cy-chip-pcb.jpeg"
              alt="AI processor chip"
              className="w-full object-cover max-h-[500px] transition-transform duration-[12000ms] ease-linear group-hover:scale-105 transform-gpu"
              style={{
                filter: "brightness(0.8) saturate(1.3)",
                transformOrigin: "center center",
              }}
              loading="lazy"
              decoding="async"
            />
            {/* Radial Vignette for Image */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.8) 100%)",
              }}
            />
          </div>

          {/* Floating Readout Cards */}
          <div className="hidden sm:flex absolute top-6 right-6 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex-col items-end shadow-2xl">
            <span className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
              Inference Time
            </span>
            <span className="text-3xl font-display font-bold text-[#00F0FF]">
              &lt;1ms
            </span>
          </div>

          <div className="hidden sm:flex absolute bottom-6 left-6 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex-col shadow-2xl">
            <span className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
              Compute Density
            </span>
            <span className="text-3xl font-display font-bold text-[#00F0FF]">
              50 TOPS
            </span>
          </div>
        </motion.div>

        {/* 2x2 Capability Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto transform-gpu"
        >
          {/* Neural Processing */}
          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg
                viewBox="0 0 56 56"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="1.5"
                className="w-full h-full"
              >
                <circle cx="28" cy="14" r="3" />
                <circle cx="42" cy="28" r="3" />
                <circle cx="28" cy="42" r="3" />
                <circle cx="14" cy="28" r="3" />
                <circle cx="28" cy="28" r="3" />
                <path d="M28 17v8M28 31v8M17 28h8M31 28h8" />
                <path d="M20 20l5 5M36 20l-5 5M20 36l5-5M36 36l-5-5" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Neural Processing
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Optimized tensor cores designed specifically for parallel matrix operations, ensuring maximum throughput for deep learning models at the extreme edge.
            </p>
          </motion.div>

          {/* Sensor Fusion */}
          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg
                viewBox="0 0 56 56"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="1.5"
                className="w-full h-full"
              >
                <circle cx="20" cy="28" r="12" />
                <circle cx="36" cy="28" r="12" />
                <circle cx="28" cy="20" r="12" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Sensor Fusion
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Simultaneous ingestion and synthesis of multi-modal inputs—optical, infrared, LIDAR, and inertial data—creating a cohesive, high-fidelity world model.
            </p>
          </motion.div>

          {/* On-Device Learning */}
          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg
                viewBox="0 0 56 56"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="1.5"
                className="w-full h-full"
              >
                <path d="M28 8a20 20 0 0120 20c0 11-9 20-20 20S8 39 8 28c0-8 5-15 12-18" />
                <path d="M28 16a12 12 0 0112 12c0 6.6-5.4 12-12 12s-12-5.4-12-12c0-4.8 3-9 7.4-10.8" />
                <path d="M28 24a4 4 0 110 8 4 4 0 010-8z" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              On-Device Learning
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Continuous adaptation to novel environments through localized federated learning, improving mission parameters without exposing sensitive telemetry.
            </p>
          </motion.div>

          {/* Fault Tolerance */}
          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg
                viewBox="0 0 56 56"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="1.5"
                className="w-full h-full"
              >
                <path d="M28 8L10 16v16c0 10.6 7.6 20.6 18 24 10.4-3.4 18-13.4 18-24V16L28 8z" />
                <path d="M28 20v16" />
                <path d="M20 28h16" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Fault Tolerance
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Rad-hardened architectures and triple-modular redundancy ensure neural execution continuity even during single-event upsets in high-radiation zones.
            </p>
          </motion.div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          ref={statsRef}
          animate={statsControls}
          initial="hidden"
          variants={containerVariants}
          className="mt-16 bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-6 lg:gap-4 transform-gpu"
        >
          <motion.div variants={itemVariants} className="flex-1 min-w-[120px] text-center transform-gpu">
            <h4 className="text-3xl font-display font-bold text-white mb-1">&lt;1ms</h4>
            <p className="text-xs text-white/40 uppercase tracking-wider">Inference</p>
          </motion.div>
          <div className="hidden lg:block w-px h-12 bg-white/10" />
          <motion.div variants={itemVariants} className="flex-1 min-w-[120px] text-center transform-gpu">
            <h4 className="text-3xl font-display font-bold text-white mb-1">50 TOPS</h4>
            <p className="text-xs text-white/40 uppercase tracking-wider">Compute</p>
          </motion.div>
          <div className="hidden lg:block w-px h-12 bg-white/10" />
          <motion.div variants={itemVariants} className="flex-1 min-w-[120px] text-center transform-gpu">
            <h4 className="text-3xl font-display font-bold text-white mb-1">99.99%</h4>
            <p className="text-xs text-white/40 uppercase tracking-wider">Uptime</p>
          </motion.div>
          <div className="hidden lg:block w-px h-12 bg-white/10" />
          <motion.div variants={itemVariants} className="flex-1 min-w-[120px] text-center transform-gpu">
            <h4 className="text-3xl font-display font-bold text-white mb-1">0</h4>
            <p className="text-xs text-white/40 uppercase tracking-wider">Cloud Dependencies</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(EmbeddedAI);
