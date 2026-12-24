import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    // Load Three.js after first paint so it never delays the page text.
    const start = () =>
      import('./CakeScene').then(({ mountCakeScene }) => {
        if (!cancelled) dispose = mountCakeScene(el);
      }).catch(() => el.closest('.hero')?.classList.add('no-3d'));
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    idle(start);
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-h">
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      {/* Shown only when WebGL is unavailable. */}
      <img className="hero-fallback" src="/img/g-dedication-cake.webp" alt="" width="800" height="900" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="eyebrow">Handmade in Cape Town</p>
        <h1 id="hero-h">
          Custom cakes &amp; sweet treats, <em>made for your moment.</em>
        </h1>
        <p className="lead">
          Custom cakes from R350, bento cakes for R200, cupcakes, brownies, cookies and dessert-table treats, baked to order by Tastes By T.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="/custom-cakes-cape-town">Design your cake</a>
          <a className="btn btn-ghost" href="/bento-cakes-cape-town">Shop bento cakes</a>
        </div>
      </div>
    </section>
  );
}
