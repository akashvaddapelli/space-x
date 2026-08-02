'use client';

import React, { useRef, useMemo, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface Scene3DProps {
  className?: string;
}

function Icosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial 
          color="#0055ff" 
          wireframe={true} 
          emissive="#0055ff" 
          emissiveIntensity={0.8} 
        />
      </mesh>
    </Float>
  );
}

function OrbitingCubes() {
  const groupRef = useRef<THREE.Group>(null);
  
  const cubes = useMemo(() => {
    const items = [];
    for (let i = 0; i < 4; i++) { // Reduced count
      const distance = 3.5 + Math.random() * 2;
      const angle = (i / 4) * Math.PI * 2;
      const speed = 0.2 + Math.random() * 0.4;
      items.push({ 
        distance, 
        angle, 
        speed, 
        yOffset: (Math.random() - 0.5) * 4 
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.children.forEach((child, i) => {
        const { distance, angle, speed, yOffset } = cubes[i];
        child.position.x = Math.cos(angle + time * speed) * distance;
        child.position.z = Math.sin(angle + time * speed) * distance;
        child.position.y = yOffset + Math.sin(time * speed * 1.5) * 0.5;
        child.rotation.x += 0.005;
        child.rotation.y += 0.01;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {cubes.map((_, i) => (
        <mesh key={i}>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          {/* Changed meshPhysicalMaterial to standard meshStandardMaterial for performance */}
          <meshStandardMaterial 
            color="#00ffff"
            transparent
            opacity={0.6}
            wireframe
          />
        </mesh>
      ))}
    </group>
  );
}

function TiltedRing() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[4.5, 0.01, 16, 48]} /> {/* Reduced segments */}
        <meshBasicMaterial 
          color="#00ffff" 
          wireframe={true} 
          transparent 
          opacity={0.3} 
        />
      </mesh>
    </Float>
  );
}

function ParticleCloud() {
  const count = 80; // Reduced count
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 8 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.03} 
        color="#ffffff" 
        transparent 
        opacity={0.3} 
        sizeAttenuation={true} 
      />
    </points>
  );
}

export default function Scene3D({ className = '' }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { threshold: 0 });
    
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`absolute inset-0 pointer-events-none z-0 ${className}`}>
      {/* We only fully render/mount canvas when in view or use frameloop='never' */}
      {isInView && (
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          frameloop={isInView ? 'always' : 'never'}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <pointLight position={[5, 5, 5]} color="#0055ff" intensity={1} />
            
            <Icosahedron />
            <OrbitingCubes />
            <TiltedRing />
            <ParticleCloud />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
