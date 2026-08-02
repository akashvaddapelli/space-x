'use client';

import React from 'react';
import { motion } from 'framer-motion';

const differentiators = [
  {
    title: 'Full-Stack Integration',
    description: 'From custom PCB design to RTOS firmware and high-level application logic, we control the entire vertical stack for maximum optimization.',
  },
  {
    title: 'Mission Proven',
    description: 'Our architectures have successfully operated in LEO satellites, autonomous drones, and deep-sea robotic applications.',
  },
  {
    title: 'Rapid Prototyping',
    description: 'Accelerated development cycles utilizing advanced simulation, digital twins, and our in-house rapid manufacturing capabilities.',
  },
  {
    title: 'Uncompromising Quality',
    description: 'Adherence to aerospace-grade standards (DO-178C, DO-254) ensuring reliability in life-critical and mission-critical scenarios.',
  },
];

function WhyCymatech() {
  return (
    <section id="why" className="w-full bg-[#0a0a0a] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-electric-blue font-mono text-xs tracking-widest uppercase mb-4 block"
          >
            OUR ADVANTAGE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white"
          >
            Why Partner With Us
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentiators.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 group relative transition-all duration-300 hover:-translate-y-2 transform-gpu hover:shadow-[0_20px_60px_-15px_rgba(0,102,255,0.2)] hover:border-white/[0.12]"
            >
              <div className="h-1 w-16 bg-gradient-to-r from-electric-blue to-electric-cyan rounded-full mb-6" />
              <h3 className="text-xl font-display font-semibold text-white mb-4">
                {item.title}
              </h3>
              <p className="text-white/[0.65] text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default React.memo(WhyCymatech);
