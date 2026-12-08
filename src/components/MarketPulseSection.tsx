import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  factorLabels,
  synergyEdges,
  ThemeCluster,
  themeClusters,
  WatchedStock,
  watchedStocks,
} from '../data/markets';
import { SpotlightCard } from './SpotlightCard';

interface AShareSession {
  localTime: string;
  status: 'Call Auction' | 'Trading' | 'Midday Break' | 'Closed';
  isLive: boolean;
}

function getAShareSession(): AShareSession {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const mins = hour * 60 + minute;
    const localTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

    const isWeekend = weekday === 'Sat' || weekday === 'Sun';
    if (isWeekend) {
      return { localTime, status: 'Closed', isLive: false };
    }
    if (mins >= 9 * 60 + 15 && mins < 9 * 60 + 25) {
      return { localTime, status: 'Call Auction', isLive: true };
    }
    if ((mins >= 9 * 60 + 30 && mins < 11 * 60 + 30) || (mins >= 13 * 60 && mins < 15 * 60)) {
      return { localTime, status: 'Trading', isLive: true };
    }
    if (mins >= 11 * 60 + 30 && mins < 13 * 60) {
      return { localTime, status: 'Midday Break', isLive: false };
    }
    return { localTime, status: 'Closed', isLive: false };
  } catch {
    return { localTime: '--:--', status: 'Closed', isLive: false };
  }
}

export const MarketPulseSection: React.FC = () => {
  const [selectedCode, setSelectedCode] = useState<string>(watchedStocks[0].code);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [activeCluster, setActiveCluster] = useState<'All' | ThemeCluster>('All');
  const [session, setSession] = useState<AShareSession>(() => getAShareSession());

  useEffect(() => {
    const id = window.setInterval(() => {
      setSession(getAShareSession());
    }, 20000);
    return () => window.clearInterval(id);
  }, []);

  const stockMap = useMemo(() => {
    const m = new Map<string, WatchedStock>();
    watchedStocks.forEach((s) => m.set(s.code, s));
    return m;
  }, []);

  const focusCode = hoveredCode ?? selectedCode;
  const selectedStock = stockMap.get(selectedCode) ?? watchedStocks[0];

  const connectedCodes = useMemo(() => {
    const set = new Set<string>([focusCode]);
    synergyEdges.forEach((e) => {
      if (e.from === focusCode) set.add(e.to);
      if (e.to === focusCode) set.add(e.from);
    });
    return set;
  }, [focusCode]);

  const handleSelectCluster = (cluster: 'All' | ThemeCluster) => {
    setActiveCluster(cluster);
    if (cluster !== 'All' && selectedStock.cluster !== cluster) {
      const firstInCluster = watchedStocks.find((s) => s.cluster === cluster);
      if (firstInCluster) setSelectedCode(firstInCluster.code);
    }
  };

  // 5-Axis Factor Radar geometry (centered inside 280x206 SVG with ample label margin)
  const RCX = 140;
  const RCY = 104;
  const RR = 60;

  const radarPoint = (axisIdx: number, scoreRatio: number) => {
    const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / 5;
    return {
      x: RCX + Math.cos(angle) * RR * scoreRatio,
      y: RCY + Math.sin(angle) * RR * scoreRatio,
    };
  };

  const radarPolygonPoints = selectedStock.factors
    .map((val, idx) => {
      const pt = radarPoint(idx, val / 100);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section id="markets" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
              Market Watchlist
            </h2>
            <span className="text-xs font-medium text-[#6E6E73]">
              A-Share Thematic Coverage · Watchlist Only
            </span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-[#6E6E73]">
            <span
              className={[
                'inline-flex items-center gap-1.5 font-medium',
                session.isLive ? 'text-[#16A34A]' : 'text-[#86868B]',
              ].join(' ')}
            >
              <span
                className={[
                  'h-1.5 w-1.5 rounded-full',
                  session.isLive ? 'bg-[#16A34A]' : 'bg-[#86868B]',
                ].join(' ')}
              />
              SSE · SZSE {session.status}
            </span>
            <span>·</span>
            <span>{session.localTime} CST</span>
          </div>
        </div>

        {/* Top Infinite A-Share Watchlist Tape */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-black/[0.06] bg-white/90 py-2.5 shadow-[0_4px_18px_rgba(0,0,0,0.03)] backdrop-blur-xl">
          <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-2 pr-2">
                {watchedStocks.map((stock) => {
                  const active = stock.code === selectedCode;
                  return (
                    <button
                      key={`${dup}-${stock.code}`}
                      type="button"
                      onClick={() => {
                        setSelectedCode(stock.code);
                        if (activeCluster !== 'All' && stock.cluster !== activeCluster) {
                          setActiveCluster('All');
                        }
                      }}
                      className={[
                        'inline-flex items-center gap-2.5 rounded-xl px-3.5 py-1.5 text-xs transition',
                        active
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EAEAEF]',
                      ].join(' ')}
                    >
                      <span className="font-mono text-[11px] opacity-70 tabular-nums">
                        {stock.code}
                      </span>
                      <span className="font-semibold">{stock.zhName}</span>
                      <span
                        className={[
                          'text-[11px]',
                          active ? 'text-[#93C5FD]' : 'text-[#0071E3]',
                        ].join(' ')}
                      >
                        {stock.shortTag}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* 12-Col Bento: 7-Col Value-Chain Constellation + 5-Col Factor Radar & Dossier */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive Industrial Value-Chain Map */}
          <SpotlightCard ornament="bauble" className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-[#1D1D1F]">
                    Industrial Chain &amp; Synergy Map
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6E6E73]">
                    Click any company node to inspect supply-chain links and factor profile
                  </p>
                </div>

                {/* Cluster Filter Pills */}
                <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F5F5F7] p-1">
                  {(['All', ...themeClusters] as const).map((cluster) => {
                    const selected = activeCluster === cluster;
                    const shortLabel =
                      cluster === 'All'
                        ? 'All'
                        : cluster === 'AI Compute & Grid'
                          ? 'Compute & Grid'
                          : cluster === 'Robotics & Thermal'
                            ? 'Robotics'
                            : 'FinTech';
                    return (
                      <button
                        key={cluster}
                        type="button"
                        onClick={() => handleSelectCluster(cluster)}
                        className={[
                          'rounded-lg px-2.5 py-1 text-[11px] font-medium transition',
                          selected
                            ? 'bg-white text-[#1D1D1F] shadow-sm'
                            : 'text-[#6E6E73] hover:text-[#1D1D1F]',
                        ].join(' ')}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive SVG Constellation */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-black/[0.05] bg-[#FAFAFC] p-2">
                <svg viewBox="0 0 660 340" className="w-full h-auto block select-none">
                  <defs>
                    <pattern
                      id="watchlist-dot-grid"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="12" cy="12" r="0.9" fill="rgba(29,29,31,0.09)" />
                    </pattern>
                  </defs>

                  <rect width="660" height="340" fill="url(#watchlist-dot-grid)" />

                  {/* Subtle Sector Zone Captions */}
                  <text
                    x="22"
                    y="28"
                    fontSize="10"
                    fontWeight="600"
                    fill="#86868B"
                    fontFamily='"Plus Jakarta Sans", sans-serif'
                  >
                    AI COMPUTE &amp; SMART GRID
                  </text>
                  <text
                    x="638"
                    y="28"
                    textAnchor="end"
                    fontSize="10"
                    fontWeight="600"
                    fill="#86868B"
                    fontFamily='"Plus Jakarta Sans", sans-serif'
                  >
                    ROBOTICS &amp; THERMAL
                  </text>
                  <text
                    x="638"
                    y="328"
                    textAnchor="end"
                    fontSize="10"
                    fontWeight="600"
                    fill="#86868B"
                    fontFamily='"Plus Jakarta Sans", sans-serif'
                  >
                    LIQUIDITY &amp; FINTECH
                  </text>

                  {/* Synergy Links */}
                  {synergyEdges.map((edge) => {
                    const a = stockMap.get(edge.from);
                    const b = stockMap.get(edge.to);
                    if (!a || !b) return null;

                    const touchesFocus = edge.from === focusCode || edge.to === focusCode;
                    const clusterMatch =
                      activeCluster === 'All' ||
                      (a.cluster === activeCluster && b.cluster === activeCluster);
                    const pathId = `edge-${edge.from}-${edge.to}`.replace(/\./g, '-');
                    const d = `M ${a.node.x} ${a.node.y} L ${b.node.x} ${b.node.y}`;
                    const mx = (a.node.x + b.node.x) / 2;
                    const my = (a.node.y + b.node.y) / 2;

                    return (
                      <g
                        key={pathId}
                        style={{ opacity: clusterMatch ? 1 : 0.2 }}
                      >
                        <path
                          id={pathId}
                          d={d}
                          fill="none"
                          stroke={touchesFocus ? '#0071E3' : 'rgba(29,29,31,0.14)'}
                          strokeWidth={touchesFocus ? 1.85 : 1.15}
                          strokeDasharray={touchesFocus ? undefined : '4 4'}
                        />

                        {touchesFocus && (
                          <>
                            <circle r="3.2" fill="#0071E3">
                              <animateMotion dur="2.2s" repeatCount="indefinite" path={d} />
                            </circle>
                            <rect
                              x={mx - 44}
                              y={my - 9}
                              width="88"
                              height="16"
                              rx="8"
                              fill="#FFFFFF"
                              stroke="rgba(0,113,227,0.22)"
                            />
                            <text
                              x={mx}
                              y={my + 2.5}
                              textAnchor="middle"
                              fontSize="8.5"
                              fontWeight="600"
                              fill="#0071E3"
                              fontFamily='"Plus Jakarta Sans", sans-serif'
                            >
                              {edge.relation}
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })}

                  {/* Clickable Stock Nodes */}
                  {watchedStocks.map((stock) => {
                    const isSelected = stock.code === selectedCode;
                    const isNeighbor = connectedCodes.has(stock.code);
                    const matchesCluster =
                      activeCluster === 'All' || stock.cluster === activeCluster;

                    const w = 122;
                    const h = 46;
                    const x = stock.node.x - w / 2;
                    const y = stock.node.y - h / 2;

                    return (
                      <g
                        key={stock.code}
                        onClick={() => setSelectedCode(stock.code)}
                        onMouseEnter={() => setHoveredCode(stock.code)}
                        onMouseLeave={() => setHoveredCode(null)}
                        className="cursor-pointer"
                        style={{
                          opacity: matchesCluster ? 1 : 0.25,
                          transition: 'opacity 0.2s ease',
                        }}
                      >
                        {isSelected && (
                          <rect
                            x={x - 3}
                            y={y - 3}
                            width={w + 6}
                            height={h + 6}
                            rx="17"
                            fill="none"
                            stroke="rgba(0, 113, 227, 0.38)"
                            strokeWidth="1.5"
                          />
                        )}

                        <rect
                          x={x}
                          y={y}
                          width={w}
                          height={h}
                          rx="14"
                          fill={isSelected ? '#1D1D1F' : '#FFFFFF'}
                          stroke={
                            isSelected
                              ? '#1D1D1F'
                              : isNeighbor
                                ? 'rgba(0, 113, 227, 0.45)'
                                : 'rgba(29, 29, 31, 0.10)'
                          }
                          strokeWidth={isNeighbor && !isSelected ? 1.4 : 1}
                        />

                        <circle
                          cx={x + 15}
                          cy={y + 17}
                          r="3.2"
                          fill={isSelected ? '#38BDF8' : isNeighbor ? '#0071E3' : '#86868B'}
                        />

                        <text
                          x={x + 25}
                          y={y + 21}
                          fontSize="13"
                          fontWeight="700"
                          fill={isSelected ? '#FFFFFF' : '#1D1D1F'}
                          fontFamily='"Plus Jakarta Sans", sans-serif'
                        >
                          {stock.zhName}
                        </text>

                        <text
                          x={x + 25}
                          y={y + 36}
                          fontSize="9.5"
                          fontFamily='"JetBrains Mono", monospace'
                          fill={isSelected ? '#A1A1A6' : '#6E6E73'}
                        >
                          {stock.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Bottom 1-Tap Pill Selector */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {watchedStocks.map((stock) => {
                const selected = stock.code === selectedCode;
                return (
                  <button
                    key={stock.code}
                    type="button"
                    onClick={() => setSelectedCode(stock.code)}
                    className={[
                      'rounded-full border px-3 py-1 text-xs font-medium transition',
                      selected
                        ? 'border-[#1D1D1F] bg-[#1D1D1F] text-white'
                        : 'border-black/[0.07] bg-[#F5F5F7] text-[#515154] hover:border-black/[0.15] hover:text-[#1D1D1F]',
                    ].join(' ')}
                  >
                    {stock.zhName}
                  </button>
                );
              })}
            </div>
          </SpotlightCard>

          {/* Right 5 Cols: 5-Axis Factor Profile & Catalyst Dossier */}
          <SpotlightCard ornament="bells" className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Selected Stock Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
                    <span className="font-mono tabular-nums text-[#1D1D1F]">
                      {selectedStock.code}
                    </span>
                    <span>·</span>
                    <span>{selectedStock.exchange}</span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-[#1D1D1F]">
                    {selectedStock.zhName}{' '}
                    <span className="text-sm font-medium text-[#6E6E73]">
                      {selectedStock.enName}
                    </span>
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-[#0071E3]/10 px-2.5 py-1 text-[11px] font-medium text-[#0071E3]">
                  {selectedStock.shortTag}
                </span>
              </div>

              {/* 5-Axis Factor Profile Radar */}
              <div className="mt-4 rounded-2xl border border-black/[0.05] bg-[#F5F5F7]/80 p-3">
                <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                  <span className="font-semibold text-[#1D1D1F]">
                    5-Axis Research Profile
                  </span>
                  <span>Qualitative Factor Footprint</span>
                </div>

                <svg viewBox="0 0 280 206" className="mx-auto mt-1 w-full max-w-[290px] h-auto block">
                  {/* Concentric Pentagon Webs */}
                  {[0.25, 0.5, 0.75, 1].map((ring) => {
                    const ringPts = [0, 1, 2, 3, 4]
                      .map((i) => {
                        const p = radarPoint(i, ring);
                        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                      })
                      .join(' ');
                    return (
                      <polygon
                        key={ring}
                        points={ringPts}
                        fill="none"
                        stroke="rgba(29,29,31,0.09)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Spokes + Labels */}
                  {factorLabels.map((label, idx) => {
                    const outer = radarPoint(idx, 1);
                    const lbl = radarPoint(idx, 1.33);
                    const anchor =
                      idx === 0 ? 'middle' : idx === 1 || idx === 2 ? 'start' : 'end';
                    const lx =
                      idx === 0
                        ? lbl.x
                        : idx === 1 || idx === 2
                          ? outer.x + 10
                          : outer.x - 10;
                    const ly = idx === 0 ? outer.y - 12 : lbl.y + 3;

                    return (
                      <g key={label}>
                        <line
                          x1={RCX}
                          y1={RCY}
                          x2={outer.x}
                          y2={outer.y}
                          stroke="rgba(29,29,31,0.09)"
                          strokeWidth="1"
                        />
                        <text
                          x={lx}
                          y={ly}
                          textAnchor={anchor}
                          fontSize="9.5"
                          fontWeight="500"
                          fill="#515154"
                          fontFamily='"Plus Jakarta Sans", sans-serif'
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Animated Profile Polygon */}
                  <motion.polygon
                    animate={{ points: radarPolygonPoints }}
                    transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    fill="rgba(0, 113, 227, 0.14)"
                    stroke="#0071E3"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  {/* Factor Vertices */}
                  {selectedStock.factors.map((val, idx) => {
                    const pt = radarPoint(idx, val / 100);
                    return (
                      <motion.circle
                        key={idx}
                        animate={{ cx: pt.x, cy: pt.y }}
                        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                        r="3.2"
                        fill="#0071E3"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Tracking Thesis & Key Catalysts */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-[#1D1D1F]">
                  Tracking Thesis
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#515154]">
                  {selectedStock.thesis}
                </p>

                <div className="mt-3.5 text-xs font-semibold text-[#1D1D1F]">
                  Key Indicators Watched
                </div>
                <ul className="mt-1.5 space-y-1">
                  {selectedStock.indicators.map((ind) => (
                    <li
                      key={ind}
                      className="flex items-start gap-2 text-xs text-[#515154]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0071E3]" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 border-t border-black/[0.06] pt-3 text-[11px] text-[#86868B]">
              Personal sector research watchlist · Zero holdings or PnL disclosed
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
