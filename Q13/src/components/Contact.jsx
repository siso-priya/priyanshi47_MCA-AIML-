import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  FileText,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="rounded-3xl bg-[#FAF8F4] border border-black/10 p-7 sm:p-12 shadow-card relative overflow-hidden"
        >
          {/* Decorative sticky note accents */}
          <div className="hidden sm:block absolute -right-6 -top-6 w-28 h-28 bg-[#FCE073] rotate-12 opacity-75 pointer-events-none" />
          <div className="hidden sm:block absolute right-14 -bottom-8 w-24 h-24 bg-[#C4F4C7] -rotate-6 opacity-75 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D5A54]">
                Get in Touch
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1E1E1E] leading-tight">
                Open to internships &amp; entry-level opportunities in web &amp; digital marketing.
              </h2>
              <p className="mt-3 text-sm text-[#5D5A54] leading-relaxed max-w-xl">
                Looking for a role to gain practical experience and contribute across
                frontend development, digital campaigns, content creation, and brand
                engagement.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FCE073] border-[1.5px] border-[#1E1E1E] shadow-cta text-sm font-semibold text-[#1E1E1E] hover:bg-[#f9d64d] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume (PDF)
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-black/15 text-sm font-medium text-[#1E1E1E] hover:bg-black/5 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Preview Resume
                </button>
              </div>
            </div>

            {/* Contact Links Stack */}
            <div className="lg:col-span-5 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-white border border-black/10">
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#DFC5FE] border border-black/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#1E1E1E]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase text-[#5D5A54]">Email</p>
                    <p className="text-xs sm:text-sm font-medium text-[#1E1E1E] truncate group-hover:underline">
                      {portfolioData.personal.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg hover:bg-black/5 text-[#5D5A54] hover:text-[#1E1E1E] transition-colors shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${portfolioData.personal.phoneHref}`}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-black/10 hover:border-black/25 transition-colors group"
              >
                <span className="w-9 h-9 rounded-xl bg-[#C4E5FF] border border-black/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#1E1E1E]" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#5D5A54]">Phone</p>
                  <p className="text-xs sm:text-sm font-medium text-[#1E1E1E] group-hover:underline">
                    {portfolioData.personal.phone}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={portfolioData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-black/10 hover:border-black/25 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[#C4F4C7] border border-black/10 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-[#1E1E1E]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase text-[#5D5A54]">
                      LinkedIn
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#1E1E1E] truncate group-hover:underline">
                      {portfolioData.personal.linkedinDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#5D5A54] shrink-0" />
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-black/10">
                <span className="w-9 h-9 rounded-xl bg-[#FFD4A3] border border-black/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#1E1E1E]" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#5D5A54]">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#1E1E1E]">
                    {portfolioData.personal.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
