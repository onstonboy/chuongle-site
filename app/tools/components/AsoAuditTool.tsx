'use client';

import { useState, useMemo } from 'react';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

export default function AsoAuditTool({ app }: { app: PromoApp }) {
  const [title, setTitle] = useState('Subkit: Subscription Tracker');
  const [subtitle, setSubtitle] = useState('Private Bill & Expense Log');
  const [keywords, setKeywords] = useState('recurring,bills,budget,cancel,finance,spending,money,alert');

  const analysis = useMemo(() => {
    const titleLen = title.length;
    const subLen = subtitle.length;
    const kwLen = keywords.length;
    const tokens = `${title} ${subtitle} ${keywords}`
      .toLowerCase()
      .split(/[\s,.:;!?-]+/)
      .filter(Boolean);
    const seen = new Set<string>();
    const duplicates = new Set<string>();
    for (const t of tokens) {
      if (seen.has(t)) duplicates.add(t);
      seen.add(t);
    }
    return {
      titleLen,
      subLen,
      kwLen,
      duplicates: Array.from(duplicates),
      hasSpacesAfterComma: /,\s+/.test(keywords),
    };
  }, [title, subtitle, keywords]);

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>App Store Metadata &amp; Keyword Checker</h2>
      <p className={styles.sectionDesc}>
        Quickly lint iOS App Store character limits (30 / 30 / 100) and catch duplicate keywords before submitting.
      </p>

      <div className={styles.gridTwo}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <label htmlFor="aso-title" className={styles.label}>
              App Name ({analysis.titleLen}/30 chars)
            </label>
            <input
              id="aso-title"
              type="text"
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="aso-sub" className={styles.label}>
              Subtitle ({analysis.subLen}/30 chars)
            </label>
            <input
              id="aso-sub"
              type="text"
              className={styles.input}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="aso-kw" className={styles.label}>
              Keyword Field ({analysis.kwLen}/100 chars)
            </label>
            <textarea
              id="aso-kw"
              className={styles.textarea}
              style={{ minHeight: 80 }}
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.faqItem}>
          <span className={styles.label}>Instant ASO Lint Report</span>
          <ul className={styles.receiptLines} style={{ borderBottom: 0, marginBottom: 0, paddingBottom: 0 }}>
            <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
              <span>Title limit (≤ 30)</span>
              <strong style={{ color: analysis.titleLen <= 30 ? '#34D399' : '#EF4444' }}>
                {analysis.titleLen <= 30 ? 'Pass' : `Over by ${analysis.titleLen - 30}`}
              </strong>
            </li>
            <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
              <span>Subtitle limit (≤ 30)</span>
              <strong style={{ color: analysis.subLen <= 30 ? '#34D399' : '#EF4444' }}>
                {analysis.subLen <= 30 ? 'Pass' : `Over by ${analysis.subLen - 30}`}
              </strong>
            </li>
            <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
              <span>Keywords limit (≤ 100)</span>
              <strong style={{ color: analysis.kwLen <= 100 ? '#34D399' : '#EF4444' }}>
                {analysis.kwLen <= 100 ? 'Pass' : `Over by ${analysis.kwLen - 100}`}
              </strong>
            </li>
            <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
              <span>Spaces after commas</span>
              <strong style={{ color: analysis.hasSpacesAfterComma ? '#F59E0B' : '#34D399' }}>
                {analysis.hasSpacesAfterComma ? 'Remove spaces' : 'Clean'}
              </strong>
            </li>
            <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
              <span>Duplicate words</span>
              <strong style={{ color: analysis.duplicates.length ? '#F59E0B' : '#34D399' }}>
                {analysis.duplicates.length ? analysis.duplicates.join(', ') : 'None'}
              </strong>
            </li>
          </ul>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Research live keyword volumes, track rankings, and spy on competitors natively on macOS with Polaris."
        perks={['Keyword Volumes', 'Rank Tracking', 'Competitor Watch']}
      />
    </div>
  );
}
