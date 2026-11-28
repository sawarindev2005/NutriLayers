import { CaretDown, Check } from '@phosphor-icons/react';
import { useEffect, useRef, type KeyboardEvent } from 'react';
import { getFoods } from '../../lib/foodRepository';
import { localize } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { FoodIcon } from '../../lib/icons';
import { useAppStore } from '../../store/useAppStore';
import { usePopover } from './usePopover';

/** "(1 ชิ้น)" etc. is dropped in the compact button */
const shortName = (name: string) => name.replace(/\s*\(.*\)\s*$/, '');

/**
 * Compact menu picker for the top bar: a button showing the current dish, which opens a list.
 * Keyboard: Enter/Space/↓ opens, ↑/↓ moves, Enter picks, Esc closes (focus returns to the button).
 * Every JSON file in src/data/foods appears here automatically.
 */
export function FoodSelect() {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const foodId = useAppStore((s) => s.foodId);
  const selectFood = useAppStore((s) => s.selectFood);
  const foods = getFoods();
  const current = foods.find((f) => f.id === foodId)!;
  const { open, setOpen, close, wrapperRef, triggerRef } = usePopover();
  const listRef = useRef<HTMLUListElement>(null);

  // when the list opens, move focus to the selected option
  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  }, [open]);

  const options = () => Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
  const onListKey = (e: KeyboardEvent) => {
    const list = options();
    const i = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') list[(i + 1) % list.length]?.focus();
    else if (e.key === 'ArrowUp') list[(i - 1 + list.length) % list.length]?.focus();
    else if (e.key === 'Home') list[0]?.focus();
    else if (e.key === 'End') list[list.length - 1]?.focus();
    else if (e.key === 'Tab') close(false);
    else return;
    if (e.key !== 'Tab') e.preventDefault();
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('menu')}: ${localize(current.name, lang)}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="flex h-10 items-center gap-2 rounded-xl border border-line bg-paper px-2.5 text-sm font-semibold text-ink transition hover:border-ink/40"
      >
        <FoodIcon name={current.icon} size={20} />
        <span className="hidden max-w-[11rem] truncate md:inline">{shortName(localize(current.name, lang))}</span>
        <CaretDown size={14} weight="bold" className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label={t('menu')}
          onKeyDown={onListKey}
          className="absolute left-1/2 top-full z-40 mt-2 w-72 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-2xl border border-line bg-paper p-1.5 shadow-xl"
        >
          {foods.map((food) => {
            const selected = food.id === foodId;
            return (
              <li
                key={food.id}
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                onClick={() => {
                  selectFood(food.id);
                  close();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectFood(food.id);
                    close();
                  }
                }}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm outline-none focus-visible:bg-mist ${
                  selected ? 'bg-mist font-semibold text-ink' : 'text-ink hover:bg-mist'
                }`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-paper text-ink shadow-sm">
                  <FoodIcon name={food.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1 leading-snug">{localize(food.name, lang)}</span>
                {selected && <Check size={16} weight="bold" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
