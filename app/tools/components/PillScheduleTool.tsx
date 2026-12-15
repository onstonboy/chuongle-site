'use client';

import { useState } from 'react';
import { FiCheck, FiPlus } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

interface Dose {
  id: string;
  name: string;
  time: string;
  taken: boolean;
}

const INITIAL_DOSES: Dose[] = [
  { id: 'd1', name: 'Vitamin D3 (1000 IU)', time: '08:00 AM', taken: true },
  { id: 'd2', name: 'Omega-3 Fish Oil', time: '12:30 PM', taken: false },
  { id: 'd3', name: 'Magnesium Glycinate', time: '09:30 PM', taken: false },
];

export default function PillScheduleTool({ app }: { app: PromoApp }) {
  const [doses, setDoses] = useState<Dose[]>(INITIAL_DOSES);
  const [newName, setNewName] = useState('');

  const takenCount = doses.filter((d) => d.taken).length;
  const pct = doses.length === 0 ? 0 : Math.round((takenCount / doses.length) * 100);

  const toggleDose = (id: string) => {
    setDoses((prev) => prev.map((d) => (d.id === id ? { ...d, taken: !d.taken } : d)));
  };

  const addDose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setDoses((prev) => [
      ...prev,
      { id: `d-${Date.now()}`, name: newName.trim(), time: 'Today', taken: false },
    ]);
    setNewName('');
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Daily Dose Checklist</h2>
      <p className={styles.sectionDesc}>
        Quick single-day medication and supplement check-in with live adherence percentage.
      </p>

      <div className={styles.gridTwo}>
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {doses.map((d) => (
              <button
                key={d.id}
                type="button"
                className={styles.doseRow}
                aria-pressed={d.taken}
                onClick={() => toggleDose(d.id)}
              >
                <span>
                  <strong style={{ display: 'block' }}>{d.name}</strong>
                  <small style={{ color: 'var(--color-text-secondary)' }}>{d.time}</small>
                </span>
                <span className={styles.doseBadge}>
                  {d.taken ? <><FiCheck aria-hidden="true" /> Taken</> : 'Mark Taken'}
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={addDose} style={{ marginTop: '1rem' }}>
            <div className={styles.inlineRow}>
              <input
                aria-label="Add medication or vitamin"
                type="text"
                className={styles.input}
                placeholder="Add vitamin or dose..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <button type="submit" className={styles.btnSecondary} aria-label="Add dose">
                <FiPlus aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>

        <div className={styles.adherenceCard}>
          <div className={styles.adherencePct}>{pct}%</div>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {takenCount} of {doses.length} doses logged today
          </p>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Stay consistent with smart medication schedules, refill alerts, and multi-month adherence insights in Pillary."
        perks={['Smart Reminders', 'Refill Alerts', 'Adherence Insights']}
      />
    </div>
  );
}
