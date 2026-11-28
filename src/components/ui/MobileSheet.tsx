import { useEffect, useState } from 'react';
import { calcFoodTotal } from '../../lib/calcNutrition';
import { formatNumber } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';
import { Disclaimer } from './Disclaimer';
import { ExplodeButton } from './ExplodeButton';
import { NutritionPanel } from './NutritionPanel';
import { PartList } from './PartList';
import { TotalSummary } from './TotalSummary';

type Tab = 'parts' | 'selected' | 'total';

/** Height of the collapsed sheet. App.tsx uses the same values to size the 3D canvas. */
export const SHEET_PEEK = '8.5rem';
export const SHEET_OPEN = '58vh';

/**
 * Mobile / tablet layout: a bottom sheet with three tabs.
 * Collapsed = only the tab bar is visible; tapping a tab expands it.
 * Selecting a part in 3D switches to the "Selected" tab automatically.
 */
export function MobileSheet() {
  const t = useT();
  const food = useCurrentFood();
  const lang = useAppStore((s) => s.lang);
  const units = useAppStore((s) => s.units);
  const selectedId = useAppStore((s) => s.selectedId);
  const open = useAppStore((s) => s.sheetOpen);
  const setOpen = useAppStore((s) => s.setSheetOpen);
  const [tab, setTab] = useState<Tab>('parts');
  const kcal = calcFoodTotal(food, units).nutrients.kcal;

  // a part was picked (in 3D or in the list) → show its nutrition
  useEffect(() => {
    if (selectedId) {
      setTab('selected');
      setOpen(true);
    }
  }, [selectedId, setOpen]);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'parts', label: t('tabLayers') },
    { id: 'selected', label: t('tabNutrition') },
    { id: 'total', label: `${t('tabTotal')} · ${formatNumber(kcal, lang, 0)} kcal` },
  ];

  const pickTab = (id: Tab) => {
    if (id === tab && open) setOpen(false);
    else {
      setTab(id);
      setOpen(true);
    }
  };

  return (
    <section
      aria-label={t('nutrition')}
      className="absolute inset-x-0 bottom-0 z-20 flex flex-col rounded-t-3xl bg-paper shadow-[0_-12px_32px_-12px_rgba(46,36,25,0.35)] transition-[height] duration-300 ease-out"
      style={{ height: open ? SHEET_OPEN : SHEET_PEEK }}
    >
      {/* the explode button rides on top of the sheet */}
      <div className="pointer-events-none absolute inset-x-0 -top-16 flex justify-center">
        <ExplodeButton />
      </div>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="sheet-panel"
        className="mx-auto flex h-7 w-24 shrink-0 items-center justify-center"
        aria-label={open ? t('hidePanel') : t('showPanel')}
      >
        <span className="h-1.5 w-12 rounded-full bg-line" />
      </button>

      <div role="tablist" aria-label={t('nutrition')} className="flex shrink-0 gap-1 px-3">
        {tabs.map((x) => (
          <button
            key={x.id}
            id={`tab-${x.id}`}
            type="button"
            role="tab"
            aria-selected={tab === x.id}
            aria-controls="sheet-panel"
            onClick={() => pickTab(x.id)}
            className={`min-h-11 flex-1 truncate rounded-full px-2 text-sm font-semibold transition ${
              tab === x.id ? 'bg-ink text-cream' : 'bg-cream-deep/70 text-ink'
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div
        id="sheet-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        hidden={!open}
        className="mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        {tab === 'parts' && <PartList />}
        {tab === 'selected' && <NutritionPanel />}
        {tab === 'total' && <TotalSummary />}
        <Disclaimer className="mt-4 border-t border-line pt-3" />
      </div>
      {!open && <Disclaimer className="truncate px-4 pt-2 [&>p:last-child]:hidden" />}
    </section>
  );
}
