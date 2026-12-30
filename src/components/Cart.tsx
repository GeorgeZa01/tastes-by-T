import { useEffect, useRef, useState } from 'react';
import { clearCart, earliestOrderDate, LEAD_DAYS, orderMessage, setQty, useCart } from '../cart';
import { SITE } from '../site';

export default function Cart() {
  const items = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const count = items.reduce((s, i) => s + i.qty, 0);
  const fixed = items.filter((i) => !i.quoted).reduce((s, i) => s + i.price * i.qty, 0);
  const quoted = items.some((i) => i.quoted);
  const minDate = earliestOrderDate();
  const dateOk = date >= minDate; // ISO dates compare as strings; empty fails too
  const [tried, setTried] = useState(false);
  const showError = (tried || date !== '') && !dateOk;

  // Small pulse on the cart button whenever something is added.
  const fab = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (count) fab.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 400, easing: 'ease-out' });
  }, [count]);

  // A real link, not window.open: in-app browsers (Instagram, Facebook) and some phones block popups.
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(orderMessage(items, date, notes))}`;
  const send = (e: React.MouseEvent) => {
    if (dateOk) return;
    e.preventDefault();
    setTried(true);
    // Scroll the message into view instead of focusing the date box: on phones the picker or keyboard would cover it.
    document.getElementById('cart-date-hint')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  return (
    <>
      <button
        ref={fab}
        className={`cart-fab ${count ? 'has-items' : ''}`}
        onClick={() => dialog.current?.showModal()}
        aria-label={`Your order, ${count} item${count === 1 ? '' : 's'}`}
      >
        <span aria-hidden="true">🧁</span> Your order <span className="cart-count">{count}</span>
      </button>

      <dialog ref={dialog} className="cart" aria-labelledby="cart-h" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="cart-inner">
          <div className="cart-head">
            <h2 id="cart-h">Your order</h2>
            <button className="cart-close" onClick={() => dialog.current?.close()} aria-label="Close your order">×</button>
          </div>

          {items.length === 0 ? (
            <p className="cart-empty">Your order is empty. Tap “Add to order” on any treat or price to start.</p>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((i) => (
                  <li key={i.key}>
                    <div>
                      <strong>{i.label}</strong>
                      <span>{i.quoted ? `From R${i.price}, quoted on order` : `R${i.price}${i.qty > 1 ? ' each' : ''}`}</span>
                    </div>
                    <div className="qty" role="group" aria-label={`Quantity of ${i.label}`}>
                      <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="One less">−</button>
                      <span aria-live="polite">{i.qty}</span>
                      <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="One more">+</button>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="cart-total">
                {fixed > 0 && <><strong>R{fixed}</strong> for fixed-price items</>}
                {quoted && <span>{fixed > 0 ? ' · ' : ''}Items marked “from” are quoted when Tastes By T confirms your order.</span>}
              </p>

              <label className="cart-field">
                Date you need it
                <input
                  id="cart-date"
                  type="date"
                  min={minDate}
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-invalid={showError}
                  aria-describedby="cart-date-hint"
                />
                <span id="cart-date-hint" className={`cart-hint ${showError ? 'is-error' : ''}`} role={showError ? 'alert' : undefined}>
                  {showError ? `Please pick ${formatDay(minDate)} or later. Orders need ${LEAD_DAYS} days’ notice.` : `Orders need ${LEAD_DAYS} days’ notice, so the earliest date is ${formatDay(minDate)}.`}
                </span>
              </label>
              <label className="cart-field">
                Theme, colours, names or allergies
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Pink unicorn theme, “Happy 5th Mia”" />
              </label>

              <a className="btn btn-primary cart-send" href={waHref} target="_blank" rel="noopener" onClick={send}>Send order on WhatsApp</a>
              <button className="cart-clear" onClick={clearCart}>Clear order</button>
              <p className="cart-small">Nothing is paid here. Tastes By T replies on WhatsApp to confirm your price and collection or delivery.</p>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

const formatDay = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' });
