export const SITE = {
  name: 'Tastes By T',
  url: 'https://www.tastesbyt.co.za',
  email: 'takes.tastes.byt@gmail.com',
  city: 'Cape Town',
  region: 'Western Cape',
  // shortcut: number taken from the bakery's 2026 price list post; confirm it takes WhatsApp before going live.
  whatsapp: '27798023253',
  phoneDisplay: '079 802 3253',
  ogImage: 'https://www.tastesbyt.co.za/og-image.jpg',
  socials: {
    instagram: 'https://www.instagram.com/tastes.by.t/',
    facebook: 'https://www.facebook.com/share/168kW4dQ2H/',
    tiktok: 'https://www.tiktok.com/@tastes.by.t',
  },
};

/** wa.me link that opens WhatsApp with an order message already typed. */
export const waLink = (item?: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    item ? `Hi Tastes By T, I'd like to order: ${item}. My date is ` : "Hi Tastes By T, I'd like to place an order. My date is ",
  )}`;
