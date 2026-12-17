import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import '@fontsource/playfair-display/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import './index.css';
import { Home, Services, Contact, NotFound } from './pages.jsx';

class RouteErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="wrap py-32 text-center" role="alert">
          <h1 className="mb-6 text-5xl">This page couldn't be displayed.</h1>
          <p>Please try another page.</p>
        </section>
      );
    }

    return this.props.children;
  }
}

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <p className="bg-plum px-4 py-2 text-center text-sm text-ivory">Concept project by MANI10X. Fictional salon, created to showcase our work.</p>
      <header className="sticky top-0 z-20 border-b border-champagne bg-ivory/90 backdrop-blur">
        <nav className="wrap flex flex-wrap items-center justify-between gap-2 py-3">
          <Link to="/" className="font-display text-2xl">Velvet Aura</Link>
          <div className="flex items-center gap-5">
            <NavLink to="/services" className="py-3 aria-[current=page]:underline">Services</NavLink>
            <NavLink to="/contact" className="btn">Book a Visit</NavLink>
          </div>
        </nav>
      </header>
      <main id="main">
        <RouteErrorBoundary key={pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouteErrorBoundary>
      </main>
      <footer className="bg-plum px-5 py-12 text-center text-ivory">
        <p className="font-display text-3xl">Beauty, unhurried.</p>
        <p className="mt-4 text-sm">Concept project by MANI10X. Fictional salon, created to showcase our work.</p>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
