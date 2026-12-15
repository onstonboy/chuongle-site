'use client';

import { useState, useEffect, useRef } from 'react';
import { FiFileText, FiEyeOff, FiMonitor, FiLock, FiDisc } from 'react-icons/fi';
import { PromoApp } from './AppPromoBanner';
import SubscriptionReceiptTool from './SubscriptionReceiptTool';
import BlurScreenshotTool from './BlurScreenshotTool';
import LedBannerTool from './LedBannerTool';
import SecretSlangTool from './SecretSlangTool';
import SpinWheelTool from './SpinWheelTool';
import styles from '../tools.module.css';

export type ToolId = 'receipt' | 'redact' | 'led' | 'slang' | 'wheel';

interface TabDef {
  id: ToolId;
  label: string;
  icon: React.ReactNode;
}

const TABS: TabDef[] = [
  { id: 'receipt', label: 'Subscription Receipt', icon: <FiFileText aria-hidden="true" /> },
  { id: 'redact', label: 'Blur Screenshot', icon: <FiEyeOff aria-hidden="true" /> },
  { id: 'led', label: 'LED Banner', icon: <FiMonitor aria-hidden="true" /> },
  { id: 'slang', label: 'Secret Slang', icon: <FiLock aria-hidden="true" /> },
  { id: 'wheel', label: 'Spin Wheel', icon: <FiDisc aria-hidden="true" /> },
];

interface ToolsWorkbenchProps {
  apps: Record<'subkit' | 'maskshot' | 'led-board' | 'morsey' | 'lucky-wheel', PromoApp>;
}

export default function ToolsWorkbench({ apps }: ToolsWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<ToolId>('receipt');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as ToolId;
    if (TABS.some((t) => t.id === hash)) {
      setActiveTab(hash);
    }
  }, []);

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
    const idx = TABS.findIndex((t) => t.id === activeTab);
    if (idx === -1) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(TABS[nextIdx].id, true);
    }
  };

  return (
    <div>
      <div className={styles.tablistWrap}>
        <div
          role="tablist"
          aria-label="Free browser tools"
          className={styles.tablist}
          onKeyDown={handleKeyDown}
        >
          {TABS.map((tab) => {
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

      <div
        role="tabpanel"
        aria-labelledby="tab-receipt"
        hidden={activeTab !== 'receipt'}
      >
        <SubscriptionReceiptTool app={apps.subkit} />
      </div>

      <div
        role="tabpanel"
        aria-labelledby="tab-redact"
        hidden={activeTab !== 'redact'}
      >
        <BlurScreenshotTool app={apps.maskshot} />
      </div>

      <div
        role="tabpanel"
        aria-labelledby="tab-led"
        hidden={activeTab !== 'led'}
      >
        <LedBannerTool app={apps['led-board']} />
      </div>

      <div
        role="tabpanel"
        aria-labelledby="tab-slang"
        hidden={activeTab !== 'slang'}
      >
        <SecretSlangTool app={apps.morsey} />
      </div>

      <div
        role="tabpanel"
        aria-labelledby="tab-wheel"
        hidden={activeTab !== 'wheel'}
      >
        <SpinWheelTool app={apps['lucky-wheel']} />
      </div>
    </div>
  );
}
