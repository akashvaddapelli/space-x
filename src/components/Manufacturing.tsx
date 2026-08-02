"use client";

import React from "react";
import { motion } from "framer-motion";

const Manufacturing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { x: 30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const capabilities = [
    {
      title: "Multi-Layer PCB Fabrication",
      description: "Up to 32-layer HDI boards with controlled impedance",
    },
    {
      title: "Surface Mount Assembly",
      description: "High-speed SMT with 01005 component placement capability",
    },
    {
      title: "Environmental Testing",
      description: "Thermal cycling, vibration, humidity, and altitude testing",
    },
    {
      title: "Cleanroom Integration",
      description: "ISO Class 7 cleanroom for satellite and medical assemblies",
    },
    {
      title: "Automated Inspection",
      description: "3D AOI and X-ray inspection for hidden solder joints",
    },
    {
      title: "Conformal Coating",
      description: "Protective coatings for harsh and space environments",
    },
  ];

  return (
    <section id="manufacturing" className="relative bg-[#050505] py-24 lg:py-32 overflow-hidden">
      {/* Faint Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/cy-chip-pcb.jpeg"
          alt="PCB Background"
          className="w-full h-full object-cover opacity-[0.05]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col transform-gpu"
          >
            <span className="text-[#0066FF] font-mono tracking-[0.4em] text-xs uppercase mb-4 block">
              Manufacturing Capabilities
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 max-w-md">
              Where Precision Meets Scale
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8 lg:mb-10 max-w-lg">
              Our wholly-owned production facilities bridge the gap between advanced R&D and high-volume deployment. By controlling the entire manufacturing stack—from bare-board fabrication to final cleanroom integration—we guarantee uncompromising quality for mission-critical hardware.
            </p>

            {/* Hero Composite Image */}
            <div className="relative rounded-2xl mt-4 overflow-hidden h-[300px] group shadow-2xl">
              <img
                src="/assets/cy-hero-poster.jpeg"
                alt="CYMATECH Domains"
                className="w-full h-full object-cover object-bottom transition-transform duration-[10s] ease-out group-hover:scale-105 transform-gpu"
                style={{ filter: "brightness(0.55) saturate(1.1)" }}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
              <div className="absolute bottom-6 left-0 w-full text-center z-10">
                <span className="text-xs tracking-widest text-white/50 uppercase font-mono">
                  Space / Air / Ground
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Capabilities List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-2 transform-gpu"
          >
            {capabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative border-l-2 border-white/[0.06] hover:border-[#00F0FF] p-6 transition-all duration-500 group cursor-pointer hover:bg-white/[0.02] rounded-r-xl transform-gpu"
              >
                <h3 className="text-lg font-display font-semibold text-white group-hover:text-[#00F0FF] transition-colors duration-300">
                  {cap.title}
                </h3>
                <p className="text-sm text-white/50 mt-1 transition-colors duration-300 group-hover:text-white/60">
                  {cap.description}
                </p>
                {/* Subtle highlight line on hover */}
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-gradient-to-r from-[#00F0FF]/40 to-transparent group-hover:w-full transition-all duration-700 ease-out transform-gpu" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Manufacturing);
