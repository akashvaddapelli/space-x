'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface NebulaBgProps {
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export function NebulaBg({ className = '', intensity = 'medium' }: NebulaBgProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "0px", once: false });

  const opacities = {
    low: { blue: 0.05, cyan: 0.03, purple: 0.02 },
    medium: { blue: 0.08, cyan: 0.05, purple: 0.04 },
    high: { blue: 0.12, cyan: 0.08, purple: 0.06 }
  };

  const selectedIntensity = opacities[intensity];

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none bg-[#050505] ${className}`}>
      {isInView && (
        <>
          {/* Layer 1: Massive radial gradient blob (Blue/Purple) */}
          <motion.div
            className="absolute w-[150vw] h-[150vh] -top-[25vh] -left-[25vw] rounded-full mix-blend-screen"
            style={{
              background: `radial-gradient(circle, rgba(0, 102, 255, ${selectedIntensity.blue}) 0%, rgba(102, 0, 204, ${selectedIntensity.purple}) 40%, rgba(5, 5, 5, 0) 70%)`,
              filter: 'blur(40px)',
              willChange: 'transform, opacity',
              transform: 'translateZ(0)'
            }}
            animate={{
              x: ['-5%', '5%', '2%', '-5%'],
              y: ['-5%', '2%', '5%', '-5%'],
              scale: [1, 1.05, 0.95, 1],
              opacity: [0.8, 1, 0.9, 0.8]
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          {/* Layer 2: Cyan/Teal blob moving opposite */}
          <motion.div
            className="absolute w-[120vw] h-[120vh] -bottom-[10vh] -right-[10vw] rounded-full mix-blend-screen"
            style={{
              background: `radial-gradient(circle, rgba(0, 240, 255, ${selectedIntensity.cyan}) 0%, rgba(0, 102, 255, ${selectedIntensity.blue * 0.5}) 50%, rgba(5, 5, 5, 0) 70%)`,
              filter: 'blur(40px)',
              willChange: 'transform, opacity',
              transform: 'translateZ(0)'
            }}
            animate={{
              x: ['5%', '-5%', '-2%', '5%'],
              y: ['5%', '-2%', '-5%', '5%'],
              scale: [0.9, 1.1, 1, 0.9],
              opacity: [0.7, 0.9, 0.8, 0.7]
            }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          {/* Layer 3: Subtle fog/mist */}
          <motion.div
            className="absolute inset-0 mix-blend-screen"
            style={{
              background: `
                radial-gradient(circle at 20% 30%, rgba(102, 0, 204, ${selectedIntensity.purple * 0.6}) 0%, transparent 40%),
                radial-gradient(circle at 80% 70%, rgba(0, 240, 255, ${selectedIntensity.cyan * 0.6}) 0%, transparent 40%),
                radial-gradient(circle at 50% 50%, rgba(0, 102, 255, ${selectedIntensity.blue * 0.4}) 0%, transparent 60%)
              `,
              filter: 'blur(40px)',
              willChange: 'transform, opacity',
              transform: 'translateZ(0)'
            }}
            animate={{
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </>
      )}
      
      {/* Layer 4: Faint moving clouds overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          mixBlendMode: 'overlay',
          backgroundRepeat: 'repeat',
          transform: 'translateZ(0)'
        }}
      />
    </div>
  );
}
