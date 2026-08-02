'use client';

import React from 'react';
import { motion } from 'framer-motion';

function Contact() {
  return (
    <section id="contact" className="bg-[#0a0a0a] section-padding relative overflow-hidden">
      {/* Faint background: Circuit/tech pattern at 0.03 opacity */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container-wide relative z-10 grid lg:grid-cols-2 gap-16">
        {/* LEFT */}
        <div>
          <span className="text-[var(--electric-blue)] font-mono tracking-[0.4em] text-xs uppercase">
            CONTACT
          </span>
          <h2 className="heading-lg font-display max-w-md mt-4">
            Let's Build the Future Together
          </h2>
          
          <div className="mt-12 flex flex-col items-start">
            <a href="mailto:engineering@cymatech.in" className="text-lg text-white/60 hover:text-[var(--electric-cyan)] transition inline-flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              engineering@cymatech.in
            </a>
            <div className="text-lg text-white/40 mt-4 inline-flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
              Bengaluru, India
            </div>
            <p className="text-sm text-white/40 mt-8 max-w-sm">
              For partnership inquiries, defense contracts, and technology licensing.
            </p>
          </div>

          <div className="mt-10 flex gap-8">
            <a href="#" className="py-2 text-xs uppercase tracking-[0.3em] text-white/30 hover:text-white transition">LinkedIn</a>
            <a href="#" className="py-2 text-xs uppercase tracking-[0.3em] text-white/30 hover:text-white transition">Twitter/X</a>
          </div>
        </div>

        {/* RIGHT */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-6 sm:p-8 lg:p-10 transform-gpu"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="contact-name" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Name</label>
              <input id="contact-name" type="text" className="w-full bg-transparent border-b border-white/[0.08] py-4 text-white placeholder-white/30 text-sm focus:border-[var(--electric-blue)] focus:outline-none transition-colors duration-300" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Email</label>
              <input id="contact-email" type="email" className="w-full bg-transparent border-b border-white/[0.08] py-4 text-white placeholder-white/30 text-sm focus:border-[var(--electric-blue)] focus:outline-none transition-colors duration-300" placeholder="john@example.com" />
            </div>
            <div>
              <label htmlFor="contact-org" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Organization</label>
              <input id="contact-org" type="text" className="w-full bg-transparent border-b border-white/[0.08] py-4 text-white placeholder-white/30 text-sm focus:border-[var(--electric-blue)] focus:outline-none transition-colors duration-300" placeholder="Company Name" />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Message</label>
              <textarea id="contact-message" className="w-full bg-transparent border-b border-white/[0.08] py-4 text-white placeholder-white/30 text-sm focus:border-[var(--electric-blue)] focus:outline-none transition-colors duration-300 resize-none h-24" placeholder="How can we help you?"></textarea>
            </div>
            <button aria-label="Send message" type="submit" className="w-full bg-white text-[#050505] py-4 rounded-full font-semibold text-sm tracking-wider uppercase mt-8 hover:bg-[var(--electric-blue)] hover:text-white transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,102,255,0.3)] transform-gpu">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default React.memo(Contact);
