import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle, Copy, Check, MessageSquare, Sparkles, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../../data/portfolioData';
import { ContactBeacon3D } from './ContactBeacon3D';
import { ErrorBoundary } from '../common/ErrorBoundary';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success', 'copied', null
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject.';
    if (!formData.message.trim()) errs.message = 'Please type a message.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Fire celebratory confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#42E8D8', '#8AF7EF', '#B7A4FF']
    });

    // Generate genuine mailto trigger for direct client communication
    const mailtoUrl = `mailto:${personalInfo.socials.email}?subject=${encodeURIComponent(
      formData.subject + ' - via Portfolio from ' + formData.name
    )}&body=${encodeURIComponent(
      `From: ${formData.name} (${formData.email})\n\n${formData.message}`
    )}`;

    setStatus('success');
    window.location.href = mailtoUrl;
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-[#070B14] cyber-grid">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-[#42E8D8]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] rounded-full bg-[#B7A4FF]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 mb-4"
          >
            <MessageSquare size={14} className="text-[#42E8D8]" />
            <span className="text-xs font-mono text-[#42E8D8] tracking-widest uppercase">
              Get In Touch
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase"
          >
            LET'S BUILD <span className="gradient-text-cyan">SOMETHING AMAZING</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-mono text-content-secondary mt-3 max-w-xl"
          >
            Whether you want to discuss a project, explore collaboration, or connect—my inbox is always open.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-[#42E8D8] to-transparent mt-4"
          />
        </div>

        {/* Main Grid: Form + 3D Beacon and Direct Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: 3D Signal Beacon & Direct Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            {/* 3D Communications Relay Object */}
            <div className="rounded-3xl bg-[#0D1424]/90 backdrop-blur-xl border border-[#42E8D8]/30 p-6 shadow-2xl relative overflow-hidden text-center">
              <span className="text-[10px] font-mono text-[#8AF7EF] uppercase tracking-widest block mb-2">
                Holographic Transmission Beacon
              </span>
              <ErrorBoundary fallback={<div className="h-44 flex items-center justify-center font-mono text-xs text-[#42E8D8]">Beacon Signal Active</div>}>
                <ContactBeacon3D />
              </ErrorBoundary>
            </div>

            {/* Glowing Direct Contact Channels */}
            <div className="space-y-3">
              
              {/* GitHub Card */}
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#0D1424]/80 border border-white/10 hover:border-[#42E8D8] hover:bg-[#111C30] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#111C30] border border-white/10 flex items-center justify-center text-white group-hover:text-[#42E8D8] group-hover:border-[#42E8D8]/40 transition-colors">
                    <Github size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-content-secondary uppercase">GitHub</span>
                    <span className="text-sm font-bold text-white group-hover:text-[#42E8D8] transition-colors">
                      thinarajkumar2008-source
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#42E8D8] opacity-0 group-hover:opacity-100 transition-opacity">
                  Visit →
                </span>
              </a>

              {/* LinkedIn Card (Editable Placeholder) */}
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#0D1424]/80 border border-white/10 hover:border-[#B7A4FF] hover:bg-[#111C30] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#111C30] border border-white/10 flex items-center justify-center text-white group-hover:text-[#B7A4FF] group-hover:border-[#B7A4FF]/40 transition-colors">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-content-secondary uppercase">LinkedIn</span>
                    <span className="text-sm font-bold text-white group-hover:text-[#B7A4FF] transition-colors">
                      Thina Rajkumar R
                    </span>
                    <span className="block text-[10px] font-mono text-slate-400">
                      (Configurable placeholder)
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#B7A4FF] opacity-0 group-hover:opacity-100 transition-opacity">
                  Connect →
                </span>
              </a>

              {/* Email Card with One-Click Copy */}
              <div className="p-4 rounded-2xl bg-[#0D1424]/80 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#111C30] border border-white/10 flex items-center justify-center text-white">
                    <Mail size={20} className="text-[#42E8D8]" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-content-secondary uppercase">Direct Email</span>
                    <span className="text-xs sm:text-sm font-mono text-white font-medium">
                      {personalInfo.socials.email}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="px-3 py-1.5 rounded-lg font-mono text-xs bg-[#111C30] hover:bg-[#162544] text-[#8AF7EF] border border-[#42E8D8]/20 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Premium Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-[#0D1424]/90 backdrop-blur-xl border border-white/10 shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name Input */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                    Your Name <span className="text-[#42E8D8]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                    className={`w-full px-4 py-3 rounded-xl bg-[#111C30]/80 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.name
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#42E8D8] focus:shadow-[0_0_15px_rgba(66,232,216,0.3)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                    Email Address <span className="text-[#42E8D8]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alex@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-[#111C30]/80 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#42E8D8] focus:shadow-[0_0_15px_rgba(66,232,216,0.3)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject Input */}
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                  Subject <span className="text-[#42E8D8]">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Project Collaboration / Software Engineering Inquiry"
                  className={`w-full px-4 py-3 rounded-xl bg-[#111C30]/80 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                    errors.subject
                      ? 'border-rose-500 focus:border-rose-400'
                      : 'border-white/10 focus:border-[#42E8D8] focus:shadow-[0_0_15px_rgba(66,232,216,0.3)]'
                  }`}
                />
                {errors.subject && (
                  <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.subject}
                  </p>
                )}
              </div>

              {/* Message Textarea */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                  Message <span className="text-[#42E8D8]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project, inquiry, or proposal..."
                  className={`w-full px-4 py-3 rounded-xl bg-[#111C30]/80 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all resize-none ${
                    errors.message
                      ? 'border-rose-500 focus:border-rose-400'
                      : 'border-white/10 focus:border-[#42E8D8] focus:shadow-[0_0_15px_rgba(66,232,216,0.3)]'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.message}
                  </p>
                )}
              </div>

              {/* Success Notification Banner */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-xs font-mono text-emerald-300"
                >
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Transmission prepared!</span> Your default mail application is launched with this drafted inquiry directly addressed to Thina.
                  </div>
                </motion.div>
              )}

              {/* Submit CTA Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#070B14] bg-[#42E8D8] shadow-neon-cyan hover:shadow-[0_0_30px_rgba(66,232,216,0.8)] transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Send Message</span>
                <Send size={16} />
              </button>

              <p className="text-[11px] font-mono text-center text-content-secondary/80">
                🔒 Direct client dispatch to verified mailbox. No automated marketing spam.
              </p>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
