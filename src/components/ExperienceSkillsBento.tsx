import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { education, experiences, skillGroups } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const ExperienceSkillsBento: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('iflytek');

  return (
    <section id="experience" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
            Industry Experience &amp; Education
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#86868B]">
            Industry · Education · Stack
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 Cols: Clean Hairline Experience List */}
          <SpotlightCard
            ornament="pine"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="flex items-baseline justify-between pb-4">
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Industry Experience
              </h3>
              <span className="text-xs text-[#86868B]">
                Click a role to expand
              </span>
            </div>

            <div className="divide-y divide-black/[0.06] border-t border-black/[0.06]">
              {experiences.map((exp) => {
                const isOpen = expandedId === exp.id;
                return (
                  <div key={exp.id} className="py-1">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                      className="flex w-full items-start justify-between gap-4 py-3.5 text-left"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#1D1D1F]">
                          {exp.role}
                        </div>
                        <div className="mt-0.5 text-xs text-[#6E6E73]">
                          {exp.organization} · {exp.location}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="hidden sm:inline font-mono text-xs tabular-nums text-[#86868B]">
                          {exp.period}
                        </span>
                        <ChevronDown
                          className={[
                            'h-4 w-4 text-[#86868B] transition-transform duration-200',
                            isOpen ? 'rotate-180 text-[#1D1D1F]' : '',
                          ].join(' ')}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 space-y-2.5">
                            <div className="sm:hidden font-mono text-[11px] tabular-nums text-[#86868B]">
                              {exp.period}
                            </div>
                            <ul className="space-y-1.5">
                              {exp.bullets.map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#515154]"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#86868B]" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                              <span className="text-[#86868B]">
                                {exp.tags.join(' · ')}
                              </span>
                              {exp.certificateUrl && (
                                <a
                                  href={exp.certificateUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-0.5 font-medium text-[#0071E3] hover:underline"
                                >
                                  <span>GEARS Certificate</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          {/* Right 5 Cols: Stacked Education + Typographic Stack */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <SpotlightCard
              ornament="holly"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Education
              </h3>

              <div className="mt-4 divide-y divide-black/[0.06] border-t border-black/[0.06]">
                {education.map((edu) => (
                  <div key={edu.id} className="py-3.5 first:pt-3.5 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="text-sm font-semibold text-[#1D1D1F]">
                        {edu.school}
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-[#86868B]">
                        {edu.period}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[#0071E3]">
                      {edu.degree}
                    </div>
                    <div className="mt-1 text-xs text-[#6E6E73]">
                      {edu.location}
                      {edu.detail ? ` · ${edu.detail}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard
              ornament="candy"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex-1"
            >
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Technical Stack
              </h3>

              <div className="mt-4 divide-y divide-black/[0.06] border-t border-black/[0.06]">
                {skillGroups.map((group) => (
                  <div key={group.id} className="py-3 last:pb-0">
                    <div className="text-xs font-semibold text-[#1D1D1F]">
                      {group.category}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-[#515154]">
                      {group.skills.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
