import type { Faq } from '../types';

export default function Faqs({ faqs, heading = 'Questions, answered' }: { faqs: Faq[]; heading?: string }) {
  return (
    <section className="section container faq" aria-labelledby="faq-h">
      <h2 id="faq-h">{heading}</h2>
      <div className="faq-list" data-reveal>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
