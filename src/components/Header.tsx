import { useState } from 'react';
import { CATEGORIES } from '../data/categories';
import { waLink } from '../site';

export default function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="/" className="logo" aria-label="Tastes By T home">
          <img src="/img/logo.webp" alt="Tastes By T" width="120" height="66" />
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {CATEGORIES.map((c) => (
            <a key={c.id} href={c.path} aria-current={path === c.path ? 'page' : undefined}>
              {c.nav}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm header-cta" href={waLink()} target="_blank" rel="noopener">
          Order now
        </a>
        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
