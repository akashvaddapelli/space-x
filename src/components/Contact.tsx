'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FormState {
  name: string;
  email: string;
  org: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!form.message.trim()) errors.message = 'Message is required';
  return errors;
}

function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', org: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear error on change
    setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus('loading');
    try {
      // Send to mailto as fallback (replace with your API endpoint if available)
      await new Promise(res => setTimeout(res, 1200)); // Simulated network delay
      // Open mailto as actual send mechanism
      const subject = encodeURIComponent(`Inquiry from ${form.name}${form.org ? ` — ${form.org}` : ''}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nOrganization: ${form.org || 'N/A'}\n\n${form.message}`);
      window.open(`mailto:engineering@cymatech.in?subject=${subject}&body=${body}`, '_blank');
      setStatus('success');
      setForm({ name: '', email: '', org: '', message: '' });
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="bg-transparent section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Toast notification */}
      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-[#0066FF] text-white text-sm font-medium px-6 py-3 rounded-full shadow-[0_0_40px_rgba(0,102,255,0.4)] flex items-center gap-3"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Message sent! We'll get back to you soon.
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-red-500 text-white text-sm font-medium px-6 py-3 rounded-full shadow-lg flex items-center gap-3"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Something went wrong. Please try again.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-wide relative z-10 grid lg:grid-cols-2 gap-16">
        <div>
          <span className="text-[var(--electric-blue)] font-mono tracking-[0.4em] text-xs uppercase">
            CONTACT
          </span>
          <h2 className="heading-lg font-display max-w-md mt-4">
            Let&apos;s Build the Future Together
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
            <a
              href="https://www.linkedin.com/company/cymatech"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-xs uppercase tracking-[0.3em] text-white/30 hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com/cymatechio"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-xs uppercase tracking-[0.3em] text-white/30 hover:text-white transition"
            >
              Twitter/X
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-3xl p-6 sm:p-8 lg:p-10 transform-gpu"
        >
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Name *</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className={`w-full bg-transparent border-b py-4 text-white placeholder-white/30 text-sm focus:outline-none transition-colors duration-300 ${errors.name ? 'border-red-500' : 'border-white/[0.08] focus:border-[var(--electric-blue)]'}`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Email *</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={`w-full bg-transparent border-b py-4 text-white placeholder-white/30 text-sm focus:outline-none transition-colors duration-300 ${errors.email ? 'border-red-500' : 'border-white/[0.08] focus:border-[var(--electric-blue)]'}`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Organization */}
            <div>
              <label htmlFor="contact-org" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Organization</label>
              <input
                id="contact-org"
                name="org"
                type="text"
                value={form.org}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-white/[0.08] py-4 text-white placeholder-white/30 text-sm focus:border-[var(--electric-blue)] focus:outline-none transition-colors duration-300"
                placeholder="Company Name"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs text-white/30 uppercase tracking-wider mb-2">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className={`w-full bg-transparent border-b py-4 text-white placeholder-white/30 text-sm focus:outline-none transition-colors duration-300 resize-none h-24 ${errors.message ? 'border-red-500' : 'border-white/[0.08] focus:border-[var(--electric-blue)]'}`}
                placeholder="How can we help you?"
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-white text-[#050505] py-4 rounded-full font-semibold text-sm tracking-wider uppercase mt-8 hover:bg-[var(--electric-blue)] hover:text-white transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,102,255,0.3)] transform-gpu disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                  Sending...
                </>
              ) : 'Send Message'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
