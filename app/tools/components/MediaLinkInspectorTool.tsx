'use client';

import { useState, useMemo } from 'react';
import { FiDownload, FiLink } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

const SAMPLE_URLS = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://www.instagram.com/reel/example/',
  'https://www.tiktok.com/@creator/video/123456',
];

export default function MediaLinkInspectorTool({ app }: { app: PromoApp }) {
  const [url, setUrl] = useState(SAMPLE_URLS[0]);

  const parsed = useMemo(() => {
    try {
      const u = new URL(url.trim());
      return {
        valid: u.protocol === 'http:' || u.protocol === 'https:',
        host: u.hostname.replace(/^www\./, ''),
      };
    } catch {
      return { valid: false, host: '' };
    }
  }, [url]);

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Media Link &amp; Format Inspector</h2>
      <p className={styles.sectionDesc}>
        Check a public media link and preview available desktop extraction formats before saving in Pouch for macOS.
      </p>

      <div className={styles.chipGrid}>
        {SAMPLE_URLS.map((sample) => (
          <button
            key={sample}
            type="button"
            className={styles.chip}
            onClick={() => setUrl(sample)}
          >
            <FiLink aria-hidden="true" />
            {new URL(sample).hostname.replace(/^www\./, '')}
          </button>
        ))}
      </div>

      <div className={styles.gridTwo}>
        <div>
          <label htmlFor="pouch-url" className={styles.label}>
            Public media URL
          </label>
          <input
            id="pouch-url"
            type="url"
            className={styles.input}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://..."
          />
          <div className={styles.btnRow}>
            <a
              href="https://github.com/onstonboy/pouch-dl/releases/latest/download/Pouch.dmg"
              className={styles.btnPrimary}
            >
              <FiDownload aria-hidden="true" />
              Download Pouch.dmg (macOS)
            </a>
          </div>
        </div>

        <div className={styles.faqItem}>
          <span className={styles.label}>Link Check</span>
          {parsed.valid ? (
            <ul className={styles.receiptLines} style={{ borderBottom: 0, marginBottom: 0, paddingBottom: 0 }}>
              <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
                <span>Source domain</span>
                <strong>{parsed.host}</strong>
              </li>
              <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
                <span>Video quality</span>
                <strong>Up to 4K / 1080p MP4</strong>
              </li>
              <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
                <span>Audio extraction</span>
                <strong>M4A / MP3 ready</strong>
              </li>
              <li className={styles.receiptLine} style={{ color: 'var(--color-text-primary)' }}>
                <span>Browser extraction</span>
                <span style={{ color: 'var(--color-text-secondary)' }}>Requires macOS app</span>
              </li>
            </ul>
          ) : (
            <p className={styles.sectionDesc} style={{ marginBottom: 0 }}>
              Enter a valid `https://` public media link to inspect supported formats.
            </p>
          )}
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Save public videos & photos directly on your Mac with on-device extraction, trim & compress, and a local Library."
        perks={['4K & Audio Rip', 'macOS 13+ DMG', 'Local Library']}
      />
    </div>
  );
}
