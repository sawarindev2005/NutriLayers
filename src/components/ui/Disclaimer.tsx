import { useT } from '../../lib/hooks';

/** Educational-use disclaimer + data credit (required on every screen). */
export function Disclaimer({ className = '' }: { className?: string }) {
  const t = useT();
  return (
    <footer className={`text-[11px] leading-snug text-ink-soft ${className}`}>
      <p>⚠ {t('disclaimer')}</p>
      <p>
        <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noreferrer" className="underline hover:text-orange-deep">
          {t('dataFrom')}
        </a>
        {' · '}
        {t('shortcuts')}
      </p>
    </footer>
  );
}
