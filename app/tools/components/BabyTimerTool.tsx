'use client';

import { useState, useEffect } from 'react';
import { FiPlay, FiSquare } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

type Activity = 'Left Feed' | 'Right Feed' | 'Nap';

interface LogEntry {
  id: string;
  activity: Activity;
  durationSec: number;
  time: string;
}

export default function BabyTimerTool({ app }: { app: PromoApp }) {
  const [active, setActive] = useState<Activity | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [active]);

  const toggleActivity = (act: Activity) => {
    if (active === act) {
      setLogs((prev) => [
        {
          id: String(Date.now()),
          activity: act,
          durationSec: elapsed,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...prev.slice(0, 4),
      ]);
      setActive(null);
      setElapsed(0);
    } else {
      setActive(act);
      setElapsed(0);
    }
  };

  const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const secs = String(elapsed % 60).padStart(2, '0');

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>2-Second Baby Feed &amp; Nap Timer</h2>
      <p className={styles.sectionDesc}>
        One-handed, low-glare timer for quick feeding or nap checks right in the browser.
      </p>

      <div className={styles.gridTwo}>
        <div>
          <div className={styles.metroClock} style={{ fontSize: '2.5rem' }}>
            {active ? `${active}: ${mins}:${secs}` : '00:00'}
          </div>

          <div className={styles.btnRow}>
            {(['Left Feed', 'Right Feed', 'Nap'] as Activity[]).map((act) => {
              const isRunning = active === act;
              return (
                <button
                  key={act}
                  type="button"
                  className={isRunning ? styles.btnPrimary : styles.btnSecondary}
                  onClick={() => toggleActivity(act)}
                >
                  {isRunning ? <FiSquare aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
                  {isRunning ? `Stop ${act}` : act}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.faqItem}>
          <span className={styles.label}>Session Log (this tab only)</span>
          {logs.length === 0 ? (
            <p className={styles.sectionDesc} style={{ marginBottom: 0 }}>
              Tap any timer above to start and stop a quick session.
            </p>
          ) : (
            <ul className={styles.receiptLines} style={{ borderBottom: 0, marginBottom: 0, paddingBottom: 0 }}>
              {logs.map((l) => (
                <li key={l.id} className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
                  <span>{l.activity} · {l.time}</span>
                  <span>{Math.floor(l.durationSec / 60)}m {l.durationSec % 60}s</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Log feeding, sleep, and diapers in under 2 seconds — even one-handed in the dark — with PumBaby."
        perks={['2s One-Handed Log', 'Growth Charts', 'Night Mode UI']}
      />
    </div>
  );
}
