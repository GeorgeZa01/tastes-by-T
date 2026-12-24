/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
import { renderToString } from 'react-dom/server';
import App from './App';
import { PAGES, NOT_FOUND, headHtml } from './seo';

export { PAGES };

export function render(path: string) {
  const meta = PAGES.find((p) => p.path === path);
  return {
    html: renderToString(<App path={path} />),
    head: headHtml(meta ?? NOT_FOUND, Boolean(meta)),
  };
}
