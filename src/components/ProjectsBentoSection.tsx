import React from 'react';
import { ProjectItem, projects } from '../data/portfolio';
import { CompressionBentoCard } from './CompressionBentoCard';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsBentoSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const compactCoursework = [
  'Database & Big Data (B-Tree SQL, Spark, Docker, gRPC)',
  'Medical Image CV (Filtering, KNN, LDA)',
  'ML, NLP & RL (Naive Bayes, NLP, RL)',
];

export const ProjectsBentoSection: React.FC<ProjectsBentoSectionProps> = ({
  onSelectProject,
}) => {
  const flagship = projects.find((p) => p.id === 'camera-breathing')!;
  const iflytek = projects.find((p) => p.id === 'iflytek-respiration')!;

  const pipelineStages = [
    { step: '01', name: 'YOLO Segmentation', detail: 'Subject and thoracic region mask' },
    { step: '02', name: 'Motion Rejection', detail: 'Body & side ROI selection' },
    { step: '03', name: 'SciPy DSP & FFT', detail: 'BPM estimation & classification' },
    { step: '04', name: 'PyTorch & JSON', detail: 'Diagnostic plots and export' },
  ];

  return (
    <section id="work" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
            Projects
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#86868B]">
            2025 — 2026
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Row 1 Left (7 cols): Interactive Breathing Compression Card */}
          <CompressionBentoCard project={flagship} onSelect={onSelectProject} />

          {/* Row 1 Right (5 cols): iFLYTEK Production Pipeline */}
          <SpotlightCard
            ornament="pine"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            onClick={() => onSelectProject(iflytek)}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                <span className="font-medium text-[#1D1D1F]">iFLYTEK Co., Ltd.</span>
                <span className="tabular-nums">{iflytek.period}</span>
              </div>

              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#1D1D1F]">
                {iflytek.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#515154]">
                {iflytek.summary}
              </p>

              {/* Clean Hairline-Separated Pipeline Steps */}
              <div className="mt-6 divide-y divide-black/[0.06] border-y border-black/[0.06]">
                {pipelineStages.map((stage) => (
                  <div
                    key={stage.step}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-[#86868B]">
                        {stage.step}
                      </span>
                      <span className="text-xs font-semibold text-[#1D1D1F]">
                        {stage.name}
                      </span>
                    </div>
                    <span className="text-xs text-[#6E6E73] text-right">
                      {stage.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs">
              <span className="text-[#6E6E73]">
                {iflytek.tags.slice(0, 4).join(' · ')}
              </span>
              <span className="font-medium text-[#0071E3]">Inspect →</span>
            </div>
          </SpotlightCard>

          {/* Slim Compact Academic Coursework Footnote Strip */}
          <div className="lg:col-span-12 rounded-2xl border border-black/[0.05] bg-white/65 px-5 py-3.5 backdrop-blur-md">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
              <span className="shrink-0 text-xs font-medium text-[#86868B]">
                Academic Coursework · UW–Madison
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#515154]">
                {compactCoursework.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {idx < compactCoursework.length - 1 && (
                      <span className="text-[#D2D2D7]">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
