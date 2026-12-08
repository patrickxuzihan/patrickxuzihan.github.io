import React, { useRef, useState } from 'react';
import { SpotlightCard } from './SpotlightCard';

interface TargetPos {
  x: number; // percentage 16..84
  y: number; // percentage 22..78
}

export const CS2ReflexCard: React.FC = () => {
  const [target, setTarget] = useState<TargetPos>({ x: 56, y: 46 });
  const [hits, setHits] = useState<number>(0);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);
  const [burstKey, setBurstKey] = useState<number>(0);
  const spawnTimeRef = useRef<number>(performance.now());

  const handleHitTarget = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const now = performance.now();
    const elapsed = Math.max(95, Math.round(now - spawnTimeRef.current));

    if (hits > 0) {
      setLastMs(elapsed);
      setBestMs((prev) => (prev === null ? elapsed : Math.min(prev, elapsed)));
    } else {
      setLastMs(elapsed);
      setBestMs(elapsed);
    }

    setHits((h) => h + 1);
    setBurstKey((k) => k + 1);

    // Spawn next target at a clean random position inside safe margins
    const nextX = 16 + Math.random() * 68;
    const nextY = 22 + Math.random() * 56;
    setTarget({ x: nextX, y: nextY });
    spawnTimeRef.current = performance.now();
  };

  return (
    <SpotlightCard ornament="candy" className="lg:col-span-3 flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="text-base font-semibold text-[#1D1D1F]">
            Counter-Strike 2
          </h3>
          <span className="font-mono text-[10px] text-[#86868B]">
            5v5 · Aim
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
          Off-clock tactical FPS, crosshair discipline, and split-second aim drills.
        </p>

        {/* Interactive Daylight Reflex Range */}
        <div className="relative mt-4 h-40 w-full overflow-hidden rounded-2xl border border-black/[0.07] bg-[#F5F5F7] cursor-crosshair select-none">
          {/* Subtle Architectural Grid Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(29,29,31,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,29,31,0.045) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Subtle Center Crosshair Marks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="h-3 w-px bg-black/15 mx-auto" />
            <div className="h-px w-3 bg-black/15 -mt-1.5" />
          </div>

          <span className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] text-[#86868B]">
            Click target
          </span>

          {/* Expanding Hit Ripple */}
          {hits > 0 && (
            <span
              key={burstKey}
              style={{ left: `${target.x}%`, top: `${target.y}%` }}
              className="pointer-events-none absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0071E3]/50 animate-ping"
            />
          )}

          {/* Target Dot */}
          <button
            type="button"
            onClick={handleHitTarget}
            aria-label="Click CS2 reflex target"
            style={{ left: `${target.x}%`, top: `${target.y}%` }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-[#DC2626]/35 bg-[#DC2626]/12 transition-transform active:scale-90 hover:scale-110"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626] shadow-sm" />
          </button>
        </div>
      </div>

      {/* Live Reflex Metrics */}
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-black/[0.06] pt-3.5 font-mono">
        <div>
          <div className="text-[10px] text-[#86868B]">Last</div>
          <div className="text-xs font-semibold tabular-nums text-[#1D1D1F]">
            {lastMs !== null ? `${lastMs}ms` : '—'}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-[#86868B]">Best</div>
          <div className="text-xs font-semibold tabular-nums text-[#0071E3]">
            {bestMs !== null ? `${bestMs}ms` : '—'}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-[#86868B]">Hits</div>
          <div className="text-xs font-semibold tabular-nums text-[#1D1D1F]">
            {hits}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
};
