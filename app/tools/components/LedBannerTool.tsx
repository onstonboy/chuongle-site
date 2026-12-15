'use client';

import { useRef, useState } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const LED_COLORS = [
  { label: 'Indigo', value: '#818CF8' },
  { label: 'Neon Green', value: '#22C55E' },
  { label: 'Hot Pink', value: '#F43F5E' },
  { label: 'Amber', value: '#F59E0B' },
  { label: 'Cyan', value: '#38BDF8' },
];

export default function LedBannerTool({ app }: { app: PromoApp }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [text, setText] = useState('WELCOME TO CDEV STUDIO · CHUONGLE.DEV');
  const [color, setColor] = useState('#818CF8');
  const [duration, setDuration] = useState(9);
  const [blink, setBlink] = useState(false);
  const [paused, setPaused] = useState(false);

  const openFullscreen = () => {
    dialogRef.current?.showModal();
  };

  const closeFullscreen = () => {
    dialogRef.current?.close();
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>LED Scrolling Banner</h2>
      <p className={styles.sectionDesc}>
        Turn any screen into a glowing LED sign for concerts, airport pickups, or events.
      </p>

      <div className={styles.ledBezel}>
        <div className={styles.ledStage}>
          <div
            className={`${styles.ledTrack} ${blink ? styles.ledBlink : ''} ${paused ? styles.ledPaused : ''}`}
            style={{
              color,
              textShadow: `0 0 18px ${color}`,
              ['--led-duration' as string]: `${duration}s`,
            }}
          >
            {text || 'TYPE YOUR MESSAGE'}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.25rem' }}>
        <label htmlFor="led-text-input" className={styles.label}>
          Banner message
        </label>
        <input
          id="led-text-input"
          type="text"
          className={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your message..."
        />
      </div>

      <div className={styles.gridTwo} style={{ marginTop: '1rem' }}>
        <div>
          <span className={styles.label}>LED Color</span>
          <div className={styles.chipGrid} style={{ marginBottom: 0 }}>
            {LED_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                className={styles.chip}
                aria-pressed={color === c.value}
                onClick={() => setColor(c.value)}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: c.value,
                    display: 'inline-block',
                  }}
                />
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="led-speed" className={styles.label}>
            Scroll speed ({duration}s loop)
          </label>
          <input
            id="led-speed"
            type="range"
            min={3}
            max={18}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--color-accent)' }}
          />
          <div className={styles.btnRow}>
            <button
              type="button"
              className={styles.chip}
              aria-pressed={blink}
              onClick={() => setBlink((b) => !b)}
            >
              Blink: {blink ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              className={styles.chip}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button type="button" className={styles.btnPrimary} onClick={openFullscreen}>
              <FiMaximize2 aria-hidden="true" />
              Fullscreen Sign
            </button>
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} className={styles.ledDialog} aria-label="Fullscreen LED Banner">
        <div className={styles.ledDialogInner}>
          <button
            type="button"
            className={styles.ledDialogClose}
            onClick={closeFullscreen}
            autoFocus
          >
            Exit (Esc)
          </button>
          <div
            className={`${styles.ledTrack} ${blink ? styles.ledBlink : ''}`}
            style={{
              color,
              fontSize: 'clamp(4rem, 14vw, 10rem)',
              textShadow: `0 0 28px ${color}`,
              ['--led-duration' as string]: `${duration}s`,
            }}
          >
            {text || 'TYPE YOUR MESSAGE'}
          </div>
        </div>
      </dialog>

      <AppPromoBanner
        app={app}
        pitch="Unlock dual-line boards, custom fonts, and saved concert presets in LED Board for iOS & Android."
        perks={['Dual-Line Boards', 'Custom Fonts', 'Concert Presets']}
      />
    </div>
  );
}
