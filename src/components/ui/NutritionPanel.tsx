import { calcNutrition, gramsFor } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';
import { AnimatedNumber } from './AnimatedNumber';
import { MacroDonut } from './MacroDonut';
import { NutrientList } from './NutrientList';

/** Nutrition facts of the selected ingredient (or a hint when nothing is selected). */
export function NutritionPanel() {
  const t = useT();
  const food = useCurrentFood();
  const lang = useAppStore((s) => s.lang);
  const selectedId = useAppStore((s) => s.selectedId);
  const units = useAppStore((s) => s.units);
  const select = useAppStore((s) => s.select);

  const ingredient = food.ingredients.find((i) => i.id === selectedId);
  if (!ingredient) {
    return (
      <section aria-labelledby="nutrition-title" className="rounded-2xl border border-dashed border-line p-4 text-center">
        <h2 id="nutrition-title" className="sr-only">
          {t('nutrition')}
        </h2>
        <p className="text-sm text-ink-soft">{t('selectPrompt')}</p>
      </section>
    );
  }

  const n = units[ingredient.id] ?? ingredient.defaultUnits;
  const grams = gramsFor(ingredient, n);
  const nutrients = calcNutrition(ingredient, grams);
  const otherLang = lang === 'th' ? 'en' : 'th';

  return (
    <section aria-labelledby="nutrition-title" aria-live="polite" className="space-y-3">
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h2 id="nutrition-title" className="text-lg font-bold leading-tight text-ink">
            {localize(ingredient.name, lang)}
          </h2>
          <p className="text-sm text-ink-soft">{localize(ingredient.name, otherLang)}</p>
        </div>
        <button
          type="button"
          onClick={() => select(null)}
          className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-cream-deep"
          aria-label={t('close')}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div className="flex items-end justify-between rounded-2xl bg-orange/10 px-4 py-3">
        <div>
          <div className="text-xs text-ink-soft">{t('energy')}</div>
          <div className="text-3xl font-bold text-ink">
            <AnimatedNumber value={nutrients.kcal} />
            <span className="ml-1 text-sm font-medium text-ink-soft">kcal</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-ink-soft">{t('weight')}</div>
          <div className="text-lg font-semibold text-ink">
            <AnimatedNumber value={grams} decimals={1} /> <span className="text-sm text-ink-soft">{t('grams')}</span>
          </div>
          <div className="text-xs text-ink-soft">
            {formatNumber(n, lang)} {localize(ingredient.unitName, lang)} × {formatNumber(ingredient.unitGrams, lang)} {t('grams')}
          </div>
        </div>
      </div>

      <NutrientList nutrients={nutrients} />
      <MacroDonut nutrients={nutrients} size={112} />

      <footer className="border-t border-line pt-2 text-xs text-ink-soft">
        <span className="font-semibold">{t('source')}:</span>{' '}
        {ingredient.source.url ? (
          <a href={ingredient.source.url} target="_blank" rel="noreferrer" className="underline hover:text-orange-deep">
            {ingredient.source.database}
            {ingredient.source.fdcId ? ` #${ingredient.source.fdcId}` : ''}
          </a>
        ) : (
          ingredient.source.database
        )}{' '}
        — “{ingredient.source.description}”
        {ingredient.source.note && <span className="block">{ingredient.source.note}</span>}
        {!ingredient.verified && (
          <span
            className="mt-1 inline-flex items-center gap-1 rounded-full bg-carbs/25 px-2 py-0.5 font-semibold text-ink"
            title={t('unverifiedHint')}
          >
            ⚠ {t('unverified')} — {t('unverifiedHint')}
          </span>
        )}
      </footer>
    </section>
  );
}
