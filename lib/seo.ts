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
  const fullTitle = isHome ? title : `${title} | ${SITE_NAME}`;
  const canonicalPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullUrl = canonicalPath === '/' ? SITE_URL : `${SITE_URL}${canonicalPath}`;

  const ogImage = `${SITE_URL}/images/hero-reflexeo-studio.jpg`;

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
          alt: `${SITE_NAME} — Agence SEO, Paid Media & Data`,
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
          "Agence digitale data-driven spécialisée en SEO technique, Meta Ads, Google Ads et analytics multi-canal.",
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
        logo: `${SITE_URL}/assets/aistudio/Gemini_Generated_Image_cz01y7cz01y7cz01_484aa721.jpeg`,
        email: 'contact@reflexeo.net',
        description:
          "Agence d'acquisition et de stratégie digitale spécialisée en référencement naturel (SEO), Paid Media (Meta Ads, Google Ads) et data intelligence.",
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
