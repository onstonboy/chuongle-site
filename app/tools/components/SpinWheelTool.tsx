'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { FiPlay } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const WHEEL_COLORS = [
  '#6366F1',
  '#EC4899',
  '#10B981',
  '#F59E0B',
  '#06B6D4',
  '#8B5CF6',
  '#EF4444',
  '#14B8A6',
];

const PRESETS: Record<string, string> = {
  lunch: 'Ramen\nTacos\nSushi\nPizza\nPho\nBurgers',
  party: 'Truth\nDare\nSing 10s\nSkip Turn\nDouble Shot\nTell a Secret',
  work: 'Ship Feature\nFix Bugs\nRefactor\nWrite Tests\nCoffee Break',
};

export default function SpinWheelTool({ app }: { app: PromoApp }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rawOptions, setRawOptions] = useState(PRESETS.lunch);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const items = rawOptions
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

  const drawWheel = useCallback(
    (angleRad: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = canvas.width;
      const cx = size / 2;
      const cy = size / 2;
      const radius = cx - 22;

      ctx.clearRect(0, 0, size, size);

      // Outer metallic rim
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 10, 0, 2 * Math.PI);
      ctx.fillStyle = '#18181B';
      ctx.fill();
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (items.length === 0) return;

      const arc = (2 * Math.PI) / items.length;
      items.forEach((label, i) => {
        const start = angleRad + i * arc;
        const end = start + arc;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, start, end);
        ctx.closePath();
        ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
        ctx.fill();
        ctx.strokeStyle = '#09090B';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + arc / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(label.slice(0, 18), radius - 16, 5);
        ctx.restore();
      });

      // Rim peg dots
      for (let i = 0; i < 16; i++) {
        const pegAngle = angleRad + (i * 2 * Math.PI) / 16;
        const px = cx + Math.cos(pegAngle) * (radius + 5);
        const py = cy + Math.sin(pegAngle) * (radius + 5);
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, 2 * Math.PI);
        ctx.fillStyle = i % 2 === 0 ? '#FAFAFA' : '#818CF8';
        ctx.fill();
      }

      // Center hub
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, 2 * Math.PI);
      ctx.fillStyle = '#09090B';
      ctx.fill();
      ctx.strokeStyle = '#FAFAFA';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Top pointer
      ctx.beginPath();
      ctx.moveTo(cx - 12, 4);
      ctx.lineTo(cx + 12, 4);
      ctx.lineTo(cx, 24);
      ctx.closePath();
      ctx.fillStyle = '#FAFAFA';
      ctx.fill();
    },
    [items]
  );

  useEffect(() => {
    drawWheel(rotation);
  }, [drawWheel, rotation]);

  const handleSpin = () => {
    if (spinning || items.length < 2) return;
    setWinner(null);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const idx = Math.floor(Math.random() * items.length);
      setWinner(items[idx]);
      return;
    }

    setSpinning(true);
    const startAngle = rotation;
    const extraSpins = 5 * 2 * Math.PI + Math.random() * 2 * Math.PI;
    const duration = 3600;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - t, 3);
      const current = startAngle + extraSpins * easeOut;
      setRotation(current);

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        setSpinning(false);
        const arc = (2 * Math.PI) / items.length;
        // Pointer is at -Math.PI / 2 (12 o'clock)
        const normalized =
          ((-Math.PI / 2 - current) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const index = Math.floor(normalized / arc) % items.length;
        setWinner(items[index]);
      }
    };

    requestAnimationFrame(step);
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Lucky Spin Wheel</h2>
      <p className={styles.sectionDesc}>
        Can&apos;t decide where to eat or who goes first? Add your options and spin.
      </p>

      <div className={styles.gridTwo}>
        <div>
          <span className={styles.label}>Presets</span>
          <div className={styles.chipGrid}>
            <button
              type="button"
              className={styles.chip}
              onClick={() => setRawOptions(PRESETS.lunch)}
            >
              What to eat?
            </button>
            <button
              type="button"
              className={styles.chip}
              onClick={() => setRawOptions(PRESETS.party)}
            >
              Party Night
            </button>
            <button
              type="button"
              className={styles.chip}
              onClick={() => setRawOptions(PRESETS.work)}
            >
              Dev Sprint
            </button>
          </div>

          <label htmlFor="wheel-options" className={styles.label}>
            Options (one per line)
          </label>
          <textarea
            id="wheel-options"
            className={styles.textarea}
            style={{ minHeight: 160 }}
            value={rawOptions}
            onChange={(e) => setRawOptions(e.target.value)}
          />

          <div className={styles.btnRow}>
            <button
              type="button"
              className={styles.btnPrimary}
              disabled={spinning || items.length < 2}
              onClick={handleSpin}
            >
              <FiPlay aria-hidden="true" />
              {spinning ? 'Spinning...' : 'Spin the Wheel'}
            </button>
          </div>
        </div>

        <div className={styles.wheelBox}>
          <canvas
            ref={canvasRef}
            width={340}
            height={340}
            className={styles.wheelCanvas}
            aria-label="Spin wheel"
          />
          <div aria-live="polite" style={{ minHeight: 46, width: '100%' }}>
            {winner && (
              <div className={styles.winnerBanner}>
                Winner: <strong>{winner}</strong>
              </div>
            )}
          </div>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Save custom wheels, weighted odds, and haptic party effects with Lucky Wheel on iOS & Android."
        perks={['Weighted Odds', 'Saved Wheels', 'Haptics & Sound']}
      />
    </div>
  );
}
