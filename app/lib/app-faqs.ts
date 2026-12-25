import type { Project } from './types';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CompanionToolLink {
  label: string;
  href: string;
}

export interface AppGeoProfile {
  quickSummary: string;
  companionTool?: CompanionToolLink;
  faqs: FaqItem[];
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is CDev (chuongle.dev) and what apps does it build?',
    answer:
      'CDev is an independent software studio founded by Chuong Le building privacy-first mobile and macOS apps with over 1.1M+ Google Play downloads across 23 App Store apps and 14 Google Play apps—spanning utilities (MaskShot, ShotX, Subkit, LED Board, Morsey), productivity (Metro Habit Tracker, Pillary, PumBaby), language learning (HanLingo), and native macOS tools (Polaris, Pouch).',
  },
  {
    question: 'Are CDev apps and free web tools private and offline-first?',
    answer:
      'Yes. Core utilities such as MaskShot, ShotX, Subkit, Morsey, Metro Habit Tracker, PumBaby, and all 15 browser tools on chuongle.dev/tools process data 100% locally on your device with zero mandatory cloud accounts, no bank linking, and zero image uploads.',
  },
  {
    question: 'Can I try CDev tools in my browser without installing an app?',
    answer:
      'Yes. CDev offers 15 free, zero-upload browser tools under chuongle.dev/tools—including Blur & Redact Screenshot, Subscription Receipt & Burn Calculator, Fullscreen LED Banner, iOS ASO Keyword Checker, Lucky Spin Wheel, and Metro Focus Timer.',
  },
  {
    question: 'Which platforms do CDev apps support?',
    answer:
      'Most CDev consumer apps run natively on iOS (Apple App Store) and Android (Google Play), while developer and media utilities like Polaris (ASO intelligence) and Pouch (offline media library) are built natively for macOS.',
  },
];

const APP_GEO_PROFILES: Record<string, AppGeoProfile> = {
  'metro-habit': {
    quickSummary:
      'Metro Habit Tracker is a distraction-free iOS and Android habit tracker inspired by Windows Phone Metro UI, turning each daily habit into a live tile with built-in focus timers and offline local storage.',
    companionTool: {
      label: 'Try Metro Focus Timer & Habit Tiles in browser',
      href: '/tools/metro-focus',
    },
    faqs: [
      {
        question: 'Is there a habit tracker app inspired by Windows Phone Metro UI?',
        answer:
          'Yes. Metro Habit Tracker by CDev recreates the clean typography and Live Tile grid of Windows Phone Metro UI on iOS and Android. Each habit is a live tile you can check in with a single tap, paired with a yearly cadence matrix, focus timers, and interactive home-screen widgets.',
      },
      {
        question: 'Does Metro Habit Tracker work offline without creating an account?',
        answer:
          'Yes. Metro Habit Tracker is built local-first, so all check-ins, streaks, daily journal notes, and focus sessions work completely offline without requiring a mandatory cloud account or constant internet connection.',
      },
      {
        question: 'Can I try the Metro Habit Tracker layout in a web browser first?',
        answer:
          'Yes. You can test the free browser companion at chuongle.dev/tools/metro-focus, which includes a distraction-free focus timer and an interactive 28-day habit tile matrix that runs 100% locally in your browser.',
      },
      {
        question: 'What platforms does Metro Habit Tracker support?',
        answer:
          'Metro Habit Tracker is available on both iOS (App Store) and Android (Google Play). It supports dark minimalist Metro layouts, custom habit protocols, milestone tracking, and home-screen widgets.',
      },
    ],
  },
  morsey: {
    quickSummary:
      'Morsey is an iOS and Android text encoder for Morse code, 2004 Vietnamese teencode, custom secret slang, and passphrase-locked AES-256 ciphers with an optional custom keyboard and QR sharing.',
    companionTool: {
      label: 'Try Secret Slang & Cipher Converter in browser',
      href: '/tools/secret-slang',
    },
    faqs: [
      {
        question: 'How can I encode messages into Morse code, teencode, or a secret cipher on my phone?',
        answer:
          'Morsey lets you convert plain text into international Morse code, nostalgic 2004 teencode, custom secret slang alphabets, or passphrase-locked AES-256 encrypted text in one tap. You can copy the output, share it as a QR code, or type encoded text directly with the built-in custom keyboard.',
      },
      {
        question: 'Does Morsey send my encrypted or secret messages to a server?',
        answer:
          'No. All encoding, decoding, and AES-256 passphrase encryption in Morsey happens locally on your device. Without the matching passphrase, locked messages cannot be read even if intercepted.',
      },
      {
        question: 'Is there a free online version of Morsey to test in the browser?',
        answer:
          'Yes. The Secret Slang & Cipher Converter at chuongle.dev/tools/secret-slang runs 100% client-side in any browser so you can test Morse code, teencode, and passphrase-locked ciphers with zero uploads.',
      },
      {
        question: 'What devices support the Morsey app?',
        answer:
          'Morsey is available for both iOS on the Apple App Store and Android on Google Play.',
      },
    ],
  },
  maskshot: {
    quickSummary:
      'MaskShot is a privacy-first iOS and Android app for blurring or blacking out sensitive text, emails, phone numbers, and faces in screenshots 100% on-device with zero cloud uploads.',
    companionTool: {
      label: 'Try Blur & Redact Screenshot Tool in browser',
      href: '/tools/blur-screenshot',
    },
    faqs: [
      {
        question: 'How do I blur or hide sensitive text in a screenshot without uploading it to the cloud?',
        answer:
          'MaskShot processes every screenshot locally on your phone using on-device redaction. You can automatically detect or manually draw blur, pixelate, or solid blackout masks over emails, phone numbers, order IDs, and API keys before sharing, with zero server uploads.',
      },
      {
        question: 'Why is solid blackout or strong pixelation safer than light blur for redacting screenshots?',
        answer:
          'Light Gaussian blur can sometimes be guessed or reversed on short numbers and standard fonts. MaskShot lets you apply strong mosaic pixelation or irreversible solid blackout bars so redacted text cannot be recovered from the exported image.',
      },
      {
        question: 'Can I blur a screenshot online in my browser without installing an app?',
        answer:
          'Yes. CDev offers a free zero-upload Blur & Redact Screenshot tool at chuongle.dev/tools/blur-screenshot. Paste a screenshot with Ctrl/Cmd + V, drag over sensitive areas, and download a clean PNG processed entirely on your device.',
      },
      {
        question: 'What is the difference between MaskShot and ShotX?',
        answer:
          'MaskShot is a fast, focused utility built specifically for instant on-device screenshot redaction and privacy masking. ShotX is a broader mobile screenshot studio that adds device frames, presentation templates, annotations, and scrolling screenshot stitching alongside redaction.',
      },
    ],
  },
  shotx: {
    quickSummary:
      'ShotX is a mobile screenshot studio for creators that combines on-device redaction, device mockups, social templates, annotations, and scrolling capture stitching in one app.',
    companionTool: {
      label: 'Try Blur & Redact Screenshot Tool in browser',
      href: '/tools/blur-screenshot',
    },
    faqs: [
      {
        question: 'What is the best mobile app to turn raw screenshots into polished mockups and annotations?',
        answer:
          'ShotX by CDev is an all-in-one screenshot studio designed for indie makers and creators. It lets you add clean backgrounds, realistic device frames, callout arrows, text labels, redaction blurs, and stitch long scrolling screenshots right on your phone.',
      },
      {
        question: 'Can ShotX stitch multiple screenshots into one long vertical image?',
        answer:
          'Yes. ShotX includes a scrolling capture stitching workflow that merges sequential chat, webpage, or app screenshots into a single seamless long image without watermarks.',
      },
      {
        question: 'Does ShotX upload my screenshots to external servers?',
        answer:
          'No. ShotX edits, annotates, redacts, and exports screenshots locally on your device so private chats, dashboards, and client work stay under your control.',
      },
      {
        question: 'How can I quickly redact a screenshot on desktop before using ShotX?',
        answer:
          'Use the free client-side Blur & Redact Screenshot tool at chuongle.dev/tools/blur-screenshot to paste, mask sensitive text, and export a PNG directly in your desktop or mobile browser.',
      },
    ],
  },
  subkit: {
    quickSummary:
      'Subkit is a manual-entry, privacy-first subscription tracker for iOS and Android that tracks recurring bills, renewal alerts, and multi-currency spending without requiring bank account linking.',
    companionTool: {
      label: 'Try Subscription Receipt & Burn Calculator in browser',
      href: '/tools/subscription-receipt',
    },
    faqs: [
      {
        question: 'How do I track my monthly subscriptions without linking my bank account?',
        answer:
          'Subkit is built specifically for privacy-conscious users who refuse to hand over banking credentials. You add subscriptions manually in seconds, set billing cycles and renewal reminders, and see your monthly, yearly, and multi-currency spend completely privately.',
      },
      {
        question: 'Can I calculate my total yearly and 5-year subscription burn rate for free?',
        answer:
          'Yes. Try the free Subscription Receipt & Burn Calculator at chuongle.dev/tools/subscription-receipt. Pick common services or enter custom recurring bills to see your monthly, annual, and 5-year total and export a shareable thermal receipt PNG—no login or bank link required.',
      },
      {
        question: 'Does Subkit remind me before free trials and annual subscriptions renew?',
        answer:
          'Yes. Subkit sends customizable local renewal notifications before billing dates so you can cancel unused free trials or annual plans before getting charged.',
      },
      {
        question: 'Which platforms is Subkit available on?',
        answer:
          'Subkit is available on both iOS (Apple App Store) and Android (Google Play), with all data kept private and under your control.',
      },
    ],
  },
  polaris: {
    quickSummary:
      'Polaris is a native macOS App Store Optimization (ASO) application for indie developers to research keywords, track rankings, audit metadata limits, and monitor competitors without bloated web subscriptions.',
    companionTool: {
      label: 'Try App Store Metadata & Keyword Checker in browser',
      href: '/tools/aso-checker',
    },
    faqs: [
      {
        question: 'Is there a native macOS app for App Store Optimization (ASO) and keyword tracking?',
        answer:
          'Yes. Polaris is a native macOS ASO tool built for indie iOS and macOS developers. It helps you research App Store keywords, track daily rankings across storefronts, analyze competitors, and optimize metadata faster than slow browser dashboards.',
      },
      {
        question: 'How do I check iOS App Store title, subtitle, and 100-character keyword limits?',
        answer:
          'Apple limits iOS App Store titles and subtitles to 30 characters each and the keyword field to 100 comma-separated characters without duplicate words. You can lint your metadata instantly with our free App Store Metadata & Keyword Checker at chuongle.dev/tools/aso-checker, or manage full localization sets inside Polaris on macOS.',
      },
      {
        question: 'Who is Polaris designed for?',
        answer:
          'Polaris is built for indie app developers, small mobile studios, and solo founders who want fast, focused App Store keyword intelligence and rank tracking on macOS without paying enterprise SaaS pricing.',
      },
      {
        question: 'Where can I download Polaris for macOS?',
        answer:
          'You can learn more and download Polaris from its official website at polarisaso.com.',
      },
    ],
  },
  pouch: {
    quickSummary:
      'Pouch is a native macOS utility for saving videos and photos from supported public links directly into a clean, searchable on-device media library with an integrated player.',
    companionTool: {
      label: 'Try Media Link & Format Inspector in browser',
      href: '/tools/media-link-inspector',
    },
    faqs: [
      {
        question: 'What is Pouch for macOS used for?',
        answer:
          'Pouch is a native macOS app that lets you paste supported public media links to detect available video and photo formats, save them cleanly to an organized on-device library, and play them offline in a built-in player.',
      },
      {
        question: 'Does Pouch store my saved media library locally on my Mac?',
        answer:
          'Yes. Pouch saves your videos and photos directly into a local on-device library on your Mac so you can browse, search, and replay your collection offline without relying on third-party cloud storage.',
      },
      {
        question: 'Can I preview how a public media link is inspected before installing Pouch?',
        answer:
          'Yes. You can test the Media Link & Format Inspector at chuongle.dev/tools/media-link-inspector to inspect public URL structure and see the desktop extraction workflow supported by Pouch on macOS.',
      },
      {
        question: 'Which operating system does Pouch require?',
        answer:
          'Pouch is built natively for macOS and is available via its official site at pouch.chuongle.dev.',
      },
    ],
  },
  hanlingo: {
    quickSummary:
      'HanLingo is a guided Mandarin Chinese learning app for iOS and Android covering beginner phrases through HSK 1–6 with stroke-order handwriting, FSRS spaced-repetition flashcards, listening drills, and mock exams.',
    companionTool: {
      label: 'Try Mandarin Story Flashcards in browser',
      href: '/tools/hanlingo-flashcards',
    },
    faqs: [
      {
        question: 'What is a good app to learn Mandarin Chinese from beginner up to HSK 6?',
        answer:
          'HanLingo guides learners from basic greetings to HSK 1–6 mastery using structured lessons, FSRS spaced-repetition flashcards, interactive Hanzi stroke-order calligraphy practice, slow-speed listening drills, and realistic HSK mock exams.',
      },
      {
        question: 'Does HanLingo include Chinese character stroke-order writing practice?',
        answer:
          'Yes. HanLingo features a dedicated calligraphy and handwriting mode that teaches proper Hanzi stroke order and direction, reinforcing reading and character recall alongside Pinyin and audio.',
      },
      {
        question: 'Can I practice Mandarin flashcards in my browser before downloading HanLingo?',
        answer:
          'Yes. You can try the free Mandarin Story Flashcards companion tool at chuongle.dev/tools/hanlingo-flashcards to review classic Chinese phrases with Pinyin and slow-speed pronunciation right in your browser.',
      },
      {
        question: 'Is HanLingo available on both iOS and Android?',
        answer:
          'Yes. HanLingo is available to download on both the Apple App Store for iOS and Google Play for Android.',
      },
    ],
  },
  'led-board': {
    quickSummary:
      'LED Board turns any iPhone, iPad, or Android phone into a bright fullscreen scrolling LED marquee sign with custom fonts, colors, blink effects, and speed controls for concerts, events, and pickups.',
    companionTool: {
      label: 'Try LED Scrolling Banner in browser',
      href: '/tools/led-banner',
    },
    faqs: [
      {
        question: 'How do I turn my phone screen into a scrolling LED banner sign for concerts or airport pickups?',
        answer:
          'Open LED Board on iOS or Android, type your message, choose your LED dot style, text color, background, and scroll speed, then tap fullscreen. Your phone immediately becomes a high-contrast glowing marquee readable from across a crowded venue or arrival gate.',
      },
      {
        question: 'Does LED Board work offline in crowded stadiums and concert venues?',
        answer:
          'Yes. LED Board works 100% offline with zero internet connection required, which is essential inside arenas, underground venues, and airports where mobile data is unreliable.',
      },
      {
        question: 'Can I run a fullscreen LED scrolling banner in my browser without downloading an app?',
        answer:
          'Yes. Visit chuongle.dev/tools/led-banner on any phone, tablet, or laptop to launch a free fullscreen LED scrolling banner directly in your browser.',
      },
      {
        question: 'Is LED Board available on both iOS and Android?',
        answer:
          'Yes. LED Board is available on the Apple App Store and Google Play, and is one of CDev’s most downloaded utility apps.',
      },
    ],
  },
  'lucky-wheel': {
    quickSummary:
      'Lucky Wheel is a customizable spin-the-wheel decision maker for iOS and Android featuring fair random spins, custom option lists, Truth-or-Dare presets, themes, and celebration effects.',
    companionTool: {
      label: 'Try Lucky Spin Wheel in browser',
      href: '/tools/spin-wheel',
    },
    faqs: [
      {
        question: 'What is a fair spin-the-wheel app for party games, giveaways, and everyday decisions?',
        answer:
          'Lucky Wheel by CDev lets you create unlimited custom wheels for choosing lunch spots, picking giveaway winners, settling group debates, or playing Truth or Dare—complete with smooth physics, customizable themes, and celebration animations.',
      },
      {
        question: 'Can I spin a custom decision wheel online for free without installing an app?',
        answer:
          'Yes. The browser-based Lucky Spin Wheel at chuongle.dev/tools/spin-wheel lets you enter your own options and spin immediately on desktop or mobile with no sign-up required.',
      },
      {
        question: 'Does Lucky Wheel save my custom wheel lists offline?',
        answer:
          'Yes. The native iOS and Android Lucky Wheel apps save all your custom wheels locally on your device so you can reuse team lists, chore wheels, or classroom rosters anytime offline.',
      },
      {
        question: 'Which platforms support Lucky Wheel?',
        answer:
          'Lucky Wheel is available on both iOS (App Store) and Android (Google Play).',
      },
    ],
  },
  'lucky-card': {
    quickSummary:
      'Lucky Card is a social party and mystery card draw game for iOS and Android with customizable decks, Truth-or-Dare challenges, and interactive icebreaker prompts.',
    companionTool: {
      label: 'Try Lucky Card Draw in browser',
      href: '/tools/lucky-card',
    },
    faqs: [
      {
        question: 'What is Lucky Card and how do you play it with friends?',
        answer:
          'Lucky Card is a mystery card draw app for parties, hangouts, and icebreakers. Players take turns tapping a face-down deck to reveal random challenges, Truth-or-Dare prompts, fortunes, or custom penalties you create yourself.',
      },
      {
        question: 'Can I create custom card decks in Lucky Card?',
        answer:
          'Yes. Lucky Card lets you build and save your own custom decks tailored to family game nights, team icebreakers, or adult party challenges.',
      },
      {
        question: 'Is there a free browser version of Lucky Card to try right now?',
        answer:
          'Yes. You can draw mystery cards and party prompts instantly in your browser at chuongle.dev/tools/lucky-card without installing anything.',
      },
      {
        question: 'Does Lucky Card work on both iPhone and Android?',
        answer:
          'Yes. Lucky Card is available on both the Apple App Store and Google Play.',
      },
    ],
  },
  'score-counter': {
    quickSummary:
      'Score Counter is an offline-ready multi-player scorekeeper for iOS and Android built for board games, card nights, tabletop matches, and casual sports tournaments.',
    companionTool: {
      label: 'Try Live Game Scoreboard in browser',
      href: '/tools/scoreboard',
    },
    faqs: [
      {
        question: 'What is the easiest offline scorekeeper app for board games and card nights?',
        answer:
          'Score Counter by CDev is a fast, clean score tracker for iOS and Android. Add players, tap to increment or subtract points by custom steps, review round history, and keep track of multi-player games without pen and paper.',
      },
      {
        question: 'Does Score Counter work offline without ads interrupting the game?',
        answer:
          'Yes. Score Counter works completely offline so you can keep score during flights, camping trips, or living-room board game nights without needing an internet connection.',
      },
      {
        question: 'Can I use a quick browser scoreboard on a laptop or tablet?',
        answer:
          'Yes. Our free Live Game Scoreboard at chuongle.dev/tools/scoreboard lets you track 2 to 4 players directly in any browser with zero sign-up.',
      },
      {
        question: 'What platforms is Score Counter available on?',
        answer:
          'Score Counter is available on both iOS (App Store) and Android (Google Play).',
      },
    ],
  },
  'daily-quote': {
    quickSummary:
      'Daily Quote is a calm iOS and Android mindfulness app delivering curated daily wisdom, motivational reflections, and shareable quote cards across multiple philosophical and spiritual traditions.',
    companionTool: {
      label: 'Try Daily Quote Card Studio in browser',
      href: '/tools/quote-card',
    },
    faqs: [
      {
        question: 'What makes Daily Quote different from generic motivational quote apps?',
        answer:
          'Daily Quote focuses on calm, thoughtful presentation rather than noisy notification spam. It curates timeless wisdom across Stoic, mindfulness, and spiritual traditions, paired with clean typography, home-screen widgets, and shareable quote cards.',
      },
      {
        question: 'Can I design and download a square social quote card in my browser?',
        answer:
          'Yes. Use the free Daily Quote Card Studio at chuongle.dev/tools/quote-card to customize typography and themes and export a 1080×1080 PNG quote card locally in your browser.',
      },
      {
        question: 'Does Daily Quote support daily reminders and widgets?',
        answer:
          'Yes. On iOS and Android, Daily Quote supports customizable daily reflection reminders and clean widgets so you can read a new quote directly from your home screen.',
      },
      {
        question: 'Which platforms does Daily Quote support?',
        answer:
          'Daily Quote is available on both the Apple App Store (iOS) and Google Play (Android).',
      },
    ],
  },
  'ai-caption': {
    quickSummary:
      'AI Caption is an iOS and Android social media caption and hashtag generator powered by Gemini AI that turns your photos and moods into ready-to-post captions for Instagram, TikTok, and Threads.',
    companionTool: {
      label: 'Try Social Caption & Hashtag Styler in browser',
      href: '/tools/caption-styler',
    },
    faqs: [
      {
        question: 'How does AI Caption generate captions from my photos?',
        answer:
          'Pick a photo in AI Caption, choose a tone or vibe (such as witty, minimalist, travel, or aesthetic), and Gemini AI generates tailored caption ideas and matching hashtag sets you can copy in one tap for Instagram, TikTok, Facebook, or Threads.',
      },
      {
        question: 'Can I generate mood-matched captions and hashtags in my browser for free?',
        answer:
          'Yes. Try the free Social Caption & Hashtag Styler at chuongle.dev/tools/caption-styler to build quick mood-matched captions and hashtag packs directly in your browser.',
      },
      {
        question: 'Does AI Caption support multiple writing styles and languages?',
        answer:
          'Yes. AI Caption lets you switch tones, caption lengths, emoji usage, and languages so every post matches your personal voice instead of sounding robotic.',
      },
      {
        question: 'Where can I download AI Caption?',
        answer:
          'AI Caption is available on both iOS (Apple App Store) and Android (Google Play).',
      },
    ],
  },
  pillary: {
    quickSummary:
      'Pillary is a calm, private medication reminder and adherence tracker for iOS and Android featuring one-tap dose logging, clear daily schedules, and local adherence insights.',
    companionTool: {
      label: 'Try Daily Dose Checklist in browser',
      href: '/tools/pill-checklist',
    },
    faqs: [
      {
        question: 'What is a simple, private medication reminder app without overwhelming clutter?',
        answer:
          'Pillary is designed to feel calm and reliable rather than clinical or noisy. You set your medication or vitamin schedule once, log doses with a single tap, and review clear adherence statistics without mandatory account creation.',
      },
      {
        question: 'Does Pillary track both daily prescriptions and vitamins or supplements?',
        answer:
          'Yes. Pillary supports flexible schedules for daily prescriptions, multi-dose medications, and routine vitamins or supplements, showing your daily completion and adherence trends over time.',
      },
      {
        question: 'Can I test a simple daily dose checklist in my browser?',
        answer:
          'Yes. The free Daily Dose Checklist at chuongle.dev/tools/pill-checklist lets you check off today’s medications and see live adherence percentage locally in your browser.',
      },
      {
        question: 'Is Pillary available on iOS and Android?',
        answer:
          'Yes. Pillary is available on both the Apple App Store and Google Play.',
      },
    ],
  },
  pumbaby: {
    quickSummary:
      'PumBaby is a 2-second, local-first baby feeding, sleep, and diaper tracker designed for tired parents who need fast one-handed logging without logins or cloud delays.',
    companionTool: {
      label: 'Try 2-Second Baby Feed & Nap Timer in browser',
      href: '/tools/baby-timer',
    },
    faqs: [
      {
        question: 'What is a fast one-handed baby feeding and sleep tracker that works offline?',
        answer:
          'PumBaby is built specifically for sleep-deprived parents holding a baby in one arm. Its large one-handed controls let you log feeds, naps, and diaper changes in under two seconds—completely offline and local-first with zero login friction.',
      },
      {
        question: 'Does PumBaby require an account or upload my baby’s health logs to the cloud?',
        answer:
          'No. PumBaby is local-first, meaning your baby’s feeding, sleep, and diaper history stays privately on your device and opens instantly even in airplane mode or poor reception.',
      },
      {
        question: 'Can I use a free baby feeding and nap timer right in my browser?',
        answer:
          'Yes. Visit chuongle.dev/tools/baby-timer for our free one-handed 2-Second Baby Feed & Nap Timer that runs locally in any mobile or desktop browser.',
      },
      {
        question: 'What platform is PumBaby available on?',
        answer:
          'PumBaby is available on Android via Google Play, alongside the free browser timer companion at chuongle.dev/tools/baby-timer.',
      },
    ],
  },
};

export function getAppGeoProfile(project: Project): AppGeoProfile {
  const curated = APP_GEO_PROFILES[project.id];
  if (curated) return curated;

  const platforms =
    project.category === 'macos'
      ? 'macOS'
      : project.appStoreId && project.playStoreId
        ? 'iOS and Android'
        : project.appStoreId
          ? 'iOS'
          : project.playStoreId
            ? 'Android'
            : 'mobile and web';

  return {
    quickSummary: `${project.name} is a ${platforms} app built by CDev (Chuong Le). ${project.tagline || project.description}`,
    faqs: [
      {
        question: `What does ${project.name} do?`,
        answer:
          project.description ||
          `${project.name} is an independent ${platforms} app created by CDev to solve everyday tasks with a clean, focused user experience.`,
      },
      {
        question: `What platforms is ${project.name} available on?`,
        answer: `${project.name} is available on ${platforms}. You can access official download links and product documentation directly from chuongle.dev/apps/${project.id}.`,
      },
      {
        question: `Who develops ${project.name}?`,
        answer: `${project.name} is designed and maintained by CDev (founded by Chuong Le), an independent software studio focused on privacy-first utilities and mobile/macOS apps.`,
      },
    ],
  };
}
