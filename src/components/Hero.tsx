'use client';
import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxX = mousePos.x * -15;
  const parallaxY = mousePos.y * -15;

  const particles = useMemo(() => {
    return [...Array(20)].map(() => ({
      size: Math.random() * 2 + 1,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.2,
      yOffset: Math.random() * 200,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10,
    }));
  }, []);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-[#020205]">
      {/* z-1 HERO BACKGROUND IMAGE */}
      <motion.div 
        className="absolute inset-0 z-[1] transform-gpu"
        animate={{ x: parallaxX, y: parallaxY }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <img 
          src="/assets/cy-chip-pcb.jpeg" 
          alt="CYMATECH Background"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center animate-slow-zoom transform-gpu" 
          style={{ filter: 'brightness(0.35) saturate(1.4) contrast(1.1)' }} 
        />
      </motion.div>

      {/* z-2 DARK GRADIENT OVERLAYS */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(2,2,5,0.7) 0%, transparent 40%)' }} />
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(2,2,5,1) 0%, rgba(2,2,5,0.8) 20%, transparent 60%)' }} />
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(2,2,5,0.6), transparent)' }} />

      {/* z-3 THREE.JS 3D CANVAS & ELECTRIC BLUE GLOW */}
      <div className="absolute inset-0 z-[3] pointer-events-none opacity-60">
        <Scene3D />
      </div>
      <div className="absolute inset-0 z-[3] pointer-events-none flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 60%)' }} />
      </div>

      {/* z-4 ANIMATED PARTICLES */}
      <div className="absolute inset-0 z-[4] pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full transform-gpu"
            style={{
              width: p.size + 'px',
              height: p.size + 'px',
              left: p.left + '%',
              top: p.top + '%',
              opacity: p.opacity
            }}
            animate={{
              y: [0, -100 - p.yOffset],
              opacity: [0, p.opacity, 0]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
              delay: p.delay
            }}
          />
        ))}
      </div>

      {/* z-5 FOREGROUND HERO IMAGE */}
      <motion.div 
        className="absolute bottom-0 right-0 z-[5] w-[55%] hidden lg:block h-full pointer-events-none transform-gpu"
        animate={{ y: [-8, 0, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative w-full h-full flex items-end justify-end overflow-hidden">
          <div className="absolute inset-0 z-10 w-full h-full pointer-events-none" style={{ background: 'linear-gradient(to right, #020205, transparent 20%, transparent)' }} />
          <img 
            src="/assets/cy-hero-poster.jpeg" 
            alt="Hero Foreground"
            loading="lazy"
            decoding="async"
            className="w-full max-h-[85vh] object-cover object-top"
          />
        </div>
      </motion.div>

      {/* z-10 CONTENT */}
      <div className="relative z-10 h-full container-wide lg:px-10 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="flex flex-col items-center lg:items-start max-w-3xl transform-gpu"
        >
          <motion.div variants={itemVariants} className="mb-8 flex flex-col items-center lg:items-start transform-gpu">
            <div className="text-[10px] tracking-[0.5em] text-white/40 uppercase font-mono">
              RESEARCH / ENGINEER / MANUFACTURE / INTEGRATE
            </div>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white leading-[1.15] transform-gpu">
            The Intelligence
          </motion.h1>
          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#0066FF] leading-[1.15] transform-gpu">
            Inside Machines
          </motion.h1>

          <motion.div variants={itemVariants} className="w-32 h-[1px] bg-gradient-to-r from-[#0066FF] to-[#00F0FF] my-8 shadow-[0_0_20px_rgba(0,240,255,0.5)] transform-gpu" />

          <motion.div variants={itemVariants} className="text-[#0066FF] tracking-[0.4em] text-sm uppercase font-medium font-mono transform-gpu">
            POWER THE FUTURE.
          </motion.div>

          <motion.p variants={itemVariants} className="text-lg text-white/60 max-w-lg mt-6 leading-relaxed transform-gpu">
            We build the embedded intelligence that powers autonomous drones, orbital satellites, and next-generation computing platforms.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto transform-gpu">
            <button aria-label="Explore Technology" className="bg-[#0066FF] text-white px-8 py-4 rounded-full font-medium hover:bg-[#0080FF] hover:shadow-[0_0_40px_rgba(0,102,255,0.5)] transition-all duration-500 w-full sm:w-auto">
              Explore Technology
            </button>
            <button aria-label="Contact Engineering" className="border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/5 hover:border-white/40 transition-all duration-500 w-full sm:w-auto">
              Contact Engineering
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 flex flex-wrap items-center gap-2 transform-gpu">
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">SPACE</span>
            </div>
            <div className="w-2 h-[1px] bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">AIR</span>
            </div>
            <div className="w-2 h-[1px] bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">GROUND</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center justify-center opacity-50 z-20 transform-gpu"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/80 to-transparent" />
      </motion.div>
    </section>
  );
}

export default React.memo(Hero);
