import { useState, useEffect, useCallback } from 'react';
import { products } from '../data/products';
import { showcaseBrands } from '../data/brands';

/**
 * Custom hook to handle client-side hash routing:
 * - '#home', '#about', '#brands', '#products', '#expertise', '#partnership', '#contact' -> kind: 'home', section
 * - '#/products/:id' or '#products/:id' -> kind: 'product', id, product
 * - '#/brands/:id' or '#brands/:id' -> kind: 'brand', id, brand
 */
export function useHashRoute() {
  const parseRoute = useCallback((hash) => {
    const raw = hash ?? window.location.hash ?? '';
    // Strip leading '#' and optional leading '/'
    const clean = raw.replace(/^#\/?/, '').trim();

    if (!clean) {
      return { kind: 'home', section: 'home' };
    }

    const [section, id] = clean.split('/');

    if (section === 'products' && id) {
      const product = products.find((p) => p.id === id);
      if (product) {
        return { kind: 'product', id, product };
      }
    }

    if (section === 'brands' && id) {
      const brand = showcaseBrands.find((b) => b.id === id);
      if (brand) {
        return { kind: 'brand', id, brand };
      }
    }

    if (section === 'about-us') {
      return { kind: 'about' };
    }

    // Default to homepage with section anchor if specified
    return { kind: 'home', section: section || 'home' };
  }, []);

  const [route, setRoute] = useState(() => parseRoute(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRoute(window.location.hash);
      setRoute(nextRoute);

      if (nextRoute.kind === 'product' || nextRoute.kind === 'brand' || nextRoute.kind === 'about') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (nextRoute.section && nextRoute.section !== 'home') {
        // Allow DOM to settle before scrolling to anchor section
        setTimeout(() => {
          const el = document.getElementById(nextRoute.section);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    // Initial load scroll handling
    const initialRoute = parseRoute(window.location.hash);
    if (initialRoute.kind === 'product' || initialRoute.kind === 'brand' || initialRoute.kind === 'about') {
      window.scrollTo(0, 0);
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [parseRoute]);

  const navigateTo = useCallback((target) => {
    if (!target) return;
    const cleanTarget = target.startsWith('#') ? target : `#${target}`;
    if (window.location.hash === cleanTarget) {
      // Re-trigger parse if clicking same link
      setRoute(parseRoute(cleanTarget));
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      window.location.hash = cleanTarget;
    }
  }, [parseRoute]);

  return { route, navigateTo };
}
