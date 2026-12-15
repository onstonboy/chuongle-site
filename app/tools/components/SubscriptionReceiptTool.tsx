'use client';

import { useState, useMemo } from 'react';
import { FiDownload, FiPlus, FiCopy, FiCheck } from 'react-icons/fi';
import AppPromoBanner, { PromoApp } from './AppPromoBanner';
import styles from '../tools.module.css';

interface SubItem {
  id: string;
  name: string;
  price: number;
}

const PRESET_SUBS: SubItem[] = [
  { id: 'netflix', name: 'Netflix Standard', price: 15.49 },
  { id: 'spotify', name: 'Spotify Premium', price: 11.99 },
  { id: 'chatgpt', name: 'ChatGPT Plus', price: 20.0 },
  { id: 'icloud', name: 'iCloud+ 200GB', price: 2.99 },
  { id: 'youtube', name: 'YouTube Premium', price: 13.99 },
  { id: 'appleone', name: 'Apple One', price: 19.95 },
  { id: 'adobe', name: 'Adobe Creative Cloud', price: 59.99 },
  { id: 'notion', name: 'Notion Plus', price: 10.0 },
  { id: 'gym', name: 'Gym Membership', price: 35.0 },
  { id: 'prime', name: 'Amazon Prime', price: 14.99 },
];

function getRoast(yearly: number): string {
  if (yearly === 0) return 'Zero recurring drain. Pure minimalist energy.';
  if (yearly < 250) return 'Lean stack. You actually cancel free trials on time.';
  if (yearly < 600) return `That's $${Math.round(yearly)}/yr — basically a round-trip flight sitting in auto-renew.`;
  if (yearly < 1200) return `At $${Math.round(yearly)}/yr, you are buying a brand-new Mac Mini every 12 months.`;
  return `$${Math.round(yearly)}/yr on auto-pilot. Your credit card is working harder than you are.`;
}

export default function SubscriptionReceiptTool({ app }: { app: PromoApp }) {
  const [selectedIds, setSelectedIds] = useState<string[]>(['netflix', 'spotify', 'chatgpt', 'icloud']);
  const [customSubs, setCustomSubs] = useState<SubItem[]>([]);
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [copied, setCopied] = useState(false);

  const activeItems = useMemo(() => {
    const presets = PRESET_SUBS.filter((s) => selectedIds.includes(s.id));
    return [...presets, ...customSubs];
  }, [selectedIds, customSubs]);

  const monthlyTotal = useMemo(
    () => activeItems.reduce((sum, item) => sum + item.price, 0),
    [activeItems]
  );
  const yearlyTotal = monthlyTotal * 12;
  const fiveYearTotal = yearlyTotal * 5;
  const roast = getRoast(yearlyTotal);

  const togglePreset = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addCustomSub = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(customPrice);
    if (!customName.trim() || Number.isNaN(price) || price <= 0) return;
    setCustomSubs((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, name: customName.trim(), price },
    ]);
    setCustomName('');
    setCustomPrice('');
  };

  const handleDownloadPng = () => {
    const width = 640;
    const rowHeight = 34;
    const height = 380 + activeItems.length * rowHeight;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FAF8F2';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#18181B';
    ctx.textAlign = 'center';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('SUBSCRIPTION RECEIPT', width / 2, 54);
    ctx.font = '14px monospace';
    ctx.fillStyle = '#52525B';
    ctx.fillText(`GENERATED ON-DEVICE · ${new Date().toLocaleDateString('en-US')}`, width / 2, 82);

    ctx.strokeStyle = '#A1A1AA';
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(40, 105);
    ctx.lineTo(width - 40, 105);
    ctx.stroke();

    let y = 142;
    ctx.textAlign = 'left';
    ctx.font = '17px monospace';
    ctx.fillStyle = '#18181B';
    for (const item of activeItems) {
      ctx.fillText(item.name.slice(0, 28), 44, y);
      ctx.textAlign = 'right';
      ctx.fillText(`$${item.price.toFixed(2)}/mo`, width - 44, y);
      ctx.textAlign = 'left';
      y += rowHeight;
    }

    ctx.beginPath();
    ctx.moveTo(40, y + 6);
    ctx.lineTo(width - 40, y + 6);
    ctx.stroke();

    y += 42;
    ctx.font = 'bold 19px monospace';
    ctx.fillText('MONTHLY BURN', 44, y);
    ctx.textAlign = 'right';
    ctx.fillText(`$${monthlyTotal.toFixed(2)}`, width - 44, y);

    y += 32;
    ctx.textAlign = 'left';
    ctx.fillText('YEARLY BURN', 44, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#4F46E5';
    ctx.fillText(`$${yearlyTotal.toFixed(2)}`, width - 44, y);

    y += 30;
    ctx.font = '15px monospace';
    ctx.fillStyle = '#52525B';
    ctx.textAlign = 'left';
    ctx.fillText('5-YEAR COST', 44, y);
    ctx.textAlign = 'right';
    ctx.fillText(`$${fiveYearTotal.toFixed(0)}`, width - 44, y);

    y += 42;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#18181B';
    ctx.font = 'italic 14px monospace';
    ctx.fillText(roast.slice(0, 62), width / 2, y);

    ctx.fillStyle = '#71717A';
    ctx.font = '13px monospace';
    ctx.fillText('chuongle.dev/tools · Track privately with Subkit', width / 2, height - 30);

    const link = document.createElement('a');
    link.download = 'subscription-receipt.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCopySummary = async () => {
    const text = `My recurring subscriptions: $${monthlyTotal.toFixed(2)}/mo ($${yearlyTotal.toFixed(0)}/yr). ${roast} — checked at https://chuongle.dev/tools`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.panelInner}>
      <h2 className={styles.sectionHeading}>Subscription Receipt &amp; Burn Check</h2>
      <p className={styles.sectionDesc}>
        Tap your recurring bills to generate a shareable thermal receipt. Everything stays in your browser — no bank linking, no sign-up.
      </p>

      <div className={styles.gridTwo}>
        <div>
          <span className={styles.label}>Quick-pick subscriptions</span>
          <div className={styles.chipGrid}>
            {PRESET_SUBS.map((sub) => {
              const pressed = selectedIds.includes(sub.id);
              return (
                <button
                  key={sub.id}
                  type="button"
                  className={styles.chip}
                  aria-pressed={pressed}
                  onClick={() => togglePreset(sub.id)}
                >
                  <span>{sub.name}</span>
                  <strong>${sub.price.toFixed(2)}</strong>
                </button>
              );
            })}
          </div>

          <form onSubmit={addCustomSub}>
            <label htmlFor="custom-sub-name" className={styles.label}>
              Add custom subscription
            </label>
            <div className={styles.inlineRow}>
              <input
                id="custom-sub-name"
                type="text"
                className={styles.input}
                placeholder="e.g. Figma Pro"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
              />
              <input
                aria-label="Monthly price in USD"
                type="number"
                step="0.01"
                min="0.01"
                className={styles.input}
                style={{ maxWidth: 110 }}
                placeholder="$/mo"
                value={customPrice}
                onChange={(e) => setCustomPrice(e.target.value)}
              />
              <button type="submit" className={styles.btnSecondary} aria-label="Add subscription">
                <FiPlus aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className={styles.btnRow}>
            <button type="button" className={styles.btnPrimary} onClick={handleDownloadPng}>
              <FiDownload aria-hidden="true" />
              Download Receipt PNG
            </button>
            <button type="button" className={styles.btnSecondary} onClick={handleCopySummary}>
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              {copied ? 'Copied!' : 'Copy Share Text'}
            </button>
          </div>
        </div>

        <div className={styles.receiptPaper} aria-live="polite">
          <div className={styles.receiptHeader}>
            <div className={styles.receiptBrand}>SUBSCRIPTION RECEIPT</div>
            <div className={styles.receiptMeta}>ON-DEVICE AUDIT · NO BANK LINK</div>
          </div>

          <ul className={styles.receiptLines}>
            {activeItems.length === 0 ? (
              <li className={styles.receiptLine}>
                <span>No subscriptions selected</span>
                <span>$0.00</span>
              </li>
            ) : (
              activeItems.map((item) => {
                const isCustom = item.id.startsWith('custom-');
                return (
                  <li key={item.id} className={styles.receiptLine}>
                    <span>
                      {item.name}
                      {isCustom && (
                        <button
                          type="button"
                          className={styles.iconBtn}
                          aria-label={`Remove ${item.name}`}
                          onClick={() =>
                            setCustomSubs((prev) => prev.filter((c) => c.id !== item.id))
                          }
                        >
                          ✕
                        </button>
                      )}
                    </span>
                    <span>${item.price.toFixed(2)}/mo</span>
                  </li>
                );
              })
            )}
          </ul>

          <div className={styles.receiptTotalRow}>
            <span>MONTHLY BURN</span>
            <span>${monthlyTotal.toFixed(2)}</span>
          </div>
          <div className={styles.receiptTotalRow}>
            <span>YEARLY BURN</span>
            <span>${yearlyTotal.toFixed(2)}</span>
          </div>
          <div className={styles.receiptLine} style={{ fontSize: '0.8rem', color: '#52525B' }}>
            <span>5-YEAR OPPORTUNITY COST</span>
            <span>${fiveYearTotal.toFixed(0)}</span>
          </div>

          <div className={styles.receiptRoast}>{roast}</div>
          <div className={styles.receiptFooter}>chuongle.dev/tools · Built for Subkit</div>
        </div>
      </div>

      <AppPromoBanner
        app={app}
        pitch="Track every recurring charge privately on iOS & Android without linking your bank."
        perks={['Bill Reminders', 'Local History', '15+ Currencies']}
      />
    </div>
  );
}
