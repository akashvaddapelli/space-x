'use client';
import React from 'react';
import { motion } from 'framer-motion';

function About() {
  const marqueeText = "Embedded AI / PCB Design / Edge Computing / CubeSat / Flight Computers / Power ICs / Autonomous Systems / ";
  
  return (
    <section id="about" className="relative bg-[#0a0a0a] overflow-hidden py-24 lg:py-32 w-full">
      {/* BACKGROUND */}
      <img 
        src="/assets/cy-chip-pcb.jpeg" 
        alt="" 
        role="img"
        aria-label="Decorative background pattern"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08]"
        style={{ filter: 'brightness(0.5) saturate(1.5)' }}
      />

      {/* TOP DIVIDER */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0066FF]/20 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col">
        {/* HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center transform-gpu"
        >
          <div className="text-[#00F0FF] font-mono tracking-[0.4em] text-xs uppercase mb-6">
            ABOUT US
          </div>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold font-sans text-white max-w-4xl mx-auto leading-tight">
            Engineering the Core of Autonomy
          </h2>
          <p className="text-lg text-white/60 max-w-3xl mx-auto mt-8 leading-relaxed">
            Our mission is to architect the fundamental hardware and software layers that enable intelligent systems to perceive, compute, and act in real-time. By merging high-performance computing with aerospace-grade reliability, we are defining a new era of autonomous capability.
          </p>
        </motion.div>

        {/* GALLERY ROW */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { img: '/assets/cy-fixedwing-uav.jpeg', label: 'EMBEDDED AI' },
            { img: '/assets/cy-cubesat-orbit.jpeg', label: 'SATELLITE SYSTEMS' },
            { img: '/assets/cy-rover-terrain.jpeg', label: 'ROBOTICS' },
            { img: '/assets/cy-drone-avionics.jpeg', label: 'DRONE AVIONICS' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer transform-gpu"
            >
              <img 
                src={item.img} 
                alt={item.label} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover brightness-50 group-hover:brightness-75 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-3 sm:p-4">
                <div className="text-[8px] sm:text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-white/70 text-center">
                  {item.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MARQUEE ROWS */}
      <div className="relative z-10 mt-24 flex flex-col gap-4 overflow-hidden w-full">
        {/* Row 1 */}
        <div className="flex w-[200%] animate-marquee-left will-change-transform transform-gpu">
          <div className="text-3xl lg:text-4xl font-bold font-sans text-white/[0.07] whitespace-nowrap tracking-wider">
            {marqueeText.repeat(4)}
          </div>
        </div>
        
        {/* Row 2 */}
        <div className="flex w-[200%] animate-marquee-right will-change-transform transform-gpu">
          <div className="text-3xl lg:text-4xl font-bold font-sans text-white/[0.07] whitespace-nowrap tracking-wider">
            {marqueeText.repeat(4)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(About);
