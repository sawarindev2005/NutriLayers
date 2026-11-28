import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { ArrowsInLineVertical, ArrowsOutLineVertical } from '@phosphor-icons/react';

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
      className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-semibold text-paper shadow-[0_8px_24px_-8px_rgba(31,35,38,0.55)] transition hover:bg-ink/85 active:scale-95"
    >
      {exploded ? (
        <ArrowsInLineVertical size={20} weight="bold" aria-hidden="true" />
      ) : (
        <ArrowsOutLineVertical size={20} weight="bold" aria-hidden="true" />
      )}
      {exploded ? t('assemble') : t('explode')}
    </button>
  );
}
