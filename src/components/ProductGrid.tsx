import type { Product } from '../types';

export default function ProductGrid({ products, formLink }: { products: Product[]; formLink: string }) {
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
              <a className="btn btn-ghost btn-sm" href={formLink} target="_blank" rel="noopener">
                Order this
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
