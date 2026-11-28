import { lazy, Suspense, useEffect, useState } from 'react';
import { useMediaQuery, useT } from './lib/hooks';
import { hasWebGL } from './lib/webgl';
import { useAppStore } from './store/useAppStore';
import { CanvasErrorBoundary } from './components/scene/CanvasErrorBoundary';
import { WebGLFallback } from './components/scene/WebGLFallback';
import { Disclaimer } from './components/ui/Disclaimer';
import { ExplodeButton } from './components/ui/ExplodeButton';
import { LoadingOverlay } from './components/ui/LoadingOverlay';
import { MobileSheet, SHEET_OPEN, SHEET_PEEK } from './components/ui/MobileSheet';
import { NutritionPanel } from './components/ui/NutritionPanel';
import { PartList } from './components/ui/PartList';
import { TopBar } from './components/ui/TopBar';
import { CatalogView } from './components/catalog/CatalogView';
import { useHashRoute } from './lib/useHashRoute';
import { SelectionAnnouncer } from './components/ui/SelectionAnnouncer';
import { TotalSummary } from './components/ui/TotalSummary';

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
      if (s.view !== 'menu') return; // shortcuts belong to the 3D dish viewer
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
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const sheetOpen = useAppStore((s) => s.sheetOpen);
  const [webgl] = useState(hasWebGL);
  const [sceneReady, setSceneReady] = useState(false);
  const view = useAppStore((s) => s.view);
  useHashRoute();

  const header = <TopBar webgl={webgl} />;

  // ---- Nutrient-group catalog page (works with or without WebGL) ----
  if (view === 'catalog') {
    return (
      <div className={`relative h-full w-full overflow-y-auto bg-app`}>
        {header}
        <main>
          <CatalogView webgl={webgl} />
        </main>
        <Disclaimer className="mx-auto max-w-6xl px-4 pb-6" />
      </div>
    );
  }

  // ---- No WebGL: same header, nutrition as a table ----
  if (!webgl) {
    return (
      <div className={`relative min-h-full w-full overflow-y-auto bg-app`}>
        {header}
        <main>
          <WebGLFallback />
        </main>
        <Disclaimer className="mx-auto max-w-5xl px-4 pb-6" />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-app`}>
      <SelectionAnnouncer />
      {header}

      {/* On mobile the canvas ends where the bottom sheet begins, so the food stays centred in view */}
      <main
        className="absolute inset-x-0 top-0 transition-[bottom] duration-300 ease-out"
        style={{ bottom: isDesktop ? 0 : sheetOpen ? SHEET_OPEN : SHEET_PEEK }}
      >
        <CanvasErrorBoundary fallback={<WebGLFallback />}>
          <Suspense fallback={null}>
            <FoodCanvas onReady={() => setSceneReady(true)} />
          </Suspense>
        </CanvasErrorBoundary>
        <LoadingOverlay visible={!sceneReady} />
      </main>

      {isDesktop ? (
        <>
          <aside
            aria-label={t('layers')}
            className="absolute bottom-24 left-4 top-[4.5rem] z-10 w-[22rem] overflow-y-auto rounded-3xl bg-paper/85 p-3 shadow-xl backdrop-blur"
          >
            <PartList />
          </aside>
          <aside
            aria-label={t('nutrition')}
            className="absolute bottom-24 right-4 top-[4.5rem] z-10 w-[22rem] space-y-4 overflow-y-auto rounded-3xl bg-paper/90 p-4 shadow-xl backdrop-blur"
          >
            <NutritionPanel />
            <hr className="border-line" />
            <TotalSummary />
          </aside>
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
            <ExplodeButton />
          </div>
          <Disclaimer className="absolute bottom-3 left-4 z-10 w-[22rem] rounded-xl bg-paper/85 px-3 py-1.5 backdrop-blur" />
        </>
      ) : (
        <MobileSheet />
      )}
    </div>
  );
}
