import { useT } from '../../lib/hooks';
import { Info } from '@phosphor-icons/react';

/** Educational-use disclaimer + data credit (required on every screen). */
export function Disclaimer({ className = '' }: { className?: string }) {
  const t = useT();
  return (
    <footer className={`text-[11px] leading-snug text-ink-soft ${className}`}>
      <p className="flex gap-1">
        <Info size={14} weight="bold" className="mt-px shrink-0" aria-hidden="true" />
        <span>{t('disclaimer')}</span>
      </p>
      <p>
        <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noreferrer" className="underline hover:text-ink">
          {t('dataFrom')}
        </a>
        {' · '}
        {t('shortcuts')}
      </p>
    </footer>
  );
}
