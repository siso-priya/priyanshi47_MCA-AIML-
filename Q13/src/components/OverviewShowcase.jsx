import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Briefcase, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function OverviewShowcase({ activeHighlightId, onSelectHighlight }) {
  const current =
    portfolioData.highlights.find((item) => item.id === activeHighlightId) ||
    portfolioData.highlights[0];

  return (
    <section
      id="overview"
      className="py-16 sm:py-24 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Eyebrow & Main Heading matching 3rd reference frame */}
        <div className="mb-8">
          <p className="font-serif text-xl sm:text-2xl text-[#1E1E1E] mb-2">
            Portfolio Overview
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1E1E] leading-tight">
                {current.overviewTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5D5A54] max-w-3xl">
                {current.overviewSubtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Large Rounded Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl bg-gradient-to-br from-[#EFECE8] via-[#EAE2F3] to-[#DFD3EE] border border-black/10 p-6 sm:p-10 shadow-card"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Layered Dark UI Preview Cards */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl bg-[#191C24] text-white p-5 shadow-lg border border-white/10">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#DFC5FE]" />
                      <span className="text-xs font-semibold tracking-tight">
                        {current.mockupTitle}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-[#FCE073]">
                      {current.mockupBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 mt-4">
                    {current.mockupMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5"
                      >
                        <p className="font-mono text-[9px] uppercase tracking-wider text-white/55">
                          {m.label}
                        </p>
                        <p className="mt-1 text-[11px] font-semibold text-white leading-snug">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overlapping Lower Dark Preview Card */}
                <div className="lg:ml-6 rounded-2xl bg-[#1E222B] text-white p-5 shadow-lg border border-white/10">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#C4F4C7] mb-3">
                    Key Deliverables &amp; Evidence
                  </p>
                  <ul className="space-y-2.5">
                    {current.mockupPreviewLines.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-xs text-white/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DFC5FE] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Editorial Step Breakdown */}
              <div className="lg:col-span-6 space-y-6">
                {current.steps.map((stepObj) => (
                  <div key={stepObj.step} className="space-y-1.5">
                    <p className="font-mono text-[11px] tracking-wide text-[#7C5AC2]">
                      <span className="font-bold">{stepObj.step}</span>{' '}
                      <span className="text-[#6B5B8A]">{stepObj.subtitle}</span>
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-[#6F48C9] tracking-tight">
                      {stepObj.heading}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#34303B]">
                      {stepObj.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Floating Pill Switcher Bar matching 3rd reference frame */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Highlight overview tabs"
            className="inline-flex flex-wrap justify-center items-center gap-1 bg-white/90 backdrop-blur-md border border-black/10 rounded-full p-1.5 shadow-pill"
          >
            {portfolioData.highlights.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectHighlight(item.id)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#1E1E1E] text-white shadow-sm'
                      : 'text-[#4B4843] hover:bg-black/5'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Full Internship Bullet Card from Resume */}
        {portfolioData.experience.map((exp) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="mt-12 rounded-2xl bg-[#FAF8F4] border border-black/10 p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C4E5FF] border border-black/10 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5 text-[#1E1E1E]" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1E1E1E]">
                    {exp.role} — {exp.company}
                  </h3>
                  <p className="font-mono text-[11px] text-[#5D5A54]">{exp.category}</p>
                </div>
              </div>
              <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-[#FCE073] border border-black/10 font-mono text-[11px] font-medium text-[#1E1E1E]">
                {exp.period}
              </span>
            </div>

            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
              {exp.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#32302C]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E1E1E] mt-2 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
