import React from 'react';
import { Linkedin, Mail, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-black/10 py-8 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5D5A54]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <span className="font-semibold text-[#1E1E1E]">
            {portfolioData.personal.name}
          </span>
          <span>•</span>
          <span>{portfolioData.personal.location}</span>
          <span>•</span>
          <span>Built with React &amp; Tailwind CSS</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolioData.personal.email}`}
            aria-label="Send email"
            className="p-2 rounded-full bg-white border border-black/10 text-[#1E1E1E] hover:bg-[#FCE073] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
          <a
            href={portfolioData.personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile"
            className="p-2 rounded-full bg-white border border-black/10 text-[#1E1E1E] hover:bg-[#C4E5FF] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-black/10 text-[#1E1E1E] font-medium hover:bg-[#1E1E1E] hover:text-white transition-colors"
          >
            Top
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
