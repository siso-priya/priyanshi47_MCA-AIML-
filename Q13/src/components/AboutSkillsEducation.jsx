import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Code, Sparkles, Mic } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutSkillsEducation() {
  return (
    <>
      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="py-16 sm:py-24 px-5 sm:px-8 border-t border-black/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D5A54]">
                Capabilities &amp; Toolkit
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl tracking-tight text-[#1E1E1E]">
                Technical &amp; Professional Skills
              </h2>
            </div>
            <p className="font-serif italic text-sm text-[#5D5A54]">
              code, campaigns, and clear communication
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Technical Skill Sticky Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {portfolioData.skills.technical.map((group, idx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  style={{ backgroundColor: group.accent }}
                  className="p-5 shadow-note rounded-[3px] border border-black/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-black/65">
                        0{idx + 1} / Tech
                      </span>
                      <Code className="w-4 h-4 text-black/60" />
                    </div>
                    <h3 className="text-base font-bold text-[#1E1E1E] mb-3">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-white/75 border border-black/10 text-xs font-medium text-[#1E1E1E]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Professional Skills White Index Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="lg:col-span-5 bg-[#FAF8F4] border border-black/10 rounded-2xl p-6 sm:p-7 shadow-note flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#5D5A54]">
                    Professional Strengths
                  </span>
                  <Mic className="w-4 h-4 text-[#1E1E1E]" />
                </div>
                <h3 className="font-serif text-2xl text-[#1E1E1E] mb-5">
                  People, Presence &amp; Adaptability
                </h3>

                <div className="space-y-3.5">
                  {portfolioData.skills.professional.map((item) => (
                    <div
                      key={item.name}
                      className="p-3.5 rounded-xl bg-[#EDEAE2]/65 border border-black/5"
                    >
                      <p className="text-sm font-semibold text-[#1E1E1E]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-[#5D5A54] leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT, EDUCATION & CERTIFICATIONS SECTION */}
      <section
        id="about"
        className="py-16 sm:py-24 px-5 sm:px-8 border-t border-black/[0.06]"
      >
        <div className="max-w-6xl mx-auto space-y-16">
          {/* About Summary + Education */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              className="lg:col-span-5 bg-[#FCE073] p-6 sm:p-8 shadow-note rounded-[3px] -rotate-[0.6deg]"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#4C4118] mb-2">
                About Me
              </p>
              <h2 className="font-serif text-3xl text-[#1E1E1E] leading-tight mb-4">
                Maintaining brand voice, professionalism &amp; curiosity.
              </h2>
              <p className="text-sm leading-relaxed text-[#2C250B]">
                {portfolioData.personal.summary}
              </p>
              <div className="mt-6 pt-4 border-t border-black/15 flex flex-wrap gap-2 font-mono text-[11px] text-[#4C4118]">
                <span className="px-2.5 py-1 rounded-full bg-white/50">
                  {portfolioData.personal.location}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/50">
                  BCA Student • GLA University
                </span>
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              className="lg:col-span-7 bg-[#FAF8F4] border border-black/10 rounded-2xl p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-9 h-9 rounded-xl bg-[#DFC5FE] border border-black/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[#1E1E1E]" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#5D5A54]">
                    Academic Background
                  </p>
                  <h3 className="font-serif text-2xl text-[#1E1E1E]">Education</h3>
                </div>
              </div>

              <div className="space-y-4">
                {portfolioData.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-xl bg-white border border-black/[0.07]"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-[#1E1E1E]">
                          {edu.degree}
                        </h4>
                        {edu.current && (
                          <span className="px-2 py-0.5 rounded-full bg-[#C4F4C7] text-[#14431D] font-mono text-[10px] font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#5D5A54] mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <p className="font-mono text-xs font-semibold text-[#1E1E1E]">
                        {edu.score}
                      </p>
                      <p className="font-mono text-[11px] text-[#5D5A54]">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Certifications & Extra/Co-Curricular Activities */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D5A54]">
                  Credentials &amp; Participation
                </p>
                <h3 className="mt-1 font-serif text-3xl text-[#1E1E1E]">
                  Certifications &amp; Co-Curricular Activities
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5D5A54]">
                <Sparkles className="w-3.5 h-3.5 text-[#1E1E1E]" />
                06 Verified Highlights
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {portfolioData.certifications.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="bg-white border border-black/10 rounded-xl p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-medium text-[#1E1E1E] border border-black/10"
                        style={{ backgroundColor: cert.color }}
                      >
                        {cert.type}
                      </span>
                      <Award className="w-4 h-4 text-[#5D5A54]" />
                    </div>
                    <h4 className="text-sm font-bold text-[#1E1E1E] leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                  <p className="mt-3 pt-3 border-t border-black/5 text-xs text-[#5D5A54]">
                    {cert.issuer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
