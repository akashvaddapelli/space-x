'use client';

import React, { useState, ReactNode } from 'react';

interface VideoBackgroundProps {
  src: string;
  fallbackColor?: string;
  overlayOpacity?: number;
  className?: string;
  children?: ReactNode;
}

export function VideoBackground({
  src,
  fallbackColor = '#050505',
  overlayOpacity = 0.6,
  className = '',
  children
}: VideoBackgroundProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div 
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ backgroundColor: fallbackColor }}
    >
      {!hasError && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setHasError(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      {/* Dark Overlay */}
      <div 
        className="absolute inset-0 bg-black pointer-events-none" 
        style={{ opacity: overlayOpacity }}
      />
      
      {/* Bottom Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
