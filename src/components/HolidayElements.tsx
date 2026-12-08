import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHolidayMode } from '../context/HolidayContext';

export type OrnamentVariant =
  | 'holly'
  | 'bow'
  | 'bauble'
  | 'pine'
  | 'candy'
  | 'bells'
  | 'none';

interface CardHolidayTrimProps {
  variant?: OrnamentVariant;
  showBottomAccent?: boolean;
  garland?: boolean;
}

type LeftAccent = 'gingerbread' | 'stocking' | 'snowman' | 'mistletoe' | 'starhang';

const LEFT_ACCENT_FOR: Record<Exclude<OrnamentVariant, 'none'>, LeftAccent> = {
  holly: 'gingerbread',
  bow: 'stocking',
  bauble: 'snowman',
  pine: 'mistletoe',
  candy: 'starhang',
  bells: 'gingerbread',
};

const BULB_COLORS = ['#D93829', '#F59E0B', '#0071E3', '#16A34A', '#F59E0B', '#D93829', '#0071E3'];
const BULB_COUNT = 11;
const GARLAND_DROOP = 14;

/** Drooping fairy-light garland strung across the top edge of a card. */
const GarlandLights: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-10 -top-[3px] z-20 h-6"
  >
    <svg
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      className="absolute inset-x-0 top-0 w-full overflow-visible"
      style={{ height: GARLAND_DROOP }}
    >
      <path
        d="M 0 0 Q 50 20 100 0"
        fill="none"
        stroke="#2D5A3D"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
    {Array.from({ length: BULB_COUNT }).map((_, i) => {
      const t = (i + 0.5) / BULB_COUNT;
      const y = 4 * GARLAND_DROOP * t * (1 - t);
      return (
        <span
          key={i}
          className="garland-bulb"
          style={
            {
              left: `${t * 100}%`,
              top: `${y}px`,
              animationDelay: `${((i * 0.37) % 2.2).toFixed(2)}s`,
              '--bulb': BULB_COLORS[i % BULB_COLORS.length],
            } as React.CSSProperties
          }
        />
      );
    })}
  </div>
);

const LeftCornerAccent: React.FC<{ accent: LeftAccent }> = ({ accent }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -top-3 -left-2 z-20"
  >
    {accent === 'gingerbread' && (
      <svg viewBox="0 0 28 30" className="h-7 w-7 -rotate-12 drop-shadow-sm">
        <circle cx="14" cy="7" r="5" fill="#B4703C" />
        <path
          d="M 9 12 H 19 L 24 16 L 22.5 18.5 L 19 16.5 V 21.5 L 22 27.5 L 19.2 29 L 14 23.5 L 8.8 29 L 6 27.5 L 9 21.5 V 16.5 L 5.5 18.5 L 4 16 Z"
          fill="#B4703C"
        />
        <circle cx="12.2" cy="6.2" r="0.9" fill="#FFFFFF" />
        <circle cx="15.8" cy="6.2" r="0.9" fill="#FFFFFF" />
        <path d="M 12 8.8 Q 14 10.2 16 8.8" stroke="#FFFFFF" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        <circle cx="14" cy="15" r="1" fill="#D93829" />
        <circle cx="14" cy="18.5" r="1" fill="#16A34A" />
        <path d="M 5.8 16.6 L 8 15.4 M 20 15.4 L 22.2 16.6" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
    )}

    {accent === 'stocking' && (
      <svg viewBox="0 0 28 32" className="h-7 w-6 rotate-6 drop-shadow-sm">
        <line x1="12" y1="0" x2="12" y2="4" stroke="#B45309" strokeWidth="1.2" />
        <path
          d="M 7 10 L 17 10 L 17 20 Q 17 28 10 28 L 6 28 Q 2 28 2.5 24.5 Q 3 21.5 7 21 Z"
          fill="#D93829"
          stroke="#A32319"
          strokeWidth="0.7"
        />
        <path d="M 3 25 Q 6 23.5 8 26" stroke="#FAF8F5" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <rect x="5.5" y="4" width="13" height="6.5" rx="2.4" fill="#FFFFFF" stroke="rgba(147,197,253,0.8)" strokeWidth="0.7" />
        <circle cx="20.5" cy="14" r="1.5" fill="#F59E0B" />
      </svg>
    )}

    {accent === 'snowman' && (
      <svg viewBox="0 0 26 32" className="h-7 w-6 -rotate-6 drop-shadow-sm">
        <circle cx="13" cy="23" r="7.6" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="0.9" />
        <circle cx="13" cy="12.5" r="5.4" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="0.9" />
        <rect x="9.8" y="1.2" width="6.4" height="5.4" rx="0.8" fill="#1D1D1F" />
        <rect x="8" y="6.2" width="10" height="1.6" rx="0.8" fill="#1D1D1F" />
        <rect x="9.8" y="5" width="6.4" height="1" fill="#D93829" />
        <circle cx="11.2" cy="11.4" r="0.8" fill="#1D1D1F" />
        <circle cx="14.8" cy="11.4" r="0.8" fill="#1D1D1F" />
        <path d="M 13 13 L 17 14 L 13 14.4 Z" fill="#F97316" />
        <rect x="8.4" y="16.2" width="9.2" height="2.2" rx="1.1" fill="#C83E37" />
        <rect x="14.6" y="17.2" width="2.2" height="5" rx="1" fill="#C83E37" />
        <circle cx="13" cy="22" r="0.8" fill="#1D1D1F" />
        <circle cx="13" cy="25.2" r="0.8" fill="#1D1D1F" />
      </svg>
    )}

    {accent === 'mistletoe' && (
      <svg viewBox="0 0 28 28" className="h-7 w-7 drop-shadow-sm">
        <line x1="14" y1="0" x2="14" y2="7" stroke="#D93829" strokeWidth="1.2" />
        <path d="M 14 7 C 9 4, 10 8, 11 9 L 14 8 L 17 9 C 18 8, 19 4, 14 7 Z" fill="#D93829" />
        <path d="M 14 9 C 6 9, 3 14, 4 19 C 9 18, 12 14, 14 9 Z" fill="#3B8A57" stroke="#1F5E43" strokeWidth="0.6" />
        <path d="M 14 9 C 22 9, 25 14, 24 19 C 19 18, 16 14, 14 9 Z" fill="#2D7A58" stroke="#1F5E43" strokeWidth="0.6" />
        <circle cx="12.5" cy="12.5" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
        <circle cx="15.6" cy="12.8" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
        <circle cx="14" cy="15.4" r="2" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
      </svg>
    )}

    {accent === 'starhang' && (
      <svg viewBox="0 0 28 32" className="h-7 w-7 drop-shadow-sm">
        <line x1="8" y1="0" x2="8" y2="12" stroke="#D97706" strokeWidth="0.9" />
        <line x1="19" y1="0" x2="19" y2="6" stroke="#D97706" strokeWidth="0.9" />
        <path
          d="M 8 11 L 10 15.2 L 14.6 15.8 L 11.2 19 L 12 23.5 L 8 21.4 L 4 23.5 L 4.8 19 L 1.4 15.8 L 6 15.2 Z"
          fill="#F59E0B"
        />
        <path
          d="M 19 5.5 L 20.5 8.6 L 24 9.1 L 21.5 11.5 L 22.1 14.9 L 19 13.3 L 15.9 14.9 L 16.5 11.5 L 14 9.1 L 17.5 8.6 Z"
          fill="#FBBF24"
        />
      </svg>
    )}
  </div>
);

/**
 * Delicate Apple-Daylight winter trim along card edges & corners.
 * Automatically hides when Holiday Mode is toggled off.
 */
export const CardHolidayTrim: React.FC<CardHolidayTrimProps> = ({
  variant = 'holly',
  showBottomAccent = false,
  garland = true,
}) => {
  const holidayEnabled = useHolidayMode();
  if (!holidayEnabled || variant === 'none') return null;

  return (
    <>
      {/* Twinkling fairy-light garland across the top edge */}
      {garland && <GarlandLights />}

      {/* Top-left companion ornament */}
      <LeftCornerAccent accent={LEFT_ACCENT_FOR[variant]} />

      {/* Bottom-left settled snow pile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[3px] left-6 z-20"
      >
        <svg viewBox="0 0 76 14" className="h-3.5 w-[76px] drop-shadow-[0_-1px_2px_rgba(147,197,253,0.35)]">
          <path
            d="M 0 14 Q 6 6 14 8 Q 22 1 33 5 Q 43 0 54 6 Q 64 3 76 14 Z"
            fill="#FFFFFF"
            stroke="rgba(147, 197, 253, 0.7)"
            strokeWidth="0.8"
          />
          <circle cx="30" cy="7" r="0.9" fill="#93C5FD" />
          <circle cx="48" cy="8" r="0.8" fill="#93C5FD" />
        </svg>
        <svg viewBox="0 0 12 12" className="absolute -top-3 left-[82px] h-2.5 w-2.5">
          <g stroke="#60A5FA" strokeWidth="1.1" strokeLinecap="round">
            <line x1="6" y1="1" x2="6" y2="11" />
            <line x1="1.7" y1="3.5" x2="10.3" y2="8.5" />
            <line x1="10.3" y1="3.5" x2="1.7" y2="8.5" />
          </g>
        </svg>
      </div>

      {/* Corner Ornament Badge (overhang <= 6px so mobile 390px never overflows) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 -right-1.5 z-20"
      >
        {variant === 'holly' && (
          <svg viewBox="0 0 40 36" className="h-8 w-9 drop-shadow-sm">
            <path
              d="M 18 18 C 10 10, 4 12, 3 19 C 8 20, 12 22, 18 18 Z"
              fill="#1F5E43"
              stroke="#14402D"
              strokeWidth="0.8"
            />
            <path
              d="M 19 17 C 19 8, 25 4, 32 6 C 30 12, 27 16, 19 17 Z"
              fill="#2D7A58"
              stroke="#14402D"
              strokeWidth="0.8"
            />
            <path
              d="M 21 19 C 28 19, 34 23, 35 29 C 29 29, 24 26, 21 19 Z"
              fill="#1F5E43"
              stroke="#14402D"
              strokeWidth="0.8"
            />
            <circle cx="19" cy="18" r="3.4" fill="#D93829" />
            <circle cx="24" cy="21" r="3.1" fill="#E8493A" />
            <circle cx="23.5" cy="15.5" r="2.8" fill="#C83224" />
            <circle cx="18" cy="16.8" r="0.9" fill="#FFFFFF" opacity="0.85" />
          </svg>
        )}

        {variant === 'bow' && (
          <svg viewBox="0 0 40 34" className="h-8 w-9 drop-shadow-sm">
            {/* Ribbon tails */}
            <path d="M 18 17 L 11 30 L 16 28 L 20 18 Z" fill="#B8291E" />
            <path d="M 22 17 L 29 30 L 24 28 L 20 18 Z" fill="#C83224" />
            {/* Bow loops */}
            <path
              d="M 20 16 C 11 7, 4 12, 8 19 C 11 23, 16 19, 20 16 Z"
              fill="#D93829"
              stroke="#A32319"
              strokeWidth="0.8"
            />
            <path
              d="M 20 16 C 29 7, 36 12, 32 19 C 29 23, 24 19, 20 16 Z"
              fill="#E8493A"
              stroke="#A32319"
              strokeWidth="0.8"
            />
            <rect x="17" y="13" width="6" height="6" rx="2" fill="#FAF8F5" stroke="#D93829" strokeWidth="1" />
          </svg>
        )}

        {variant === 'bauble' && (
          <motion.svg
            viewBox="0 0 36 42"
            className="h-9 w-8 overflow-visible drop-shadow-sm"
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '18px 2px' }}
          >
            <line x1="18" y1="2" x2="18" y2="12" stroke="#D97706" strokeWidth="1.4" />
            <rect x="14.5" y="11" width="7" height="4" rx="1.2" fill="#F59E0B" />
            <circle cx="18" cy="24" r="10.5" fill="#0071E3" stroke="#005BB5" strokeWidth="0.9" />
            <path d="M 9 23 Q 18 28 27 23" fill="none" stroke="#F3E5AB" strokeWidth="1.6" strokeLinecap="round" />
            <ellipse cx="14.5" cy="20" rx="2.4" ry="3.6" fill="#FFFFFF" opacity="0.35" transform="rotate(-20 14.5 20)" />
          </motion.svg>
        )}

        {variant === 'pine' && (
          <svg viewBox="0 0 40 36" className="h-8 w-9 drop-shadow-sm">
            {/* Frosted pine branch */}
            <path d="M 8 24 Q 20 16 32 10" stroke="#7C5338" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M 12 22 L 8 13 M 16 19 L 13 9 M 21 16 L 19 6 M 26 13 L 26 4" stroke="#1F5E43" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 15 21 L 21 26 M 20 18 L 27 22 M 25 14 L 33 17" stroke="#2D7A58" strokeWidth="1.6" strokeLinecap="round" />
            {/* Tiny warm-gold star */}
            <path
              d="M 27 12 L 29 16.2 L 33.6 16.8 L 30.2 20 L 31 24.5 L 27 22.4 L 23 24.5 L 23.8 20 L 20.4 16.8 L 25 16.2 Z"
              fill="#F59E0B"
            />
          </svg>
        )}

        {variant === 'candy' && (
          <svg viewBox="0 0 36 38" className="h-8 w-8 drop-shadow-sm">
            <g transform="rotate(14 18 19)">
              <path
                d="M 13 13 C 13 6, 23 6, 23 13 L 23 31"
                fill="none"
                stroke="#FAF8F5"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M 13 13 C 13 6, 23 6, 23 13 L 23 31"
                fill="none"
                stroke="#D93829"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray="4.2 4.2"
              />
              <path
                d="M 13 13 C 13 6, 23 6, 23 13 L 23 31"
                fill="none"
                stroke="rgba(0,0,0,0.12)"
                strokeWidth="5.8"
                strokeLinecap="round"
                opacity="0.25"
              />
            </g>
            {/* Tiny pine leaf accent */}
            <path d="M 15 20 Q 10 18 8 23 Q 13 24 15 20 Z" fill="#1F5E43" />
          </svg>
        )}

        {variant === 'bells' && (
          <svg viewBox="0 0 40 36" className="h-8 w-9 drop-shadow-sm">
            {/* Left gold bell */}
            <g transform="rotate(-14 15 18)">
              <path d="M 10 22 C 10 14, 20 14, 20 22 L 22 25 L 8 25 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="0.7" />
              <circle cx="15" cy="26.5" r="1.8" fill="#B45309" />
            </g>
            {/* Right gold bell */}
            <g transform="rotate(14 25 18)">
              <path d="M 20 22 C 20 14, 30 14, 30 22 L 32 25 L 18 25 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="0.7" />
              <circle cx="25" cy="26.5" r="1.8" fill="#B45309" />
            </g>
            {/* Tiny crimson bow */}
            <path d="M 20 12 C 15 8, 12 11, 15 14 L 20 13 L 25 14 C 28 11, 25 8, 20 12 Z" fill="#D93829" />
          </svg>
        )}
      </div>

      {/* Optional Bottom-Left Mini Snowflake Glint */}
      {showBottomAccent && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4 drop-shadow-sm">
            <g stroke="#0071E3" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round">
              <line x1="10" y1="3" x2="10" y2="17" />
              <line x1="3.9" y1="6.5" x2="16.1" y2="13.5" />
              <line x1="16.1" y1="6.5" x2="3.9" y2="13.5" />
            </g>
            <circle cx="10" cy="10" r="2" fill="#FFFFFF" />
          </svg>
        </div>
      )}
    </>
  );
};

interface ScarfPortraitProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md';
  holidayEnabled: boolean;
}

/**
 * Portrait thumbnail dressed with a cozy crimson-and-ivory knitted winter scarf
 * when holiday mode is active.
 */
export const ScarfPortrait: React.FC<ScarfPortraitProps> = ({
  src,
  alt,
  size = 'md',
  holidayEnabled,
}) => {
  const dimClass = size === 'sm' ? 'h-12 w-12' : 'h-14 w-14';

  return (
    <div className={`relative ${dimClass} shrink-0 overflow-visible`}>
      <div className="h-full w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-top"
        />
      </div>

      {holidayEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -left-1 -right-1 z-10"
        >
          <svg viewBox="0 0 72 34" className="w-full h-auto overflow-visible drop-shadow-sm">
            {/* Gently swaying scarf tail */}
            <motion.g
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '52px 14px' }}
            >
              <path
                d="M 48 13 L 58 13 L 61 30 L 50 30 Z"
                fill="#C83E37"
                stroke="#9E2B25"
                strokeWidth="0.9"
              />
              <line x1="49.5" y1="21" x2="59.5" y2="21" stroke="#FAF8F5" strokeWidth="2.1" />
              <line x1="50" y1="25.5" x2="60" y2="25.5" stroke="#FAF8F5" strokeWidth="1.4" />
              {/* Fringe threads */}
              <line x1="51.5" y1="30" x2="51.5" y2="33" stroke="#FAF8F5" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="54.5" y1="30" x2="54.5" y2="33" stroke="#C83E37" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="57.5" y1="30" x2="57.5" y2="33" stroke="#FAF8F5" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="60" y1="30" x2="60" y2="33" stroke="#C83E37" strokeWidth="1.2" strokeLinecap="round" />
            </motion.g>

            {/* Draped collar wrap */}
            <path
              d="M 6 10 Q 36 19 66 10 L 64 19 Q 36 27 8 19 Z"
              fill="#C83E37"
              stroke="#9E2B25"
              strokeWidth="0.9"
            />
            {/* Knit stripes */}
            <path
              d="M 16 14 Q 20 15.5 24 15.8"
              stroke="#FAF8F5"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 33 17 Q 37 17.3 41 17"
              stroke="#FAF8F5"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 50 15.5 Q 54 14.8 58 13.8"
              stroke="#FAF8F5"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

interface GiftBoxItem {
  id: string;
  label: string;
  boxColor: string;
  lidColor: string;
  ribbonColor: string;
  note: string;
}

const GIFT_BOXES: GiftBoxItem[] = [
  {
    id: 'gift-1',
    label: 'Box 01',
    boxColor: '#D93829',
    lidColor: '#E8493A',
    ribbonColor: '#FAF8F5',
    note: 'Wishing you crisp winter air, warm coffee, and zero merge conflicts. — Zihan',
  },
  {
    id: 'gift-2',
    label: 'Box 02',
    boxColor: '#0071E3',
    lidColor: '#1E88F5',
    ribbonColor: '#F3E5AB',
    note: 'Holiday fun fact: optical-flow breathing survives ~9 kbps, and my CS2 aim survives Monday mornings.',
  },
  {
    id: 'gift-3',
    label: 'Box 03',
    boxColor: '#1F5E43',
    lidColor: '#2A7856',
    ribbonColor: '#FAF8F5',
    note: 'May your models converge quickly and your watchlist stay resilient in the new year.',
  },
];

export const HolidaySceneCard: React.FC = () => {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [lastOpenedId, setLastOpenedId] = useState<string | null>(null);

  const toggleGift = (id: string) => {
    setOpenedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        const next = prev.filter((item) => item !== id);
        setLastOpenedId(next[next.length - 1] ?? null);
        return next;
      }
      setLastOpenedId(id);
      return [...prev, id];
    });
  };

  const activeNoteGift =
    GIFT_BOXES.find((g) => g.id === lastOpenedId) ?? null;

  return (
    <section id="holiday-scene" className="pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative rounded-[28px] border border-black/[0.06] bg-white/92 p-6 sm:p-7 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <CardHolidayTrim variant="holly" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Left: Sculpted Nordic Pine Christmas Tree + Cozy Winter Scarf */}
            <div className="flex items-center gap-5 shrink-0">
              <div className="relative h-40 w-40 shrink-0 rounded-2xl border border-black/[0.05] bg-[#F5F5F7] p-2">
                <svg viewBox="0 0 150 165" className="h-full w-full block">
                  {/* Frosty snow ground arc */}
                  <path
                    d="M 8 152 Q 75 138 142 152 L 142 162 L 8 162 Z"
                    fill="#FFFFFF"
                  />

                  {/* Tree trunk */}
                  <rect x="67" y="128" width="16" height="22" rx="3" fill="#7C5338" />

                  {/* Bottom pine tier */}
                  <path
                    d="M 24 130 L 75 78 L 126 130 Q 75 136 24 130 Z"
                    fill="#1E5631"
                  />
                  {/* Snow dusting bottom tier */}
                  <path
                    d="M 55 98 Q 65 104 75 99 Q 85 104 95 98 L 75 78 Z"
                    fill="rgba(255,255,255,0.68)"
                  />

                  {/* Middle pine tier */}
                  <path
                    d="M 34 102 L 75 54 L 116 102 Q 75 108 34 102 Z"
                    fill="#2A6F44"
                  />
                  <path
                    d="M 59 72 Q 67 77 75 73 Q 83 77 91 72 L 75 54 Z"
                    fill="rgba(255,255,255,0.72)"
                  />

                  {/* Top pine tier */}
                  <path
                    d="M 45 72 L 75 30 L 105 72 Q 75 77 45 72 Z"
                    fill="#3B8A57"
                  />
                  <path
                    d="M 63 47 Q 69 51 75 48 Q 81 51 87 47 L 75 30 Z"
                    fill="rgba(255,255,255,0.78)"
                  />

                  {/* Twinkling Warm-Gold Star */}
                  <motion.path
                    animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.88, 1, 0.88] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '75px 22px' }}
                    d="M 75 11 L 78.5 18.2 L 86.5 19.3 L 80.7 24.9 L 82.1 32.8 L 75 29 L 67.9 32.8 L 69.3 24.9 L 63.5 19.3 L 71.5 18.2 Z"
                    fill="#F59E0B"
                  />

                  {/* 6 Twinkling Fairy-Light Ornaments */}
                  {[
                    { cx: 64, cy: 62, fill: '#D93829', delay: 0 },
                    { cx: 86, cy: 64, fill: '#F59E0B', delay: 0.4 },
                    { cx: 54, cy: 90, fill: '#0071E3', delay: 0.8 },
                    { cx: 78, cy: 86, fill: '#D93829', delay: 1.2 },
                    { cx: 95, cy: 94, fill: '#F59E0B', delay: 0.3 },
                    { cx: 46, cy: 120, fill: '#F59E0B', delay: 0.9 },
                    { cx: 102, cy: 118, fill: '#0071E3', delay: 1.4 },
                  ].map((orn, idx) => (
                    <motion.circle
                      key={idx}
                      cx={orn.cx}
                      cy={orn.cy}
                      r="3.4"
                      fill={orn.fill}
                      animate={{ opacity: [0.65, 1, 0.65] }}
                      transition={{ duration: 2.1, delay: orn.delay, repeat: Infinity }}
                    />
                  ))}

                  {/* Cozy Snow-Dusted Scarf Accent resting by the tree base */}
                  <g transform="translate(86, 128)">
                    <path
                      d="M 0 12 Q 18 16 34 10 L 36 16 Q 18 22 -2 18 Z"
                      fill="#C83E37"
                      stroke="#9E2B25"
                      strokeWidth="0.7"
                    />
                    <path
                      d="M 24 12 L 32 10 L 39 24 L 30 25 Z"
                      fill="#C83E37"
                      stroke="#9E2B25"
                      strokeWidth="0.7"
                    />
                    <line x1="8" y1="15.5" x2="14" y2="15.5" stroke="#FAF8F5" strokeWidth="1.8" strokeLinecap="round" />
                    <line x1="27" y1="18" x2="35" y2="17" stroke="#FAF8F5" strokeWidth="1.8" />
                  </g>
                </svg>
              </div>

              <div>
                <div className="text-xs font-medium text-[#0071E3]">
                  Season&apos;s Greetings · Winter 2026
                </div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#1D1D1F]">
                  Warm wishes &amp; wrapped notes
                </h3>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#6E6E73]">
                  Click any wrapped gift box to pop open a short holiday note from Zihan.
                </p>
              </div>
            </div>

            {/* Right: 3 Interactive Clickable Gift Boxes + Revealed Note */}
            <div className="flex-1 md:max-w-md">
              <div className="grid grid-cols-3 gap-3">
                {GIFT_BOXES.map((gift) => {
                  const isOpen = openedIds.includes(gift.id);
                  return (
                    <button
                      key={gift.id}
                      type="button"
                      onClick={() => toggleGift(gift.id)}
                      aria-pressed={isOpen}
                      className={[
                        'group flex flex-col items-center rounded-2xl border p-3 transition-all',
                        isOpen
                          ? 'border-[#0071E3]/40 bg-[#F5F5F7]'
                          : 'border-black/[0.06] bg-[#FAFAFC] hover:-translate-y-0.5 hover:border-black/[0.15] hover:bg-white',
                      ].join(' ')}
                    >
                      <svg viewBox="0 0 80 76" className="h-14 w-16 overflow-visible">
                        {/* Subtle sparkle burst when unwrapped */}
                        {isOpen && (
                          <g fill="#F59E0B">
                            <circle cx="16" cy="14" r="2" />
                            <circle cx="64" cy="12" r="2.2" />
                            <circle cx="40" cy="6" r="1.8" />
                          </g>
                        )}

                        {/* Gift Box Body */}
                        <rect
                          x="16"
                          y="32"
                          width="48"
                          height="34"
                          rx="6"
                          fill={gift.boxColor}
                        />
                        {/* Vertical Ribbon */}
                        <rect
                          x="36"
                          y="32"
                          width="8"
                          height="34"
                          fill={gift.ribbonColor}
                        />

                        {/* Animated Spring Lid + Bow */}
                        <motion.g
                          animate={
                            isOpen
                              ? { y: -14, rotate: -14, x: -4 }
                              : { y: 0, rotate: 0, x: 0 }
                          }
                          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                          style={{ transformOrigin: '20px 30px' }}
                        >
                          <rect
                            x="12"
                            y="22"
                            width="56"
                            height="12"
                            rx="4"
                            fill={gift.lidColor}
                          />
                          <rect
                            x="36"
                            y="22"
                            width="8"
                            height="12"
                            fill={gift.ribbonColor}
                          />
                          {/* Bow Loops */}
                          <path
                            d="M 40 22 C 30 10, 22 18, 36 22 Z"
                            fill={gift.ribbonColor}
                          />
                          <path
                            d="M 40 22 C 50 10, 58 18, 44 22 Z"
                            fill={gift.ribbonColor}
                          />
                        </motion.g>
                      </svg>

                      <span className="mt-1 font-mono text-[10px] font-medium text-[#6E6E73] group-hover:text-[#1D1D1F]">
                        {isOpen ? 'Opened' : gift.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {activeNoteGift && (
                  <motion.div
                    key={activeNoteGift.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="mt-3 rounded-2xl border border-[#0071E3]/20 bg-[#F5F5F7] px-4 py-2.5 text-xs leading-relaxed text-[#1D1D1F]"
                  >
                    <span className="mr-2 font-mono text-[10px] font-semibold text-[#0071E3]">
                      {activeNoteGift.label}
                    </span>
                    <span>{activeNoteGift.note}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
