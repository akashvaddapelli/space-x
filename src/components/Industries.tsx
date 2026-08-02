'use client';

import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  {
    title: 'Aerospace',
    desc: 'Avionics, flight control systems, and high-reliability embedded hardware for commercial and defense applications.',
    image: '/assets/cy-cubesat-orbit.jpeg',
    tags: ['DO-254', 'ARINC 429', 'MIL-STD-1553'],
  },
  {
    title: 'Space Tech',
    desc: 'Radiation-hardened electronics, satellite telemetry, and autonomous orbital positioning systems.',
    image: '/assets/cy-cubesat-milkyway.jpeg',
    tags: ['Rad-Hard', 'Telemetry', 'CubeSat'],
  },
  {
    title: 'Autonomous',
    desc: 'Sensor fusion, LiDAR processing, and low-latency decision engines for autonomous vehicles and UAVs.',
    image: '/assets/cy-drone-avionics.jpeg',
    tags: ['Sensor Fusion', 'LiDAR', 'SLAM'],
  },
  {
    title: 'Robotics',
    desc: 'Real-time motor control, kinematic processing, and machine vision for industrial and medical robotics.',
    image: '/assets/cy-rover-terrain.jpeg',
    tags: ['FOC', 'Kinematics', 'Machine Vision'],
  },
  {
    title: 'Energy',
    desc: 'Smart grid infrastructure, high-power management, and renewable energy conversion controllers.',
    image: '/assets/cy-diamond-frame.jpeg',
    tags: ['Smart Grid', 'Inverters', 'SCADA'],
  },
  {
    title: 'Research',
    desc: 'Custom instrumentation, high-speed data acquisition, and precision measurement tools for scientific advancement.',
    image: '/assets/cy-fixedwing-uav.jpeg',
    tags: ['DAQ', 'Instrumentation', 'CERN'],
  },
];

const Industries = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="industries" className="bg-[#0a0a0a] py-24 md:py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center transform-gpu"
        >
          <span className="text-xs tracking-[0.4em] text-[#0066FF] font-mono">CRITICAL INDUSTRIES</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 tracking-tight font-display">
            Powering the Future
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto mt-4 leading-relaxed">
            We deliver robust, high-performance embedded solutions across the world's most demanding sectors.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 transform-gpu"
        >
          {industries.map((ind, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="rounded-2xl overflow-hidden relative group h-[360px] sm:h-[400px] md:h-[420px] cursor-pointer transform-gpu"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={ind.image}
                  alt={`${ind.title} industry`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-80 transform-gpu"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent transition-opacity duration-700 ease-out group-hover:opacity-90" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8 transform transition-transform duration-700 ease-out group-hover:-translate-y-2 transform-gpu">
                <h3 className="text-2xl font-bold text-white mt-2 font-sans relative z-10">
                  {ind.title}
                </h3>
                <p className="text-sm text-white/60 mt-2 relative z-10 leading-relaxed">
                  {ind.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-4 relative z-10">
                  {ind.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 font-mono text-xs text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Industries);
