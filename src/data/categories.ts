import type { Category, Faq, Photo } from '../types';

const CAKE_FORM = 'https://forms.gle/Bn3pRZTjHVxfwfiB9';
const CUPCAKE_FORM = 'https://forms.gle/3E5CP2VPhL6tKwmM9';
// shortcut: party packs share the cake form on the live site too; swap if Tastes By T has a separate one.
const PARTY_PACK_FORM = CAKE_FORM;
const TREATS_FORM = 'https://forms.gle/pWNSnqjbX9Pe5SGXA';

// Prices: Tastes By T "2026 Menu + Price list" Instagram post (Jan 5, 2026). Party packs are not on that list.
const EXTRAS = 'Themes and decorations are at an additional charge.';

const ORDER_FAQ: Faq = {
  q: 'How do I order from Tastes By T?',
  a: 'Tap an Order on WhatsApp button and send Tastes By T your date, flavours and design ideas. You will get a reply to confirm your order, price and collection or delivery in Cape Town. An order form is also available if you prefer.',
};

export const CATEGORIES: Category[] = [
  {
    id: 'custom-cakes',
    path: '/custom-cakes-cape-town',
    nav: 'Custom Cakes',
    title: 'Custom Cakes',
    seoTitle: 'Custom Birthday Cakes in Cape Town, from R350 | Tastes By T',
    metaDescription:
      'Custom birthday and celebration cakes, handmade in Cape Town. Vanilla from R350, red velvet, biscoff, milktart, carrot and rainbow cakes. See the 2026 prices and order online.',
    h1: 'Custom birthday cakes in Cape Town',
    eyebrow: 'Celebration cakes · from R350',
    intro:
      'Bespoke cakes designed around your celebration: birthdays, christenings, baby dedications, anniversaries and milestones. Pick the flavour, shape and size, share your theme, and Tastes By T bakes it by hand in Cape Town.',
    sections: [
      {
        heading: 'Any shape, any theme',
        body: [
          'Choose a heart, letter, number, round or square cake, from a small bento size up to 1, 2 or 3 tiers with as many as 7 layers. Bring your colours, characters or a photo for inspiration and your cake is designed around it.',
          'Basic flavours start at R350 for vanilla, and specialty flavours like milktart, biscoff, carrot and rainbow start from R450. ' + EXTRAS,
        ],
      },
      {
        heading: 'Ordering a cake in Cape Town',
        body: [
          'Every cake is made to order. Send a WhatsApp with your date, guest count, flavour and design, and you will hear back to confirm the details, price and collection or delivery.',
        ],
      },
    ],
    priceTables: [
      {
        title: 'Basic cakes',
        unit: 'cake',
        head: ['Flavour', 'Price'],
        rows: [['Vanilla', 'From R350'], ['Chocolate', 'From R400'], ['Fun Fetti', 'From R400'], ['Red Velvet', 'From R450']],
      },
      {
        title: 'Specialty cakes',
        unit: 'cake',
        head: ['Flavour', 'Price'],
        rows: [['Milktart', 'From R450'], ['Pink Velvet', 'From R450'], ['Blue Velvet', 'From R450'], ['Biscoff', 'From R450'], ['Lemon Poppy', 'From R500'], ['Carrot', 'From R500'], ['Rainbow', 'From R600']],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much does a custom cake cost in Cape Town?',
        a: 'Tastes By T cakes start from R350 for vanilla, R400 for chocolate or Fun Fetti, and R450 for red velvet and specialty flavours. ' + EXTRAS,
      },
      {
        q: 'What cake shapes and sizes can I order?',
        a: 'Heart, letter, number, round and square cakes, in sizes from a bento or lunchbox cake up to 1 to 3 tiers and up to 7 layers.',
      },
    ],
    formLink: CAKE_FORM,
    image: '/img/g-dedication-cake.webp',
    imageAlt: 'White baby dedication cake with gold lettering and daisies by Tastes By T, Cape Town',
    products: [
      { id: 1, name: 'Basic Cakes', description: 'Vanilla, chocolate, Fun Fetti or red velvet, decorated to your theme.', price: 'From R350', fromPrice: 350, image: '/img/custom-cake.webp', alt: 'Custom two-tier birthday cake' },
      { id: 13, name: 'Specialty Cakes', description: 'Milktart, biscoff, pink or blue velvet, lemon poppy, carrot or rainbow.', price: 'From R450', fromPrice: 450, image: '/img/g-mom-birthday-cake.webp', alt: 'Purple Happy Birthday Mom cake' },
    ],
  },
  {
    id: 'bento-cakes',
    path: '/bento-cakes-cape-town',
    nav: 'Bento Cakes',
    title: 'Bento Cakes',
    seoTitle: 'Bento Cakes & Lunchbox Cakes in Cape Town, R200 | Tastes By T',
    metaDescription:
      'Bento cakes and lunchbox cakes in Cape Town for R200, or a bento cake with 5 cupcakes for R250. Personalised mini cakes, perfect for gifts. Order yours online.',
    h1: 'Bento cakes & lunchbox cakes in Cape Town',
    eyebrow: 'Mini cakes · R200',
    intro:
      'A bento cake is a small, personalised cake packed in its own box, just right for one or two people. It makes a thoughtful birthday surprise, an office treat or a gift that arrives ready to give.',
    sections: [
      {
        heading: 'Bento cake or bento box?',
        body: [
          'The Bento Cake (R200) is a single mini cake, decorated and written on to your brief. The Bento Box (R250) packs a bento cake with 5 matching cupcakes.',
          'Both are designed to order, so add a name, a message or a theme colour when you order. ' + EXTRAS,
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much is a bento cake in Cape Town?',
        a: 'A Tastes By T bento cake is R200, and a bento box with a bento cake and 5 cupcakes is R250.',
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
      { id: 2, name: 'Bento Cake', description: 'A trendy mini cake, personalised with your message. A perfect gift.', price: 'R200', fromPrice: 200, image: '/img/bento-cake.webp', alt: 'Bento lunchbox cake' },
      { id: 3, name: 'Bento Box', description: 'A bento cake with 5 matching cupcakes, boxed and ready to gift.', price: 'R250', fromPrice: 250, image: '/img/g-bento-cupcake-box.webp', alt: 'Bento cake boxed with 5 cupcakes' },
    ],
  },
  {
    id: 'cupcakes',
    path: '/cupcakes-cape-town',
    nav: 'Cupcakes',
    title: 'Cupcakes & Brownies',
    seoTitle: 'Cupcakes & Brownies in Cape Town, from R115 | Tastes By T',
    metaDescription:
      'Decorated cupcakes from R115 for 6, fudgy brownies from R130 for 9 and brownie slabs for R180, handmade in Cape Town. See the 2026 prices and order online.',
    h1: 'Cupcakes & brownies in Cape Town',
    eyebrow: 'Cupcakes · from R115 for 6',
    intro:
      'Classic and gourmet cupcakes, decorated to your theme, plus rich, fudgy brownies. Made for sharing at birthdays, school events, baby showers and office celebrations.',
    sections: [
      {
        heading: 'Cupcakes for every occasion',
        body: [
          'Order cupcakes in boxes of 6, 12 or 24, in flavours from vanilla to Oreo, biscoff and milk tart. Tell Tastes By T your colours and theme when you order and your cupcakes are decorated to suit. ' + EXTRAS,
          'For chocolate lovers, the brownie slab (R180) comes with 3 toppings and a message, and brownies come in 9, 18 or 27, with specialty flavours like biscoff, blondie and cookie dough.',
        ],
      },
    ],
    priceTables: [
      {
        title: 'Cupcakes',
        unit: 'cupcakes',
        head: ['Flavour', '6', '12', '24'],
        rows: [
          ['Vanilla', 'R115', 'R200', 'R385'],
          ['Fun Fetti', 'R130', 'R230', 'R430'],
          ['Chocolate', 'R130', 'R230', 'R430'],
          ['Red Velvet', 'R150', 'R275', 'R450'],
          ['Biscoff', 'R150', 'R275', 'R450'],
          ['Oreo', 'R150', 'R275', 'R450'],
          ['Lemon Poppy', 'R150', 'R275', 'R450'],
          ['Milk Tart', 'R150', 'R275', 'R450'],
        ],
      },
      {
        title: 'Brownies',
        unit: 'brownies',
        head: ['Flavour', '9', '18', '27'],
        rows: [
          ['Classic', 'R130', 'R250', 'R350'],
          ['Kitkat', 'R155', 'R300', 'R450'],
          ['M&Ms', 'R155', 'R300', 'R450'],
          ['Oreo', 'R155', 'R300', 'R450'],
          ['Biscoff', 'R180', 'R350', 'R500'],
          ['Blondie', 'R180', 'R350', 'R500'],
          ['Cookie Dough', 'R180', 'R350', 'R500'],
          ['Red Velvet', 'R180', 'R350', 'R500'],
        ],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'How much do cupcakes cost?',
        a: 'Tastes By T vanilla cupcakes are R115 for 6, R200 for 12 and R385 for 24. Other flavours run up to R150 for 6. Brownies start at R130 for 9, and a brownie slab is R180.',
      },
    ],
    formLink: CUPCAKE_FORM,
    image: '/img/g-marshmallow-cupcakes.webp',
    imageAlt: 'Vanilla cupcakes with marshmallows and sprinkles by Tastes By T, Cape Town',
    products: [
      { id: 4, name: 'Cupcakes', description: 'Classic and gourmet flavours in boxes of 6, 12 or 24, beautifully decorated.', price: 'From R115', fromPrice: 115, image: '/img/cupcakes.webp', alt: 'Box of decorated cupcakes' },
      { id: 9, name: 'Brownie Slab', description: 'A fudgy brownie slab with 3 toppings and your message.', price: 'R180', fromPrice: 180, image: '/img/brownie-slab.webp', alt: 'Fudgy chocolate brownie slab' },
      { id: 10, name: 'Brownies', description: 'Classic or specialty brownies in boxes of 9, 18 or 27.', price: 'From R130', fromPrice: 130, image: '/img/brownies.webp', alt: 'Chocolate brownies' },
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
    title: 'Cookies & Treats',
    seoTitle: 'Cakesicles, Sugar Cookies & Truffles in Cape Town | Tastes By T',
    metaDescription:
      'Cakesicles from R175, custom sugar cookies from R150, truffles, cake cups, rice krispie treats, chocolate-covered Oreos and pretzels, handmade in Cape Town.',
    h1: 'Cakesicles, cookies & sweet treats in Cape Town',
    eyebrow: 'Dessert table treats · from R20',
    intro:
      'Treats that finish off a dessert table or make a thoughtful gift: cakesicles, custom sugar cookies, specialty cookies, truffles, cake cups, rice krispie treats and chocolate-covered Oreos and pretzels.',
    sections: [
      {
        heading: 'Build your dessert table',
        body: [
          'Cakesicles are cake moulded like a popsicle and dipped in chocolate. Sugar cookies are designed with names, messages or party themes, and specialty cookies range from butter and shortbread to snickerdoodle and oatmeal raisin.',
          'Mix a few of these with a custom cake and you have a full dessert table for a wedding, baby shower or corporate event. ' + EXTRAS,
        ],
      },
    ],
    priceTables: [
      {
        title: 'Treats in sets of 6, 12 or 24',
        head: ['Treat', '6', '12', '24'],
        rows: [
          ['Cakesicles', 'R175', 'R300', 'R500'],
          ['Sugar Cookies', 'R150', 'R250', 'R450'],
          ['Truffles', 'R115', 'R200', 'R375'],
          ['Choc Chip Cookies', 'R100', 'R175', 'R300'],
          ['Rice Krispie Treats', 'R100', 'R175', 'R300'],
          ['Choc Covered Oreos', 'R75', 'R100', 'R175'],
          ['Choc Covered Pretzels', 'R20', 'R35', 'R60'],
          ['Choc Covered Pretzel Sticks', 'R20', 'R35', 'R60'],
        ],
      },
      {
        title: 'Specialty cookies',
        head: ['Cookie', '6', '12', '24'],
        rows: [
          ['Butter Cookies', 'R90', 'R150', 'R250'],
          ['Shortbread', 'R90', 'R150', 'R250'],
          ['M&Ms', 'R110', 'R200', 'R350'],
          ['Oatmeal Raisin', 'R130', 'R250', 'R450'],
          ['Red Velvet', 'R130', 'R250', 'R450'],
          ['Snickerdoodle', 'R130', 'R250', 'R450'],
        ],
      },
      {
        title: 'Cake cups',
        unit: 'cake cup',
        head: ['Flavour', 'Price'],
        rows: [['Vanilla', 'R65'], ['Chocolate', 'R70'], ['Fun Fetti', 'R70'], ['Red Velvet', 'R80'], ['Biscoff', 'R80']],
      },
    ],
    faqs: [
      ORDER_FAQ,
      {
        q: 'Can sugar cookies be personalised?',
        a: 'Yes. Tastes By T sugar cookies are custom-designed, from R150 for 6, R250 for 12 and R450 for 24. ' + EXTRAS,
      },
      {
        q: 'How much are cakesicles?',
        a: 'Cakesicles are R175 for 6, R300 for 12 and R500 for 24.',
      },
    ],
    formLink: TREATS_FORM,
    image: '/img/g-rainbow-sugar-cookies.webp',
    imageAlt: 'Rainbow sugar cookies individually wrapped by Tastes By T',
    products: [
      { id: 6, name: 'Cakesicles', description: 'Cake moulded like a popsicle, dipped in chocolate and decorated.', price: 'From R175', fromPrice: 175, image: '/img/g-cakesicles-pastel.webp', alt: 'Pastel cakesicles in gift wrapping' },
      { id: 12, name: 'Sugar Cookies', description: 'Custom-designed and decorated sugar cookies.', price: 'From R150', fromPrice: 150, image: '/img/g-heart-sugar-cookies.webp', alt: 'Heart-shaped sugar cookies with iced messages' },
      { id: 7, name: 'Truffles', description: 'Rich chocolate ganache balls, elegantly coated.', price: 'From R115', fromPrice: 115, image: '/img/truffles.webp', alt: 'Chocolate truffles' },
      { id: 14, name: 'Cookies', description: 'Choc chip and specialty cookies, from butter to snickerdoodle.', price: 'From R90', fromPrice: 90, image: '/img/g-choc-chip-cookies.webp', alt: 'Chocolate chip cookies on a stand' },
      { id: 8, name: 'Cake Cups', description: 'Layered cake in a cup, in five flavours.', price: 'From R65', fromPrice: 65, image: '/img/dessert-cups.webp', alt: 'Layered cake cups' },
      { id: 11, name: 'Chocolate-Covered Oreos', description: 'Oreos dipped in chocolate and decorated.', price: 'From R75', fromPrice: 75, image: '/img/chocolate-covered-oreos.webp', alt: 'Decorated chocolate-covered Oreos' },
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
    a: 'Custom cakes from R350, bento cakes for R200, cupcakes from R115 for 6, brownies from R130, cakesicles from R175, and treats like sugar cookies, truffles, cake cups, rice krispie treats and chocolate-covered Oreos and pretzels.',
  },
];

// Old hash links (#category/cakes) still circulate on social media; map them to the new pages.
export const LEGACY_HASHES: Record<string, string> = {
  'category/cakes': '/custom-cakes-cape-town',
  'category/cupcakes': '/cupcakes-cape-town',
  'category/party-packs': '/party-packs-cape-town',
  'category/wantmore': '/sweet-treats-cape-town',
};

// Real Tastes By T bakes (from the bakery's Drive photo folder and Instagram), shown as a gallery on each page.
const g = (file: string, alt: string): Photo => ({ src: `/img/g-${file}.webp`, alt });
export const GALLERY: Record<string, Photo[]> = {
  'custom-cakes': [
    g('dedication-cake', 'Baby dedication cake with gold lettering and daisies'),
    g('mom-birthday-cake', 'Purple Happy Birthday Mom cake with pampered puppies'),
    g('flowerpot-cake', 'Flowerpot cake topped with an orange rose'),
    g('73rd-birthday-cake', 'Hand-drawn 73rd birthday cake'),
  ],
  'bento-cakes': [
    g('blue-bento-cake', 'Blue bento cake with happy birthday piped on top'),
    g('jungle-bento-cake', 'Jungle-themed personalised bento cake'),
    g('bento-cupcake-box', 'Bento cake boxed with matching swirl cupcakes'),
  ],
  cupcakes: [
    g('marshmallow-cupcakes', 'Vanilla cupcakes with marshmallows and sprinkles'),
    g('pastel-cupcakes', 'Pastel buttercream cupcakes in purple, peach and blue'),
    g('jungle-cupcakes', 'Jungle animal cupcakes for a kids party'),
    g('heart-brownies', 'Heart-shaped chocolate brownies with red drizzle'),
  ],
  'party-packs': [
    g('safari-cupcakes', 'Safari animal cupcakes for a kids birthday party'),
    g('rainbow-sugar-cookies', 'Rainbow sugar cookies wrapped as party favours'),
    g('cakesicles-floral', 'Floral cakesicles wrapped for party guests'),
  ],
  'sweet-treats': [
    g('rainbow-sugar-cookies', 'Rainbow sugar cookies individually wrapped'),
    g('dedication-cookies', 'Cross and dove dedication sugar cookies'),
    g('cakesicles-pastel', 'Pastel cakesicles in gift wrapping'),
    g('heart-sugar-cookies', 'Heart sugar cookies with iced love notes'),
  ],
};
export const HOME_GALLERY: Photo[] = [
  GALLERY['custom-cakes'][0], GALLERY.cupcakes[0], GALLERY['sweet-treats'][0],
  GALLERY['custom-cakes'][1], GALLERY['bento-cakes'][0], GALLERY['sweet-treats'][2],
];
