'use client';

import React from 'react';
import { motion } from 'framer-motion';

const technologies = [
  { title: 'Custom PCB Design', desc: 'High-density interconnects and multi-layer boards engineered for extreme signal integrity.', icon: <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v8H8V8zm2 2v4h4v-4h-4z" /> },
  { title: 'FPGA & ASIC Development', desc: 'Custom silicon architectures maximizing parallel processing and hardware acceleration.', icon: <path d="M2 12L12 2l10 10-10 10L2 12zm10-7L5 12l7 7 7-7-7-7zm0 4v6h-4v-6h4z" /> },
  { title: 'Real-Time OS (RTOS)', desc: 'Deterministic task scheduling for mission-critical microsecond response times.', icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6l5 3-1 2-6-3.5V7z" /> },
  { title: 'Embedded Linux', desc: 'Custom Yocto and Buildroot distributions tailored for specific edge hardware.', icon: <path d="M12 2C8 2 4 5 4 9c0 3.31 2.69 6 6 6h4c3.31 0 6-2.69 6-6 0-4-4-7-8-7zm0 2c3.31 0 6 2.69 6 6s-2.69 6-6 6H8c-2.21 0-4-1.79-4-4s1.79-4 4-4h4v-2H8c-3.31 0-6 2.69-6 6s2.69 6 6 6h4c4.41 0 8-3.59 8-8 0-4.41-3.59-8-8-8z" /> },
  { title: 'IoT & Connectivity', desc: 'Secure, low-latency communication protocols across wireless and wired topologies.', icon: <path d="M12 3C7.58 3 4 6.58 4 11h2c0-3.31 2.69-6 6-6s6 2.69 6 6h2c0-4.42-3.58-8-8-8zm0 4C9.79 7 8 8.79 8 11h2c0-1.1.9-2 2-2s2 .9 2 2h2c0-2.21-1.79-4-4-4zm0 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" /> },
  { title: 'Power Management', desc: 'Ultra-low power optimization and advanced PMIC integration for battery-operated nodes.', icon: <path d="M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95zM12 19c-3.87 0-7-3.13-7-7 0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95 0 5.52 4.47 10 9.99 10 3.31 0 6.24-1.61 8.06-4.09l-2.6-1.53C16.17 17.98 14.21 19 12 19z" /> },
  { title: 'Sensor Integration', desc: 'High-precision analog front-ends and digital sensor fusion for accurate telemetry.', icon: <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5L5.5 6.5 12 3.25l6.5 3.25L12 9.5zm0 12.5L2 17v-5l10 5 10-5v5l-10 5z" /> },
  { title: 'Edge AI & ML', desc: 'Hardware-accelerated neural networks deployed directly on resource-constrained devices.', icon: <path d="M21 11h-3V8a2 2 0 0 0-2-2h-3V3h-2v3h-2V3H7v3H4a2 2 0 0 0-2 2v3H3v2h-1v2h1v3a2 2 0 0 0 2 2h3v3h2v-3h2v3h2v-3h3a2 2 0 0 0 2-2v-3h3v-2h-3v-2h3v-2zm-5 7H6V8h10v10zM8 10h2v2H8zm4 0h2v2h-2zm0 4h2v2h-2zm-4 0h2v2H8z" /> },
  { title: 'Motor Control', desc: 'Precision FOC and BLDC motor controllers for robotics and autonomous actuators.', icon: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" /> },
  { title: 'High-Speed Interfaces', desc: 'PCIe, DDR, and multi-gigabit Ethernet routing for massive data throughput.', icon: <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v2H8V8zm0 4h8v2H8v-2zm0 4h8v2H8v-2z" /> },
  { title: 'Functional Safety', desc: 'SIL and ASIL compliant architectures ensuring zero-fail reliability.', icon: <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.12v4.7c0 4.67-3.13 8.89-7 10.08-3.87-1.19-7-5.41-7-10.08V6.3l7-3.12zM12 14.5l-3-3 1.41-1.41L12 11.67l4.59-4.58L18 8.5l-6 6z" /> },
  { title: 'OTA Updates', desc: 'Secure, atomic over-the-air firmware delivery and rollback mechanisms.', icon: <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4s1.79-4 4-4h.71l.73-1.63C8.42 6.6 10.06 5.5 12 5.5c2.48 0 4.5 2.02 4.5 4.5v.5h2.5c1.65 0 3 1.35 3 3s-1.35 3-3 3z" /> },
];

function TechnologyEcosystem() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="technology" className="bg-[#050505] py-24 md:py-32 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center transform-gpu"
        >
          <span className="text-xs tracking-[0.4em] text-[#0066FF] font-mono">TECHNOLOGY ECOSYSTEM</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 tracking-tight font-display leading-tight">
            Twelve Pillars of Deep-Tech Innovation
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto mt-4 leading-relaxed">
            Every pillar represents a domain where our team pushes the boundary of what embedded systems can achieve.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 mt-16 transform-gpu"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] rounded-2xl p-7 relative overflow-hidden group transition-transform duration-500 hover:-translate-y-1 will-change-transform transform-gpu"
            >
              {/* Colored top edge */}
              <div className="h-[2px] w-full absolute top-0 left-0 bg-gradient-to-r from-[#0066FF]/50 via-[#00F0FF]/30 to-transparent" />

              {/* Icon */}
              <div className="text-[#0066FF] group-hover:text-[#00F0FF] transition-colors duration-500">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {tech.icon}
                </svg>
              </div>

              <h3 className="text-base font-semibold text-white mt-4 font-sans tracking-wide">
                {tech.title}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed mt-2">
                {tech.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default React.memo(TechnologyEcosystem);
