import { lazy, Suspense } from 'react';

// The 3D code (three.js) is big, so it is loaded as a separate chunk.
const FoodCanvas = lazy(() => import('./components/scene/FoodCanvas'));

export default function App() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#fffaf1_0%,#f8ead3_55%,#efd9b8_100%)]">
      <header className="absolute inset-x-0 top-0 z-10 p-4">
        <h1 className="text-2xl font-bold text-ink">
          Nutri<span className="text-orange-deep">Layers</span>
        </h1>
      </header>
      <Suspense fallback={<p className="absolute inset-0 grid place-items-center text-ink-soft">กำลังโหลด…</p>}>
        <FoodCanvas />
      </Suspense>
    </div>
  );
}
