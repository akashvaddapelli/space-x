'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';

const Starfield = dynamic(() => import('@/components/effects/Starfield').then(mod => mod.Starfield), { ssr: false });

export function SpaceBackground() {
  const stars = useMemo(() => Array.from({ length: 80 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    width: `${1 + Math.random() * 2}px`,
    height: `${1 + Math.random() * 2}px`,
    opacity: 0.2 + Math.random() * 0.6,
    animationDuration: `${2 + Math.random() * 4}s`,
    animationDelay: `${Math.random() * 2}s`,
  })), []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#020308]">
      {/* Dynamic Starfield canvas with moving & shooting stars */}
      <Starfield density={400} speed={0.6} className="z-[1] opacity-90" />

      {/* Pulsing Star Dots Layer */}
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
              boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)',
            }}
          />
        ))}
      </div>

      {/* Subtle Ambient Vignette Overlay */}
      <div className="absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,3,8,0.5)_100%)] pointer-events-none" />
    </div>
  );
}
