import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-black/10 overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            {/* Modal Toolbar */}
            <div className="no-print px-5 py-3.5 bg-[#FAF8F4] border-b border-black/10 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#5D5A54]">
                Priyanshi_Sisodia_Resume.pdf
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/15 text-xs font-medium text-[#1E1E1E] hover:bg-black/5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E1E1E] text-white text-xs font-medium hover:bg-black/85"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-1.5 rounded-full hover:bg-black/10 text-[#1E1E1E]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Formatted Resume Document */}
            <div className="p-6 sm:p-10 overflow-y-auto text-[#1E1E1E] space-y-6 text-sm">
              <div className="border-b-2 border-[#1D4ED8] pb-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#1D4ED8] uppercase">
                  {portfolioData.personal.name}
                </h2>
                <p className="text-xs font-medium text-[#5D5A54] mt-0.5 uppercase">
                  {portfolioData.personal.location}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#1E1E1E]">
                  <span>{portfolioData.personal.email}</span>
                  <span>{portfolioData.personal.phone}</span>
                  <a
                    href={portfolioData.personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] underline"
                  >
                    {portfolioData.personal.linkedinDisplay}
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-[#1D4ED8]/40 pb-1 mb-2">
                  Summary
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {portfolioData.personal.summary}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-[#1D4ED8]/40 pb-1 mb-2">
                  Projects / Experience
                </h3>
                {portfolioData.experience.map((exp) => (
                  <div key={exp.id}>
                    <p className="font-bold text-xs sm:text-sm">
                      {exp.role.toUpperCase()} at {exp.company}
                    </p>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-[#1D4ED8]/40 pb-1 mb-2">
                  Skills
                </h3>
                <p className="font-semibold text-xs mb-1">Technical Skills:</p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm mb-3">
                  {portfolioData.skills.technical.map((group) => (
                    <li key={group.category}>
                      <span className="font-medium">{group.category}:</span>{' '}
                      {group.items.join(', ')}
                    </li>
                  ))}
                </ul>
                <p className="font-semibold text-xs mb-1">Professional Skills:</p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                  {portfolioData.skills.professional.map((p) => (
                    <li key={p.name}>{p.name}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-[#1D4ED8]/40 pb-1 mb-2">
                  Extra / Co-Curricular Activities
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                  {portfolioData.certifications.map((cert) => (
                    <li key={cert.title}>
                      {cert.title} — {cert.issuer}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-[#1D4ED8]/40 pb-1 mb-2">
                  Education
                </h3>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  {portfolioData.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col sm:flex-row sm:justify-between gap-1"
                    >
                      <span>
                        <strong className="font-semibold">{edu.degree}</strong> |{' '}
                        {edu.institution} ({edu.score})
                      </span>
                      <span className="text-[#5D5A54] font-medium">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-[#1D4ED8]/40 pb-1 mb-2">
                  Declaration
                </h3>
                <p className="text-xs sm:text-sm">{portfolioData.personal.declaration}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
