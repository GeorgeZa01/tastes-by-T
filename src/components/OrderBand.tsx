export default function OrderBand({ formLink, label = 'Start your order' }: { formLink: string; label?: string }) {
  return (
    <section id="order" className="order-band" aria-labelledby="order-h">
      <div className="container order-inner" data-reveal>
        <div>
          <h2 id="order-h">Planning a celebration? Lock in your date now.</h2>
          <p>Fill in the short order form and Tastes By T will confirm your treats, price and collection or delivery.</p>
        </div>
        <a className="btn btn-light" href={formLink} target="_blank" rel="noopener">
          {label} →
        </a>
      </div>
    </section>
  );
}
