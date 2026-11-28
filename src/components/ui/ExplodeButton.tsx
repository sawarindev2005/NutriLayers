import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';

/** Big round toggle: explode the layers apart / put them back together. */
export function ExplodeButton() {
  const t = useT();
  const exploded = useAppStore((s) => s.exploded);
  const toggleExploded = useAppStore((s) => s.toggleExploded);

  return (
    <button
      type="button"
      onClick={toggleExploded}
      aria-pressed={exploded}
      aria-keyshortcuts="E"
      className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-semibold text-cream shadow-[0_8px_24px_-8px_rgba(46,36,25,0.6)] transition hover:bg-orange-deep active:scale-95"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="transition-transform duration-500">
        {exploded ? (
          // arrows pointing in = assemble
          <path d="M10 2v6m0 0L7 5m3 3l3-3M10 18v-6m0 0l-3 3m3-3l3 3M3 10h14" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          // arrows pointing out = explode
          <path d="M10 8V2m0 0L7 5m3-3l3 3M10 12v6m0 0l-3-3m3 3l3-3M3 10h14" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
      {exploded ? t('assemble') : t('explode')}
    </button>
  );
}
