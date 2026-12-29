import { useSyncExternalStore } from 'react';

export interface CartItem {
  key: string;
  label: string;
  /** Rand amount; for a quoted item this is the starting price. */
  price: number;
  quoted: boolean;
  qty: number;
}

const KEY = 'tastesbyt-cart';
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const load = () => {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    items = JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    items = EMPTY;
  }
};
const save = (next: CartItem[]) => {
  items = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
};

/** "From R350" -> { price: 350, quoted: true }, "R200" -> { price: 200, quoted: false } */
export const parsePrice = (text: string) => ({
  price: Number(text.replace(/[^\d]/g, '')) || 0,
  quoted: /from/i.test(text),
});

export const addItem = (label: string, priceText: string) => {
  load();
  const found = items.find((i) => i.key === label);
  if (found) return setQty(label, found.qty + 1);
  save([...items, { key: label, label, qty: 1, ...parsePrice(priceText) }]);
};
export const setQty = (key: string, qty: number) =>
  save(qty < 1 ? items.filter((i) => i.key !== key) : items.map((i) => (i.key === key ? { ...i, qty } : i)));
export const clearCart = () => save(EMPTY);

export const useCart = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => (load(), items),
    () => EMPTY,
  );

// Orders need a week's notice: earliest date is today in Cape Town + 7 days, as YYYY-MM-DD.
export const LEAD_DAYS = 7;
export const earliestOrderDate = (now = new Date()) => {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(now);
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + LEAD_DAYS);
  return d.toISOString().slice(0, 10);
};

export const orderMessage = (list: CartItem[], date: string, notes: string) => {
  const fixed = list.filter((i) => !i.quoted).reduce((s, i) => s + i.price * i.qty, 0);
  const lines = list.map(
    (i) => `• ${i.qty} × ${i.label} — ${i.quoted ? `from R${i.price} (please quote)` : `R${i.price}${i.qty > 1 ? ' each' : ''}`}`,
  );
  const quoted = list.some((i) => i.quoted);
  return [
    "Hi Tastes By T, I'd like to place an order:",
    ...lines,
    '',
    fixed ? `Total for fixed-price items: R${fixed}${quoted ? ' (plus your quote for the items marked "from")' : ''}` : 'Please send me a quote.',
    date ? `Date needed: ${date}` : '',
    notes ? `Notes: ${notes}` : '',
  ]
    .filter((l, i, a) => l || a[i - 1])
    .join('\n')
    .trim();
};
