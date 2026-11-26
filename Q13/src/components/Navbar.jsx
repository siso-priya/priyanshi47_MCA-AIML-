import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, Menu, X, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

export default function Navbar({ activeSection, onOpenResume, onSelectHighlight }) {
  const [worksOpen, setWorksOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const closeOnScroll = () => setWorksOpen(false);
    window.addEventListener('scroll', closeOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', closeOnScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setWorksOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHighlightPick = (highlightId) => {
    setWorksOpen(false);
    setMobileOpen(false);
    onSelectHighlight(highlightId);
    const el = document.getElementById('overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 no-print bg-[#EDEAE2]/85 backdrop-blur-md border-b border-black/[0.04]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        {/* Brand Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="text-[15px] font-medium tracking-tight text-[#1E1E1E] hover:opacity-75 transition-opacity"
        >
          {portfolioData.personal.name}
        </a>

        {/* Desktop Pill Nav matching reference */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center bg-white/95 border border-black/10 rounded-full px-1.5 py-1.5 shadow-pill gap-0.5 relative"
        >
          {portfolioData.navLinks.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'work' && activeSection === 'overview');

            if (item.hasDropdown) {
              return (
                <div key={item.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setWorksOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                      isActive
                        ? 'bg-[#1E1E1E] text-white'
                        : 'text-[#3C3A36] hover:bg-black/5'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        worksOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {worksOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.16 }}
                        className="absolute right-0 mt-2.5 w-64 bg-white border border-black/10 rounded-2xl shadow-card p-2 z-50"
                      >
                        <button
                          type="button"
                          onClick={() => handleNavClick('work')}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#1E1E1E] hover:bg-[#EDEAE2]/70 transition-colors flex items-center justify-between"
                        >
                          <span>All Experience &amp; Highlights</span>
                          <span className="font-mono text-[10px] text-[#5D5A54]">04</span>
                        </button>
                        <div className="my-1 border-t border-black/5" />
                        {portfolioData.highlights.map((h) => (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => handleHighlightPick(h.id)}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#EDEAE2]/60 transition-colors flex items-center gap-2.5"
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                              style={{ backgroundColor: h.cardBg }}
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-[#1E1E1E] truncate">
                                {h.title}
                              </div>
                              <div className="text-[11px] text-[#5D5A54] truncate">
                                {h.year} • {h.tag}
                              </div>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-[#1E1E1E] text-white'
                    : 'text-[#3C3A36] hover:bg-black/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#1E1E1E] hover:bg-[#FCE073]/60 transition-colors"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/10 text-xs font-medium text-[#1E1E1E] shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            CV
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-full bg-white border border-black/10 text-[#1E1E1E] shadow-sm"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md border-b border-black/10"
          >
            <div className="px-5 py-4 flex flex-col gap-1.5">
              {portfolioData.navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#1E1E1E] text-white'
                      : 'text-[#1E1E1E] hover:bg-[#EDEAE2]/70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-[#1E1E1E] hover:bg-[#EDEAE2]/70"
              >
                Contact
              </button>
              <div className="pt-2 mt-1 border-t border-black/10 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FCE073] border border-[#1E1E1E] text-xs font-semibold text-[#1E1E1E]"
                >
                  Preview Resume
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    downloadResumePdf();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1E1E1E] text-xs font-semibold text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
