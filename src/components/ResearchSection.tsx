import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ncsuResearch } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const ResearchSection: React.FC = () => {
  return (
    <section id="research" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
            Research Experience
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#86868B]">
            {ncsuResearch.institution} · 2024
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 8 Cols: NC State Research Narrative */}
          <SpotlightCard
            ornament="holly"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0071E3]">
                    {ncsuResearch.institution}
                  </span>
                  <span>·</span>
                  <span className="font-medium text-[#1D1D1F]">
                    {ncsuResearch.role}
                  </span>
                </div>
                <span className="font-mono tabular-nums text-[#86868B]">
                  {ncsuResearch.period} · {ncsuResearch.location}
                </span>
              </div>

              <div className="mt-1.5 text-xs text-[#6E6E73]">
                Advised by <span className="font-medium text-[#1D1D1F]">{ncsuResearch.advisor}</span> ·{' '}
                {ncsuResearch.program}
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#1D1D1F] sm:text-2xl">
                {ncsuResearch.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#515154]">
                {ncsuResearch.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-black/[0.06] pt-4">
                {ncsuResearch.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#515154]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0071E3]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4 text-xs">
              <span className="text-[#6E6E73]">
                {ncsuResearch.tags.join(' · ')}
              </span>

              <a
                href={ncsuResearch.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0071E3] px-3.5 py-1.5 font-medium text-white transition hover:bg-[#0077ED]"
              >
                <span>GEARS Certificate (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>

          {/* Right 4 Cols: Fibonacci-Heap Overlay Topology Diagram */}
          <SpotlightCard
            ornament="bauble"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-semibold text-[#1D1D1F]">
                Overlay Topology Model
              </div>
              <p className="mt-0.5 text-xs text-[#6E6E73]">
                Hybrid push-pull root ring &amp; peer trees
              </p>

              {/* Clean Apple Daylight Topology Diagram */}
              <div className="mt-4 rounded-2xl border border-black/[0.05] bg-[#F5F5F7] p-3">
                <svg viewBox="0 0 280 154" className="w-full h-auto block">
                  {/* Root Ring Connections */}
                  <line x1="72" y1="36" x2="140" y2="36" stroke="#0071E3" strokeWidth="1.6" strokeDasharray="3 3" />
                  <line x1="140" y1="36" x2="208" y2="36" stroke="#0071E3" strokeWidth="1.6" strokeDasharray="3 3" />

                  {/* Tree Links from Roots */}
                  <line x1="72" y1="36" x2="44" y2="86" stroke="rgba(29,29,31,0.22)" strokeWidth="1.4" />
                  <line x1="72" y1="36" x2="96" y2="86" stroke="rgba(29,29,31,0.22)" strokeWidth="1.4" />

                  <line x1="140" y1="36" x2="140" y2="86" stroke="rgba(29,29,31,0.22)" strokeWidth="1.4" />
                  <line x1="140" y1="86" x2="118" y2="128" stroke="rgba(29,29,31,0.18)" strokeWidth="1.2" />
                  <line x1="140" y1="86" x2="162" y2="128" stroke="rgba(29,29,31,0.18)" strokeWidth="1.2" />

                  <line x1="208" y1="36" x2="188" y2="86" stroke="rgba(29,29,31,0.22)" strokeWidth="1.4" />
                  <line x1="208" y1="36" x2="236" y2="86" stroke="rgba(29,29,31,0.22)" strokeWidth="1.4" />

                  {/* Peer Push-Pull Cross Links */}
                  <line x1="96" y1="86" x2="140" y2="86" stroke="rgba(0,113,227,0.3)" strokeWidth="1.2" strokeDasharray="2 2" />
                  <line x1="140" y1="86" x2="188" y2="86" stroke="rgba(0,113,227,0.3)" strokeWidth="1.2" strokeDasharray="2 2" />

                  {/* Root Nodes */}
                  {[72, 140, 208].map((rx) => (
                    <g key={rx}>
                      <circle cx={rx} cy={36} r="10" fill="rgba(0,113,227,0.14)" />
                      <circle cx={rx} cy={36} r="5.5" fill="#0071E3" />
                    </g>
                  ))}

                  {/* Tier-1 Peer Nodes */}
                  {[44, 96, 140, 188, 236].map((px) => (
                    <circle key={px} cx={px} cy={86} r="4.5" fill="#1D1D1F" />
                  ))}

                  {/* Leaf Nodes */}
                  {[118, 162].map((lx) => (
                    <circle key={lx} cx={lx} cy={128} r="3.8" fill="#6E6E73" />
                  ))}

                  <text
                    x="140"
                    y="16"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily='"JetBrains Mono", monospace'
                    fill="#0071E3"
                  >
                    Fibonacci-Heap Root List
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 divide-y divide-black/[0.06] border-t border-black/[0.06]">
              {ncsuResearch.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 last:pb-0">
                  <div className="text-[11px] text-[#86868B]">{spec.label}</div>
                  <div className="mt-0.5 text-xs font-semibold text-[#1D1D1F]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
