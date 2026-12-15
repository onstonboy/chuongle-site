import type { Metadata } from 'next';
import JsonLd from '@/app/components/seo/JsonLd';
import { getProjects } from '@/app/lib/projects';
import { getStoreLinks } from '@/app/lib/store-links';
import { SITE } from '@/app/lib/site';
import { absoluteUrl, buildToolsJsonLd, ToolFaqItem } from '@/app/lib/seo';
import ToolsWorkbench from './components/ToolsWorkbench';
import { PromoApp } from './components/AppPromoBanner';
import styles from './tools.module.css';

const TOOLS_OG_IMAGE = absoluteUrl('/opengraph-image');

export const metadata: Metadata = {
  title: 'Free Privacy-First Web Tools',
  description:
    'Fifteen free on-device browser tools by CDev: Subscription Receipt, Blur Screenshot (ShotX), LED Banner, Secret Slang, Spin Wheel, Metro Focus, Scoreboard, Quote Card, Lucky Card, HanLingo, Baby Timer, Dose Check, AI Caption, ASO Checker, and Media Link Inspector.',
  keywords: [
    'privacy-first web tools',
    'blur screenshot online without upload',
    'subscription cost calculator',
    'subscription receipt generator',
    'fullscreen led banner online',
    'morse code teencode converter',
    'free spin wheel online',
    'CDev tools',
  ],
  alternates: {
    canonical: '/tools',
  },
  openGraph: {
    type: 'website',
    url: absoluteUrl('/tools'),
    title: `Free Privacy-First Web Tools · ${SITE.name}`,
    description:
      'Generate a shareable subscription receipt, blur screenshots locally, run an LED banner, encode secret slang, or spin a decision wheel — 100% in your browser.',
    images: [
      {
        url: TOOLS_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Free Privacy-First Web Tools by ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Free Privacy-First Web Tools · ${SITE.name}`,
    description:
      'Five zero-upload browser utilities by CDev: Subscription Receipt, Blur Screenshot, LED Banner, Secret Slang, and Spin Wheel.',
    images: [TOOLS_OG_IMAGE],
  },
};

const TOOL_FAQS: ToolFaqItem[] = [
  {
    question: 'Are these browser tools private and processed offline?',
    answer:
      'Yes. Every tool on chuongle.dev/tools runs 100% locally in your browser using HTML5 Canvas and client-side JavaScript. Images, subscription numbers, and text never leave your device or touch a server.',
  },
  {
    question: 'How do I blur sensitive info in a screenshot without uploading it?',
    answer:
      'Open the Blur & Redact tab, paste a screenshot with Ctrl/Cmd + V or upload an image, then drag rectangles over emails, phone numbers, or API keys. Click Download Redacted PNG to save the clean image locally. For device mockups, scroll stitching, and auto blur, use our ShotX app.',
  },
  {
    question: 'How does the Subscription Receipt & Burn Check work?',
    answer:
      'Select your recurring services or add custom monthly charges to calculate your monthly, yearly, and 5-year subscription spend without linking any bank account. You can export the itemized summary as a thermal receipt PNG or track bills long-term in Subkit.',
  },
  {
    question: 'What is the difference between these web tools and CDev mobile or macOS apps?',
    answer:
      'The web tools are fast, zero-install browser teasers for quick one-off tasks. CDev native iOS, Android, and macOS apps (Subkit, ShotX, LED Board, Morsey, Lucky Wheel, Metro Habit, Score Counter, Daily Quote, Lucky Card, HanLingo, PumBaby, Pillary, AI Caption, Polaris, and Pouch) add offline persistence, widgets, share-sheet extensions, and full native workflows.',
  },
];

function toPromoApp(
  projects: Awaited<ReturnType<typeof getProjects>>,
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

export default async function ToolsPage() {
  const projects = await getProjects();

  const apps = {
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

  return (
    <div className={styles.page}>
      <JsonLd data={buildToolsJsonLd(TOOL_FAQS)} />

      <header className={styles.hero}>
        <span className={styles.eyebrow}>
          <span className={styles.pulseDot} aria-hidden="true" />
          100% On-Device · Zero Server Uploads
        </span>
        <h1 className={styles.title}>Free Privacy-First Web Tools</h1>
        <p className={styles.subtitle}>
          Instant browser utilities built by {SITE.name} ({SITE.founder}) as zero-install companions to our iOS &amp; Android apps. No accounts, no tracking, and nothing ever leaves your device.
        </p>
      </header>

      <ToolsWorkbench apps={apps} />

      <section className={styles.faqSection} aria-labelledby="tools-faq-heading">
        <h2 id="tools-faq-heading" className={styles.faqTitle}>
          Frequently Asked Questions
        </h2>
        <p className={styles.faqSubtitle}>
          Quick answers about privacy, local browser processing, and our native mobile apps.
        </p>

        <dl className={styles.faqGrid}>
          {TOOL_FAQS.map((faq) => (
            <div key={faq.question} className={styles.faqItem}>
              <dt className={styles.faqQuestion}>{faq.question}</dt>
              <dd className={styles.faqAnswer}>{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
