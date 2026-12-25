import type { Metadata } from 'next';
import type { FaqItem } from './app-faqs';
import { SITE } from './site';
import { TOOLS_CATALOG, type ToolCatalogItem } from './tools-catalog';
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
  const operatingSystem = isMacos
    ? 'macOS'
    : project.appStoreId && project.playStoreId
      ? 'iOS, Android'
      : project.appStoreId
        ? 'iOS'
        : project.playStoreId
          ? 'Android'
          : 'iOS, Android';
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
    operatingSystem,
    author: { '@id': `${SITE.url}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    ...(project.features.length > 0
      ? { featureList: project.features }
      : {}),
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

export function buildAppPageJsonLd(
  project: Project,
  faqs: FaqItem[] = []
): Record<string, unknown> {
  const faqPage =
    faqs.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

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
      ...(faqPage ? [faqPage] : []),
    ],
  };
}

export function buildHomeJsonLd(
  projects: Project[],
  faqs: FaqItem[] = []
): Record<string, unknown>[] {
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

  const faqPage =
    faqs.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return [
    {
      '@context': 'https://schema.org',
      '@graph': [
        organization,
        website,
        person,
        ...(itemList ? [itemList] : []),
        ...(faqPage ? [faqPage] : []),
      ],
    },
  ];
}

export type ToolFaqItem = FaqItem;

export function buildSingleToolJsonLd(
  tool: ToolCatalogItem
): Record<string, unknown>[] {
  const toolUrl = absoluteUrl(`/tools/${tool.slug}`);

  const webApp = {
    '@type': 'WebApplication',
    '@id': `${toolUrl}#webapp`,
    name: tool.name,
    url: toolUrl,
    description: tool.description,
    applicationCategory: tool.schemaCategory,
    operatingSystem: 'Any (Web Browser)',
    browserRequirements: 'Requires HTML5 Canvas and JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: { '@id': `${SITE.url}/#organization` },
    isPartOf: { '@id': `${SITE.url}/#website` },
  };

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
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.name,
        item: toolUrl,
      },
    ],
  };

  const faqPage = {
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map((faq) => ({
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
      '@graph': [webApp, breadcrumb, faqPage],
    },
  ];
}

export function buildToolsJsonLd(faqs: ToolFaqItem[]): Record<string, unknown>[] {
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
    numberOfItems: TOOLS_CATALOG.length,
    itemListElement: TOOLS_CATALOG.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'WebApplication',
        name: tool.name,
        url: absoluteUrl(`/tools/${tool.slug}`),
        description: tool.description,
        applicationCategory: tool.schemaCategory,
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
