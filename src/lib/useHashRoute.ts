import { useEffect } from 'react';
import { getCatalog } from './catalogRepository';
import { useAppStore } from '../store/useAppStore';

/**
 * Keeps the page in the URL hash, so the browser's Back button and shared links work
 * without a router library:
 *   (no hash)                 → 3D dishes
 *   #catalog/protein          → catalog, protein tab
 *   #catalog/protein/salmon   → …with the salmon detail open
 */
export function useHashRoute() {
  useEffect(() => {
    const fromHash = () => {
      const [page, tab, item] = window.location.hash.replace(/^#/, '').split('/');
      if (page === 'catalog') {
        // unknown tab or item in the URL (typo, old link) → fall back gracefully;
        // the store→URL sync below then rewrites the hash to a valid one
        const category = getCatalog().find((c) => c.id === tab) ?? getCatalog()[0];
        const itemExists = category.items.some((i) => i.id === item);
        useAppStore.setState({
          view: 'catalog',
          catalogTab: category.id,
          catalogItemId: itemExists ? item : null,
        });
      } else {
        useAppStore.setState({ view: 'menu', catalogItemId: null });
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);

    // store → URL (only when it actually differs, to avoid loops)
    const unsubscribe = useAppStore.subscribe((s) => {
      const hash = s.view === 'catalog' ? `#catalog/${s.catalogTab}${s.catalogItemId ? `/${s.catalogItemId}` : ''}` : '';
      if (window.location.hash === hash) return;
      if (hash) window.location.hash = hash;
      else window.history.pushState(null, '', window.location.pathname + window.location.search);
    });
    return () => {
      window.removeEventListener('hashchange', fromHash);
      unsubscribe();
    };
  }, []);
}
