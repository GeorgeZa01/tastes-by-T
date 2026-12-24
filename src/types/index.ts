export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  /** Lowest price in rand, for schema.org offers. */
  fromPrice: number;
  image: string;
  alt: string;
}

export interface Photo {
  src: string;
  alt: string;
}

export interface PriceTable {
  title: string;
  /** Word added to a row name in the order, e.g. Vanilla + cupcakes. */
  unit?: string;
  head: string[];
  rows: string[][];
}

export interface Faq {
  q: string;
  a: string;
}

export interface Category {
  id: string;
  /** URL path, e.g. /custom-cakes-cape-town */
  path: string;
  nav: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  faqs: Faq[];
  priceTables?: PriceTable[];
  formLink: string;
  image: string;
  imageAlt: string;
  products: Product[];
}

export interface RecommendationResponse {
  productName: string;
  rationale: string;
  path: string;
}
