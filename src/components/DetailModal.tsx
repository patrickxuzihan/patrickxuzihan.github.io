import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface DetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
                  <span className="font-medium text-[#0071E3]">{project.category}</span>
                  <span>·</span>
                  <span className="tabular-nums">{project.period}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-xl font-semibold tracking-tight text-[#1D1D1F] sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-[#6E6E73]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-[#F5F5F7] text-[#6E6E73] transition hover:text-[#1D1D1F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key Metrics */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-black/[0.06] bg-[#F5F5F7] p-3"
                >
                  <div className="text-[11px] text-[#6E6E73]">{m.label}</div>
                  <div className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[#1D1D1F]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem & Approach */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/[0.06] bg-[#F5F5F7]/70 p-4">
                <div className="text-xs font-semibold text-[#1D1D1F]">Challenge</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#515154]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-black/[0.06] bg-[#F5F5F7]/70 p-4">
                <div className="text-xs font-semibold text-[#1D1D1F]">Approach</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#515154]">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-5">
              <div className="text-xs font-semibold text-[#1D1D1F]">
                Highlights
              </div>
              <ul className="mt-2 space-y-2">
                {project.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#515154]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#86868B]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div className="mt-5 text-xs text-[#6E6E73]">
              {project.tags.join(' · ')}
            </div>

            {/* Links */}
            {(project.demoUrl || project.codeUrl || project.certificateUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-black/[0.06] pt-5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0077ED]"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#E8E8ED]"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6E73]" />
                  </a>
                )}
                {project.certificateUrl && (
                  <a
                    href={project.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#E8E8ED]"
                  >
                    <span>GEARS Certificate (PDF)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6E73]" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
