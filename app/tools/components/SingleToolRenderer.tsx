'use client';

import type { PromoApp } from './AppPromoBanner';
import type { ToolId } from './ToolsWorkbench';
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

interface SingleToolRendererProps {
  toolId: ToolId;
  app: PromoApp;
}

export default function SingleToolRenderer({
  toolId,
  app,
}: SingleToolRendererProps) {
  switch (toolId) {
    case 'receipt':
      return <SubscriptionReceiptTool app={app} />;
    case 'redact':
      return <BlurScreenshotTool app={app} />;
    case 'led':
      return <LedBannerTool app={app} />;
    case 'slang':
      return <SecretSlangTool app={app} />;
    case 'wheel':
      return <SpinWheelTool app={app} />;
    case 'habit':
      return <MetroFocusTool app={app} />;
    case 'score':
      return <ScoreboardTool app={app} />;
    case 'quote':
      return <QuoteCardTool app={app} />;
    case 'card':
      return <LuckyCardTool app={app} />;
    case 'hanlingo':
      return <HanLingoTool app={app} />;
    case 'baby':
      return <BabyTimerTool app={app} />;
    case 'pill':
      return <PillScheduleTool app={app} />;
    case 'caption':
      return <CaptionHelperTool app={app} />;
    case 'aso':
      return <AsoAuditTool app={app} />;
    case 'pouch':
      return <MediaLinkInspectorTool app={app} />;
  }
}
