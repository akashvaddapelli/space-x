'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';

interface CircuitGridProps {
  className?: string;
}

interface Node {
  x: number;
  y: number;
  connected: Node[];
}

export function CircuitGrid({ className = '' }: CircuitGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, { threshold: 0 });

    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  // Pre-compute the grid network outside the animation loop
  const nodes = useMemo(() => {
    if (typeof window === 'undefined') return [];
    
    const w = window.innerWidth;
    const h = window.innerHeight;
    const gridSize = 60;
    const cols = Math.ceil(w / gridSize);
    const rows = Math.ceil(h / gridSize);

    const nList: Node[] = [];
    
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (Math.random() > 0.4) {
          nList.push({ x: i * gridSize, y: j * gridSize, connected: [] });
        }
      }
    }

    nList.forEach(node => {
      const candidates = nList.filter(n => {
        const dx = Math.abs(n.x - node.x);
        const dy = Math.abs(n.y - node.y);
        return (dx === gridSize && dy === 0) || (dx === 0 && dy === gridSize);
      });
      
      const connections = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < connections && candidates.length > 0; i++) {
        const idx = Math.floor(Math.random() * candidates.length);
        const neighbor = candidates.splice(idx, 1)[0];
        if (!node.connected.includes(neighbor)) {
          node.connected.push(neighbor);
          neighbor.connected.push(node);
        }
      }
    });
    
    return nList;
  }, []); // Recompute only on mount (could add resize dependency if needed, but keeping original init flow)

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isVisible || nodes.length === 0) return;

    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    handleResize(); // ensure correct dims initially
    window.addEventListener('resize', handleResize);

    class Pulse {
      currentNode: Node;
      nextNode: Node | null;
      progress: number;
      speed: number;
      active: boolean;

      constructor() {
        this.currentNode = nodes[Math.floor(Math.random() * nodes.length)];
        this.nextNode = this.getNextNode();
        this.progress = 0;
        this.speed = Math.random() * 0.02 + 0.01;
        this.active = true;
      }

      getNextNode() {
        if (this.currentNode.connected.length === 0) return null;
        return this.currentNode.connected[Math.floor(Math.random() * this.currentNode.connected.length)];
      }

      update() {
        if (!this.active || !this.nextNode) {
          this.currentNode = nodes[Math.floor(Math.random() * nodes.length)];
          this.nextNode = this.getNextNode();
          this.progress = 0;
          this.active = true;
          return;
        }

        this.progress += this.speed;

        if (this.progress >= 1) {
          this.currentNode = this.nextNode;
          this.nextNode = this.getNextNode();
          this.progress = 0;
          if (!this.nextNode) {
            this.active = false;
          }
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        if (!this.active || !this.nextNode) return;

        const x = this.currentNode.x + (this.nextNode.x - this.currentNode.x) * this.progress;
        const y = this.currentNode.y + (this.nextNode.y - this.currentNode.y) * this.progress;

        // Optimized pseudo-glow without expensive shadowBlur calculations
        ctx.fillStyle = 'rgba(0, 240, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#00F0FF';
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const pulses: Pulse[] = Array.from({ length: 5 }, () => new Pulse());

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
      ctx.lineWidth = 1;
      
      nodes.forEach(node => {
        if (Math.random() > 0.8) {
          ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
          ctx.beginPath();
          ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        node.connected.forEach(neighbor => {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(neighbor.x, neighbor.y);
          ctx.stroke();
        });
      });

      pulses.forEach(pulse => {
        pulse.update();
        pulse.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isVisible, nodes]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ display: 'block' }}
    />
  );
}
