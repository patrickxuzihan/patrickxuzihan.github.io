import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const appleEase = Easing.bezier(0.16, 1, 0.3, 1);

export const AppleKeynoteComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Global scene opacities with clean crossfades
  const s1Opacity =
    interpolate(frame, [0, 12], [0, 1], clamp) *
    interpolate(frame, [92, 112], [1, 0], clamp);
  const s1Scale = interpolate(frame, [92, 112], [1, 1.08], {
    ...clamp,
    easing: appleEase,
  });

  const s2Opacity =
    interpolate(frame, [104, 118], [0, 1], clamp) *
    interpolate(frame, [230, 248], [1, 0], clamp);

  const s3Opacity =
    interpolate(frame, [240, 256], [0, 1], clamp) *
    interpolate(frame, [344, 362], [1, 0], clamp);

  const s4Opacity =
    interpolate(frame, [354, 370], [0, 1], clamp) *
    interpolate(frame, [462, 480], [1, 0], clamp);

  const s5Opacity =
    interpolate(frame, [474, 490], [0, 1], clamp) *
    interpolate(frame, [578, 596], [1, 0], clamp);

  const s6Opacity =
    interpolate(frame, [590, 608], [0, 1], clamp) *
    interpolate(frame, [704, 720], [1, 0.92], clamp);

  // =========================================================================
  // SCENE 1 (0..112): Kinetic Typography Reveal
  // =========================================================================
  const eyebrowY = interpolate(frame, [2, 24], [18, 0], { ...clamp, easing: appleEase });
  const eyebrowOp = interpolate(frame, [2, 20], [0, 1], clamp);

  const titleSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 22, stiffness: 180, mass: 0.9 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [1.14, 1]);
  const titleOp = interpolate(frame, [10, 26], [0, 1], clamp);

  const subY = interpolate(frame, [28, 56], [24, 0], { ...clamp, easing: appleEase });
  const subOp = interpolate(frame, [28, 48], [0, 1], clamp);

  const capOp = interpolate(frame, [46, 66], [0, 1], clamp);

  // =========================================================================
  // SCENE 2 (104..248): 3D Rising Apple Studio Display + visionOS Callouts
  // =========================================================================
  const s2Local = Math.max(0, frame - 106);
  const displayProgress = interpolate(s2Local, [0, 46], [0, 1], {
    ...clamp,
    easing: appleEase,
  });
  const displayY = interpolate(displayProgress, [0, 1], [280, 0]);
  const displayScale = interpolate(displayProgress, [0, 1], [0.85, 1]);
  const displayRotateX = interpolate(displayProgress, [0, 1], [26, 4]);

  const waveDraw = interpolate(s2Local, [18, 105], [760, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  const badge1Spring = spring({
    frame: Math.max(0, s2Local - 36),
    fps,
    config: { damping: 18, stiffness: 190 },
  });
  const badge2Spring = spring({
    frame: Math.max(0, s2Local - 50),
    fps,
    config: { damping: 18, stiffness: 190 },
  });
  const badge3Spring = spring({
    frame: Math.max(0, s2Local - 64),
    fps,
    config: { damping: 18, stiffness: 190 },
  });

  // =========================================================================
  // SCENE 3 (240..362): Big-Number Spec Slam & Global Arc
  // =========================================================================
  const s3Local = Math.max(0, frame - 242);
  const spec1Spring = spring({
    frame: Math.max(0, s3Local - 8),
    fps,
    config: { damping: 20, stiffness: 200 },
  });
  const spec2Spring = spring({
    frame: Math.max(0, s3Local - 18),
    fps,
    config: { damping: 20, stiffness: 200 },
  });
  const spec3Spring = spring({
    frame: Math.max(0, s3Local - 28),
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const sqlPct = Math.round(interpolate(s3Local, [10, 48], [0, 30], clamp));
  const bankRecords = Math.round(interpolate(s3Local, [18, 56], [0, 5000], clamp));
  const routeProgress = interpolate(s3Local, [36, 92], [0, 1], {
    ...clamp,
    easing: appleEase,
  });

  // =========================================================================
  // SCENE 4 (354..480): A-Share Thematic Watchlist Slide
  // =========================================================================
  const s4MarketLocal = Math.max(0, frame - 356);
  const marketThemes = [
    {
      title: 'AI Compute & Grid',
      accent: '#0071E3',
      stocks: [
        { zh: '工业富联', code: '601138.SH' },
        { zh: '英维克', code: '002837.SZ' },
        { zh: '东方电子', code: '000682.SZ' },
      ],
      note: 'AI servers, liquid cooling & smart grid dispatch',
    },
    {
      title: 'Robotics & Thermal',
      accent: '#1D1D1F',
      stocks: [
        { zh: '拓普集团', code: '601689.SH' },
        { zh: '三花智控', code: '002050.SZ' },
      ],
      note: 'EV thermal valves & humanoid robot actuators',
    },
    {
      title: 'Liquidity & FinTech',
      accent: '#16A34A',
      stocks: [
        { zh: '东吴证券', code: '601555.SH' },
        { zh: '湘财股份', code: '600095.SH' },
      ],
      note: 'Capital-market turnover & FinTech beta',
    },
  ];

  // =========================================================================
  // SCENE 5 (474..596): Apple Photos Fan ("More than code.")
  // =========================================================================
  const s5PhotoLocal = Math.max(0, frame - 476);
  const fanPhotos = [
    {
      src: './images/snowboard.jpg',
      label: 'Snowboarding',
      targetX: -345,
      targetY: 28,
      rot: -11,
      delay: 10,
    },
    {
      src: './images/street-camera.jpg',
      label: 'Photography',
      targetX: -115,
      targetY: -4,
      rot: -3.5,
      delay: 16,
    },
    {
      src: './images/badminton.jpg',
      label: 'Badminton',
      targetX: 115,
      targetY: -4,
      rot: 3.5,
      delay: 22,
    },
    {
      src: './images/cat.jpg',
      label: 'Off-Court Pause',
      targetX: 345,
      targetY: 28,
      rot: 11,
      delay: 28,
    },
  ];

  // =========================================================================
  // SCENE 6 (590..720): Apple Event Summary Bento Grid
  // =========================================================================
  const s6Local = Math.max(0, frame - 592);
  const bentoTile = (delay: number) => {
    const sp = spring({
      frame: Math.max(0, s6Local - delay),
      fps,
      config: { damping: 20, stiffness: 210 },
    });
    return {
      opacity: interpolate(sp, [0, 1], [0, 1]),
      transform: `translateY(${interpolate(sp, [0, 1], [26, 0])}px) scale(${interpolate(
        sp,
        [0, 1],
        [0.94, 1]
      )})`,
    };
  };

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 25%, #FFFFFF 0%, #F5F5F7 75%, #ECECEF 100%)',
        fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        color: '#1D1D1F',
        overflow: 'hidden',
      }}
    >
      {/* =================================================================== */}
      {/* SCENE 1: KINETIC TYPOGRAPHY REVEAL                                  */}
      {/* =================================================================== */}
      {frame <= 115 && (
        <AbsoluteFill
          style={{
            opacity: s1Opacity,
            transform: `scale(${s1Scale})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 80px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              opacity: eyebrowOp,
              transform: `translateY(${eyebrowY}px)`,
              fontSize: 22,
              fontWeight: 500,
              color: '#86868B',
              letterSpacing: '-0.01em',
              marginBottom: 14,
            }}
          >
            Introducing
          </div>

          <div
            style={{
              opacity: titleOp,
              transform: `scale(${titleScale})`,
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: '-0.045em',
              lineHeight: 1.02,
              color: '#1D1D1F',
            }}
          >
            Zihan Xu.
          </div>

          <div
            style={{
              opacity: subOp,
              transform: `translateY(${subY}px)`,
              marginTop: 22,
              fontSize: 42,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              color: '#1D1D1F',
            }}
          >
            Built to see{' '}
            <span style={{ color: '#0071E3' }}>what pixels hide.</span>
          </div>

          <div
            style={{
              opacity: capOp,
              marginTop: 28,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(29, 29, 31, 0.05)',
              fontSize: 16,
              fontWeight: 500,
              color: '#6E6E73',
              letterSpacing: '0.01em',
            }}
          >
            AI · Computer Vision · Distributed Systems
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* SCENE 2: 3D RISING STUDIO DISPLAY & FLOATING CALLOUTS               */}
      {/* =================================================================== */}
      {frame >= 102 && frame <= 250 && (
        <AbsoluteFill
          style={{
            opacity: s2Opacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '42px 72px',
          }}
        >
          <div
            style={{
              marginBottom: 22,
              textAlign: 'center',
              opacity: interpolate(s2Local, [0, 20], [0, 1], clamp),
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 600, color: '#0071E3', letterSpacing: '0.02em' }}>
              Physiological Vision AI
            </div>
            <div
              style={{
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                color: '#1D1D1F',
                marginTop: 4,
              }}
            >
              Breathing fidelity, even at 9 kbps.
            </div>
          </div>

          {/* 3D Perspective Studio Window */}
          <div
            style={{
              position: 'relative',
              width: 820,
              height: 430,
              transform: `translateY(${displayY}px) scale(${displayScale}) perspective(1200px) rotateX(${displayRotateX}deg)`,
              borderRadius: 26,
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0, 0, 0, 0.09)',
              boxShadow: '0 45px 90px -22px rgba(0, 0, 0, 0.18)',
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Window Top Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: '#FF5F57' }} />
                <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: '#FEBC2E' }} />
                <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: '#28C840' }} />
              </div>
              <div
                style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 13,
                  color: '#6E6E73',
                }}
              >
                camera-breathing · H.264 / H.265 · SCAMPS &amp; UBFC-rPPG
              </div>
              <div style={{ width: 48 }} />
            </div>

            {/* Waveform Stage inside Window */}
            <div
              style={{
                position: 'relative',
                flex: 1,
                marginTop: 18,
                borderRadius: 18,
                backgroundColor: '#F5F5F7',
                border: '1px solid rgba(0,0,0,0.05)',
                padding: '22px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6E6E73' }}>
                <span>Optical-Flow Respiration Signal</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#0071E3', fontWeight: 600 }}>
                  9 kbps · 100% pass
                </span>
              </div>

              <svg viewBox="0 0 700 160" style={{ width: '100%', height: 165 }}>
                {/* Subtle baseline grid */}
                <line x1="0" y1="80" x2="700" y2="80" stroke="rgba(0,0,0,0.07)" strokeDasharray="4 4" />
                {/* Secondary rPPG curve */}
                <path
                  d="M 0 112 C 45 96, 70 128, 115 110 C 160 92, 185 128, 230 112 C 275 95, 305 126, 350 110 C 395 94, 425 126, 470 112 C 515 98, 545 126, 590 110 C 635 96, 665 120, 700 108"
                  fill="none"
                  stroke="rgba(110, 110, 115, 0.35)"
                  strokeWidth="2.5"
                />
                {/* Primary progressive breathing curve */}
                <path
                  d="M 0 80 C 55 20, 110 20, 165 80 C 220 140, 275 140, 330 80 C 385 20, 440 20, 495 80 C 550 140, 605 140, 660 80 L 700 54"
                  fill="none"
                  stroke="#0071E3"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray="760"
                  strokeDashoffset={waveDraw}
                />
              </svg>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#86868B' }}>
                <span>Motion-based tracking</span>
                <span>Color-based rPPG baseline (-27 pts @ 144 kbps)</span>
              </div>
            </div>

            {/* Floating Apple Glass Callouts */}
            <div
              style={{
                position: 'absolute',
                left: -102,
                top: 88,
                opacity: badge1Spring,
                transform: `translateY(${interpolate(badge1Spring, [0, 1], [28, 0])}px) scale(${interpolate(badge1Spring, [0, 1], [0.9, 1])})`,
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                borderRadius: 20,
                padding: '14px 20px',
                boxShadow: '0 20px 44px rgba(0, 0, 0, 0.1)',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em', color: '#1D1D1F' }}>
                100%
              </div>
              <div style={{ fontSize: 13, color: '#6E6E73', fontWeight: 500 }}>
                Success at ~9 kbps
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                right: -96,
                top: 112,
                opacity: badge2Spring,
                transform: `translateY(${interpolate(badge2Spring, [0, 1], [28, 0])}px) scale(${interpolate(badge2Spring, [0, 1], [0.9, 1])})`,
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                borderRadius: 20,
                padding: '14px 20px',
                boxShadow: '0 20px 44px rgba(0, 0, 0, 0.1)',
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em', color: '#0071E3' }}>
                +37–52 pts
              </div>
              <div style={{ fontSize: 13, color: '#6E6E73', fontWeight: 500 }}>
                PyTorch Compression-Aug
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                right: 48,
                bottom: -24,
                opacity: badge3Spring,
                transform: `translateY(${interpolate(badge3Spring, [0, 1], [24, 0])}px)`,
                backgroundColor: '#1D1D1F',
                color: '#FFFFFF',
                borderRadius: 18,
                padding: '12px 22px',
                boxShadow: '0 18px 40px rgba(0, 0, 0, 0.18)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 700 }}>iFLYTEK</span>
              <span style={{ fontSize: 13, color: '#A1A1A6' }}>
                Shipped YOLO + FFT Respiration Pipeline
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* SCENE 3 (240..362): BIG-NUMBER SPEC SLAM & GLOBAL ARC               */}
      {/* =================================================================== */}
      {frame >= 238 && frame <= 364 && (
        <AbsoluteFill
          style={{
            opacity: s3Opacity,
            padding: '64px 96px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#0071E3' }}>
              Systems &amp; Scale
            </div>
            <div
              style={{
                fontSize: 48,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                color: '#1D1D1F',
                marginTop: 6,
              }}
            >
              Engineered across databases, clusters, and continents.
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26 }}>
            <div
              style={{
                opacity: spec1Spring,
                transform: `translateY(${interpolate(spec1Spring, [0, 1], [32, 0])}px)`,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: 28,
                padding: '32px 28px',
                boxShadow: '0 12px 32px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: '-0.04em', color: '#1D1D1F' }}>
                +{sqlPct}%
              </div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 8 }}>
                Faster SQL Retrieval
              </div>
              <div style={{ fontSize: 14, color: '#6E6E73', marginTop: 6 }}>
                MySQL &amp; SQL Server optimization at Yunhai Tech
              </div>
            </div>

            <div
              style={{
                opacity: spec2Spring,
                transform: `translateY(${interpolate(spec2Spring, [0, 1], [32, 0])}px)`,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: 28,
                padding: '32px 28px',
                boxShadow: '0 12px 32px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: '-0.04em', color: '#0071E3' }}>
                {bankRecords.toLocaleString()}+
              </div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 8 }}>
                Enterprise Records
              </div>
              <div style={{ fontSize: 14, color: '#6E6E73', marginTop: 6 }}>
                TDSQL, Oracle CRUD &amp; SIT/UAT at Bank of China
              </div>
            </div>

            <div
              style={{
                opacity: spec3Spring,
                transform: `translateY(${interpolate(spec3Spring, [0, 1], [32, 0])}px)`,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0,0,0,0.06)',
                borderRadius: 28,
                padding: '32px 28px',
                boxShadow: '0 12px 32px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.04em', color: '#1D1D1F' }}>
                Fib-Heap
              </div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 12 }}>
                Hybrid P2P Overlays
              </div>
              <div style={{ fontSize: 14, color: '#6E6E73', marginTop: 6 }}>
                NC State research under churn &amp; bandwidth volatility
              </div>
            </div>
          </div>

          {/* Academic Route Progress Bar */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0,0,0,0.06)',
              borderRadius: 22,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            <div>
              <div style={{ fontSize: 12, color: '#86868B', fontWeight: 600 }}>2021 — 2025</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>UW–Madison · B.S. CS</div>
            </div>

            <div
              style={{
                position: 'relative',
                flex: 1,
                height: 4,
                borderRadius: 99,
                backgroundColor: 'rgba(0,0,0,0.08)',
              }}
            >
              <div
                style={{
                  width: `${routeProgress * 100}%`,
                  height: '100%',
                  borderRadius: 99,
                  backgroundColor: '#0071E3',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: `calc(${routeProgress * 100}% - 7px)`,
                  top: -5,
                  width: 14,
                  height: 14,
                  borderRadius: 99,
                  backgroundColor: '#0071E3',
                  border: '3px solid #FFFFFF',
                  boxShadow: '0 2px 8px rgba(0,113,227,0.4)',
                }}
              />
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: '#0071E3', fontWeight: 600 }}>2026 — 2028</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Univ. of Melbourne · M.IT</div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* SCENE 4 (354..480): A-SHARE THEMATIC WATCHLIST SLIDE                */}
      {/* =================================================================== */}
      {frame >= 352 && frame <= 482 && (
        <AbsoluteFill
          style={{
            opacity: s4Opacity,
            padding: '56px 88px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              opacity: interpolate(s4MarketLocal, [0, 18], [0, 1], clamp),
              transform: `translateY(${interpolate(s4MarketLocal, [0, 18], [16, 0], clamp)}px)`,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 600, color: '#0071E3' }}>
              Equities Watchlist · SSE &amp; SZSE
            </div>
            <div
              style={{
                fontSize: 48,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                color: '#1D1D1F',
                marginTop: 6,
              }}
            >
              Tracking industrial chains, not noise.
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22 }}>
            {marketThemes.map((group, idx) => {
              const gSpring = spring({
                frame: Math.max(0, s4MarketLocal - (10 + idx * 10)),
                fps,
                config: { damping: 19, stiffness: 190 },
              });
              return (
                <div
                  key={group.title}
                  style={{
                    opacity: gSpring,
                    transform: `translateY(${interpolate(gSpring, [0, 1], [28, 0])}px)`,
                    backgroundColor: '#FFFFFF',
                    borderRadius: 28,
                    border: '1px solid rgba(0,0,0,0.06)',
                    boxShadow: '0 20px 48px -18px rgba(0,0,0,0.08)',
                    padding: '28px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: 330,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: group.accent }}>
                      {group.title}
                    </div>
                    <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {group.stocks.map((st) => (
                        <div
                          key={st.code}
                          style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            justifyContent: 'space-between',
                            paddingBottom: 10,
                            borderBottom: '1px solid rgba(0,0,0,0.06)',
                          }}
                        >
                          <span style={{ fontSize: 22, fontWeight: 700, color: '#1D1D1F' }}>
                            {st.zh}
                          </span>
                          <span
                            style={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: 12,
                              color: '#6E6E73',
                            }}
                          >
                            {st.code}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ fontSize: 13, color: '#6E6E73', lineHeight: 1.45, marginTop: 16 }}>
                    {group.note}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 13,
              color: '#86868B',
            }}
          >
            <span>7 Tracked Names · Supply-Chain Synergy</span>
            <span>Watchlist Research Only · Zero Holdings Disclosed</span>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* SCENE 5 (474..596): APPLE PHOTOS FAN                                */}
      {/* =================================================================== */}
      {frame >= 472 && frame <= 598 && (
        <AbsoluteFill
          style={{
            opacity: s5Opacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: 58,
          }}
        >
          <div
            style={{
              opacity: interpolate(s5PhotoLocal, [0, 18], [0, 1], clamp),
              transform: `translateY(${interpolate(s5PhotoLocal, [0, 18], [16, 0], clamp)}px)`,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 700, letterSpacing: '-0.035em', color: '#1D1D1F' }}>
              More than code.
            </div>
            <div style={{ fontSize: 18, color: '#6E6E73', marginTop: 6 }}>
              Alpine slopes, Counter-Strike, badminton courts, and photography.
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 460,
              marginTop: 26,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {fanPhotos.map((photo) => {
              const pSpring = spring({
                frame: Math.max(0, s5PhotoLocal - photo.delay),
                fps,
                config: { damping: 18, stiffness: 150 },
              });
              const tx = interpolate(pSpring, [0, 1], [0, photo.targetX]);
              const ty = interpolate(pSpring, [0, 1], [220, photo.targetY]);
              const rot = interpolate(pSpring, [0, 1], [0, photo.rot]);
              const sc = interpolate(pSpring, [0, 1], [0.76, 1]);

              return (
                <div
                  key={photo.label}
                  style={{
                    position: 'absolute',
                    width: 230,
                    backgroundColor: '#FFFFFF',
                    borderRadius: 24,
                    padding: '10px 10px 16px 10px',
                    border: '1px solid rgba(0,0,0,0.07)',
                    boxShadow: '0 26px 54px -14px rgba(0,0,0,0.18)',
                    transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`,
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: 268,
                      borderRadius: 16,
                      overflow: 'hidden',
                      backgroundColor: '#F5F5F7',
                    }}
                  >
                    <Img
                      src={photo.src}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      textAlign: 'center',
                      fontSize: 14,
                      fontWeight: 600,
                      color: '#1D1D1F',
                    }}
                  >
                    {photo.label}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* SCENE 6 (590..720): THE ICONIC APPLE KEYNOTE SUMMARY BENTO SLIDE    */}
      {/* =================================================================== */}
      {frame >= 588 && (
        <AbsoluteFill
          style={{
            opacity: s6Opacity,
            padding: '44px 56px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em' }}>
              Zihan Xu at a glance.
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, color: '#6E6E73' }}>
              Melbourne · Equities &amp; CS2 · Open to SWE &amp; AI Roles
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gridTemplateRows: 'repeat(2, 245px)',
              gap: 14,
            }}
          >
            {/* Tile 1: Portrait & Identity (4 cols, 2 rows) */}
            <div
              style={{
                ...bentoTile(2),
                gridColumn: 'span 4',
                gridRow: 'span 2',
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                border: '1px solid rgba(0,0,0,0.06)',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 28px rgba(0,0,0,0.04)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 310,
                  borderRadius: 18,
                  overflow: 'hidden',
                  backgroundColor: '#F5F5F7',
                }}
              >
                <Img
                  src="./images/portrait.jpg"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top',
                  }}
                />
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em' }}>
                  Zihan (Patrick) Xu
                </div>
                <div style={{ fontSize: 14, color: '#6E6E73', marginTop: 4 }}>
                  AI, Computer Vision &amp; Software Engineer
                </div>
              </div>
            </div>

            {/* Tile 2: Breathing @ 9 kbps (4 cols) */}
            <div
              style={{
                ...bentoTile(6),
                gridColumn: 'span 4',
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                border: '1px solid rgba(0,0,0,0.06)',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 28px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: '#0071E3' }}>
                Compression-Resilient CV
              </div>
              <div>
                <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.04em' }}>
                  100% <span style={{ fontSize: 20, color: '#6E6E73', fontWeight: 600 }}>@ 9 kbps</span>
                </div>
                <div style={{ fontSize: 13, color: '#6E6E73', marginTop: 4 }}>
                  +37–52 pt PyTorch gain on SCAMPS &amp; UBFC-rPPG
                </div>
              </div>
            </div>

            {/* Tile 3: iFLYTEK (4 cols) */}
            <div
              style={{
                ...bentoTile(10),
                gridColumn: 'span 4',
                backgroundColor: '#1D1D1F',
                color: '#FFFFFF',
                borderRadius: 24,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 14px 32px rgba(0,0,0,0.12)',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: '#A1A1A6' }}>
                iFLYTEK Co., Ltd.
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.03em' }}>
                  Shipped Respiration AI
                </div>
                <div style={{ fontSize: 13, color: '#A1A1A6', marginTop: 6 }}>
                  YOLO segmentation · OpenCV · SciPy FFT · PyTorch
                </div>
              </div>
            </div>

            {/* Tile 4: Education (4 cols) */}
            <div
              style={{
                ...bentoTile(14),
                gridColumn: 'span 4',
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                border: '1px solid rgba(0,0,0,0.06)',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 28px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: '#86868B' }}>Education</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700 }}>University of Melbourne</div>
                  <div style={{ fontSize: 13, color: '#0071E3', fontWeight: 500 }}>
                    Master of IT · ’26–’28
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700 }}>UW–Madison</div>
                  <div style={{ fontSize: 13, color: '#6E6E73' }}>
                    B.S. Computer Science · ’21–’25
                  </div>
                </div>
              </div>
            </div>

            {/* Tile 5: NC State Research (4 cols) */}
            <div
              style={{
                ...bentoTile(18),
                gridColumn: 'span 4',
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                border: '1px solid rgba(0,0,0,0.06)',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 28px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: '#86868B' }}>
                NC State Research
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
                  Fibonacci-Heap P2P
                </div>
                <div style={{ fontSize: 13, color: '#6E6E73', marginTop: 6 }}>
                  Advised by Prof. K. Harfoush · Hybrid P2P streaming under churn &amp; volatility
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
