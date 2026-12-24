import { waLink } from '../site';

export default function OrderBand({ formLink, item, label = 'Order on WhatsApp' }: { formLink: string; item?: string; label?: string }) {
  return (
    <section id="order" className="order-band" aria-labelledby="order-h">
      <div className="container order-inner" data-reveal>
        <div>
          <h2 id="order-h">Planning a celebration? Lock in your date now.</h2>
          <p>Send Tastes By T a WhatsApp with your date and idea, and you will get your price and collection or delivery details. Prefer a form? <a href={formLink} target="_blank" rel="noopener">Use the order form</a>.</p>
        </div>
        <a className="btn btn-light" href={waLink(item)} target="_blank" rel="noopener">
          {label} →
        </a>
      </div>
    </section>
  );
}
