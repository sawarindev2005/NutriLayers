import type { Ingredient } from '../../lib/types';
import { formatNumber, localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';

/** − 2 แผ่น + : change how many units of an ingredient are in the dish. */
export function QuantityStepper({ ingredient }: { ingredient: Ingredient }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const n = useAppStore((s) => s.units[ingredient.id] ?? ingredient.defaultUnits);
  const setUnits = useAppStore((s) => s.setUnits);
  const name = localize(ingredient.name, lang);
  const unit = localize(ingredient.unitName, lang);

  const btn =
    'grid size-11 place-items-center rounded-full border border-line bg-paper text-lg font-bold text-ink transition hover:border-orange hover:text-orange-deep active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line disabled:hover:text-ink';

  return (
    <div className="flex items-center gap-1.5" role="group" aria-label={`${t('quantity')}: ${name}`}>
      <button
        type="button"
        className={btn}
        onClick={() => setUnits(ingredient.id, n - 1)}
        disabled={n <= ingredient.minUnits}
        aria-label={`${t('decrease')} ${name}`}
      >
        −
      </button>
      <output className="w-[4.5rem] text-center text-sm leading-tight text-ink" aria-live="polite">
        <span className="tabular block font-semibold">
          {n === 0 ? t('removed') : `${formatNumber(n, lang)} ${unit}`}
        </span>
        <span className="tabular block text-xs text-ink-soft">
          {formatNumber(n * ingredient.unitGrams, lang)} {t('grams')}
        </span>
      </output>
      <button
        type="button"
        className={btn}
        onClick={() => setUnits(ingredient.id, n + 1)}
        disabled={n >= ingredient.maxUnits}
        aria-label={`${t('increase')} ${name}`}
      >
        +
      </button>
    </div>
  );
}
