'use client';

import React, { MouseEvent, useRef, useState, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'filled' | 'outlined' | 'ghost';
  href?: string;
  className?: string;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  variant = 'filled',
  href,
  className = '',
  onClick
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<{ x: number, y: number, id: number }[]>([]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Check if within magnetic range (100px from center)
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    
    if (distance < 100) {
      setIsHovered(true);
      // Move button by 20% of distance to cursor
      x.set(distanceX * 0.2);
      y.set(distanceY * 0.2);
    } else {
      setIsHovered(false);
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top } = ref.current.getBoundingClientRect();
    const rippleX = e.clientX - left;
    const rippleY = e.clientY - top;
    
    setRipples([...ripples, { x: rippleX, y: rippleY, id: Date.now() }]);
    
    setTimeout(() => {
      setRipples((currentRipples) => currentRipples.slice(1));
    }, 600);

    if (onClick) onClick();
  };

  const baseClasses = "relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-wide transition-colors duration-300 px-8 py-4 z-10";
  
  const variants = {
    filled: "bg-white text-black hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]",
    outlined: "border border-white/20 text-white hover:border-[#0066FF]",
    ghost: "bg-transparent text-white/70 hover:text-white"
  };

  const InnerContent = () => (
    <>
      <span className="relative z-10 flex items-center gap-2 group">
        <span className="transition-transform duration-300 group-hover:-translate-x-1">
          {children}
        </span>
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="transition-transform duration-300 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-1"
        >
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-black/10 dark:bg-white/10 animate-ripple pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            transform: 'translate(-50%, -50%)',
            width: '200%',
            aspectRatio: '1/1'
          }}
        />
      ))}
    </>
  );

  return (
    <div 
      className="inline-block p-4 -m-4" // Expand hover area
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={ref}
        style={{ x: springX, y: springY }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="cursor-pointer"
      >
        {href ? (
          <Link href={href} className={`${baseClasses} ${variants[variant]} ${className}`}>
            <InnerContent />
          </Link>
        ) : (
          <button className={`${baseClasses} ${variants[variant]} ${className}`}>
            <InnerContent />
          </button>
        )}
      </motion.div>
    </div>
  );
}
