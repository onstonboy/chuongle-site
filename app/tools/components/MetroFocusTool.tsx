'use client';

import { useState, useEffect } from 'react';
import { FiPlay, FiPause, FiRotateCcw } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const MODES = [
  { id: 'focus', label: 'Deep Focus (25m)', seconds: 25 * 60 },
  { id: 'sprint', label: 'Quick Sprint (15m)', seconds: 15 * 60 },
  { id: 'break', label: 'Break (5m)', seconds: 5 * 60 },
];

export default function MetroFocusTool({ app }: { app: PromoApp }) {
  const [modeIdx, setModeIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(MODES[0].seconds);
  const [running, setRunning] = useState(false);
  const [tiles, setTiles] = useState<boolean[]>(() =>
    Array.from({ length: 28 }, (_, i) => i % 3 === 0 || i % 5 === 0)
  );

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const switchMode = (idx: number) => {
    setRunning(false);
    setModeIdx(idx);
    setSecondsLeft(MODES[idx].seconds);
  };

  const toggleTile = (idx: number) => {
    setTiles((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const completedCount = tiles.filter(Boolean).length;

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Metro Focus Timer &amp; Habit Tiles</h2>
      <p className={styles.sectionDesc}>
        Distraction-free Metro-inspired focus timer paired with a glanceable 4-week live tile matrix.
      </p>

      <div className={styles.gridTwo}>
        <div>
          <div className={styles.chipGrid}>
            {MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                className={styles.chip}
                aria-pressed={modeIdx === idx}
                onClick={() => switchMode(idx)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className={styles.metroClock} aria-live="off">
            {mins}:{secs}
          </div>

          <div className={styles.btnRow}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
              {running ? 'Pause' : 'Start Focus'}
            </button>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => switchMode(modeIdx)}
            >
              <FiRotateCcw aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div>
          <span className={styles.label}>
            28-Day Habit Matrix ({completedCount}/28 checked — tap any tile)
          </span>
          <div className={styles.metroGrid}>
            {tiles.map((active, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Day ${i + 1}`}
                aria-pressed={active}
                className={`${styles.metroTile} ${active ? styles.metroTileActive : ''}`}
                onClick={() => toggleTile(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Track unlimited habits with a 12-week telemetry matrix, live tiles, and persistent streaks."
        perks={['12-Week Telemetry', 'Live Tiles', 'Focus Streaks']}
      />
    </div>
  );
}
