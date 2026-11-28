import { lazy, Suspense, useEffect } from 'react';
import { useT } from './lib/hooks';
import { useAppStore } from './store/useAppStore';
import { ExplodeButton } from './components/ui/ExplodeButton';
import { NutritionPanel } from './components/ui/NutritionPanel';
import { PartList } from './components/ui/PartList';
import { TotalSummary } from './components/ui/TotalSummary';
import { FoodPicker } from './components/ui/FoodPicker';
import { LanguageSwitch } from './components/ui/LanguageSwitch';

// The 3D code (three.js) is big, so it is loaded as a separate chunk.
const FoodCanvas = lazy(() => import('./components/scene/FoodCanvas'));

/** E = explode/assemble, Esc = clear selection (ignored while typing in a field) */
function useKeyboardShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const s = useAppStore.getState();
      if (e.key === 'e' || e.key === 'E') s.toggleExploded();
      if (e.key === 'Escape') s.select(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

export default function App() {
  const t = useT();
  useKeyboardShortcuts();

  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#fffaf1_0%,#f8ead3_55%,#efd9b8_100%)]">
      <div className="absolute inset-0">
        <Suspense fallback={<p className="grid h-full place-items-center text-ink-soft">{t('loading3d')}</p>}>
          <FoodCanvas />
        </Suspense>
      </div>

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start gap-4 p-4">
        <div className="shrink-0">
          <h1 className="text-2xl font-bold text-ink">
            Nutri<span className="text-orange-deep">Layers</span>
          </h1>
          <p className="text-sm text-ink-soft">{t('appTagline')}</p>
        </div>
        <div className="flex min-w-0 flex-1 justify-center">
          <FoodPicker />
        </div>
        <LanguageSwitch />
      </header>

      <aside className="absolute bottom-24 left-4 top-24 z-10 w-[22rem] overflow-y-auto rounded-3xl bg-paper/85 p-3 shadow-xl backdrop-blur">
        <PartList />
      </aside>
      <aside className="absolute bottom-24 right-4 top-24 z-10 w-[22rem] space-y-4 overflow-y-auto rounded-3xl bg-paper/90 p-4 shadow-xl backdrop-blur">
        <NutritionPanel />
        <hr className="border-line" />
        <TotalSummary />
      </aside>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <ExplodeButton />
      </div>
    </div>
  );
}
