import type { FaqItem } from './app-faqs';
import type { Project } from './types';
import { getStoreLinks } from './store-links';
import type { PromoApp } from '@/app/tools/components/AppPromoBanner';
import type { ToolAppKey, ToolId } from '@/app/tools/components/ToolsWorkbench';

export type ToolUiCategory = 'visual' | 'life' | 'party' | 'dev' | 'language';

export interface ToolCatalogItem {
  id: ToolId;
  slug: string;
  appKey: ToolAppKey;
  companionAppSlug: string;
  companionAppName: string;
  name: string;
  shortLabel: string;
  uiCategory: ToolUiCategory;
  schemaCategory: string;
  seoTitle: string;
  description: string;
  quickAnswer: string;
  keywords: string[];
  faqs: FaqItem[];
}

export const TOOLS_CATALOG: ToolCatalogItem[] = [
  {
    id: 'receipt',
    slug: 'subscription-receipt',
    appKey: 'subkit',
    companionAppSlug: 'subkit',
    companionAppName: 'Subkit',
    name: 'Subscription Receipt & Burn Calculator',
    shortLabel: 'Sub Receipt',
    uiCategory: 'life',
    schemaCategory: 'FinanceApplication',
    seoTitle: 'Free Subscription Cost Calculator & Receipt Generator (No Bank Link)',
    description:
      'Calculate monthly, yearly, and 5-year recurring subscription costs without linking a bank account and export a shareable thermal receipt PNG 100% in your browser.',
    quickAnswer:
      'Use this free client-side calculator to add your recurring streaming, SaaS, and app bills, instantly see your monthly, annual, and 5-year burn rate, and export a shareable thermal receipt PNG—with zero logins and no bank linking.',
    keywords: [
      'subscription cost calculator without bank link',
      'subscription receipt generator',
      'calculate yearly subscription spending',
      'private subscription burn rate calculator',
    ],
    faqs: [
      {
        question: 'How do I calculate my total yearly subscription spending without linking a bank account?',
        answer:
          'Select your recurring services or enter custom monthly prices in the Subscription Receipt & Burn Calculator. It automatically totals your monthly, annual, and 5-year recurring cost locally in your browser without asking for bank credentials or an account.',
      },
      {
        question: 'Can I export my subscription summary as an image?',
        answer:
          'Yes. Click the download button to export your itemized recurring expenses as a clean thermal receipt PNG generated locally via HTML5 Canvas, ready to save for budgeting or share online.',
      },
      {
        question: 'Is my subscription data uploaded to a server?',
        answer:
          'No. Every calculation and receipt image is rendered 100% locally in your browser. Nothing is transmitted to any server or stored in a cloud database.',
      },
      {
        question: 'How can I track renewal dates and free trials long-term on my phone?',
        answer:
          'For ongoing renewal reminders, multi-currency tracking, and offline history on iOS and Android, use Subkit—our privacy-first, manual-entry subscription tracker with zero bank linking.',
      },
    ],
  },
  {
    id: 'redact',
    slug: 'blur-screenshot',
    appKey: 'shotx',
    companionAppSlug: 'maskshot',
    companionAppName: 'MaskShot & ShotX',
    name: 'Blur & Redact Screenshot Tool',
    shortLabel: 'Blur & Redact',
    uiCategory: 'visual',
    schemaCategory: 'UtilitiesApplication',
    seoTitle: 'Blur & Redact Screenshot Online Without Uploading (100% Local)',
    description:
      'Paste or drop a screenshot and blur, pixelate, or blackout sensitive emails, phone numbers, and API keys 100% locally in your browser with zero server uploads.',
    quickAnswer:
      'Paste any screenshot with Ctrl/Cmd + V or drop an image file to blur, pixelate, or blackout sensitive text, emails, and API keys entirely inside your browser—your image never leaves your device.',
    keywords: [
      'blur screenshot online without upload',
      'redact sensitive text in screenshot locally',
      'hide api key in screenshot browser tool',
      'privacy screenshot blur tool',
    ],
    faqs: [
      {
        question: 'How do I blur sensitive information in a screenshot without uploading it online?',
        answer:
          'Paste your screenshot with Ctrl/Cmd + V or select an image file, drag rectangles over any emails, phone numbers, addresses, or API keys, and click Download Redacted PNG. All pixel processing runs locally via HTML5 Canvas with zero server uploads.',
      },
      {
        question: 'Should I use blur, pixelate, or solid blackout to hide passwords and API keys?',
        answer:
          'For high-sensitivity secrets like API keys, bank numbers, or passwords, solid blackout or heavy pixelation is safer than light blur because solid masks permanently replace the original pixels and cannot be reversed.',
      },
      {
        question: 'Does this screenshot redaction tool work offline once loaded?',
        answer:
          'Yes. Because all redaction and PNG export happens in client-side JavaScript and Canvas, your image never touches a remote server and works even if your network disconnects.',
      },
      {
        question: 'Is there a mobile app for fast screenshot redaction and mockups?',
        answer:
          'Yes. Use MaskShot for instant on-device screenshot redaction on iOS and Android, or ShotX if you also want device frames, annotations, and scrolling screenshot stitching.',
      },
    ],
  },
  {
    id: 'led',
    slug: 'led-banner',
    appKey: 'led-board',
    companionAppSlug: 'led-board',
    companionAppName: 'LED Board',
    name: 'Fullscreen LED Scrolling Banner',
    shortLabel: 'LED Banner',
    uiCategory: 'visual',
    schemaCategory: 'UtilitiesApplication',
    seoTitle: 'Free Fullscreen LED Scrolling Banner Online (No App Required)',
    description:
      'Turn any phone, tablet, or laptop screen into a bright fullscreen glowing LED scrolling marquee sign for concerts, events, and airport pickups—100% in your browser.',
    quickAnswer:
      'Type your message, customize text color, background, and scroll speed, and tap fullscreen to turn any phone, tablet, or laptop into a high-contrast glowing LED marquee sign—no download required.',
    keywords: [
      'fullscreen led scrolling banner online',
      'free led marquee sign browser',
      'concert phone led text display',
      'airport pickup sign on phone screen',
    ],
    faqs: [
      {
        question: 'How do I turn my phone or laptop screen into a scrolling LED sign without installing an app?',
        answer:
          'Enter your message in the LED Scrolling Banner tool, pick your LED colors and scroll speed, and click the fullscreen button. Your screen immediately turns into a bright marquee readable from across a concert venue, club, or airport arrival hall.',
      },
      {
        question: 'Can I customize the LED text color, background, and speed?',
        answer:
          'Yes. You can adjust the text color, background contrast, and scrolling speed live in the browser before switching to fullscreen mode.',
      },
      {
        question: 'What if I need an LED banner offline inside a stadium with no signal?',
        answer:
          'Install the native LED Board app on iOS or Android. It works 100% offline with extra dot-matrix fonts, blink effects, and saved message presets for crowded arenas.',
      },
    ],
  },
  {
    id: 'slang',
    slug: 'secret-slang',
    appKey: 'morsey',
    companionAppSlug: 'morsey',
    companionAppName: 'Morsey',
    name: 'Secret Slang, Teencode & Morse Cipher Converter',
    shortLabel: 'Secret Slang',
    uiCategory: 'party',
    schemaCategory: 'UtilitiesApplication',
    seoTitle: 'Free Morse Code, 2004 Teencode & Secret Cipher Converter Online',
    description:
      'Encode and decode plain text into international Morse code, nostalgic 2004 teencode, or passphrase-locked ciphers 100% locally in your browser.',
    quickAnswer:
      'Convert plain text into international Morse code, 2004 Vietnamese teencode, or passphrase-locked secret ciphers directly in your browser with zero server logging.',
    keywords: [
      'morse code converter online private',
      '2004 teencode translator',
      'passphrase text cipher encoder browser',
      'secret slang text converter',
    ],
    faqs: [
      {
        question: 'How do I encode and decode Morse code or 2004 teencode online?',
        answer:
          'Type or paste your message into the Secret Slang & Cipher Converter, pick Morse code, 2004 teencode, or passphrase-locked cipher mode, and copy the instant encoded or decoded output.',
      },
      {
        question: 'Are my encoded or passphrase-locked messages sent to any server?',
        answer:
          'No. All text transformations and cipher operations run locally in your browser, so private jokes and locked messages never leave your device.',
      },
      {
        question: 'How can I type secret slang or Morse directly from my phone keyboard?',
        answer:
          'Download Morsey on iOS or Android for a built-in custom cipher keyboard, AES-256 passphrase locking, custom slang alphabets, and instant QR code sharing.',
      },
    ],
  },
  {
    id: 'wheel',
    slug: 'spin-wheel',
    appKey: 'lucky-wheel',
    companionAppSlug: 'lucky-wheel',
    companionAppName: 'Lucky Wheel',
    name: 'Lucky Spin Wheel Decision Maker',
    shortLabel: 'Spin Wheel',
    uiCategory: 'party',
    schemaCategory: 'GameApplication',
    seoTitle: 'Free Online Spin Wheel Decision Maker & Random Picker',
    description:
      'Customizable browser spin-the-wheel random picker for lunch choices, party games, giveaways, and team raffles—free, fast, and no sign-up required.',
    quickAnswer:
      'Add your custom choices, click spin, and let this fair browser-based decision wheel pick a random winner for lunch debates, team standups, classroom picks, or party games.',
    keywords: [
      'free spin wheel online no signup',
      'random decision wheel picker',
      'custom giveaway wheel browser',
      'party spin the wheel online',
    ],
    faqs: [
      {
        question: 'How do I make a custom spin-the-wheel picker online without signing up?',
        answer:
          'Enter or edit your list of names, restaurants, or prizes directly in the Lucky Spin Wheel tool and click Spin. It picks a fair random result right in your browser with zero accounts or paywalls.',
      },
      {
        question: 'Is the spin wheel result genuinely random?',
        answer:
          'Yes. Each spin selects a random stop angle client-side so every slice on the wheel has an equal chance of winning.',
      },
      {
        question: 'Can I save multiple custom wheels offline on my phone?',
        answer:
          'Yes. The native Lucky Wheel app for iOS and Android saves unlimited custom wheels offline and includes Truth-or-Dare presets, custom themes, and celebration effects.',
      },
    ],
  },
  {
    id: 'habit',
    slug: 'metro-focus',
    appKey: 'metro-habit',
    companionAppSlug: 'metro-habit',
    companionAppName: 'Metro Habit Tracker',
    name: 'Metro Focus Timer & 28-Day Habit Tiles',
    shortLabel: 'Metro Focus',
    uiCategory: 'life',
    schemaCategory: 'ProductivityApplication',
    seoTitle: 'Free Minimalist Metro Focus Timer & 28-Day Habit Tile Matrix',
    description:
      'Distraction-free focus timer paired with a Windows Phone Metro-inspired 28-day interactive habit tile grid that runs 100% locally in your browser.',
    quickAnswer:
      'Run distraction-free deep work focus sessions and tap off daily progress on a 28-day Metro-style habit tile grid—zero accounts, zero clutter, running locally in your browser.',
    keywords: [
      'minimalist focus timer online',
      '28 day habit tile tracker browser',
      'windows phone metro ui habit tracker',
      'distraction free pomodoro timer',
    ],
    faqs: [
      {
        question: 'What is a Metro-style focus timer and habit tile tracker?',
        answer:
          'Inspired by Windows Phone Metro UI, this tool strips away visual noise and pairs a crisp countdown focus timer with a 28-day live tile matrix so you can see consistency at a glance.',
      },
      {
        question: 'Do I need to create an account to use the focus timer?',
        answer:
          'No. The browser tool starts immediately with zero login or tracking, letting you launch a focus block in one click.',
      },
      {
        question: 'How do I get yearly habit matrices and home-screen widgets on mobile?',
        answer:
          'Install Metro Habit Tracker on iOS or Android for persistent local-first habit protocols, yearly cadence matrices, daily check-in journals, and interactive home-screen widgets.',
      },
    ],
  },
  {
    id: 'score',
    slug: 'scoreboard',
    appKey: 'score-counter',
    companionAppSlug: 'score-counter',
    companionAppName: 'Score Counter',
    name: 'Live Multi-Player Game Scoreboard',
    shortLabel: 'Scoreboard',
    uiCategory: 'party',
    schemaCategory: 'GameApplication',
    seoTitle: 'Free Online Game Scoreboard & Point Counter (No Sign-Up)',
    description:
      'Fast multi-player scoreboard for board games, card nights, trivia, and tabletop matches—track points for 2 to 4 players directly in your browser.',
    quickAnswer:
      'Keep live scores for 2 to 4 players during board games, card nights, or trivia matches directly in your browser with quick +1/-1 controls and instant reset—no sign-up needed.',
    keywords: [
      'free online game scoreboard',
      'board game score counter browser',
      'card game point tracker no signup',
      'multiplayer scorekeeper web tool',
    ],
    faqs: [
      {
        question: 'How do I keep score for board games or card nights without installing an app?',
        answer:
          'Open the Live Game Scoreboard in your browser on a phone, tablet, or laptop, rename players if needed, and tap the score buttons after each round to track totals cleanly.',
      },
      {
        question: 'Does the scoreboard work offline during flights or game nights?',
        answer:
          'Once loaded, the browser scoreboard runs completely client-side. For larger player counts, round-by-round history, and full offline persistence, use the native Score Counter app on iOS and Android.',
      },
      {
        question: 'Is this online scorekeeper free to use?',
        answer:
          'Yes. It is 100% free with no account required and zero data sent to any server.',
      },
    ],
  },
  {
    id: 'quote',
    slug: 'quote-card',
    appKey: 'daily-quote',
    companionAppSlug: 'daily-quote',
    companionAppName: 'Daily Quote',
    name: 'Daily Quote Card Studio (1080×1080 PNG)',
    shortLabel: 'Quote Card',
    uiCategory: 'visual',
    schemaCategory: 'DesignApplication',
    seoTitle: 'Free 1080×1080 Social Quote Card Generator Online (No Watermark)',
    description:
      'Create and download crisp 1080×1080 PNG quote cards for Instagram, Threads, and LinkedIn with clean typography and zero watermarks—100% in your browser.',
    quickAnswer:
      'Write or pick a quote, choose a clean editorial theme, and export a watermark-free 1080×1080 PNG social quote card generated locally in your browser.',
    keywords: [
      'free quote card generator no watermark',
      '1080x1080 instagram quote maker online',
      'minimalist quote image generator browser',
      'daily quote studio png export',
    ],
    faqs: [
      {
        question: 'How do I create a 1080×1080 quote image for Instagram without watermarks?',
        answer:
          'Type your quote and author into the Daily Quote Card Studio, choose a background theme, and click Download PNG. The tool renders a crisp 1080×1080 image locally via HTML5 Canvas with no watermarks or sign-up.',
      },
      {
        question: 'Are my custom quotes uploaded anywhere?',
        answer:
          'No. Everything is rendered locally on your device in the browser.',
      },
      {
        question: 'Where can I get curated daily quotes and home-screen widgets on my phone?',
        answer:
          'Download Daily Quote on iOS or Android for curated Stoic, mindfulness, and spiritual wisdom delivered with calm daily reminders and home-screen widgets.',
      },
    ],
  },
  {
    id: 'card',
    slug: 'lucky-card',
    appKey: 'lucky-card',
    companionAppSlug: 'lucky-card',
    companionAppName: 'Lucky Card',
    name: 'Lucky Card Draw & Party Icebreaker',
    shortLabel: 'Lucky Card',
    uiCategory: 'party',
    schemaCategory: 'GameApplication',
    seoTitle: 'Free Mystery Card Draw & Party Icebreaker Tool Online',
    description:
      'Tap a face-down mystery deck to draw random daily fortunes, Truth-or-Dare prompts, and party icebreakers right in your browser.',
    quickAnswer:
      'Draw a random card from the interactive mystery deck for instant party icebreakers, Truth-or-Dare prompts, or daily fortunes—free in your browser with zero login.',
    keywords: [
      'mystery card draw online free',
      'party icebreaker card picker',
      'random truth or dare card generator',
      'lucky card draw browser game',
    ],
    faqs: [
      {
        question: 'How do you use the Lucky Card Draw tool for parties or team icebreakers?',
        answer:
          'Tap any face-down card to flip a random prompt, fortune, or party challenge. Shuffle and draw again for the next player—no app install or sign-up needed.',
      },
      {
        question: 'Can I create custom card decks for my own group?',
        answer:
          'For custom saved decks, Truth-or-Dare packs, and offline party play, download the native Lucky Card app on iOS and Android.',
      },
      {
        question: 'Does Lucky Card Draw work on mobile browsers?',
        answer:
          'Yes. It is responsive and touch-friendly on iPhone, Android, tablets, and desktop browsers.',
      },
    ],
  },
  {
    id: 'hanlingo',
    slug: 'hanlingo-flashcards',
    appKey: 'hanlingo',
    companionAppSlug: 'hanlingo',
    companionAppName: 'HanLingo',
    name: 'Mandarin Story Flashcards (Hanzi & Pinyin)',
    shortLabel: 'HanLingo',
    uiCategory: 'language',
    schemaCategory: 'EducationalApplication',
    seoTitle: 'Free Mandarin Chinese Story Flashcards with Pinyin & Slow Audio',
    description:
      'Practice Mandarin Chinese phrases, Hanzi characters, Pinyin tones, and slow-speed pronunciation directly in your browser with HanLingo Flashcards.',
    quickAnswer:
      'Study Mandarin Chinese characters, Pinyin tones, English meanings, and slow-speed browser pronunciation with interactive story flashcards—zero login required.',
    keywords: [
      'mandarin chinese flashcards online free',
      'hanzi pinyin audio practice browser',
      'hsk chinese phrases flashcards',
      'learn mandarin slow pronunciation tool',
    ],
    faqs: [
      {
        question: 'How can I practice Mandarin Hanzi and Pinyin pronunciation online for free?',
        answer:
          'Flip through the Mandarin Story Flashcards to see Hanzi characters, Pinyin with tone marks, and English translations, then tap the audio button to hear normal or slow-speed pronunciation directly in your browser.',
      },
      {
        question: 'Does this tool help prepare for HSK 1–6 exams?',
        answer:
          'This browser deck is a quick daily practice teaser. For full HSK 1–6 curriculum, FSRS spaced-repetition scheduling, stroke-order handwriting, and mock exams, use the native HanLingo app on iOS and Android.',
      },
      {
        question: 'Do I need to sign in to practice Mandarin flashcards here?',
        answer:
          'No. You can start flipping cards and listening to pronunciation immediately with no account required.',
      },
    ],
  },
  {
    id: 'baby',
    slug: 'baby-timer',
    appKey: 'pumbaby',
    companionAppSlug: 'pumbaby',
    companionAppName: 'PumBaby',
    name: '2-Second Baby Feed & Nap Timer',
    shortLabel: 'Baby Timer',
    uiCategory: 'life',
    schemaCategory: 'HealthApplication',
    seoTitle: 'Free One-Handed Baby Feeding & Nap Timer Online (Private)',
    description:
      'Simple, one-handed baby feeding and nap timer built for tired parents—runs 100% locally in your browser with zero login or cloud tracking.',
    quickAnswer:
      'Start and stop baby feeding or nap timers with one thumb directly in your browser—built for tired parents with zero logins, zero ads, and 100% local privacy.',
    keywords: [
      'free baby feeding timer online',
      'one handed baby nap timer browser',
      'private baby sleep tracker no login',
      'quick newborn feed timer',
    ],
    faqs: [
      {
        question: 'How do I time baby feeds and naps quickly without signing up for an account?',
        answer:
          'Open the 2-Second Baby Feed & Nap Timer on your phone, tap Feed or Nap to start timing with one hand, and stop when finished. Everything runs locally in your browser with no login screen in the way.',
      },
      {
        question: 'Is my baby’s feeding or sleep log uploaded to a server?',
        answer:
          'No. All timer state stays strictly on your device inside the browser with zero cloud tracking.',
      },
      {
        question: 'How can I save multi-day feeding, sleep, and diaper history offline?',
        answer:
          'Install PumBaby on Android for full local-first history, diaper logs, and instant 2-second one-handed entry even in airplane mode.',
      },
    ],
  },
  {
    id: 'pill',
    slug: 'pill-checklist',
    appKey: 'pillary',
    companionAppSlug: 'pillary',
    companionAppName: 'Pillary',
    name: 'Daily Medication & Vitamin Dose Checklist',
    shortLabel: 'Dose Check',
    uiCategory: 'life',
    schemaCategory: 'HealthApplication',
    seoTitle: 'Free Private Daily Medication & Vitamin Checklist Online',
    description:
      'Check off daily medications, prescriptions, and vitamins with a live adherence percentage—100% private and local in your browser.',
    quickAnswer:
      'Track today’s medications and supplements with one-tap check-ins and a live adherence percentage—running 100% locally in your browser without creating a health account.',
    keywords: [
      'daily medication checklist online private',
      'free vitamin dose tracker browser',
      'pill adherence checklist no login',
      'simple medicine check in tool',
    ],
    faqs: [
      {
        question: 'Can I track my daily medications and vitamins privately without an account?',
        answer:
          'Yes. The Daily Dose Checklist lets you mark each dose taken and displays your live adherence percentage entirely in your browser, with zero medical data sent to any server.',
      },
      {
        question: 'How do I get recurring medication reminders and multi-week adherence insights?',
        answer:
          'Download Pillary on iOS or Android for calm local notifications, flexible recurring schedules, one-tap dose logging, and long-term adherence history.',
      },
      {
        question: 'Does this checklist work for both prescriptions and daily supplements?',
        answer:
          'Yes. You can check off any combination of prescriptions, vitamins, or supplements for your daily routine.',
      },
    ],
  },
  {
    id: 'caption',
    slug: 'caption-styler',
    appKey: 'ai-caption',
    companionAppSlug: 'ai-caption',
    companionAppName: 'AI Caption',
    name: 'Social Caption & Hashtag Styler',
    shortLabel: 'AI Caption',
    uiCategory: 'visual',
    schemaCategory: 'SocialNetworkingApplication',
    seoTitle: 'Free Social Media Caption & Hashtag Styler for Instagram & TikTok',
    description:
      'Generate mood-matched social captions and clean hashtag packs for Instagram, TikTok, and Threads in seconds directly in your browser.',
    quickAnswer:
      'Pick your vibe and topic to assemble ready-to-paste captions and hashtag packs for Instagram, TikTok, and Threads—free, instant, and no login required.',
    keywords: [
      'free instagram caption generator no login',
      'tiktok hashtag styler browser tool',
      'mood matched social media captions',
      'quick photo caption builder',
    ],
    faqs: [
      {
        question: 'How do I quickly generate captions and hashtags for Instagram or TikTok?',
        answer:
          'Choose a mood or vibe in the Social Caption & Hashtag Styler, customize your topic or copy, and copy the formatted caption plus hashtag pack in one tap.',
      },
      {
        question: 'Can I generate captions directly from my photos using AI?',
        answer:
          'Yes. Download the AI Caption app on iOS or Android to upload a photo and let Gemini AI write custom captions and hashtags tailored to what is actually in your image.',
      },
      {
        question: 'Do I need an account to use the browser caption styler?',
        answer:
          'No. The browser styler works immediately without signing up.',
      },
    ],
  },
  {
    id: 'aso',
    slug: 'aso-checker',
    appKey: 'polaris',
    companionAppSlug: 'polaris',
    companionAppName: 'Polaris',
    name: 'iOS App Store Metadata & Keyword Checker',
    shortLabel: 'ASO Checker',
    uiCategory: 'dev',
    schemaCategory: 'DeveloperApplication',
    seoTitle: 'Free iOS App Store ASO Metadata & 100-Char Keyword Checker',
    description:
      'Lint iOS App Store title (30 chars), subtitle (30 chars), and keyword field (100 chars) limits, catch duplicate words, and eliminate wasted spaces in your browser.',
    quickAnswer:
      'Paste your iOS App Store title, subtitle, and 100-character keyword list to check Apple’s exact character limits, spot duplicate keywords across fields, and reclaim wasted characters instantly.',
    keywords: [
      'ios app store keyword character counter',
      'app store metadata duplicate checker',
      'aso title subtitle 30 character linter',
      'free app store optimization keyword tool',
    ],
    faqs: [
      {
        question: 'What are the character limits for iOS App Store ASO metadata?',
        answer:
          'Apple allows up to 30 characters for the App Name (title), 30 characters for the Subtitle, and 100 comma-separated characters for the Keywords field. Repeating words already in your title or subtitle wastes valuable keyword slots.',
      },
      {
        question: 'Why should I remove spaces after commas and duplicate words in the App Store keyword field?',
        answer:
          'Apple indexes individual words separated by commas—spaces after commas consume part of your 100-character budget without improving ranking, and duplicating words across Title, Subtitle, and Keywords gives no extra weight.',
      },
      {
        question: 'How can I track App Store keyword rankings and competitors on macOS?',
        answer:
          'Use Polaris (polarisaso.com), our native macOS App Store Optimization app built for indie developers to research keywords, track daily ranks across storefronts, and audit competitors.',
      },
    ],
  },
  {
    id: 'pouch',
    slug: 'media-link-inspector',
    appKey: 'pouch',
    companionAppSlug: 'pouch',
    companionAppName: 'Pouch',
    name: 'Media Link & Format Inspector',
    shortLabel: 'Media Link',
    uiCategory: 'dev',
    schemaCategory: 'UtilitiesApplication',
    seoTitle: 'Free Public Media URL & Format Inspector for macOS (Pouch)',
    description:
      'Inspect public media URLs, verify supported domains, and preview desktop extraction formats for Pouch on macOS—100% locally in your browser.',
    quickAnswer:
      'Paste a public media link to inspect its host, URL structure, and supported desktop extraction formats before saving it offline into your Mac library with Pouch.',
    keywords: [
      'media link format inspector',
      'inspect public video url browser',
      'pouch macos media saver companion',
      'check video link format online',
    ],
    faqs: [
      {
        question: 'What does the Media Link & Format Inspector check?',
        answer:
          'It parses public media URLs locally in your browser to identify the source platform, clean tracking parameters, and preview the desktop video/photo format options available in Pouch for macOS.',
      },
      {
        question: 'Does this browser tool store or log the URLs I paste?',
        answer:
          'No. URL inspection happens 100% client-side in your browser with zero server logging.',
      },
      {
        question: 'How do I save supported videos and photos into an offline library on Mac?',
        answer:
          'Download Pouch for macOS at pouch.chuongle.dev to save supported public videos and photos directly into a fast, searchable local library with an integrated player.',
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolCatalogItem | undefined {
  return TOOLS_CATALOG.find((tool) => tool.slug === slug);
}

export function getToolById(id: string): ToolCatalogItem | undefined {
  return TOOLS_CATALOG.find((tool) => tool.id === id);
}

export function getRelatedTools(slug: string, limit = 4): ToolCatalogItem[] {
  const current = getToolBySlug(slug);
  if (!current) return TOOLS_CATALOG.slice(0, limit);

  const sameCategory = TOOLS_CATALOG.filter(
    (t) => t.slug !== slug && t.uiCategory === current.uiCategory
  );
  const others = TOOLS_CATALOG.filter(
    (t) => t.slug !== slug && t.uiCategory !== current.uiCategory
  );

  return [...sameCategory, ...others].slice(0, limit);
}

function toPromoApp(
  projects: Project[],
  id: string,
  fallbackName: string,
  fallbackTagline: string
): PromoApp {
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return { id, name: fallbackName, tagline: fallbackTagline };
  }
  const links = getStoreLinks(project);
  return {
    id: project.id,
    name: project.name,
    tagline: project.tagline || fallbackTagline,
    imageUrl: project.imageUrl,
    appStoreUrl: links.apple,
    playStoreUrl: links.google,
  };
}

export function buildToolsPromoApps(
  projects: Project[]
): Record<ToolAppKey, PromoApp> {
  return {
    subkit: toPromoApp(projects, 'subkit', 'Subkit', 'Private subscription tracker'),
    shotx: toPromoApp(projects, 'shotx', 'ShotX', 'The mobile screenshot studio for creators'),
    'led-board': toPromoApp(projects, 'led-board', 'LED Board', 'Custom LED scrolling display'),
    morsey: toPromoApp(projects, 'morsey', 'Morsey', 'Secret slang & private cipher'),
    'lucky-wheel': toPromoApp(projects, 'lucky-wheel', 'Lucky Wheel', 'Fair party spin wheel'),
    'metro-habit': toPromoApp(projects, 'metro-habit', 'Metro Habit Tracker', 'Distraction-free Metro UI habit tracker'),
    'score-counter': toPromoApp(projects, 'score-counter', 'Score Counter', 'Game and tournament score tracker'),
    'daily-quote': toPromoApp(projects, 'daily-quote', 'Daily Quote', 'Daily motivation and spiritual wisdom'),
    'lucky-card': toPromoApp(projects, 'lucky-card', 'Lucky Card', 'Mystery card draw and party prompts'),
    hanlingo: toPromoApp(projects, 'hanlingo', 'HanLingo', 'Learn Mandarin through classic stories'),
    pumbaby: toPromoApp(projects, 'pumbaby', 'PumBaby', '2-second local-first baby tracker'),
    pillary: toPromoApp(projects, 'pillary', 'Pillary', 'Calm medication reminders & adherence'),
    'ai-caption': toPromoApp(projects, 'ai-caption', 'AI Caption', 'Gemini AI photo caption generator'),
    polaris: toPromoApp(projects, 'polaris', 'Polaris', 'Native macOS App Store Optimization'),
    pouch: toPromoApp(projects, 'pouch', 'Pouch', 'Save videos and photos on macOS'),
  };
}
