import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ArrowDownRight, Plus, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  PottedPlantSticker,
  CoffeeCupSticker,
  HeartSticker,
  GlobeSticker,
  MicSparkleSticker,
  HeroCharacterDoodle,
  PolaroidEditorialAvatar,
} from './DoodleStickers';

const NOTE_COLORS = ['#FCE073', '#DFC5FE', '#C4F4C7', '#C4E5FF', '#FFC8E2'];

function SplitFlapRow({ text, totalCols = 14 }) {
  const padded = text.toUpperCase().padEnd(totalCols, ' ').slice(0, totalCols);
  return (
    <div className="flex gap-[3px]">
      {padded.split('').map((ch, idx) => (
        <span key={idx} className="split-flap-tile">
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </div>
  );
}

export default function Hero({ onOpenResume, activeSection }) {
  const [customNotes, setCustomNotes] = useState([]);
  const [addingNote, setAddingNote] = useState(false);
  const [draftText, setDraftText] = useState('');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) return;
    setCustomNotes((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: trimmed,
        color: NOTE_COLORS[prev.length % NOTE_COLORS.length],
        rotate: (prev.length % 2 === 0 ? -1 : 1) * (1.5 + (prev.length % 3)),
      },
    ]);
    setDraftText('');
    setAddingNote(false);
  };

  const sections = [
    { id: 'home', label: 'hello' },
    { id: 'work', label: 'work' },
    { id: 'overview', label: 'overview' },
    { id: 'skills', label: 'skills' },
    { id: 'about', label: 'about' },
    { id: 'contact', label: 'contact' },
  ];

  return (
    <section
      id="home"
      className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-8 overflow-hidden"
    >
      {/* Right-edge floating section rail matching reference */}
      <aside
        aria-label="Section indicator"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 no-print"
      >
        {sections.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              className="group flex items-center gap-2 text-[11px] font-mono transition-all"
            >
              <span
                className={`transition-opacity ${
                  active
                    ? 'opacity-100 text-[#1E1E1E] font-medium'
                    : 'opacity-0 group-hover:opacity-70 text-[#5D5A54]'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? 'w-[3px] h-3.5 bg-[#1E1E1E]'
                    : 'w-1.5 h-1.5 bg-[#1E1E1E]/25 group-hover:bg-[#1E1E1E]/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Main Pinboard Canvas */}
      <div className="max-w-5xl mx-auto">
        {/* Desktop Pinboard Layout (lg+) matching exact spatial arrangement of reference */}
        <div className="relative lg:min-h-[540px] flex flex-col lg:block gap-6 items-center">
          {/* Sticker: Potted Plant (top left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block absolute left-10 top-6 w-12 z-10 pointer-events-none"
          >
            <PottedPlantSticker />
          </motion.div>

          {/* Sticker: Globe / Sparkle (top center-right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="hidden lg:block absolute left-[56%] top-2 w-10 z-10 pointer-events-none"
          >
            <GlobeSticker />
          </motion.div>

          {/* 1. Lavender Sticky Note — edu & experience */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.18}
            whileHover={{ scale: 1.02, rotate: -1 }}
            whileDrag={{ scale: 1.04, zIndex: 40, cursor: 'grabbing' }}
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -2.5 }}
            transition={{ duration: 0.45 }}
            className="w-full max-w-[260px] lg:w-[215px] lg:absolute lg:left-2 lg:top-[115px] bg-[#DFC5FE] p-5 shadow-note cursor-grab z-20 rounded-[2px]"
          >
            <p className="font-mono text-[10px] text-[#3F2E56] mb-3">
              {portfolioData.heroStickyLeft.title}
            </p>
            <div className="space-y-3 text-[12px] leading-snug text-[#1E1E1E]">
              {portfolioData.heroStickyLeft.items.map((entry) => (
                <div key={entry.heading}>
                  <p className="font-semibold">{entry.heading}</p>
                  <p className="text-[#3C2F4F] text-[11px]">{entry.sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-2 flex items-center gap-3 text-[11px] font-medium text-[#1E1E1E]">
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="inline-flex items-center gap-1 hover:underline"
              >
                About me <ArrowRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-0.5 hover:underline"
              >
                Resume <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>

          {/* 2. Large Warm Yellow Sticky Note — Hero Headline */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.15}
            whileHover={{ scale: 1.015 }}
            whileDrag={{ scale: 1.03, zIndex: 40, cursor: 'grabbing' }}
            initial={{ opacity: 0, y: 18, rotate: 0.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0.5 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="w-full max-w-[360px] lg:w-[300px] lg:min-h-[295px] lg:absolute lg:left-[24%] lg:top-0 bg-[#FCE073] p-6 shadow-note cursor-grab z-20 flex flex-col justify-between rounded-[2px]"
          >
            <div>
              <p className="font-serif italic text-[13px] text-[#4C4118] mb-2">
                {portfolioData.personal.greeting}
              </p>
              <div className="relative pr-14">
                <h1 className="font-serif text-[27px] sm:text-[30px] leading-[1.08] tracking-tight text-[#1E1E1E] font-normal">
                  {portfolioData.personal.heroHeadline}
                </h1>
                <div className="absolute -right-2 top-8 w-20 pointer-events-none">
                  <HeroCharacterDoodle />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[10px] tracking-wide text-[#4C4118]">
              {portfolioData.personal.heroTags.map((tag, i) => (
                <span key={tag}>
                  {tag}
                  {i < portfolioData.personal.heroTags.length - 1 ? ' •' : ''}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 3. White Split-Flap Boarding Card (top right) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.18}
            whileHover={{ scale: 1.02, rotate: 0.5 }}
            whileDrag={{ scale: 1.04, zIndex: 40, cursor: 'grabbing' }}
            initial={{ opacity: 0, y: 20, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="w-full max-w-[330px] lg:w-[310px] lg:absolute lg:right-4 lg:top-3 bg-[#FAF8F4] border border-black/5 px-4 py-4 shadow-note cursor-grab z-20 rounded-[3px]"
          >
            <p className="font-serif text-[12px] text-[#5D5A54] mb-2.5">
              {portfolioData.personal.name} — {portfolioData.personal.roleTag}
            </p>
            <div className="space-y-1.5 overflow-x-auto pb-0.5">
              {portfolioData.personal.splitFlapRows.map((row) => (
                <SplitFlapRow key={row} text={row} totalCols={12} />
              ))}
            </div>
          </motion.div>

          {/* 4. Polaroid Card (center-right) */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.18}
            whileHover={{ scale: 1.03, rotate: 1 }}
            whileDrag={{ scale: 1.05, zIndex: 40, cursor: 'grabbing' }}
            initial={{ opacity: 0, y: 24, rotate: 2.5 }}
            animate={{ opacity: 1, y: 0, rotate: 2.5 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="w-[210px] lg:w-[180px] lg:absolute lg:left-[50%] lg:top-[128px] bg-white p-2.5 pb-5 shadow-note cursor-grab z-30 rounded-[2px]"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#1E1E1E]">
              <PolaroidEditorialAvatar />
            </div>
            <p className="mt-2.5 font-serif text-[12px] text-[#3C3A36]">
              {portfolioData.personal.name}
            </p>
          </motion.div>

          {/* Sticker: Heart (right of polaroid) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:block absolute right-14 top-[172px] w-10 z-10 pointer-events-none"
          >
            <HeartSticker />
          </motion.div>

          {/* 5. Mint Green Sticky Note — Core Strengths */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.18}
            whileHover={{ scale: 1.02, rotate: -0.5 }}
            whileDrag={{ scale: 1.04, zIndex: 40, cursor: 'grabbing' }}
            initial={{ opacity: 0, y: 24, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="w-full max-w-[290px] lg:w-[240px] lg:absolute lg:right-8 lg:top-[250px] bg-[#C4F4C7] p-5 shadow-note cursor-grab z-20 rounded-[2px]"
          >
            <p className="font-mono text-[10px] text-[#1D4B26] mb-3">
              {portfolioData.heroCoreStrengths.title}
            </p>
            <div className="space-y-2">
              {portfolioData.heroCoreStrengths.items.map((strength) => (
                <div
                  key={strength}
                  className="bg-white/45 border border-black/10 px-2.5 py-1.5 text-[11px] font-medium text-[#1E1E1E] rounded-[2px]"
                >
                  {strength}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Sticker: Coffee Cup (bottom center-left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.32 }}
            className="hidden lg:block absolute left-[41%] top-[330px] w-12 z-10 pointer-events-none"
          >
            <CoffeeCupSticker />
          </motion.div>

          {/* Sticker: Mic & Speaker Badge (bottom left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 }}
            className="hidden lg:block absolute left-[18%] top-[405px] w-16 z-10 pointer-events-none"
          >
            <MicSparkleSticker />
          </motion.div>

          {/* User-created draggable sticky notes */}
          {customNotes.map((note, idx) => (
            <motion.div
              key={note.id}
              drag
              dragElastic={0.1}
              initial={{ opacity: 0, scale: 0.85, rotate: note.rotate }}
              animate={{ opacity: 1, scale: 1, rotate: note.rotate }}
              style={{
                backgroundColor: note.color,
              }}
              className={`w-48 p-4 shadow-note cursor-grab z-30 rounded-[2px] ${
                idx % 2 === 0
                  ? 'lg:absolute lg:left-[34%] lg:top-[355px]'
                  : 'lg:absolute lg:left-[54%] lg:top-[355px]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="font-mono text-[9px] uppercase tracking-wider text-black/50">
                  visitor note
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCustomNotes((prev) => prev.filter((n) => n.id !== note.id))
                  }
                  aria-label="Remove sticky note"
                  className="text-black/50 hover:text-black"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <p className="text-xs font-medium text-[#1E1E1E] break-words">
                {note.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Center CTA Pill & Add Sticky Note Control */}
        <div className="mt-10 lg:mt-4 flex flex-col items-center gap-3 relative z-30">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ y: 1 }}
            onClick={() => scrollTo('work')}
            className="bg-[#FDF7E2] border-[1.5px] border-[#1E1E1E] shadow-cta rounded-2xl px-6 py-3 text-center transition-all hover:bg-[#FCE073]/75"
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1E1E]">
              See my work
              <ArrowDownRight className="w-4 h-4" />
            </span>
            <span className="block font-mono text-[10px] text-[#5D5A54] mt-0.5">
              RiseUPP, Certifications &amp; Tech
            </span>
          </motion.button>

          {!addingNote ? (
            <button
              type="button"
              onClick={() => setAddingNote(true)}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5D5A54] hover:text-[#1E1E1E] transition-colors"
            >
              <Plus className="w-3 h-3" />
              add a sticky note
            </button>
          ) : (
            <form
              onSubmit={handleAddNote}
              className="flex items-center gap-2 bg-white border border-black/15 rounded-full px-3 py-1.5 shadow-sm"
            >
              <input
                type="text"
                maxLength={80}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="Write a quick note..."
                autoFocus
                className="text-xs bg-transparent outline-none w-44 text-[#1E1E1E] placeholder:text-[#5D5A54]/70"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded-full bg-[#1E1E1E] text-white text-[11px] font-medium"
              >
                Stick
              </button>
              <button
                type="button"
                onClick={() => {
                  setAddingNote(false);
                  setDraftText('');
                }}
                aria-label="Cancel sticky note"
                className="p-1 text-[#5D5A54] hover:text-[#1E1E1E]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
