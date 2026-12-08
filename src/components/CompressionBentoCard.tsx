import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { bitratePresets, ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface CompressionBentoCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const CompressionBentoCard: React.FC<CompressionBentoCardProps> = ({
  project,
  onSelect,
}) => {
  const [presetIdx, setPresetIdx] = useState<number>(3);
  const active = bitratePresets[presetIdx];

  return (
    <SpotlightCard
      ornament="bow"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="lg:col-span-7 flex flex-col justify-between"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
            <span className="font-medium text-[#0071E3]">Featured Research</span>
            <span>·</span>
            <span className="tabular-nums">{project.period}</span>
          </div>

          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#1D1D1F] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#515154]">
            {project.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="self-start shrink-0 rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#E8E8ED]"
        >
          Details
        </button>
      </div>

      {/* Editorial Bitrate Comparison Chart */}
      <div className="mt-6 rounded-2xl border border-black/[0.06] bg-[#F5F5F7]/80 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold text-[#1D1D1F]">
              Bitrate Stress Benchmark
            </div>
            <div className="mt-0.5 text-xs text-[#6E6E73]">
              ~{active.label} · {active.codecNote}
            </div>
          </div>

          {/* Apple-style Segmented Control */}
          <div className="inline-flex items-center rounded-xl bg-black/[0.06] p-1">
            {bitratePresets.map((preset, idx) => {
              const selected = idx === presetIdx;
              return (
                <button
                  key={preset.kbps}
                  type="button"
                  onClick={() => setPresetIdx(idx)}
                  className={[
                    'rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums transition-all',
                    selected
                      ? 'bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]',
                  ].join(' ')}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 space-y-3.5">
          {/* Motion-Based Breathing */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#1D1D1F]">
                Motion-based breathing
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#0071E3]">
                {active.motionSuccess}% success
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/[0.07]">
              <motion.div
                animate={{ width: `${active.motionSuccess}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="h-full rounded-full bg-[#0071E3]"
              />
            </div>
          </div>

          {/* Color-Based rPPG */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#515154]">
                Color-based rPPG signal
              </span>
              <span className="font-mono font-medium tabular-nums text-[#6E6E73]">
                {active.colorRppgScore} / 100
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/[0.07]">
              <motion.div
                animate={{ width: `${active.colorRppgScore}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="h-full rounded-full bg-[#86868B]"
              />
            </div>
          </div>

          {/* Compression-Augmented PyTorch */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#1D1D1F]">
                PyTorch (compression-augmented vs. baseline)
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#1D1D1F]">
                {active.augmentedPyTorchGain}
              </span>
            </div>
            <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-black/[0.07]">
              <motion.div
                animate={{ width: `${active.baselinePyTorchScore}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="absolute inset-y-0 left-0 rounded-full bg-[#AEAEB2]"
              />
              <motion.div
                animate={{ width: `${active.augmentedPyTorchScore}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="h-full rounded-full bg-[#1D1D1F]"
              />
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#6E6E73]">
          {active.summary}
        </p>
      </div>

      {/* Footer Stack & Links */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-xs text-[#6E6E73]">
          {project.tags.join(' · ')}
        </span>

        <div className="flex items-center gap-2">
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7]"
            >
              <span>Code</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6E73]" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#0071E3] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#0077ED]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};
