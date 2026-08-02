"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 3000),
      setTimeout(() => setPhase(5), 4000),
      setTimeout(() => setPhase(6), 4500),
    ];
    const finalTimer = setTimeout(() => onCompleteRef.current(), 5000);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finalTimer);
    };
  }, []);

  useEffect(() => {
    if (phase >= 4 && phase < 6) {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            return 100;
          }
          return p + 2;
        });
      }, 20);
      return () => clearInterval(interval);
    }
  }, [phase]);

  return (
    <AnimatePresence>
      {phase < 6 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-[#020205] overflow-hidden flex flex-col items-center justify-center"
        >
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/cy-chip-pcb.jpeg"
              alt="PCB Background"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover opacity-[0.06] blur-sm brightness-40 filter"
            />
          </div>

          {/* Radial Glow */}
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
          >
            <div
              className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,102,255,0.15) 0%, rgba(0,0,0,0) 70%)",
              }}
            />
          </motion.div>

          {/* Content Container */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Logo area */}
            <div className="relative flex justify-center items-center h-[120px] mb-8">
              {phase >= 1 && (
                <motion.img
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2 }}
                  src="/assets/cy-logo-wordmark.jpeg"
                  alt="CYMATECH"
                  loading="eager"
                  fetchPriority="high"
                  className="w-[320px] md:w-[480px] object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                />
              )}

              {/* Scanning Line */}
              {phase >= 3 && (
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="absolute h-[1px] w-full bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_20px_rgba(0,240,255,0.8)]"
                />
              )}
            </div>

            {/* Tagline */}
            {phase >= 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-[10px] sm:text-xs tracking-[0.5em] text-white/30 uppercase font-medium text-center"
              >
                The Intelligence Inside Machines
              </motion.div>
            )}

            {/* Loading Percentage */}
            {phase >= 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 text-xs font-mono text-white/30 tracking-widest"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                INITIALIZING... {progress}%
              </motion.div>
            )}
          </div>

          {/* Pulse Ring */}
          {phase >= 5 && (
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute z-20 border border-[#0066FF]/50 rounded-full w-[200px] h-[200px]"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
