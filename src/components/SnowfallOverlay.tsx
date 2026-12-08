import React, { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  tier: 'far' | 'mid' | 'crystal';
  rot: number;
  rotSpeed: number;
}

export const SnowfallOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;
    let wind = 0;
    let targetWind = 0;
    let flakes: Snowflake[] = [];

    const createFlake = (randomY = false): Snowflake => {
      const roll = Math.random();
      const tier: Snowflake['tier'] =
        roll < 0.14 ? 'crystal' : roll < 0.56 ? 'mid' : 'far';

      return {
        x: Math.random() * Math.max(width, 1),
        y: randomY ? Math.random() * Math.max(height, 1) : -14 - Math.random() * 24,
        r:
          tier === 'crystal'
            ? 4.6 + Math.random() * 2.0
            : tier === 'mid'
              ? 2.6 + Math.random() * 1.4
              : 1.4 + Math.random() * 1.0,
        speedY:
          tier === 'crystal'
            ? 0.65 + Math.random() * 0.45
            : tier === 'mid'
              ? 0.48 + Math.random() * 0.35
              : 0.3 + Math.random() * 0.25,
        swayAmp: tier === 'far' ? 0.25 : 0.45 + Math.random() * 0.35,
        swayFreq: 0.5 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        tier,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.014,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width || window.innerWidth, 1);
      height = Math.max(rect.height || window.innerHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (flakes.length === 0) {
        flakes = Array.from({ length: 68 }, () => createFlake(true));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      const normX = e.clientX / Math.max(width, 1) - 0.5;
      targetWind = normX * 0.75;
    };

    const handlePointerLeave = () => {
      targetWind = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const drawCrystal = (x: number, y: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 1;

      ctx.strokeStyle = 'rgba(0, 113, 227, 0.58)';
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';

      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const ex = Math.cos(a) * r;
        const ey = Math.sin(a) * r;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Tiny branch ticks
        const bx = Math.cos(a) * (r * 0.58);
        const by = Math.sin(a) * (r * 0.58);
        const tickLen = r * 0.32;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.65) * tickLen, by + Math.sin(a + 0.65) * tickLen);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.65) * tickLen, by + Math.sin(a - 0.65) * tickLen);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();
    };

    const startTime = performance.now();

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      wind += (targetWind - wind) * 0.04;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!prefersReducedMotion) {
          f.y += f.speedY;
          f.x += Math.sin(t * f.swayFreq + f.phase) * f.swayAmp + wind * (f.tier === 'far' ? 0.5 : 1.15);
          f.rot += f.rotSpeed;

          if (f.y > height + 16) {
            flakes[i] = createFlake(false);
          } else if (f.x < -16) {
            f.x = width + 14;
          } else if (f.x > width + 16) {
            f.x = -14;
          }
        }

        if (f.tier === 'crystal') {
          drawCrystal(f.x, f.y, f.r, f.rot);
        } else if (f.tier === 'mid') {
          ctx.save();
          ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
          ctx.shadowBlur = 4;
          ctx.shadowOffsetY = 1;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(96, 165, 250, 0.45)';
          ctx.fill();

          ctx.shadowColor = 'transparent';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 0.68, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(147, 197, 253, 0.65)';
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
};
