"use client";

import React from "react";
import { motion } from "framer-motion";

function EngineeringPrinciples() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const principles = [
    {
      title: "First Principles Thinking",
      description:
        "We distill complex engineering challenges to their fundamental physical truths. Rather than iterating on legacy architectures, we design from the ground up to achieve theoretical maximums in efficiency and performance.",
    },
    {
      title: "Redundancy by Design",
      description:
        "Mission-critical systems demand zero single points of failure. We implement n+1 redundancy at the component, circuit, and system levels, ensuring continuous operation even in hostile environments.",
    },
    {
      title: "Thermal Integrity",
      description:
        "High-density compute requires advanced thermal management. We utilize exotic materials and proprietary heat dissipation geometries to maintain optimal silicon operating temperatures under extreme loads.",
    },
    {
      title: "Signal Integrity",
      description:
        "As frequencies scale, so do signal complexities. Our PCB routing adheres to draconian impedance control and crosstalk mitigation standards, preserving data fidelity across multi-gigabit interconnects.",
    },
    {
      title: "Design for Manufacturing",
      description:
        "A brilliant prototype is useless if it cannot scale. DFM constraints are integrated at step zero, ensuring our most advanced designs transition seamlessly to our high-volume production floors.",
    },
    {
      title: "Mission Assurance",
      description:
        "We subject our hardware to testing profiles that exceed operating requirements. From thermal vacuum chambers to intense vibration tables, we ensure survivability before deployment.",
    },
  ];

  return (
    <section id="principles" className="relative bg-[#050505] py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/cy-wave-dark.jpeg"
          alt="CYMATECH Energy Wave"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07]"
          style={{ filter: "saturate(0.5) brightness(0.6)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center mb-16"
        >
          <span className="text-[#0066FF] font-mono tracking-[0.4em] text-xs uppercase mb-4 block text-center">
            Methodology
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-white">
            Our Engineering Standard
          </h2>
          <p className="text-base text-white/40 max-w-2xl mx-auto mt-4 text-center leading-relaxed">Six founding principles that define how we approach every embedded system we design and manufacture.</p>
        </motion.div>

        {/* 2x3 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8 max-w-7xl mx-auto"
        >
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-6 md:p-8 relative overflow-hidden group hover:bg-white/[0.04] hover:border-white/[0.1] hover:-translate-y-1 transition-all duration-500 flex flex-col h-full transform-gpu"
            >
              {/* Content */}
              <div className="relative z-10 flex flex-col flex-grow">
                <h3 className="text-xl font-display font-semibold text-white mb-3">
                  {principle.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {principle.description}
                </p>
              </div>

              {/* Bottom Gradient Line */}
              <div className="relative z-10 mt-auto pt-6">
                <div className="h-[1px] w-full bg-gradient-to-r from-[#0066FF]/20 via-[#00F0FF]/10 to-transparent" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default React.memo(EngineeringPrinciples);
