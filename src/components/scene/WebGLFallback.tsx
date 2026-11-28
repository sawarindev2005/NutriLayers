import { useT } from '../../lib/hooks';
import { NutritionTable } from '../ui/NutritionTable';
import { TotalSummary } from '../ui/TotalSummary';

/** Shown instead of the 3D viewer when WebGL is missing or the scene crashed. */
export function WebGLFallback() {
  const t = useT();
  return (
    <div className="mx-auto max-w-5xl space-y-4 px-4 pb-10 pt-36 lg:pt-28">
      <p role="alert" className="rounded-2xl border border-orange/40 bg-orange/10 px-4 py-3 text-ink">
        {t('noWebgl')}
      </p>
      <NutritionTable />
      <div className="rounded-2xl bg-paper p-4 shadow-sm">
        <TotalSummary />
      </div>
    </div>
  );
}
