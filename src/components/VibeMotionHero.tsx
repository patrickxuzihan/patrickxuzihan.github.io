import React, { useEffect, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { ArrowUpRight, Check, Copy, Gift, Pause, Play, RotateCcw } from 'lucide-react';
import { keynoteChapters, profile } from '../data/portfolio';
import { AppleKeynoteComposition } from './AppleKeynoteComposition';
import { CardHolidayTrim, ScarfPortrait } from './HolidayElements';

interface VibeMotionHeroProps {
  holidayEnabled: boolean;
}

export const VibeMotionHero: React.FC<VibeMotionHeroProps> = ({
  holidayEnabled,
}) => {
  const playerRef = useRef<PlayerRef>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      setCurrentFrame(e.detail.frame);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    player.addEventListener('frameupdate', onFrameUpdate);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
    };
  }, []);

  const activeChapter =
    keynoteChapters.find(
      (c) => currentFrame >= c.startFrame && currentFrame <= c.endFrame
    ) ?? keynoteChapters[0];

  const handleSeekChapter = (seekFrame: number) => {
    const player = playerRef.current;
    if (!player) return;
    player.seekTo(seekFrame);
    setCurrentFrame(seekFrame);
  };

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    player.toggle();
  };

  const handleReplay = () => {
    const player = playerRef.current;
    if (!player) return;
    player.seekTo(0);
    player.play();
    setCurrentFrame(0);
  };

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
    <section id="keynote" className="pt-8 pb-8 sm:pt-12 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Clean Editorial Intro Header */}
        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5">
              {holidayEnabled && (
                <ScarfPortrait
                  src={profile.portraitUrl}
                  alt={profile.name}
                  size="sm"
                  holidayEnabled={holidayEnabled}
                />
              )}
              <div className="flex items-baseline gap-3">
                <h1 className="text-4xl font-bold tracking-[-0.035em] text-[#1D1D1F] sm:text-5xl">
                  {profile.name}
                </h1>
                <span className="text-sm font-medium text-[#86868B]">
                  {profile.chineseName} · {profile.preferredName}
                </span>
              </div>
            </div>

            <p className="mt-3 text-base leading-relaxed text-[#515154] sm:text-[17px]">
              Master of IT student at the{' '}
              <span className="font-medium text-[#1D1D1F]">University of Melbourne</span> and{' '}
              <span className="font-medium text-[#1D1D1F]">UW–Madison</span> CS alumnus.
              I build video-based physiological signal pipelines and reliable data systems.
            </p>
          </div>

          {/* Direct Actions */}
          <div className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-2">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#333336]"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={profile.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0077ED]"
            >
              <span>Live ML Lab</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#1D1D1F] backdrop-blur-md transition hover:bg-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#6E6E73]" />
                  <span>Email</span>
                </>
              )}
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#1D1D1F] backdrop-blur-md transition hover:bg-white"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6E73]" />
            </a>
          </div>
        </div>

        {/* Prominent Apple Keynote Remotion Stage */}
        <div className="relative rounded-[32px] border border-black/[0.07] bg-white/90 p-2.5 sm:p-3.5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          <CardHolidayTrim variant="pine" showBottomAccent />
          <div className="overflow-hidden rounded-[24px] border border-black/[0.05] bg-[#F5F5F7]">
            <Player
              ref={playerRef}
              component={AppleKeynoteComposition}
              durationInFrames={720}
              compositionWidth={1280}
              compositionHeight={720}
              fps={60}
              autoPlay
              loop
              controls={false}
              clickToPlay
              acknowledgeRemotionLicense
              style={{
                width: '100%',
                aspectRatio: '16 / 9',
                display: 'block',
              }}
            />
          </div>

          {/* Interactive Apple Keynote Scene Bar */}
          <div className="mt-2.5 flex flex-col gap-2.5 px-1.5 pb-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {keynoteChapters.map((chapter) => {
                const selected = chapter.id === activeChapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleSeekChapter(chapter.seekFrame)}
                    className={[
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition',
                      selected
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]',
                    ].join(' ')}
                  >
                    <span className="font-mono text-[10px] opacity-70">
                      {chapter.index}
                    </span>
                    <span>{chapter.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              {holidayEnabled && (
                <a
                  href="#holiday-scene"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('holiday-scene')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0071E3]/20 bg-[#0071E3]/8 px-2.5 py-1 text-[11px] font-medium text-[#0071E3] transition hover:bg-[#0071E3]/14"
                >
                  <Gift className="h-3 w-3" />
                  <span>Unwrap Gifts</span>
                </a>
              )}

              <span className="font-mono text-[11px] tabular-nums text-[#86868B]">
                {(currentFrame / 60).toFixed(1)}s / 12.0s
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pause keynote film' : 'Play keynote film'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F] transition hover:bg-[#E8E8ED]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay keynote film"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F] transition hover:bg-[#E8E8ED]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
