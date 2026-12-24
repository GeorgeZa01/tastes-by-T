import type { Product } from '../types';
import { addItem } from '../cart';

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
              <button className="btn btn-ghost btn-sm" onClick={() => addItem(p.name, p.price)} aria-label={`Add ${p.name} to your order`}>
                Add to order
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
