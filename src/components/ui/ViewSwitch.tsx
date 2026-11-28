import { BookOpenText, CubeFocus } from '@phosphor-icons/react';
import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';

/** Segmented control in the top bar: 3D dishes ⇄ nutrient-group catalog. */
export function ViewSwitch() {
  const t = useT();
  const view = useAppStore((s) => s.view);
  const setView = useAppStore((s) => s.setView);
  const options = [
    { id: 'menu', Icon: CubeFocus, label: t('viewMenu'), short: t('viewMenuShort') },
    { id: 'catalog', Icon: BookOpenText, label: t('viewCatalog'), short: t('viewCatalogShort') },
  ] as const;

  return (
    <div role="group" aria-label={`${t('viewMenu')} / ${t('viewCatalog')}`} className="flex shrink-0 rounded-xl bg-mist p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={view === o.id}
          aria-label={o.label}
          onClick={() => setView(o.id)}
          className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold transition ${
            view === o.id ? 'bg-paper text-ink shadow-sm' : 'text-ink-soft hover:text-ink'
          }`}
        >
          <o.Icon size={18} weight={view === o.id ? 'fill' : 'regular'} aria-hidden="true" />
          <span className="hidden whitespace-nowrap lg:inline">{o.label}</span>
          <span className="whitespace-nowrap lg:hidden">{o.short}</span>
        </button>
      ))}
    </div>
  );
}
