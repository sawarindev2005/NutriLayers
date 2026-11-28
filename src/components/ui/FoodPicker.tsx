import { getFoods } from '../../lib/foodRepository';
import { localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';

/** Menu switcher. Every JSON file in src/data/foods appears here automatically. */
export function FoodPicker() {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const foodId = useAppStore((s) => s.foodId);
  const selectFood = useAppStore((s) => s.selectFood);

  return (
    <nav aria-label={t('menu')} className="pointer-events-auto max-w-full">
      <ul className="flex max-w-full gap-1.5 overflow-x-auto rounded-full bg-paper/85 p-1.5 shadow-lg backdrop-blur [scrollbar-width:none]">
        {getFoods().map((food) => {
          const active = food.id === foodId;
          const name = localize(food.name, lang);
          return (
            <li key={food.id} className="shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  selectFood(food.id);
                  // on narrow screens the row scrolls: bring the chosen menu into view
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
                }}
                aria-current={active ? 'true' : undefined}
                title={name}
                className={`flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active ? 'bg-orange-deep text-paper shadow' : 'text-ink hover:bg-cream-deep'
                }`}
              >
                <span aria-hidden="true" className="text-lg leading-none">
                  {food.emoji}
                </span>
                <span className="max-w-[9rem] truncate">{shortName(name)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** "พิซซ่าเปปเปอโรนี (1 ชิ้น)" → "พิซซ่าเปปเปอโรนี" for the compact button */
function shortName(name: string) {
  return name.replace(/\s*\(.*\)\s*$/, '');
}
