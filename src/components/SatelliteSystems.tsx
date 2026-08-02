'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import dynamic from 'next/dynamic';

const Starfield = dynamic(() => import('@/components/effects/Starfield').then(mod => mod.Starfield), { ssr: false });

const SatelliteSystems = () => {
  const stars = useMemo(() => Array.from({ length: 60 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    width: `${1 + Math.random() * 1.5}px`,
    height: `${1 + Math.random() * 1.5}px`,
    opacity: 0.1 + Math.random() * 0.4,
    animationDuration: `${2 + Math.random() * 4}s`,
    animationDelay: `${Math.random() * 2}s`,
  })), []);

  return (
    <section id="satellite" className="relative min-h-screen overflow-hidden bg-[#020308] py-20 sm:py-28 lg:py-32">
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/cy-cubesat-milkyway.jpeg"
          alt="Milky Way Background"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          className="object-cover opacity-[0.18]"
          style={{ filter: 'brightness(0.6) saturate(0.8)' }}
        />
      </div>
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,3,8,0.9)_100%)] pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#020308] to-transparent pointer-events-none h-[20%] top-[80%]" />
      
      {/* Dynamic Canvas Starfield with Shooting Stars */}
      <Starfield density={300} speed={0.4} className="z-[2] opacity-70" />
      <div className="absolute inset-0 z-[2] pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: star.width,
              height: star.height,
              opacity: star.opacity,
              animationDuration: star.animationDuration,
              animationDelay: star.animationDelay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-[#00F0FF] tracking-[0.4em] font-mono text-xs uppercase block mb-4">
            SATELLITE SYSTEMS
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight">
            Engineered for Orbit
          </h2>
          <p className="mt-6 text-xl text-white/40 max-w-3xl mx-auto leading-relaxed">
            From CubeSat subsystems to full satellite bus electronics — hardened for the extremes of space.
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mt-12 max-w-4xl mx-auto relative transform-gpu"
        >
          <div className="rounded-3xl overflow-hidden border border-white/[0.06] shadow-[0_40px_100px_-20px_rgba(0,102,255,0.3)] relative aspect-[16/9]">
            <Image
              src="/assets/cy-cubesat-orbit.jpeg"
              alt="CubeSat in Orbit"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              className="object-cover transition-transform duration-[20s] hover:scale-110 transform-gpu"
              style={{ filter: 'brightness(0.85) saturate(1.1)' }}
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#020308] to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* 3-Column Feature Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "CubeSat Platforms",
              desc: "Highly integrated, low-SWaP modules designed for standard 1U to 12U form factors. Plug-and-play capability for rapid mission deployment.",
              badges: ["LEO Certified", "TRL 7+"],
            },
            {
              title: "Radiation-Hardened Design",
              desc: "Engineered to withstand the harsh radiation environment of space. Triple Modular Redundancy (TMR) for mission-critical logic.",
              badges: ["100 krad", "TMR Architecture"],
            },
            {
              title: "Thermal Management",
              desc: "Advanced thermal planes and heat dissipation pathways ensuring stable operation in vacuum and extreme temperature cycles.",
              badges: ["-40 to +85°C", "Vacuum Rated"],
            }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              whileHover={{ y: -6 }}
              className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] hover:border-white/[0.12] hover:shadow-[0_10px_40px_-10px_rgba(0,102,255,0.15)] rounded-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 group transform-gpu"
            >
              <div className="absolute top-0 left-0 h-[2px] w-24 bg-gradient-to-r from-[#0066FF] to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-xl font-display font-bold text-white">
                {card.title}
              </h3>
              <p className="text-sm text-white/50 mt-4 leading-relaxed">
                {card.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {card.badges.map((badge, bIdx) => (
                  <span key={bIdx} className="bg-[#0066FF]/10 text-[#00F0FF] text-[10px] sm:text-xs rounded-full px-3 py-1 border border-[#0066FF]/20 whitespace-nowrap">
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-white/[0.02] border border-white/[0.05] rounded-2xl p-5 sm:p-6 md:p-8 max-w-4xl mx-auto transform-gpu"
        >
          <div className="flex flex-col md:flex-row justify-around items-center gap-8 md:gap-0">
            {[
              { num: "100+ krad", label: "TID Tolerance" },
              { num: "-40 to +85°C", label: "Operating Range" },
              { num: "15+ Year", label: "Design Life" },
              { num: "6U Ready", label: "Platform Scale" },
            ].map((stat, idx) => (
              <div key={idx} className="flex items-center">
                <div className="text-center">
                  <div className="text-3xl font-display font-bold text-white">{stat.num}</div>
                  <div className="text-xs text-white/40 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
                {idx !== 3 && (
                  <div className="hidden md:block w-[1px] h-12 bg-white/[0.08] mx-8" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(SatelliteSystems);
