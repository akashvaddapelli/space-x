'use client';
import { CHIP_PCB, VIDEO_SOLAR_SYSTEM } from '@/lib/assets';

function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-transparent">

      {/* Full-screen video background */}
      <div className="absolute inset-0 z-[1]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={CHIP_PCB}
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ filter: 'brightness(0.45) saturate(1.3) contrast(1.08)' }}
        >
          <source src={VIDEO_SOLAR_SYSTEM} type="video/mp4" />
        </video>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(2,2,5,0.7) 0%, transparent 40%)' }} />
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(2,2,5,1) 0%, rgba(2,2,5,0.8) 20%, transparent 60%)' }} />
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(2,2,5,0.6), transparent)' }} />

      {/* Radial blue glow */}
      <div className="absolute inset-0 z-[3] pointer-events-none flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 60%)' }} />
      </div>

      {/* Hero content */}
      <div className="relative z-10 h-full container-wide lg:px-10 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
        <div className="flex flex-col items-center lg:items-start max-w-3xl">

          <div className="mb-8">
            <div className="text-[10px] tracking-[0.5em] text-white/40 uppercase font-mono">
              RESEARCH / ENGINEER / MANUFACTURE / INTEGRATE
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white leading-[1.15]">
            The Intelligence
          </h1>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#0066FF] leading-[1.15]">
            Inside Machines
          </h1>

          <div className="w-32 h-[1px] bg-gradient-to-r from-[#0066FF] to-[#00F0FF] my-8 shadow-[0_0_20px_rgba(0,240,255,0.5)]" />

          <div className="text-[#0066FF] tracking-[0.4em] text-sm uppercase font-medium font-mono">
            POWER THE FUTURE.
          </div>

          <p className="text-lg text-white/60 max-w-lg mt-6 leading-relaxed">
            We build the embedded intelligence that powers autonomous drones, orbital satellites, and next-generation computing platforms.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              aria-label="Explore Technology"
              onClick={() => document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#0066FF] text-white px-8 py-4 rounded-full font-medium hover:bg-[#0080FF] hover:shadow-[0_0_40px_rgba(0,102,255,0.5)] transition-all duration-500 w-full sm:w-auto"
            >
              Explore Technology
            </button>
            <button
              aria-label="Contact Engineering"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/5 hover:border-white/40 transition-all duration-500 w-full sm:w-auto"
            >
              Contact Engineering
            </button>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">SPACE</span>
            </div>
            <div className="w-2 h-[1px] bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">AIR</span>
            </div>
            <div className="w-2 h-[1px] bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">GROUND</span>
            </div>
          </div>

        </div>
      </div>

      {/* Static scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center justify-center opacity-40 z-20">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/80 to-transparent" />
      </div>

    </section>
  );
}

export default Hero;
