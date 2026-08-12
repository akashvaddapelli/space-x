'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Vision from '@/components/Vision';
import About from '@/components/About';
import TechnologyEcosystem from '@/components/TechnologyEcosystem';
import Industries from '@/components/Industries';
import Manufacturing from '@/components/Manufacturing';
import EmbeddedAI from '@/components/EmbeddedAI';
import SatelliteSystems from '@/components/SatelliteSystems';
import RoboticsDrone from '@/components/RoboticsDrone';
import EngineeringPrinciples from '@/components/EngineeringPrinciples';
import WhyCymatech from '@/components/WhyCymatech';
import FutureVision from '@/components/FutureVision';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { SpaceBackground } from '@/components/effects/SpaceBackground';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative bg-[#020308]"
      >
        <SpaceBackground />
        <Navigation />
        <Hero />
        <Vision />
        <About />
        <TechnologyEcosystem />
        <Industries />
        <Manufacturing />
        <EmbeddedAI />
        <SatelliteSystems />
        <RoboticsDrone />
        <EngineeringPrinciples />
        <WhyCymatech />
        <FutureVision />
        <Contact />
        <Footer />
      </motion.div>
    </>
  );
}
