import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { lifestyleItems, profile } from '../data/portfolio';
import { CS2ReflexCard } from './CS2ReflexCard';
import { ScarfPortrait } from './HolidayElements';
import { SpotlightCard } from './SpotlightCard';

interface LifestyleContactBentoProps {
  holidayEnabled: boolean;
}

export const LifestyleContactBento: React.FC<LifestyleContactBentoProps> = ({
  holidayEnabled,
}) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [melbourneTime, setMelbourneTime] = useState('');
  const [copied, setCopied] = useState(false);

  const activePhoto = lifestyleItems[activePhotoIdx];

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-AU', {
          timeZone: profile.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setMelbourneTime(formatted);
      } catch {
        setMelbourneTime('--:--');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="about" className="py-10 pb-20 sm:py-14 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
            Beyond Code &amp; Contact
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#86868B]">
            Melbourne · {melbourneTime}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 5 Cols: Clean 4-Photo Gallery Bento */}
          <SpotlightCard
            noPadding
            ornament="bow"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-t-[28px] bg-[#F5F5F7]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-white/80">
                    {activePhoto.tag}
                  </div>
                  <div className="mt-0.5 text-lg font-semibold text-white">
                    {activePhoto.title}
                  </div>
                  <p className="mt-0.5 text-xs text-white/85">
                    {activePhoto.caption}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5 rounded-b-[28px] bg-white p-3.5">
              {lifestyleItems.map((item, idx) => {
                const selected = idx === activePhotoIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={[
                      'overflow-hidden rounded-2xl border transition-all text-left',
                      selected
                        ? 'border-[#1D1D1F] ring-2 ring-[#0071E3]/25'
                        : 'border-black/[0.06] opacity-70 hover:opacity-100',
                    ].join(' ')}
                  >
                    <div className="h-14 w-full overflow-hidden bg-[#F5F5F7]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>

          {/* 3 Cols: Counter-Strike 2 Reflex Card */}
          <CS2ReflexCard />

          {/* 4 Cols: Clean Warm Stone Contact Card */}
          <SpotlightCard
            variant="stone"
            ornament="bells"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5">
                <ScarfPortrait
                  src={profile.portraitUrl}
                  alt={profile.name}
                  size="md"
                  holidayEnabled={holidayEnabled}
                />
                <div>
                  <h3 className="text-lg font-semibold text-[#1D1D1F]">
                    Get in touch
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6E6E73]">
                    Open to software engineering, computer vision, and AI roles.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between rounded-2xl border border-black/[0.07] bg-white/90 px-4 py-3 text-left transition hover:bg-white"
                >
                  <span className="truncate font-mono text-xs text-[#1D1D1F]">
                    {profile.email}
                  </span>
                  <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#0071E3]">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-black/[0.07] bg-white/90 px-4 py-2.5 text-xs font-medium text-[#1D1D1F] transition hover:bg-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6E73]" />
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-black/[0.07] bg-white/90 px-4 py-2.5 text-xs font-medium text-[#1D1D1F] transition hover:bg-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6E73]" />
                  </a>
                </div>
              </div>
            </div>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] py-3 text-xs font-medium text-white transition hover:bg-[#333336]"
            >
              <span>Download Full CV (PDF)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
