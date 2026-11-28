import { useT } from '../../lib/hooks';

/** Spinner shown while the 3D code downloads and the WebGL renderer starts. */
export function LoadingOverlay({ visible }: { visible: boolean }) {
  const t = useT();
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute inset-0 z-[5] grid place-items-center transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {visible && (
        <div className="flex flex-col items-center gap-3 text-ink-soft">
          <span className="size-10 animate-spin rounded-full border-4 border-line border-t-orange" aria-hidden="true" />
          <span className="text-sm font-medium">{t('loading3d')}</span>
        </div>
      )}
    </div>
  );
}
