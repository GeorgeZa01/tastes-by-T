import type { Product } from '../types';
import { waLink } from '../site';

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="product-grid" data-reveal>
      {products.map((p) => (
        <li className="card" key={p.id}>
          <img src={p.image} alt={p.alt} loading="lazy" decoding="async" width="600" height="600" />
          <div className="card-body">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="card-foot">
              <span className="price">{p.price}</span>
              <a className="btn btn-ghost btn-sm" href={waLink(p.name)} target="_blank" rel="noopener" aria-label={`Order ${p.name} on WhatsApp`}>
                Order this
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
