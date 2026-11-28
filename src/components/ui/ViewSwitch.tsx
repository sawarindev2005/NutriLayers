import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { BookOpenText, CubeFocus } from '@phosphor-icons/react';

/** Switch between the 3D dish viewer and the nutrient-group catalog. */
export function ViewSwitch() {
  const t = useT();
  const view = useAppStore((s) => s.view);
  const setView = useAppStore((s) => s.setView);
  const options = [
    { id: 'menu', Icon: CubeFocus, label: t('viewMenu') },
    { id: 'catalog', Icon: BookOpenText, label: t('viewCatalog') },
  ] as const;
  return (
    <div role="group" aria-label={`${t('viewMenu')} / ${t('viewCatalog')}`} className="pointer-events-auto flex shrink-0 rounded-full bg-paper/85 p-1 shadow-lg backdrop-blur">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={view === o.id}
          onClick={() => setView(o.id)}
          title={o.label}
          className={`flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition ${
            view === o.id ? 'bg-ink text-paper shadow' : 'text-ink hover:bg-mist'
          }`}
        >
          <o.Icon size={18} weight="duotone" aria-hidden="true" />
          <span className="hidden whitespace-nowrap md:inline">{o.label}</span>
          <span className="sr-only md:hidden">{o.label}</span>
        </button>
      ))}
    </div>
  );
}
