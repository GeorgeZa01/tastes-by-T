import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import { CATEGORIES } from './data/categories';

export default function App({ path }: { path: string }) {
  const category = CATEGORIES.find((c) => c.path === path);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <main id="main">
        {path === '/' ? (
          <Home />
        ) : category ? (
          <CategoryPage category={category} />
        ) : (
          <section className="section container not-found">
            <h1>That treat is not on the menu</h1>
            <p>The page may have moved. Everything Tastes By T bakes is one tap away.</p>
            <a className="btn btn-primary" href="/">Back to the menu</a>
          </section>
        )}
      </main>
      <Footer />
      <Cart />
    </>
  );
}
