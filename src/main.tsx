import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import { LEGACY_HASHES } from './data/categories';
import './styles/site.css';

const legacy = LEGACY_HASHES[window.location.hash.slice(1)];
if (legacy) window.location.replace(legacy);

const path = window.location.pathname.replace(/\/$/, '') || '/';
hydrateRoot(document.getElementById('root')!, <StrictMode><App path={path} /></StrictMode>);

// Reveal groups as they scroll in; children fade together as one unit.
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
  { rootMargin: '0px 0px -10% 0px' },
);
document.documentElement.classList.add('js');
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
