import React, { useEffect, useRef } from 'react';

interface HexCell {
  col: number;
  row: number;
  x: number;
  y: number;
  byte: number;
  heat: number;
  pulse: number;
  scrambleTick: number;
  token: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
}

const DECODED_TOKENS = ['AI', 'CV', 'ML', 'Py', 'FF', '9K', 'AU', 'WI', 'Hz', 'CS', 'SH'];
const HEX_TABLE = Array.from({ length: 256 }, (_, i) =>
  i.toString(16).toUpperCase().padStart(2, '0')
);

const CELL_W = 48;
const CELL_H = 34;
const LENS_RADIUS = 185;
const CORE_RADIUS = 68;

export const HexMatrixBackground: React.FC = () => {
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
    let cells: HexCell[] = [];
    let animId = 0;
    let frameCount = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const shockwaves: Shockwave[] = [];

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width || window.innerWidth, 1);
      height = Math.max(rect.height || window.innerHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / CELL_W) + 1;
      const rows = Math.ceil(height / CELL_H) + 1;
      const offsetX = ((width - (cols - 1) * CELL_W) * 0.5);
      const offsetY = ((height - (rows - 1) * CELL_H) * 0.5);

      const nextCells: HexCell[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const seed = (r * 73 + c * 37) & 255;
          nextCells.push({
            col: c,
            row: r,
            x: offsetX + c * CELL_W,
            y: offsetY + r * CELL_H,
            byte: seed,
            heat: 0,
            pulse: 0,
            scrambleTick: (c + r) % 3,
            token: DECODED_TOKENS[(c * 3 + r * 5) % DECODED_TOKENS.length],
          });
        }
      }
      cells = nextCells;
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: 460,
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('click', handleClick);

    const render = () => {
      frameCount += 1;
      ctx.clearRect(0, 0, width, height);

      // Update shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        shockwaves[s].radius += 9;
        if (shockwaves[s].radius > shockwaves[s].maxRadius) {
          shockwaves.splice(s, 1);
        }
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        // Background ticking (~1.4% of cells per frame)
        if (!prefersReducedMotion && Math.random() < 0.014) {
          cell.byte = (cell.byte + 1 + Math.floor(Math.random() * 23)) & 255;
          cell.pulse = 1;
        }

        // Decay ambient pulse & cursor heat smoothly
        cell.pulse *= 0.945;
        cell.heat *= 0.94;

        let dx = 0;
        let dy = 0;
        let dist = 9999;

        if (pointer.active) {
          dx = cell.x - pointer.x;
          dy = cell.y - pointer.y;
          dist = Math.hypot(dx, dy);

          if (dist < LENS_RADIUS) {
            const falloff = Math.pow(1 - dist / LENS_RADIUS, 1.5);
            if (falloff > cell.heat) {
              cell.heat = falloff;
            }
            if (!prefersReducedMotion && (frameCount + cell.scrambleTick) % 3 === 0) {
              cell.byte = Math.floor(Math.random() * 256);
            }
          }
        }

        // Shockwave flip along wavefront
        let waveBoost = 0;
        for (let s = 0; s < shockwaves.length; s++) {
          const sw = shockwaves[s];
          const sd = Math.hypot(cell.x - sw.x, cell.y - sw.y);
          const diff = Math.abs(sd - sw.radius);
          if (diff < 26) {
            const strength = (1 - diff / 26) * (1 - sw.radius / sw.maxRadius);
            waveBoost = Math.max(waveBoost, strength);
            if (!prefersReducedMotion && frameCount % 2 === 0) {
              cell.byte = Math.floor(Math.random() * 256);
            }
            cell.pulse = Math.max(cell.pulse, strength * 0.9);
          }
        }

        // Radial optical-flow displacement when inside cursor lens
        let drawX = cell.x;
        let drawY = cell.y;
        if (dist < LENS_RADIUS && dist > 1) {
          const push = Math.pow(1 - dist / LENS_RADIUS, 1.4) * 5;
          drawX += (dx / dist) * push;
          drawY += (dy / dist) * push;
        }

        const isCore = pointer.active && dist < CORE_RADIUS;
        const activeLevel = Math.max(cell.heat, waveBoost);

        // Soft rounded cell pill inside core lens
        if (isCore) {
          const coreAlpha = (1 - dist / CORE_RADIUS) * 0.13;
          ctx.fillStyle = `rgba(0, 113, 227, ${coreAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.roundRect(drawX - 15, drawY - 11, 30, 22, 6);
          ctx.fill();
        }

        const fontSize = 11.5 + activeLevel * 2.0;
        ctx.font = `${activeLevel > 0.3 ? 600 : 400} ${fontSize.toFixed(1)}px "JetBrains Mono", monospace`;

        if (activeLevel > 0.08 || waveBoost > 0.08) {
          // Interpolate between deep charcoal and Cupertino blue
          const blueMix = Math.min(1, activeLevel * 1.15);
          const r = Math.round(29 * (1 - blueMix) + 0 * blueMix);
          const g = Math.round(29 * (1 - blueMix) + 113 * blueMix);
          const b = Math.round(31 * (1 - blueMix) + 227 * blueMix);
          const alpha = Math.min(0.92, 0.18 + activeLevel * 0.70);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        } else {
          const baseAlpha = 0.18 + cell.pulse * 0.26;
          if (cell.pulse > 0.35) {
            const blueMix = Math.min(1, (cell.pulse - 0.35) * 1.3);
            const r = Math.round(29 * (1 - blueMix));
            const g = Math.round(29 * (1 - blueMix) + 113 * blueMix);
            const b = Math.round(31 * (1 - blueMix) + 227 * blueMix);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${baseAlpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(29, 29, 31, ${baseAlpha.toFixed(3)})`;
          }
        }

        const label = isCore ? cell.token : HEX_TABLE[cell.byte];
        ctx.fillText(label, drawX, drawY);
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
