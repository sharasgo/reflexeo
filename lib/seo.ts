import type { Metadata } from 'next';

export const SITE_URL = 'https://www.reflexeo.net';
export const SITE_NAME = 'Reflexeo';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  isHome?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  isHome = false,
}: PageMetadataOptions): Metadata {
  const fullTitle = isHome ? title : `${title} — ${SITE_NAME}`;
  const canonicalPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullUrl = canonicalPath === '/' ? SITE_URL : `${SITE_URL}${canonicalPath}`;

  const ogImage = `${SITE_URL}/images/hero-architectural-monolith.jpg`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      url: fullUrl,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Cabinet d'acquisition digitale à Paris`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function createBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const fullItems: BreadcrumbItem[] = [
    { name: 'Accueil', path: '/' },
    ...items,
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: fullItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function createRootJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: 'reflexeo.net',
        url: SITE_URL,
        inLanguage: 'fr-FR',
        description:
          "Cabinet parisien d'acquisition digitale spécialisé en référencement naturel, publicité Search & Social et mesure de rentabilité.",
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'REFLEXEO',
        url: SITE_URL,
        logo: `${SITE_URL}/icon-192.png`,
        email: 'contact@reflexeo.net',
        description:
          "Cabinet conseil en croissance digitale : audit SEO, gestion Google Ads et Meta Ads, tracking server-side et attribution multi-canal.",
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Paris',
          addressCountry: 'FR',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: 'contact@reflexeo.net',
          availableLanguage: ['French', 'English'],
        },
      },
    ],
  };
}
