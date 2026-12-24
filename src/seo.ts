import { CATEGORIES, HOME_FAQS } from './data/categories';
import { SITE } from './site';
import type { Category, Faq } from './types';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  image: string;
  jsonLd: object[];
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const bakery = {
  '@type': 'Bakery',
  '@id': `${SITE.url}/#bakery`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/img/logo.webp`,
  image: SITE.ogImage,
  email: SITE.email,
  telephone: '+27 79 802 3253',
  priceRange: 'R20 - R600',
  servesCuisine: 'Cakes, cupcakes and desserts',
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: 'ZA' },
  areaServed: { '@type': 'City', name: SITE.city },
  sameAs: Object.values(SITE.socials),
};

const faqLd = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const categoryLd = (c: Category) => [
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: c.nav, item: `${SITE.url}${c.path}` },
    ],
  },
  {
    '@type': 'ItemList',
    name: c.h1,
    itemListElement: c.products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.name,
        description: p.description,
        image: `${SITE.url}${p.image}`,
        brand: { '@type': 'Brand', name: SITE.name },
        offers: {
          '@type': 'Offer',
          price: p.fromPrice,
          priceCurrency: 'ZAR',
          availability: 'https://schema.org/PreOrder',
          url: `${SITE.url}${c.path}`,
          seller: { '@id': `${SITE.url}/#bakery` },
        },
      },
    })),
  },
  faqLd(c.faqs),
];

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'Custom Cakes, Bento Cakes & Treats in Cape Town | Tastes By T',
    description:
      'Handmade custom cakes, bento cakes, cupcakes, kids party packs and sweet treats in Cape Town. Cakes from R350, bento cakes R200. Order online in minutes.',
    image: SITE.ogImage,
    jsonLd: [
      bakery,
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, url: `${SITE.url}/` },
      faqLd(HOME_FAQS),
    ],
  },
  ...CATEGORIES.map((c) => ({
    path: c.path,
    title: c.seoTitle,
    description: c.metaDescription,
    image: SITE.ogImage,
    jsonLd: categoryLd(c),
  })),
];

export const NOT_FOUND: PageMeta = {
  path: '/404',
  title: 'Page not found | Tastes By T',
  description: 'That page is not on the menu. Browse custom cakes, bento cakes, cupcakes and treats from Tastes By T in Cape Town.',
  image: SITE.ogImage,
  jsonLd: [],
};

/** Head tags for one page, injected at build time by scripts/prerender.mjs. */
export const headHtml = (m: PageMeta, indexable = true) => {
  const url = `${SITE.url}${m.path === '/' ? '/' : m.path}`;
  const ld = m.jsonLd.length
    ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': m.jsonLd }).replace(/</g, '\\u003c')}</script>`
    : '';
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    indexable ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Custom cakes and treats by Tastes By T, Cape Town" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${m.image}" />`,
    ld,
  ].join('\n    ');
};
