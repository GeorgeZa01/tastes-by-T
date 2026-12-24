import { CATEGORIES } from '../data/categories';
import { SITE } from '../site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <img src="/img/logo.webp" alt="Tastes By T" width="160" height="88" className="footer-logo" loading="lazy" />
          <p>Custom cakes, bento cakes, cupcakes and sweet treats, handmade to order in {SITE.city}, {SITE.region}.</p>
        </div>
        <nav aria-label="Menu">
          <h2 className="footer-h">Menu</h2>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id}><a href={c.path}>{c.h1.replace(' in Cape Town', '')}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="footer-h">Get in touch</h2>
          <p>{SITE.city}, {SITE.region}, South Africa</p>
          <p><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">WhatsApp {SITE.phoneDisplay}</a></p>
          <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <p className="socials">
            <a href={SITE.socials.instagram} rel="noopener" target="_blank">Instagram</a>
            <a href={SITE.socials.facebook} rel="noopener" target="_blank">Facebook</a>
            <a href={SITE.socials.tiktok} rel="noopener" target="_blank">TikTok</a>
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Website by <a href="https://jmdev.co.za" rel="noopener" target="_blank">JM dev</a></p>
      </div>
    </footer>
  );
}
