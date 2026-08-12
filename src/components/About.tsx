'use client';
import { memo } from 'react';
import { motion } from 'framer-motion';
import { FIXED_WING_UAV, CUBESAT_ORBIT, ROVER_TERRAIN, DRONE_AVIONICS, CHIP_PCB } from '@/lib/assets';

const marqueeRow1 = "CYMATECH · Embedded AI · CubeSat Systems · Drone Avionics · Autonomous Robotics · PCB Design · Edge Computing · Flight Computers · ";
const marqueeRow2 = "Rad-Hardened Electronics · Power ICs · Satellite Telemetry · Motor Control · Sensor Fusion · Space Grade Hardware · LiDAR Systems · ";
const repeatedRow1 = marqueeRow1.repeat(4);
const repeatedRow2 = marqueeRow2.repeat(4);

const galleryItems = [
  { img: FIXED_WING_UAV,  label: 'EMBEDDED AI' },
  { img: CUBESAT_ORBIT,   label: 'SATELLITE SYSTEMS' },
  { img: ROVER_TERRAIN,   label: 'ROBOTICS' },
  { img: DRONE_AVIONICS,  label: 'DRONE AVIONICS' },
];

function About() {
  return (
    <section id="about" className="relative bg-transparent overflow-hidden py-24 lg:py-32 w-full">
      <img 
        src={CHIP_PCB} 
        alt="" 
        role="img"
        aria-label="Decorative background pattern"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08]"
        style={{ filter: 'brightness(0.5) saturate(1.5)' }}
      />

      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0066FF]/20 to-transparent" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center transform-gpu"
        >
          <div className="text-[#00F0FF] font-mono tracking-[0.4em] text-xs uppercase mb-6">
            ABOUT US
          </div>
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold font-sans text-white max-w-4xl mx-auto leading-tight">
            Engineering the Core of Autonomy
          </h2>
          <p className="text-lg text-white/60 max-w-3xl mx-auto mt-8 leading-relaxed">
            Our mission is to architect the fundamental hardware and software layers that enable intelligent systems to perceive, compute, and act in real-time. By merging high-performance computing with aerospace-grade reliability, we are defining a new era of autonomous capability.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer transform-gpu"
            >
              <img 
                src={item.img} 
                alt={item.label} 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover brightness-50 group-hover:brightness-75 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-3 sm:p-4">
                <div className="text-[8px] sm:text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-white/70 text-center">
                  {item.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee band – white background, black text */}
      <div className="relative z-10 mt-24 w-full overflow-hidden bg-white py-5 flex flex-col gap-3 border-y border-zinc-200">
        {/* Row 1 – scrolls left */}
        <div className="flex w-[200%] animate-marquee-left will-change-transform transform-gpu">
          <div className="text-lg lg:text-xl font-mono font-medium text-black whitespace-nowrap tracking-[0.2em] italic">
            {repeatedRow1}
          </div>
        </div>

        {/* Row 2 – scrolls right */}
        <div className="flex w-[200%] animate-marquee-right will-change-transform transform-gpu">
          <div className="text-lg lg:text-xl font-mono font-medium text-zinc-700 whitespace-nowrap tracking-[0.2em] italic">
            {repeatedRow2}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
