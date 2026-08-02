'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}

export function ImageReveal({ src, alt, className = '', delay = 0 }: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* The Reveal Bar (Electric Blue) */}
      <motion.div
        className="absolute inset-y-0 left-0 bg-[#0066FF] z-20 w-full origin-left"
        initial={{ scaleX: 1 }}
        animate={isInView ? { scaleX: 0, x: '100%' } : { scaleX: 1 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.76, 0, 0.24, 1],
          delay: delay 
        }}
      />

      {/* The Image Wrapper with slow zoom */}
      <motion.div
        className="w-full h-full origin-center relative z-10"
        initial={{ scale: 1.2 }}
        animate={isInView ? { scale: 1.05 } : { scale: 1.2 }}
        transition={{
          scale: {
            duration: 10,
            ease: "linear",
            delay: delay + 0.5 // start zoom slightly after reveal starts
          }
        }}
      >
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
