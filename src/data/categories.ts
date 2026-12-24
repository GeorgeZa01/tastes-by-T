import type { Category, Faq, Photo } from '../types';

const CAKE_FORM = 'https://forms.gle/Bn3pRZTjHVxfwfiB9';
const CUPCAKE_FORM = 'https://forms.gle/3E5CP2VPhL6tKwmM9';
// shortcut: party packs share the cake form on the live site too; swap if Tastes By T has a separate one.
const PARTY_PACK_FORM = CAKE_FORM;
const TREATS_FORM = 'https://forms.gle/pWNSnqjbX9Pe5SGXA';

const ORDER_FAQ: Faq = {
  q: 'How do I order from Tastes By T?',
  a: 'Tap the order button on this page and fill in the short Google Form with your date, flavours and design ideas. Tastes By T then gets in touch to confirm your order and arrange collection or delivery in Cape Town.',
};

export const CATEGORIES: Category[] = [
  {
    id: 'custom-cakes',
    path: '/custom-cakes-cape-town',
    nav: 'Custom Cakes',
    title: 'Custom Cakes',
    seoTitle: 'Custom Birthday Cakes in Cape Town, from R300 | Tastes By T',
    metaDescription:
      'Custom birthday and celebration cakes, handmade in Cape Town. Heart, number, letter, round or square, 1 to 3 tiers and up to 7 layers. From R300. Order online today.',
    h1: 'Custom birthday cakes in Cape Town',
    eyebrow: 'Celebration cakes · from R300',
    intro:
      'Bespoke cakes designed around your celebration: birthdays, christenings, baby showers, anniversaries and milestones. Pick the shape, size and flavour, share your theme, and Tastes By T bakes it by hand in Cape Town.',
    sections: [
      {
        heading: 'Any shape, any theme',
        body: [
          'Choose a heart, letter, number, round or square cake, from a small bento size up to 1, 2 or 3 tiers with as many as 7 layers. Bring your colours, characters or a photo for inspiration and your cake is designed around it.',
          'Number and letter cakes are a favourite for first birthdays and milestone ages, while tiered cakes suit bigger parties where everyone needs a slice.',
        ],
      },
      {
        heading: 'Ordering a cake in Cape Town',
        body: [
          'Every cake is made to order. Fill in the order form with your date, guest count, flavour and design, and you will hear back to confirm the details, price and collection or delivery.',
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much does a custom cake cost in Cape Town?',
        a: 'Custom celebration cakes from Tastes By T start from R300. The final price depends on the size, number of tiers and layers, and how detailed the design is.',
      },
      {
        q: 'What cake shapes and sizes can I order?',
        a: 'Heart, letter, number, round and square cakes, in sizes from a bento or lunchbox cake up to 1 to 3 tiers and up to 7 layers.',
      },
    ],
    formLink: CAKE_FORM,
    image: '/img/custom-cake.webp',
    imageAlt: 'Two-tier yellow bumblebee first birthday cake by Tastes By T, Cape Town',
    products: [
      { id: 1, name: 'Custom Cakes', description: 'Large custom celebration cakes in your choice of flavour, shape and design.', price: 'From R300', fromPrice: 300, image: '/img/custom-cake.webp', alt: 'Custom two-tier birthday cake' },
      { id: 13, name: 'Layered Cakes', description: 'Tall layered cakes, up to 7 layers, finished to match your theme.', price: 'From R300', fromPrice: 300, image: '/img/layered-cake.webp', alt: 'Layered celebration cake' },
    ],
  },
  {
    id: 'bento-cakes',
    path: '/bento-cakes-cape-town',
    nav: 'Bento Cakes',
    title: 'Bento Cakes',
    seoTitle: 'Bento Cakes & Lunchbox Cakes in Cape Town, from R175 | Tastes By T',
    metaDescription:
      'Bento cakes and lunchbox cakes in Cape Town from R175, and bento box cake gift sets from R230. Personalised mini cakes, perfect for gifts. Order yours online.',
    h1: 'Bento cakes & lunchbox cakes in Cape Town',
    eyebrow: 'Mini cakes · from R175',
    intro:
      'A bento cake is a small, personalised cake packed in its own box, just right for one or two people. It makes a thoughtful birthday surprise, an office treat or a gift that arrives ready to give.',
    sections: [
      {
        heading: 'Bento cake or bento box?',
        body: [
          'The Bento Cake (R175) is a single mini cake, decorated and written on to your brief. The Bento Box Cake (R230) is a curated gift set: a mini cake with extra treats packed alongside it.',
          'Both are designed to order, so add a name, a message or a theme colour when you fill in the form.',
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much is a bento cake in Cape Town?',
        a: 'A Tastes By T bento cake is R175, and a bento box cake gift set is R230.',
      },
      {
        q: 'What is a lunchbox cake?',
        a: 'A lunchbox cake is another name for a bento cake: a small personalised cake that comes in its own takeaway-style box, sized for one or two people.',
      },
    ],
    formLink: CAKE_FORM,
    image: '/img/bento-cake.webp',
    imageAlt: 'Personalised bento cake in its box by Tastes By T',
    products: [
      { id: 2, name: 'Bento Cake', description: 'A trendy mini cake, personalised with your message. A perfect gift.', price: 'R175', fromPrice: 175, image: '/img/bento-cake.webp', alt: 'Bento lunchbox cake' },
      { id: 3, name: 'Bento Box Cake', description: 'A curated mini-package with a bento cake and treats, perfect for gifting.', price: 'R230', fromPrice: 230, image: '/img/g-bento-cupcake-box.webp', alt: 'Bento box cake gift set with a mini cake and cupcakes' },
    ],
  },
  {
    id: 'cupcakes',
    path: '/cupcakes-cape-town',
    nav: 'Cupcakes',
    title: 'Cupcakes & Brownies',
    seoTitle: 'Cupcakes & Brownies in Cape Town, from R100 | Tastes By T',
    metaDescription:
      'Decorated cupcakes and fudgy brownies, handmade in Cape Town. Cupcakes from R100 and brownie slabs from R150 for birthdays, offices and gifts. Order online.',
    h1: 'Cupcakes & brownies in Cape Town',
    eyebrow: 'Cupcakes · from R100',
    intro:
      'Classic and gourmet cupcakes, decorated to your theme, plus rich, fudgy brownies. Made for sharing at birthdays, school events, baby showers and office celebrations.',
    sections: [
      {
        heading: 'Cupcakes for every occasion',
        body: [
          'Order a box of themed cupcakes to match a party, or individual cupcakes as gifts. Tell Tastes By T your colours and flavours in the order form and your cupcakes are decorated to suit.',
          'For chocolate lovers, the brownie slab (R150) is a dense sheet of fudgy brownie, and individual brownies start from R100.',
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much do cupcakes cost?',
        a: 'Cupcakes and individual brownies from Tastes By T start from R100, and a brownie slab is R150.',
      },
    ],
    formLink: CUPCAKE_FORM,
    image: '/img/cupcakes.webp',
    imageAlt: 'Decorated pink cupcakes by Tastes By T, Cape Town',
    products: [
      { id: 4, name: 'Cupcakes', description: 'Classic and gourmet flavours, beautifully decorated.', price: 'From R100', fromPrice: 100, image: '/img/cupcakes.webp', alt: 'Box of decorated cupcakes' },
      { id: 5, name: 'Cupcakes (Individual)', description: 'Perfectly sized individual cupcakes.', price: 'From R100', fromPrice: 100, image: '/img/cupcake-individual.webp', alt: 'Individual decorated cupcake' },
      { id: 9, name: 'Brownie Slab', description: 'A dense, rich slab of fudgy chocolate goodness.', price: 'R150', fromPrice: 150, image: '/img/brownie-slab.webp', alt: 'Fudgy chocolate brownie slab' },
      { id: 10, name: 'Brownies (Individual)', description: 'Perfectly sized individual brownies.', price: 'From R100', fromPrice: 100, image: '/img/brownies.webp', alt: 'Individual chocolate brownies' },
    ],
  },
  {
    id: 'party-packs',
    path: '/party-packs-cape-town',
    nav: 'Party Packs',
    title: 'Party Packs',
    seoTitle: 'Kids Party Packs & Treat Boxes in Cape Town, from R45 | Tastes By T',
    metaDescription:
      'Kids party packs and party treat boxes in Cape Town, from R45 a pack. Four sizes from the Classic Pack to the Super Celebration Box. Order for your party today.',
    h1: 'Kids party packs & treat boxes in Cape Town',
    eyebrow: 'Party packs · from R45',
    intro:
      'Ready-made treat packs for kids parties, school events and celebrations. Choose a pack size, tell Tastes By T how many guests you are expecting, and every child goes home with a box of treats.',
    sections: [
      {
        heading: 'Four pack sizes',
        body: [
          'The Classic Pack (R45) keeps it simple, the Mini Magic Pack (R55) adds a little more, the Birthday Buzz Box (R65) brings extra magic, and the Super Celebration Box (R80) is the ultimate party gift.',
          'Pair your packs with a matching custom cake or cupcakes for a party that ties together.',
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much are party packs?',
        a: 'Tastes By T party packs cost R45 (Classic Pack), R55 (Mini Magic Pack), R65 (Birthday Buzz Box) and R80 (Super Celebration Box) each.',
      },
    ],
    formLink: PARTY_PACK_FORM,
    image: '/img/cupcake-box.webp',
    imageAlt: 'Kids party treat box with cupcakes by Tastes By T',
    products: [
      { id: 101, name: 'Classic Pack', description: 'Classic treats, big smiles.', price: 'R45', fromPrice: 45, image: '/img/cookies.webp', alt: 'Classic party pack of cookies' },
      { id: 102, name: 'Mini Magic Pack', description: 'Simple and memorable box.', price: 'R55', fromPrice: 55, image: '/img/sugar-cookies.webp', alt: 'Mini Magic party pack' },
      { id: 103, name: 'Birthday Buzz Box', description: 'A little extra magic in every pack.', price: 'R65', fromPrice: 65, image: '/img/cupcake-box.webp', alt: 'Birthday Buzz party box' },
      { id: 104, name: 'Super Celebration Box', description: 'The ultimate wow-factor gift.', price: 'R80', fromPrice: 80, image: '/img/dessert-cups.webp', alt: 'Super Celebration party box' },
    ],
  },
  {
    id: 'sweet-treats',
    path: '/sweet-treats-cape-town',
    nav: 'Sweet Treats',
    title: 'Confections & Treats',
    seoTitle: 'Cakesicles, Truffles & Sugar Cookies in Cape Town | Tastes By T',
    metaDescription:
      'Cakesicles, chocolate truffles, chocolate-covered Oreos, custom sugar cookies and dessert cups, handmade in Cape Town. Perfect for dessert tables and gifts.',
    h1: 'Cakesicles, truffles & sugar cookies in Cape Town',
    eyebrow: 'Dessert table treats · from R90',
    intro:
      'Bite-sized treats that finish off a dessert table or make a thoughtful gift: cakesicles, rich truffles, chocolate-covered Oreos, custom sugar cookies and layered dessert cups.',
    sections: [
      {
        heading: 'Build your dessert table',
        body: [
          'Cakesicles are cake-pop filling moulded like a popsicle and dipped in chocolate. Truffles are rich ganache balls, elegantly coated. Sugar cookies can be designed with names, logos or party themes, and dessert cups are layered mini desserts.',
          'Mix a few of these with a custom cake and you have a full dessert table for a wedding, baby shower or corporate event.',
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'Can sugar cookies be personalised?',
        a: 'Yes. Tastes By T sugar cookies are custom-designed and decorated, from R120. Share names, colours or a theme in the order form.',
      },
    ],
    formLink: TREATS_FORM,
    image: '/img/sugar-cookies.webp',
    imageAlt: 'Custom decorated sugar cookies by Tastes By T',
    products: [
      { id: 6, name: 'Cakesicles', description: 'Cake pop filling moulded like a popsicle, dipped in chocolate.', price: 'From R150', fromPrice: 150, image: '/img/g-cakesicles-pastel.webp', alt: 'Pastel cakesicles in gift wrapping' },
      { id: 7, name: 'Truffles', description: 'Rich chocolate ganache balls, elegantly coated.', price: 'From R105', fromPrice: 105, image: '/img/truffles.webp', alt: 'Chocolate truffles' },
      { id: 11, name: 'Chocolate-Covered Oreos', description: 'Decadent Oreos dipped in chocolate and decorated.', price: 'From R95', fromPrice: 95, image: '/img/chocolate-covered-oreos.webp', alt: 'Decorated chocolate-covered Oreos' },
      { id: 12, name: 'Sugar Cookies', description: 'Custom-designed and decorated sugar cookies.', price: 'From R120', fromPrice: 120, image: '/img/g-heart-sugar-cookies.webp', alt: 'Heart-shaped sugar cookies with iced messages' },
      { id: 8, name: 'Dessert Cups', description: 'Layered mini desserts in a cup, perfect for any occasion.', price: 'From R90', fromPrice: 90, image: '/img/dessert-cups.webp', alt: 'Layered dessert cups' },
    ],
  },
];

export const HOME_FAQS: Faq[] = [
  ORDER_FAQ,
  {
    q: 'Where is Tastes By T based?',
    a: 'Tastes By T is a bakery in Cape Town, Western Cape, making custom cakes, bento cakes, cupcakes, party packs and sweet treats to order.',
  },
  {
    q: 'What can I order?',
    a: 'Custom celebration cakes from R300, bento cakes from R175, cupcakes and brownies from R100, kids party packs from R45, and treats like cakesicles, truffles, chocolate-covered Oreos, sugar cookies and dessert cups.',
  },
];

// Old hash links (#category/cakes) still circulate on social media; map them to the new pages.
export const LEGACY_HASHES: Record<string, string> = {
  'category/cakes': '/custom-cakes-cape-town',
  'category/cupcakes': '/cupcakes-cape-town',
  'category/party-packs': '/party-packs-cape-town',
  'category/wantmore': '/sweet-treats-cape-town',
};

// Real Tastes By T bakes (from the bakery's own photo folder), shown as a gallery on each page.
const g = (file: string, alt: string): Photo => ({ src: `/img/g-${file}.webp`, alt });
export const GALLERY: Record<string, Photo[]> = {
  'custom-cakes': [
    g('flowerpot-cake', 'Flowerpot cake topped with an orange rose'),
    g('73rd-birthday-cake', 'Hand-drawn 73rd birthday cake'),
    g('jungle-bento-cake', 'Jungle-themed happy birthday cake'),
  ],
  'bento-cakes': [
    g('blue-bento-cake', 'Blue bento cake with happy birthday piped on top'),
    g('jungle-bento-cake', 'Jungle-themed personalised bento cake'),
    g('bento-cupcake-box', 'Bento cake boxed with matching swirl cupcakes'),
  ],
  cupcakes: [
    g('pastel-cupcakes', 'Pastel buttercream cupcakes in purple, peach and blue'),
    g('jungle-cupcakes', 'Jungle animal cupcakes for a kids party'),
    g('bow-cupcakes', 'Black and white bow cupcakes'),
    g('heart-brownies', 'Heart-shaped chocolate brownies with red drizzle'),
  ],
  'party-packs': [
    g('safari-cupcakes', 'Safari animal cupcakes for a kids birthday party'),
    g('choc-chip-cookies', 'Chocolate chip cookies on a party stand'),
    g('cakesicles-floral', 'Floral cakesicles wrapped for party guests'),
  ],
  'sweet-treats': [
    g('cakesicles-pastel', 'Pastel cakesicles in gift wrapping'),
    g('heart-sugar-cookies', 'Heart sugar cookies with iced love notes'),
    g('cakesicles-floral', 'Floral decorated cakesicles'),
    g('choc-chip-cookies', 'Chocolate chip cookies on a tiered stand'),
  ],
};
export const HOME_GALLERY: Photo[] = [
  GALLERY['custom-cakes'][0], GALLERY.cupcakes[0], GALLERY['sweet-treats'][0],
  GALLERY['bento-cakes'][0], GALLERY['sweet-treats'][1], GALLERY['custom-cakes'][1],
];
