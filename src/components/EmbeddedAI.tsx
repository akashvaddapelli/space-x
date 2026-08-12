"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { CHIP_PCB } from "@/lib/assets";

const Starfield = dynamic(
  () => import("@/components/effects/Starfield").then((mod) => mod.Starfield),
  { ssr: false }
);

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

const EmbeddedAI = () => {
  // Same star system as SatelliteSystems
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        width: `${1 + Math.random() * 1.5}px`,
        height: `${1 + Math.random() * 1.5}px`,
        opacity: 0.1 + Math.random() * 0.4,
        animationDuration: `${2 + Math.random() * 4}s`,
        animationDelay: `${Math.random() * 2}s`,
      })),
    []
  );

  return (
    <section
      id="embedded-ai"
      className="relative min-h-screen overflow-hidden bg-transparent py-20 sm:py-28 lg:py-32"
    >
      {/* Background image — CHIP_PCB at same opacity/filter as Satellite's milkyway */}
      <div className="absolute inset-0 z-0">
        <Image
          src={CHIP_PCB}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.18]"
          style={{ filter: "brightness(0.6) saturate(0.8)" }}
        />
      </div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,3,8,0.7)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading — same layout as Satellite */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-[#0066FF] tracking-[0.4em] font-mono text-xs uppercase block mb-4">
            EMBEDDED AI
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight">
            Intelligence at the Edge
          </h2>
          <p className="mt-6 text-xl text-white/40 max-w-3xl mx-auto leading-relaxed">
            Real-time neural inference. Microsecond response. Zero cloud dependency.
          </p>
        </motion.div>

        {/* Full-width image — identical structure to SatelliteSystems */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mt-12 relative transform-gpu overflow-hidden"
        >
          <div className="relative w-full h-[300px] sm:h-[440px] lg:h-[560px]">
            <Image
              src={CHIP_PCB}
              alt="AI processor chip"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-[20s] hover:scale-105 transform-gpu"
              style={{ filter: "brightness(0.85) saturate(1.1)" }}
            />
            {/* Edge fades — same color as Satellite (#020308) */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#020308] via-transparent to-[#020308] pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#020308] to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#020308] to-transparent pointer-events-none" />
            {/* Blue center glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,102,255,0.1) 0%, transparent 60%)",
              }}
            />
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto transform-gpu"
        >
          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg viewBox="0 0 56 56" fill="none" stroke="#00F0FF" strokeWidth="1.5" className="w-full h-full">
                <circle cx="28" cy="14" r="3" /><circle cx="42" cy="28" r="3" />
                <circle cx="28" cy="42" r="3" /><circle cx="14" cy="28" r="3" /><circle cx="28" cy="28" r="3" />
                <path d="M28 17v8M28 31v8M17 28h8M31 28h8" />
                <path d="M20 20l5 5M36 20l-5 5M20 36l5-5M36 36l-5-5" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">Neural Processing</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Optimized tensor cores designed specifically for parallel matrix operations, ensuring maximum throughput for deep learning models at the extreme edge.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg viewBox="0 0 56 56" fill="none" stroke="#00F0FF" strokeWidth="1.5" className="w-full h-full">
                <circle cx="20" cy="28" r="12" /><circle cx="36" cy="28" r="12" /><circle cx="28" cy="20" r="12" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">Sensor Fusion</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Simultaneous ingestion and synthesis of multi-modal inputs—optical, infrared, LIDAR, and inertial data—creating a cohesive, high-fidelity world model.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg viewBox="0 0 56 56" fill="none" stroke="#00F0FF" strokeWidth="1.5" className="w-full h-full">
                <path d="M28 8a20 20 0 0120 20c0 11-9 20-20 20S8 39 8 28c0-8 5-15 12-18" />
                <path d="M28 16a12 12 0 0112 12c0 6.6-5.4 12-12 12s-12-5.4-12-12c0-4.8 3-9 7.4-10.8" />
                <path d="M28 24a4 4 0 110 8 4 4 0 010-8z" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">On-Device Learning</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Continuous adaptation to novel environments through localized federated learning, improving mission parameters without exposing sensitive telemetry.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-8 group transition-all duration-500 hover:border-[#0066FF]/30 hover:shadow-[0_0_40px_rgba(0,102,255,0.1)] hover:-translate-y-1 transform-gpu"
          >
            <div className="w-14 h-14 mb-6">
              <svg viewBox="0 0 56 56" fill="none" stroke="#00F0FF" strokeWidth="1.5" className="w-full h-full">
                <path d="M28 8L10 16v16c0 10.6 7.6 20.6 18 24 10.4-3.4 18-13.4 18-24V16L28 8z" />
                <path d="M28 20v16" /><path d="M20 28h16" />
              </svg>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">Fault Tolerance</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Rad-hardened architectures and triple-modular redundancy ensure neural execution continuity even during single-event upsets in high-radiation zones.
            </p>
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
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

export default EmbeddedAI;
