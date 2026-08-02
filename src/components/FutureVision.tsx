'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import dynamic from 'next/dynamic';

const NebulaBg = dynamic(() => import('@/components/effects/NebulaBg').then((mod) => mod.NebulaBg), {
  ssr: false,
});

function FutureVision() {
  const stars = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    width: `${1 + Math.random()}px`,
    height: `${1 + Math.random()}px`,
    animationDuration: `${3 + Math.random() * 5}s`,
    animationDelay: `${Math.random() * 3}s`,
  })), []);

  return (
    <section id="future" className="relative min-h-screen bg-[#030308] overflow-hidden flex items-center justify-center py-32 px-6 lg:px-8">
      {/* Dynamic Animated Canvas Nebula Background */}
      <NebulaBg className="z-0 opacity-40" />

      {/* Background Layer 1: Rover Sunset */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/cy-rover-sunset.jpeg"
          alt="Future Landscape"
          fill
          sizes="100vw"
          className="object-cover opacity-[0.12]"
          style={{ filter: 'brightness(0.5) saturate(0.8) sepia(0.2)' }}
        />
      </div>

      {/* Background Layer 2: Chip PCB */}
      <div className="absolute right-0 bottom-0 w-[80%] md:w-[50%] h-[60%] z-0">
        <Image
          src="/assets/cy-chip-pcb.jpeg"
          alt="PCB overlay"
          fill
          sizes="(max-width: 768px) 80vw, 50vw"
          className="object-cover object-left-top opacity-[0.06]"
        />
      </div>

      {/* Glow & Vignette */}
      <div 
        className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.12)_0%,transparent_60%)] animate-pulse"
        style={{ animationDuration: '8s' }}
      />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(3,3,8,0.85)_100%)] pointer-events-none" />

      {/* Stars */}
      <div className="absolute inset-0 z-[2] pointer-events-none transform-gpu">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full opacity-0 animate-twinkle transform-gpu"
            style={{
              top: star.top,
              left: star.left,
              width: star.width,
              height: star.height,
              animation: `twinkle ${star.animationDuration} ease-in-out ${star.animationDelay} infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center transform-gpu"
        >
          <span className="text-[#0066FF] tracking-[0.4em] font-mono text-xs uppercase block mb-6">
            THE FUTURE
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-tight">
            Engineering the Next Era of<br className="hidden md:block"/> Machine Intelligence
          </h2>
          <p className="mt-8 text-lg md:text-xl text-white/[0.45] max-w-3xl mx-auto leading-relaxed">
            Autonomous systems that think. Satellites that adapt. Robots that learn. Drones that coordinate. The future isn't automated — it's intelligent. And we are building its foundation.
          </p>
        </motion.div>

        {/* 3 Pillars */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {[
            {
              title: "Neuromorphic Computing",
              desc: "Next-generation architectures mimicking human neural pathways for ultra-low power, high-speed edge AI processing in constrained environments.",
            },
            {
              title: "Quantum-Ready Systems",
              desc: "Preparing our electronic foundations with post-quantum cryptographic modules and sensing interfaces for the next technological leap.",
            },
            {
              title: "Swarm Intelligence",
              desc: "Distributed communication and processing frameworks enabling hundreds of autonomous agents to collaborate organically without central control.",
            }
          ].map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="text-center p-8 group transform-gpu"
            >
              <div className="flex justify-center mb-6">
                <svg viewBox="0 0 64 64" className="w-16 h-16 animate-pulse" style={{ animationDuration: '3s' }}>
                  <circle cx="32" cy="32" r="28" fill="none" stroke={`url(#grad-${idx})`} strokeWidth="1.5"/>
                  <defs>
                    <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0066FF"/>
                      <stop offset="100%" stopColor="#00F0FF"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="text-xl font-display font-bold text-white mt-6 group-hover:text-[#00F0FF] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-white/50 mt-4 leading-relaxed group-hover:text-white/60 transition-colors">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Big CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-20 flex justify-center transform-gpu"
        >
          <button className="bg-white text-[#050505] font-semibold tracking-wider px-10 sm:px-16 py-4 sm:py-5 rounded-full text-sm uppercase hover:bg-[#0066FF] hover:text-white hover:shadow-[0_0_60px_rgba(0,102,255,0.4)] transition-all duration-500">
            Partner With Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default React.memo(FutureVision);
