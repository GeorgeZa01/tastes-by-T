import { useState, type FormEvent } from 'react';
import { CATEGORIES } from '../data/categories';
import type { RecommendationResponse } from '../types';

const MATCHES: [string, string][] = [
  ['chocolate', 'Brownie Slab'],
  ['birthday', 'Custom Cakes'],
  ['party', 'Birthday Buzz Box'],
  ['kids', 'Birthday Buzz Box'],
  ['gift', 'Bento Box Cake'],
  ['cookie', 'Sugar Cookies'],
  ['small', 'Bento Cake'],
  ['office', 'Cupcakes'],
  ['wedding', 'Cakesicles'],
];

const recommend = (prompt: string): RecommendationResponse => {
  const text = prompt.toLowerCase();
  const name = MATCHES.find(([word]) => text.includes(word))?.[1] ?? 'Bento Cake';
  const category = CATEGORIES.find((c) => c.products.some((p) => p.name === name))!;
  const product = category.products.find((p) => p.name === name)!;
  return { productName: product.name, rationale: `${product.description} ${product.price}.`, path: category.path };
};

export default function Recommendation() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<RecommendationResponse | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) setResult(recommend(prompt));
  };

  return (
    <section className="section container finder" aria-labelledby="finder-h">
      <div className="finder-box" data-reveal>
        <h2 id="finder-h">Not sure what to order?</h2>
        <p>Tell us the occasion and we will point you to the perfect treat.</p>
        <form onSubmit={submit} className="finder-form">
          <label className="sr-only" htmlFor="finder-input">Your occasion</label>
          <input
            id="finder-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. a kids party for 12"
          />
          <button className="btn btn-primary" type="submit">Find my treat</button>
        </form>
        <div aria-live="polite">
          {result && (
            <div className="finder-result">
              <h3>Try the {result.productName}</h3>
              <blockquote>“{result.rationale}”</blockquote>
              <a className="btn btn-ghost" href={result.path}>See it on the menu</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
