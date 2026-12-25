import type { Metadata } from 'next';
import { SITE } from './site';
import type { Project } from './types';

export const SITE_TITLE = `${SITE.name} — Independent Mobile Apps`;
export const SITE_DESCRIPTION = SITE.description;

export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.url}${normalized === '/' ? '' : normalized}`;
}

export function buildRootMetadata(): Metadata {
  const ogImage = absoluteUrl('/opengraph-image');

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: SITE_TITLE,
      template: `%s · ${SITE.name}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE.name,
    authors: [{ name: SITE.founder, url: SITE.url }],
    creator: SITE.founder,
    publisher: SITE.name,
    keywords: [...SITE.keywords],
    category: 'technology',
    alternates: {
      canonical: '/',
    },
    icons: {
      icon: [{ url: '/images/logo.png', type: 'image/png' }],
      shortcut: '/images/logo.png',
      apple: '/images/logo.png',
    },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      locale: SITE.locale,
      url: SITE.url,
      siteName: SITE.name,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${SITE.tagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export function buildAppJsonLd(project: Project): Record<string, unknown> {
  const isMacos = project.category === 'macos';
  const sameAs = [
    project.landingPageUrl,
    ...(project.appStoreId
      ? [`https://apps.apple.com/app/id${project.appStoreId}`]
      : []),
    ...(project.playStoreId
      ? [`https://play.google.com/store/apps/details?id=${project.playStoreId}`]
      : []),
  ].filter(Boolean);

  return {
    '@type': 'SoftwareApplication',
    name: project.name,
    description: project.tagline || project.description,
    url: absoluteUrl(`/apps/${project.id}`),
    sameAs,
    image: project.imageUrl.startsWith('http')
      ? project.imageUrl
      : absoluteUrl(project.imageUrl),
    applicationCategory: isMacos ? 'DesktopApplication' : 'MobileApplication',
    operatingSystem: isMacos ? 'macOS' : 'iOS, Android',
    author: { '@id': `${SITE.url}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    ...(project.rating && project.ratingCount
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: project.rating,
            ratingCount: project.ratingCount,
          },
        }
      : {}),
  };
}

export function buildAppPageJsonLd(project: Project): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildAppJsonLd(project),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE.name,
            item: SITE.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Apps',
            item: `${SITE.url}/#projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.name,
            item: absoluteUrl(`/apps/${project.id}`),
          },
        ],
      },
    ],
  };
}

export function buildHomeJsonLd(projects: Project[]): Record<string, unknown>[] {
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    logo: absoluteUrl('/images/logo.png'),
    description: SITE_DESCRIPTION,
    founder: {
      '@type': 'Person',
      name: SITE.founder,
      url: SITE.url,
      email: SITE.email,
      jobTitle: 'Independent Mobile App Developer',
    },
    sameAs: [SITE.appStoreUrl, SITE.playStoreUrl],
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE_DESCRIPTION,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en',
  };

  const person = {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.founder,
    url: SITE.url,
    email: SITE.email,
    jobTitle: 'Independent Mobile App Developer',
    worksFor: { '@id': `${SITE.url}/#organization` },
    sameAs: [SITE.appStoreUrl, SITE.playStoreUrl],
  };

  const itemList =
    projects.length > 0
      ? {
          '@type': 'ItemList',
          '@id': `${SITE.url}/#apps`,
          name: `${SITE.name} apps`,
          itemListOrder: 'https://schema.org/ItemListOrderAscending',
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: buildAppJsonLd(project),
          })),
        }
      : null;

  return [
    {
      '@context': 'https://schema.org',
      '@graph': [organization, website, person, ...(itemList ? [itemList] : [])],
    },
  ];
}

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export function buildToolsJsonLd(faqs: ToolFaqItem[]): Record<string, unknown>[] {
  const tools = [
    {
      name: 'Subscription Receipt & Burn Calculator',
      url: absoluteUrl('/tools#receipt'),
      description:
        'Calculate monthly, yearly, and 5-year recurring subscription costs and export a shareable thermal receipt PNG without bank linking.',
      category: 'FinanceApplication',
    },
    {
      name: 'Blur & Redact Screenshot Tool',
      url: absoluteUrl('/tools#redact'),
      description:
        'Blur or blackout sensitive text, emails, and API keys in screenshots 100% locally in your browser with zero server uploads.',
      category: 'UtilitiesApplication',
    },
    {
      name: 'LED Scrolling Banner',
      url: absoluteUrl('/tools#led'),
      description:
        'Turn any phone, tablet, or laptop screen into a fullscreen glowing LED marquee sign for concerts, events, and pickups.',
      category: 'UtilitiesApplication',
    },
    {
      name: 'Secret Slang & Cipher Converter',
      url: absoluteUrl('/tools#slang'),
      description:
        'Convert plain text into 2004 teencode, Morse code, or passphrase-locked ciphers directly in your browser.',
      category: 'UtilitiesApplication',
    },
    {
      name: 'Lucky Spin Wheel',
      url: absoluteUrl('/tools#wheel'),
      description:
        'Customizable browser decision wheel for party games, lunch picks, and team raffles.',
      category: 'GameApplication',
    },
    {
      name: 'Metro Focus Timer & Habit Tiles',
      url: absoluteUrl('/tools#habit'),
      description:
        'Distraction-free focus timer with a 28-day interactive habit tile matrix.',
      category: 'ProductivityApplication',
    },
    {
      name: 'Live Game Scoreboard',
      url: absoluteUrl('/tools#score'),
      description:
        'Multi-player scoreboard for board games, card nights, and casual matches.',
      category: 'GameApplication',
    },
    {
      name: 'Daily Quote Card Studio',
      url: absoluteUrl('/tools#quote'),
      description:
        'Generate and download 1080x1080 social quote cards in your browser.',
      category: 'DesignApplication',
    },
    {
      name: 'Lucky Card Draw',
      url: absoluteUrl('/tools#card'),
      description:
        'Interactive mystery card draw for daily fortunes and party icebreakers.',
      category: 'GameApplication',
    },
    {
      name: 'Mandarin Story Flashcards (HanLingo)',
      url: absoluteUrl('/tools#hanlingo'),
      description:
        'Practice Mandarin phrases and classic quotes with slow-speed pronunciation.',
      category: 'EducationalApplication',
    },
    {
      name: '2-Second Baby Feed & Nap Timer',
      url: absoluteUrl('/tools#baby'),
      description:
        'One-handed feeding and nap timer for parents right in the browser.',
      category: 'HealthApplication',
    },
    {
      name: 'Daily Dose Checklist',
      url: absoluteUrl('/tools#pill'),
      description:
        'Single-day medication and vitamin checklist with live adherence percentage.',
      category: 'HealthApplication',
    },
    {
      name: 'Social Caption & Hashtag Styler',
      url: absoluteUrl('/tools#caption'),
      description:
        'Generate mood-matched social captions and hashtag packs.',
      category: 'SocialNetworkingApplication',
    },
    {
      name: 'App Store Metadata & Keyword Checker',
      url: absoluteUrl('/tools#aso'),
      description:
        'Lint iOS App Store title, subtitle, and keyword field character limits and duplicates.',
      category: 'DeveloperApplication',
    },
    {
      name: 'Media Link & Format Inspector',
      url: absoluteUrl('/tools#pouch'),
      description:
        'Inspect public media URLs and preview desktop extraction formats for Pouch on macOS.',
      category: 'UtilitiesApplication',
    },
  ];

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE.name,
        item: SITE.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Free Web Tools',
        item: absoluteUrl('/tools'),
      },
    ],
  };

  const webPage = {
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl('/tools')}#webpage`,
    url: absoluteUrl('/tools'),
    name: `Free Privacy-First Web Tools · ${SITE.name}`,
    description:
      'Fifteen free on-device browser tools by CDev: Subscription Receipt, Blur Screenshot, LED Banner, Secret Slang, Lucky Spin Wheel, Metro Focus Timer, Scoreboard, Quote Card Studio, Lucky Card Draw, HanLingo Flashcards, Baby Timer, Pill Checklist, Caption Styler, ASO Checker, and Media Link Inspector.',
    isPartOf: { '@id': `${SITE.url}/#website` },
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en',
  };

  const toolList = {
    '@type': 'ItemList',
    name: 'CDev Free Privacy-First Web Tools',
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'WebApplication',
        name: tool.name,
        url: tool.url,
        description: tool.description,
        applicationCategory: tool.category,
        operatingSystem: 'Any (Web Browser)',
        browserRequirements: 'Requires HTML5 Canvas and JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        author: { '@id': `${SITE.url}/#organization` },
      },
    })),
  };

  const faqPage = {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return [
    {
      '@context': 'https://schema.org',
      '@graph': [webPage, breadcrumb, toolList, faqPage],
    },
  ];
}
