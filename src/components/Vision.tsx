'use client';
import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';

const CircuitGrid = dynamic(() => import('@/components/effects/CircuitGrid').then(mod => mod.CircuitGrid), { ssr: false });

const CountUp = ({ to, label, subtitle }: { to: number; label: string; subtitle: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = to;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        setCount(Math.floor(start + (end - start) * easeOutQuart));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, to]);

  const isDecimal = to.toString().includes('.');
  const displayCount = isDecimal ? count.toFixed(2) : count;
  
  return (
    <div ref={ref} className="bg-white/[0.03] border-l-2 border-[#0066FF] rounded-r-2xl p-8 backdrop-blur-sm">
      <div className="text-5xl font-bold font-display text-white">
        {count}{label}
      </div>
      <div className="text-sm text-white/40 tracking-wider uppercase mt-2 font-mono">
        {subtitle}
      </div>
    </div>
  );
};

function Vision() {
  const ref = useRef(null);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="vision" className="relative bg-[#050505] py-24 lg:py-32 w-full overflow-hidden">
      {/* Circuit Grid Canvas Background */}
      <CircuitGrid className="opacity-20 z-0" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          ref={ref}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center transform-gpu"
        >
          {/* LEFT COLUMN */}
          <div className="flex flex-col">
            <motion.div variants={itemVariants} className="text-[#0066FF] font-mono text-xs tracking-[0.4em] uppercase mb-8 transform-gpu">
              OUR VISION
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-4xl lg:text-5xl xl:text-6xl font-bold font-display text-white leading-tight transform-gpu">
              Building the Nervous System of Tomorrow's Machines
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-white/60 mt-8 max-w-lg leading-relaxed transform-gpu">
              Our embedded architectures bridge the gap between pure software intelligence and the physical realities of harsh environments. From low-earth orbit to subterranean robotics, Our systems process, analyze, and act with zero latency.
            </motion.p>
            
            <motion.div variants={itemVariants} className="mt-12 relative rounded-2xl overflow-hidden w-full h-[260px] sm:h-[320px] lg:h-[400px] transform-gpu">
              <img 
                src="/assets/cy-diamond-frame.jpeg" 
                alt="CYMATECH Vision" 
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
                style={{ filter: 'brightness(0.7) saturate(1.2)' }}
              />
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #050505 0%, transparent 15%, transparent 85%, #050505 100%)' }} />
              <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset -40px 0 60px rgba(0,102,255,0.1)' }} />
            </motion.div>
          </div>
          
          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-5">
            <motion.div variants={itemVariants} className="transform-gpu">
              <CountUp to={12} label="+" subtitle="Technology Verticals" />
            </motion.div>
            
            <motion.div variants={itemVariants} className="transform-gpu">
              <CountUp to={500} label="+" subtitle="Systems Deployed" />
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-white/[0.03] border-l-2 border-[#0066FF] rounded-r-2xl p-8 backdrop-blur-sm transform-gpu">
              <div className="text-5xl font-bold font-display text-white">
                99.97%
              </div>
              <div className="text-sm text-white/40 tracking-wider uppercase mt-2 font-mono">
                System Reliability
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8 lg:mt-6 relative rounded-2xl overflow-hidden h-[200px] w-full flex items-center justify-center transform-gpu">
              <img 
                src="/assets/cy-wave-dark.jpeg" 
                alt="Abstract decorative wave representing technology verticals" 
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/50 pointer-events-none" />
              <div className="relative z-10 text-xs tracking-[0.5em] text-white/60 uppercase font-mono text-center px-4">
                SPACE / AIR / GROUND / ONE TECHNOLOGY
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default React.memo(Vision);
