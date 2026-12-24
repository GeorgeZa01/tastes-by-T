import Faqs from '../components/Faqs';
import OrderBand from '../components/OrderBand';
import ProductGrid from '../components/ProductGrid';
import Gallery from '../components/Gallery';
import { CATEGORIES, GALLERY } from '../data/categories';
import type { Category } from '../types';
import { waLink } from '../site';
import { addItem } from '../cart';

export default function CategoryPage({ category: c }: { category: Category }) {
  const others = CATEGORIES.filter((o) => o.id !== c.id);
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{c.nav}</span>
            </nav>
            <p className="eyebrow">{c.eyebrow}</p>
            <h1>{c.h1}</h1>
            <p className="lead">{c.intro}</p>
            <div className="actions">
              <a className="btn btn-primary" href={waLink(c.title)} target="_blank" rel="noopener">Order on WhatsApp</a>
              <a className="btn btn-ghost" href="#menu">See prices</a>
            </div>
          </div>
          <img className="page-hero-img" src={c.image} alt={c.imageAlt} width="600" height="600" fetchPriority="high" />
        </div>
      </section>

      <section id="menu" className="section container" aria-labelledby="prices-h">
        <div className="section-head">
          <h2 id="prices-h">{c.title} menu &amp; prices</h2>
          <p>Tap any price to add it to your order, then send the whole order on WhatsApp.</p>
        </div>
        <ProductGrid products={c.products} />
        {c.priceTables && (
          <div className="price-tables" data-reveal>
            {c.priceTables.map((t) => (
              <table key={t.title} className="price-table">
                <caption>{t.title}</caption>
                <thead>
                  <tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {t.rows.map(([name, ...prices]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      {prices.map((p, i) => {
                        const size = t.head[i + 1];
                        const item = t.unit ? `${name} ${t.unit}` : name;
                        const label = size === 'Price' ? item : `${item}, box of ${size}`;
                        return (
                          <td key={i}>
                            <button className="price-add" onClick={() => addItem(label, p)} aria-label={`Add ${label}, ${p}, to your order`}>
                              {p} <span aria-hidden="true">+</span>
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        )}
      </section>

      {GALLERY[c.id] && <Gallery photos={GALLERY[c.id]} heading={`Recent ${c.nav.toLowerCase()} we have made`} />}

      <section className="section container prose" data-reveal>
        {c.sections.map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        ))}
      </section>

      <Faqs faqs={c.faqs} />

      <section className="section container" aria-labelledby="more-h">
        <h2 id="more-h">More from Tastes By T</h2>
        <ul className="more-links">
          {others.map((o) => (
            <li key={o.id}><a href={o.path}>{o.h1}</a></li>
          ))}
        </ul>
      </section>

      <OrderBand formLink={c.formLink} item={c.title} />
    </>
  );
}
