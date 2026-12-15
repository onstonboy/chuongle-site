'use client';

import { useState, useEffect, useRef } from 'react';
import {
  FiFileText,
  FiEyeOff,
  FiMonitor,
  FiLock,
  FiDisc,
  FiClock,
  FiAward,
  FiSun,
  FiLayers,
  FiBookOpen,
  FiHeart,
  FiCheckSquare,
  FiMessageSquare,
  FiTrendingUp,
  FiDownloadCloud,
} from 'react-icons/fi';
import { PromoApp } from './AppPromoBanner';
import SubscriptionReceiptTool from './SubscriptionReceiptTool';
import BlurScreenshotTool from './BlurScreenshotTool';
import LedBannerTool from './LedBannerTool';
import SecretSlangTool from './SecretSlangTool';
import SpinWheelTool from './SpinWheelTool';
import MetroFocusTool from './MetroFocusTool';
import ScoreboardTool from './ScoreboardTool';
import QuoteCardTool from './QuoteCardTool';
import LuckyCardTool from './LuckyCardTool';
import HanLingoTool from './HanLingoTool';
import BabyTimerTool from './BabyTimerTool';
import PillScheduleTool from './PillScheduleTool';
import CaptionHelperTool from './CaptionHelperTool';
import AsoAuditTool from './AsoAuditTool';
import MediaLinkInspectorTool from './MediaLinkInspectorTool';
import styles from '../tools.module.css';

export type ToolId =
  | 'receipt'
  | 'redact'
  | 'led'
  | 'slang'
  | 'wheel'
  | 'habit'
  | 'score'
  | 'quote'
  | 'card'
  | 'hanlingo'
  | 'baby'
  | 'pill'
  | 'caption'
  | 'aso'
  | 'pouch';

type CategoryId = 'all' | 'visual' | 'life' | 'party' | 'dev' | 'language';

interface TabDef {
  id: ToolId;
  label: string;
  category: Exclude<CategoryId, 'all'>;
  icon: React.ReactNode;
}

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Tools (15)' },
  { id: 'visual', label: 'Visual & Social' },
  { id: 'life', label: 'Life & Health' },
  { id: 'party', label: 'Party & Fun' },
  { id: 'dev', label: 'Dev & macOS' },
  { id: 'language', label: 'Language' },
];

const TABS: TabDef[] = [
  { id: 'receipt', label: 'Sub Receipt', category: 'life', icon: <FiFileText aria-hidden="true" /> },
  { id: 'redact', label: 'Blur & Redact', category: 'visual', icon: <FiEyeOff aria-hidden="true" /> },
  { id: 'led', label: 'LED Banner', category: 'visual', icon: <FiMonitor aria-hidden="true" /> },
  { id: 'slang', label: 'Secret Slang', category: 'party', icon: <FiLock aria-hidden="true" /> },
  { id: 'wheel', label: 'Spin Wheel', category: 'party', icon: <FiDisc aria-hidden="true" /> },
  { id: 'habit', label: 'Metro Focus', category: 'life', icon: <FiClock aria-hidden="true" /> },
  { id: 'score', label: 'Scoreboard', category: 'party', icon: <FiAward aria-hidden="true" /> },
  { id: 'quote', label: 'Quote Card', category: 'visual', icon: <FiSun aria-hidden="true" /> },
  { id: 'card', label: 'Lucky Card', category: 'party', icon: <FiLayers aria-hidden="true" /> },
  { id: 'hanlingo', label: 'HanLingo', category: 'language', icon: <FiBookOpen aria-hidden="true" /> },
  { id: 'baby', label: 'Baby Timer', category: 'life', icon: <FiHeart aria-hidden="true" /> },
  { id: 'pill', label: 'Dose Check', category: 'life', icon: <FiCheckSquare aria-hidden="true" /> },
  { id: 'caption', label: 'AI Caption', category: 'visual', icon: <FiMessageSquare aria-hidden="true" /> },
  { id: 'aso', label: 'ASO Checker', category: 'dev', icon: <FiTrendingUp aria-hidden="true" /> },
  { id: 'pouch', label: 'Media Link', category: 'dev', icon: <FiDownloadCloud aria-hidden="true" /> },
];

export type ToolAppKey =
  | 'subkit'
  | 'shotx'
  | 'led-board'
  | 'morsey'
  | 'lucky-wheel'
  | 'metro-habit'
  | 'score-counter'
  | 'daily-quote'
  | 'lucky-card'
  | 'hanlingo'
  | 'pumbaby'
  | 'pillary'
  | 'ai-caption'
  | 'polaris'
  | 'pouch';

interface ToolsWorkbenchProps {
  apps: Record<ToolAppKey, PromoApp>;
}

export default function ToolsWorkbench({ apps }: ToolsWorkbenchProps) {
  const [category, setCategory] = useState<CategoryId>('all');
  const [activeTab, setActiveTab] = useState<ToolId>('receipt');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visibleTabs =
    category === 'all' ? TABS : TABS.filter((t) => t.category === category);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as ToolId;
    if (TABS.some((t) => t.id === hash)) {
      setActiveTab(hash);
    }
  }, []);

  const selectCategory = (cat: CategoryId) => {
    setCategory(cat);
    const nextVisible = cat === 'all' ? TABS : TABS.filter((t) => t.category === cat);
    if (!nextVisible.some((t) => t.id === activeTab) && nextVisible[0]) {
      selectTab(nextVisible[0].id);
    }
  };

  const selectTab = (id: ToolId, focusTab = false) => {
    setActiveTab(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
    const el = tabRefs.current[id];
    if (el) {
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) el.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = visibleTabs.findIndex((t) => t.id === activeTab);
    if (idx === -1) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % visibleTabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + visibleTabs.length) % visibleTabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = visibleTabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(visibleTabs[nextIdx].id, true);
    }
  };

  return (
    <div>
      <div className={styles.chipGrid} style={{ marginBottom: '0.85rem' }}>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={styles.chip}
            aria-pressed={category === c.id}
            onClick={() => selectCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className={styles.tablistWrap}>
        <div
          role="tablist"
          aria-label="Free browser tools"
          className={styles.tablist}
          onKeyDown={handleKeyDown}
        >
          {visibleTabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                onClick={() => selectTab(tab.id)}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" aria-labelledby="tab-receipt" hidden={activeTab !== 'receipt'}>
        <SubscriptionReceiptTool app={apps.subkit} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-redact" hidden={activeTab !== 'redact'}>
        <BlurScreenshotTool app={apps.shotx} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-led" hidden={activeTab !== 'led'}>
        <LedBannerTool app={apps['led-board']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-slang" hidden={activeTab !== 'slang'}>
        <SecretSlangTool app={apps.morsey} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-wheel" hidden={activeTab !== 'wheel'}>
        <SpinWheelTool app={apps['lucky-wheel']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-habit" hidden={activeTab !== 'habit'}>
        <MetroFocusTool app={apps['metro-habit']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-score" hidden={activeTab !== 'score'}>
        <ScoreboardTool app={apps['score-counter']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-quote" hidden={activeTab !== 'quote'}>
        <QuoteCardTool app={apps['daily-quote']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-card" hidden={activeTab !== 'card'}>
        <LuckyCardTool app={apps['lucky-card']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-hanlingo" hidden={activeTab !== 'hanlingo'}>
        <HanLingoTool app={apps.hanlingo} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-baby" hidden={activeTab !== 'baby'}>
        <BabyTimerTool app={apps.pumbaby} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-pill" hidden={activeTab !== 'pill'}>
        <PillScheduleTool app={apps.pillary} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-caption" hidden={activeTab !== 'caption'}>
        <CaptionHelperTool app={apps['ai-caption']} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-aso" hidden={activeTab !== 'aso'}>
        <AsoAuditTool app={apps.polaris} />
      </div>
      <div role="tabpanel" aria-labelledby="tab-pouch" hidden={activeTab !== 'pouch'}>
        <MediaLinkInspectorTool app={apps.pouch} />
      </div>
    </div>
  );
}
