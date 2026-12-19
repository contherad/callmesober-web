import { SITE_URL, SITE_NAME, SUPPORT_EMAIL, APP_STORE_URL } from './constants';

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logos/logo-orange.svg`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: SUPPORT_EMAIL,
      contactType: 'customer support',
    },
    description:
      'Free, anonymous peer-to-peer support hotline for addiction recovery.',
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function mobileAppSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: SITE_NAME,
    operatingSystem: 'iOS, Android',
    applicationCategory: 'HealthApplication',
    url: SITE_URL,
    downloadUrl: APP_STORE_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function founderStoryVideoSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Call Me Sober: The opposite of addiction isn\'t sobriety. It\'s connection.',
    description:
      'A peer to peer anonymous hotline that connects people on both sides of addiction.',
    thumbnailUrl: [
      'https://i.ytimg.com/vi/o6ClQndhnm4/hqdefault.jpg',
      'https://i.ytimg.com/vi/o6ClQndhnm4/sddefault.jpg',
    ],
    uploadDate: '2026-12-18',
    duration: 'PT1M37S',
    contentUrl: 'https://www.youtube.com/watch?v=o6ClQndhnm4',
    embedUrl: 'https://www.youtube.com/embed/o6ClQndhnm4',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logos/logo-orange.svg`,
      },
    },
  };
}

export function faqPageSchema(items: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
