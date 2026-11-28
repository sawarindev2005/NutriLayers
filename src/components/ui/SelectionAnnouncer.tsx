import { calcNutrition, gramsFor } from '../../lib/calcNutrition';
import { formatNumber, localize } from '../../lib/i18n';
import { useAppStore, useCurrentFood } from '../../store/useAppStore';

/**
 * Invisible text for screen readers: announces the selected part and its energy,
 * whether it was chosen with the mouse in 3D or with the keyboard in the list.
 */
export function SelectionAnnouncer() {
  const food = useCurrentFood();
  const lang = useAppStore((s) => s.lang);
  const selectedId = useAppStore((s) => s.selectedId);
  const exploded = useAppStore((s) => s.exploded);
  const units = useAppStore((s) => s.units);
  const ing = food.ingredients.find((i) => i.id === selectedId);

  let message = '';
  if (ing) {
    const kcal = calcNutrition(ing, gramsFor(ing, units[ing.id] ?? ing.defaultUnits)).kcal;
    message = `${localize(ing.name, lang)}: ${formatNumber(kcal, lang, 0)} kcal`;
  }
  return (
    <>
      <p className="sr-only" aria-live="polite">
        {message}
      </p>
      <p className="sr-only" aria-live="polite">
        {exploded ? (lang === 'th' ? 'แยกชั้นแล้ว' : 'Layers exploded') : ''}
      </p>
    </>
  );
}
