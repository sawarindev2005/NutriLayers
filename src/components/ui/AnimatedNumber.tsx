import { useEffect, useRef, useState } from 'react';
import { formatNumber } from '../../lib/i18n';
import { usePrefersReducedMotion } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';

/**
 * A number that "counts" from its old value to the new one (0.5 s, ease-out).
 * Uses requestAnimationFrame = the browser calls us once per screen refresh.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  className = '',
}: {
  value: number;
  decimals?: number;
  className?: string;
}) {
  const lang = useAppStore((s) => s.lang);
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    const from = current.current;
    if (reducedMotion || from === value) {
      current.current = value;
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 500;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      current.current = from + (value - from) * eased;
      setDisplay(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reducedMotion]);

  return <span className={`tabular ${className}`}>{formatNumber(display, lang, decimals)}</span>;
}
