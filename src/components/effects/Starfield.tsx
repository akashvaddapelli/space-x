'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StarfieldProps {
  className?: string;
  density?: number;
  speed?: number;
}

export function Starfield({ className = '', density = 120, speed = 0.3 }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isVisible) return;

    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    class Star {
      x: number;
      y: number;
      size: number;
      baseOpacity: number;
      speedX: number;
      speedY: number;
      twinkleSpeed: number;
      twinklePhase: number;
      isLarge: boolean;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.isLarge = Math.random() < 0.05; // 5% chance of being a large star
        this.size = this.isLarge ? Math.random() * 1.5 + 1.5 : Math.random() * 1.5 + 0.5;
        this.baseOpacity = Math.random() * 0.7 + 0.1;
        this.speedX = (Math.random() * 0.5 + 0.1) * speed;
        this.speedY = (Math.random() * 1 + 0.2) * speed;
        this.twinkleSpeed = Math.random() * 0.05 + 0.01;
        this.twinklePhase = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.twinklePhase += this.twinkleSpeed;

        if (this.x > width) this.x = 0;
        if (this.y > height) this.y = 0;
      }
    }

    class ShootingStar {
      x: number = 0;
      y: number = 0;
      length: number = 0;
      speed: number = 0;
      angle: number = 0;
      opacity: number = 0;
      active: boolean = false;
      timer: number = 0;

      spawn() {
        this.x = Math.random() * width;
        this.y = Math.random() * (height / 2);
        this.length = Math.random() * 80 + 40;
        this.speed = Math.random() * 10 + 15;
        this.angle = (Math.PI / 4) + (Math.random() * 0.2 - 0.1);
        this.opacity = 1;
        this.active = true;
      }

      update() {
        if (!this.active) {
          this.timer--;
          if (this.timer <= 0 && Math.random() < 0.01) {
            this.spawn();
          }
          return;
        }

        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.opacity -= 0.02;

        if (this.opacity <= 0 || this.x > width || this.y > height) {
          this.active = false;
          this.timer = Math.random() * 240 + 120;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        if (!this.active) return;
        
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
          this.x - Math.cos(this.angle) * this.length,
          this.y - Math.sin(this.angle) * this.length
        );
        
        const gradient = ctx.createLinearGradient(
          this.x, this.y,
          this.x - Math.cos(this.angle) * this.length,
          this.y - Math.sin(this.angle) * this.length
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    const stars: Star[] = Array.from({ length: density }, () => new Star());
    const shootingStar = new ShootingStar();
    shootingStar.timer = Math.random() * 200 + 100;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Set common fill color once to avoid string interpolation per star
      ctx.fillStyle = '#ffffff';

      stars.forEach((star) => {
        star.update();
        
        const currentOpacity = star.baseOpacity + Math.sin(star.twinklePhase) * 0.2;
        const boundedOpacity = Math.max(0.1, Math.min(1, currentOpacity));

        if (star.isLarge) {
          ctx.globalAlpha = boundedOpacity * 0.2;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = boundedOpacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      // Reset globalAlpha
      ctx.globalAlpha = 1;

      shootingStar.update();
      shootingStar.draw(ctx);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [density, speed, isVisible]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ display: 'block' }}
    />
  );
}
