import { useCallback, useEffect, useMemo, useState, type DependencyList } from 'react';
import { useAppStore } from '../store/useAppStore';
import { translate, type TranslationKey } from './i18n';

/** `const t = useT(); t('explode')` → text in the current language */
export function useT() {
  const lang = useAppStore((s) => s.lang);
  return useCallback((key: TranslationKey) => translate(lang, key), [lang]);
}

/** true while a CSS media query matches, e.g. useMediaQuery('(min-width: 1024px)') */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/** true when the user asked the OS to reduce motion → we skip animations */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/**
 * useMemo for three.js objects that must be disposed (geometries, materials, textures).
 *
 * WHY: three.js keeps GPU memory for every geometry/material until you call `.dispose()`.
 * React Three Fiber disposes objects written as JSX (e.g. <boxGeometry />) automatically,
 * but NOT objects we create ourselves with `new THREE.XxxGeometry()` and pass as a prop.
 * This hook disposes the old object when deps change and when the component unmounts,
 * so switching menus does not leak GPU memory.
 */
export function useDisposable<T extends { dispose: () => void }>(factory: () => T, deps: DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const value = useMemo(factory, deps);
  useEffect(() => () => value.dispose(), [value]);
  return value;
}
