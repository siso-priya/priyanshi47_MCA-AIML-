import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Megaphone, Code2, Sparkles, Mic } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function CardVisualArtwork({ type }) {
  switch (type) {
    case 'riseupp':
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#93C5FD]" />
          <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center mb-2.5">
            <Megaphone className="w-5 h-5 text-[#2563EB]" />
          </div>
          <p className="text-lg font-bold tracking-tight text-[#1E293B]">RiseUPP</p>
          <p className="font-mono text-[10px] text-[#64748B] mt-0.5">
            Educorn Learning Pvt. Ltd
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[9px] font-medium">
              Brand Graphics
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#334155] text-[9px] font-medium">
              Web Visuals
            </span>
          </div>
        </div>
      );

    case 'web':
      return (
        <div className="w-full h-full bg-[#1C1E26] p-3.5 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-[#FB7185]" />
              <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
              <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            </div>
            <Code2 className="w-4 h-4 text-[#FFC8E2]" />
          </div>
          <div className="font-mono text-[10px] leading-relaxed text-[#E2E8F0] space-y-1 my-auto">
            <p className="text-[#94A3B8]">// cisco thingQbator</p>
            <p>
              <span className="text-[#F472B6]">const</span>{' '}
              <span className="text-[#93C5FD]">stack</span> = [
              <span className="text-[#FDE047]">&apos;HTML&apos;</span>,{' '}
              <span className="text-[#FDE047]">&apos;CSS&apos;</span>,{' '}
              <span className="text-[#FDE047]">&apos;JS&apos;</span>];
            </p>
            <p>
              <span className="text-[#F472B6]">const</span>{' '}
              <span className="text-[#93C5FD]">core</span> = [
              <span className="text-[#86EFAC]">&apos;Java&apos;</span>,{' '}
              <span className="text-[#86EFAC]">&apos;Python&apos;</span>];
            </p>
          </div>
          <div className="text-[9px] font-mono text-[#FFC8E2]/90">
            NASSCOM • Java Iterators
          </div>
        </div>
      );

    case 'ai':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#2B1D12] via-[#452814] to-[#1F150E] p-3.5 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-full bg-[#FFD4A3]/20 border border-[#FFD4A3]/30 font-mono text-[9px] text-[#FFD4A3]">
              GEN AI + HACKATHON
            </span>
            <Sparkles className="w-4 h-4 text-[#FFD4A3]" />
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto py-1">
            <div className="rounded-lg bg-white/10 border border-white/10 p-2">
              <p className="font-mono text-[9px] text-[#FFD4A3]">LinkedIn</p>
              <p className="text-[11px] font-semibold leading-tight mt-0.5">
                Prompt Engineering
              </p>
            </div>
            <div className="rounded-lg bg-white/10 border border-white/10 p-2">
              <p className="font-mono text-[9px] text-[#FFD4A3]">GLA Univ.</p>
              <p className="text-[11px] font-semibold leading-tight mt-0.5">
                Hackspace Hackathon
              </p>
            </div>
          </div>
          <div className="text-[9px] font-mono text-white/70">
            Udemy Excel • BCA-O-CRATES Quiz
          </div>
        </div>
      );

    case 'marketing':
    default:
      return (
        <div className="w-full h-full bg-[#242B1E] p-3.5 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#D7F28B]">
              BRAND VOICE &amp; HOSTING
            </span>
            <Mic className="w-4 h-4 text-[#D7F28B]" />
          </div>
          <div className="space-y-1.5 my-auto">
            {['SEO & Keyword Research', 'Social & Email Marketing', 'Canva Visual Storytelling'].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 bg-white/10 rounded-md px-2.5 py-1 text-[10px]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D7F28B]" />
                  <span>{item}</span>
                </div>
              )
            )}
          </div>
          <div className="text-[9px] font-mono text-[#D7F28B]/80">
            Public Speaking &amp; Engagement
          </div>
        </div>
      );
  }
}

export default function SelectedWork({ activeHighlightId, onSelectHighlight }) {
  const handleCardOpen = (id) => {
    onSelectHighlight(id);
    const el = document.getElementById('overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="work" className="py-16 sm:py-24 px-5 sm:px-8 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header matching reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#1E1E1E]">
              Experience &amp; Highlights, 2020–2026
            </h2>
            <p className="mt-1.5 text-sm text-[#5D5A54]">
              Drag the notes around, or click one to open it in the overview below.
            </p>
          </div>
          <p className="font-serif italic text-xs sm:text-sm text-[#5D5A54]">
            crafted with curiosity + web &amp; marketing flair
          </p>
        </div>

        {/* 4 Taped Pastel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-6 pt-3">
          {portfolioData.highlights.map((card, index) => {
            const isSelected = activeHighlightId === card.id;
            return (
              <motion.article
                key={card.id}
                drag
                dragSnapToOrigin
                dragElastic={0.14}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                whileHover={{ y: -6, rotate: 0, scale: 1.015 }}
                whileDrag={{ scale: 1.03, zIndex: 30, cursor: 'grabbing' }}
                style={{
                  backgroundColor: card.cardBg,
                  rotate: card.rotate,
                }}
                onClick={() => handleCardOpen(card.id)}
                className={`masking-tape cursor-pointer p-3 pt-3.5 pb-4 shadow-note flex flex-col justify-between min-h-[310px] transition-shadow rounded-[2px] ${
                  isSelected ? 'ring-2 ring-[#1E1E1E]' : ''
                }`}
              >
                {/* Visual Preview Window */}
                <div className="w-full h-40 rounded-[2px] overflow-hidden border border-black/10 bg-white">
                  <CardVisualArtwork type={card.visualType} />
                </div>

                {/* Card Copy */}
                <div className="mt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] text-[#3C3A36]/80">
                      {card.year} • {card.tag}
                    </p>
                    <h3 className="mt-1 font-sans text-xl font-bold tracking-tight text-[#1E1E1E]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#2C2A27]/85">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardOpen(card.id);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#1E1E1E] hover:underline"
                    >
                      open <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
