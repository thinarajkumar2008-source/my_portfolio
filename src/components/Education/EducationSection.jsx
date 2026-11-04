import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Sparkles, Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const educationDetails = [
  {
    institution: "Kongu Engineering College (KEC)",
    location: "Perundurai, Erode, Tamil Nadu, India",
    degree: "Bachelor of Technology (B.Tech)",
    department: "Information Technology",
    period: "2025 – 2029",
    status: "Active Full-Time Undergraduate",
    overview: "Undergoing rigorous curriculum focused on core computer science foundations, information systems engineering, algorithmic problem solving, and modern distributed software development.",
    curriculumAreas: [
      "Data Structures & Object-Oriented Programming (C, C++, Java)",
      "Database Management Systems & Relational Architectures",
      "Web Technologies & Distributed Client-Server Paradigms",
      "Computer Organization & Operating System Architecture",
      "Mathematical Foundations & Discrete Logic"
    ],
    highlights: [
      "Autonomous Engineering Institution affiliated to Anna University",
      "Focus on innovation, research, and collaborative project engineering",
      "Active participation in campus tech communities"
    ]
  }
];

export const EducationSection = () => {
  return (
    <section id="education" className="relative py-28 overflow-hidden bg-[#070B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-[#42E8D8]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 mb-4"
          >
            <GraduationCap size={14} className="text-[#42E8D8]" />
            <span className="text-xs font-mono text-[#42E8D8] tracking-widest uppercase">
              Academic Background
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase"
          >
            MY EDUCATIONAL <span className="gradient-text-purple">JOURNEY</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-mono text-content-secondary mt-3 max-w-xl"
          >
            Academic groundwork and technological exploration shaping my software engineering acumen.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-[#B7A4FF] to-transparent mt-4"
          />
        </div>

        {/* Futuristic Education Showcase Card */}
        <div className="max-w-4xl mx-auto">
          {educationDetails.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl bg-[#0D1424]/90 backdrop-blur-xl border border-[#42E8D8]/30 p-8 sm:p-10 shadow-2xl overflow-hidden group"
            >
              {/* Corner Neon Light */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#42E8D8]/10 to-[#B7A4FF]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Institution Title & Status */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#42E8D8]/10 text-[#42E8D8] border border-[#42E8D8]/30 mb-2">
                    <Building2 size={13} />
                    <span>{edu.period}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-wide">
                    {edu.institution}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8AF7EF]">
                    <MapPin size={14} />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-[#111C30] border border-white/10 text-xs font-mono text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{edu.status}</span>
                </div>
              </div>

              {/* Degree & Department Card */}
              <div className="p-5 rounded-2xl bg-[#111C30]/70 border border-white/5 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-content-secondary uppercase block mb-1">Degree Program</span>
                    <span className="text-white font-bold text-sm">{edu.degree}</span>
                  </div>
                  <div>
                    <span className="text-content-secondary uppercase block mb-1">Department</span>
                    <span className="text-[#B7A4FF] font-bold text-sm">{edu.department}</span>
                  </div>
                </div>
              </div>

              {/* Educational Summary */}
              <p className="text-sm text-content-secondary leading-relaxed mb-6 font-sans">
                {edu.overview}
              </p>

              {/* Key Study Areas */}
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <Sparkles size={14} className="text-[#42E8D8]" />
                  Curriculum & Technical Core
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {edu.curriculumAreas.map((area, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 p-3 rounded-xl bg-[#070B14]/80 border border-white/5 text-xs text-slate-300"
                    >
                      <CheckCircle2 size={15} className="text-[#42E8D8] shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Institutional Notes */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                {edu.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/5"
                  >
                    ✦ {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
