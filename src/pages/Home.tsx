import Hero from '../components/Hero';
import Faqs from '../components/Faqs';
import OrderBand from '../components/OrderBand';
import Recommendation from '../components/Recommendation';
import Gallery from '../components/Gallery';
import { CATEGORIES, HOME_FAQS, HOME_GALLERY } from '../data/categories';

const STEPS = [
  ['Pick your treat', 'Browse cakes, bento cakes, cupcakes, party packs and treats.'],
  ['Fill in the form', 'Share your date, flavours, theme and guest count.'],
  ['We confirm', 'Tastes By T gets back to you with your price and details.'],
  ['Celebrate', 'Collect or arrange delivery, then enjoy your moment.'],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section container" aria-labelledby="menu-h">
        <div className="section-head">
          <h2 id="menu-h">Our menu</h2>
          <p>Everything is baked to order in Cape Town, so every cake and box is made for your celebration.</p>
        </div>
        <ul className="collection-grid" data-reveal>
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <a className="collection" href={c.path}>
                <img src={c.image} alt={c.imageAlt} loading="lazy" decoding="async" width="600" height="600" />
                <span className="collection-body">
                  <span className="collection-tag">{c.eyebrow}</span>
                  <span className="collection-title">{c.h1.replace(' in Cape Town', '')}</span>
                  <span className="collection-link">View &amp; order →</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section steps-wrap" aria-labelledby="steps-h">
        <div className="container">
          <div className="section-head">
            <h2 id="steps-h">Ordering takes minutes</h2>
            <p>No account, no app. One short form and your order is on its way.</p>
          </div>
          <ol className="steps" data-reveal>
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Gallery photos={HOME_GALLERY} heading="Fresh from the Tastes By T kitchen" />
      <Recommendation />
      <Faqs faqs={HOME_FAQS} />
      <OrderBand formLink={CATEGORIES[0].formLink} label="Order your cake" />
    </>
  );
}
