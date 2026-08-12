'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { VIDEO_VEHICLE, VIDEO_DRONE, VIDEO_PLANE } from '@/lib/assets';

const ROBOTICS_TAGS = ['High-Density Motor Control', 'Edge AI Processing', 'Terrain Adaptive Navigation', 'Modular. Rugged. Reliable.'];
const FLOATING_CARD_ITEMS = ['Harsh Terrains', 'Extreme Temperatures', 'Mission Critical'];

const ACCORDION_ITEMS = [
  {
    id: 'motor',
    title: 'Motor Control Systems',
    content: 'High-frequency, precision Field-Oriented Control (FOC) systems designed for maximum efficiency and dynamic response in multirotor applications.'
  },
  {
    id: 'flight',
    title: 'Flight Controllers',
    content: 'Redundant flight control architectures with advanced IMU filtering, GPS-denied navigation capabilities, and real-time RTOS operations.'
  },
  {
    id: 'sensor',
    title: 'Sensor Interface Boards',
    content: 'Low-latency integration hubs for LiDAR, optical flow, ultrasonic, and vision-based obstacle avoidance sensors.'
  },
  {
    id: 'power',
    title: 'Power Distribution',
    content: 'Intelligent power distribution networks featuring active monitoring, hot-swap battery support, and isolated rails for sensitive avionics.'
  },
  {
    id: 'comm',
    title: 'Communication Modules',
    content: 'Encrypted, long-range telemetry and video transmission modules utilizing multi-band frequencies and mesh networking protocols.'
  }
];

function RoboticsDrone() {
  const [activeAccordion, setActiveAccordion] = useState<string>(ACCORDION_ITEMS[0].id);

  return (
    <div id="robotics" className="w-full">
      <section className="bg-transparent py-24 sm:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#0066FF] font-mono tracking-[0.4em] text-xs uppercase block mb-4">
                ROBOTICS SYSTEMS
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white max-w-xl leading-tight">
                The Nervous System of Autonomous Machines
              </h2>
              <p className="mt-6 text-lg text-white/50 leading-relaxed max-w-lg">
                Delivering robust, high-performance electronics for ground and surface robotics. Our systems provide the processing power, sensory integration, and motor control required for complex autonomous operations in unstructured environments.
              </p>
              
              <div className="mt-8 flex flex-col gap-2">
                {ROBOTICS_TAGS.map((tag) => (
                  <div key={tag} className="text-sm text-white/40 flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF]/50" />
                    {tag}
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <button
                  onClick={() => document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-[#0066FF] text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-[#0055DD] transition-colors"
                >
                  Explore Robotics
                </button>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-transparent border border-white/20 text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-white/5 transition-colors"
                >
                  View Specifications
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full min-h-[500px] rounded-2xl overflow-hidden transform-gpu"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: 'brightness(0.75) saturate(1.1)' }}
              >
                <source src={VIDEO_VEHICLE} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] to-transparent w-[30%]" />
              
              <div className="hidden sm:block absolute top-8 right-8 bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-5 w-[200px] shadow-2xl">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs tracking-wider text-[#0066FF] uppercase font-semibold">
                    BUILT FOR EXTREMES
                  </span>
                  <div className="text-[#0066FF]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 22H22L12 2Z" />
                    </svg>
                  </div>
                </div>
                <ul className="flex flex-col gap-2 mt-2">
                  {FLOATING_CARD_ITEMS.map((item) => (
                    <li key={item} className="text-sm text-white/70 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-white/30" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="drone" className="bg-transparent relative pb-24">
        <div className="relative h-[380px] sm:h-[440px] md:h-[500px] lg:h-[600px] w-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'brightness(0.65) saturate(1.2)' }}
          >
            <source src={VIDEO_DRONE} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent h-[60%] top-[40%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-transparent h-[50%]" />
          
          <div className="absolute bottom-12 left-0 right-0 text-center px-6 z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#0066FF] tracking-[0.4em] font-mono text-xs uppercase block mb-4">
                DRONE ELECTRONICS
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white drop-shadow-lg leading-tight">
                Intelligent Autonomous Reliable
              </h2>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12">
          <div className="max-w-4xl mx-auto">
            {ACCORDION_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`bg-white/[0.03] border rounded-xl mb-3 overflow-hidden transition-colors transform-gpu ${
                  activeAccordion === item.id ? 'border border-[#00F0FF]/30 border-l-2 border-l-[#00F0FF]' : 'border-white/[0.06] hover:border-white/[0.1]'
                }`}
              >
                <button
                  onClick={() => setActiveAccordion(item.id)}
                  aria-expanded={activeAccordion === item.id}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className={`font-display text-lg ${activeAccordion === item.id ? 'text-white font-semibold' : 'text-white/70'}`}>
                    {item.title}
                  </span>
                  <span className={`transform transition-transform duration-300 transform-gpu ${activeAccordion === item.id ? 'rotate-180 text-[#00F0FF]' : 'text-white/40'}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9L12 15L18 9" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence>
                  {activeAccordion === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden transform-gpu"
                    >
                      <div className="px-6 pb-5 text-white/50 text-sm leading-relaxed border-t border-white/[0.02]">
                        {item.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 w-full h-[220px] sm:h-[260px] md:h-[300px] relative rounded-2xl overflow-hidden group transform-gpu"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[15s] group-hover:scale-105 transform-gpu"
              style={{ filter: 'brightness(0.6)' }}
            >
              <source src={VIDEO_PLANE} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs tracking-[0.4em] text-white/50 uppercase font-mono px-6 py-2 border border-white/10 rounded-full backdrop-blur-md bg-black/30">
                RC PLANES / UAV SYSTEMS / AUTONOMOUS FLIGHT
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default RoboticsDrone;
