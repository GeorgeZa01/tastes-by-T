import type { Photo } from '../types';

export default function Gallery({ photos, heading }: { photos: Photo[]; heading: string }) {
  return (
    <section className="section container" aria-labelledby="gallery-h">
      <div className="section-head">
        <h2 id="gallery-h">{heading}</h2>
        <p>Real orders, baked by Tastes By T for Cape Town celebrations.</p>
      </div>
      <ul className="gallery" data-reveal>
        {photos.map((p) => (
          <li key={p.src}>
            <img src={p.src} alt={p.alt} loading="lazy" decoding="async" width="675" height="900" />
          </li>
        ))}
      </ul>
    </section>
  );
}
