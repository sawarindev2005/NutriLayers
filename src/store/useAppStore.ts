import { useMemo } from 'react';
import { create } from 'zustand';
import { computeLayout } from '../lib/layout';
import { persist } from 'zustand/middleware';
import { defaultUnits, getFood, getFoods } from '../lib/foodRepository';
import { getCatalog } from '../lib/catalogRepository';
import type { Lang, UnitsMap } from '../lib/types';

/**
 * Global app state (zustand).
 * Any component can read a slice with `useAppStore((s) => s.something)`
 * and it re-renders only when that slice changes.
 */
interface AppState {
  foodId: string;
  /** units of each ingredient of the CURRENT food */
  units: UnitsMap;
  exploded: boolean;
  selectedId: string | null;
  hoveredId: string | null;
  lang: Lang;
  /** mobile only: is the bottom sheet expanded? */
  sheetOpen: boolean;
  /** show the 3D chef's-kitchen backdrop (false = plain gradient) */
  kitchen: boolean;
  /** which page: the 3D dish viewer or the nutrition catalog */
  view: 'menu' | 'catalog';
  /** catalog: open tab (category id) and the item shown in the detail dialog */
  catalogTab: string;
  catalogItemId: string | null;

  selectFood: (foodId: string) => void;
  setSheetOpen: (open: boolean) => void;
  setKitchen: (on: boolean) => void;
  setView: (view: 'menu' | 'catalog') => void;
  setCatalogTab: (tab: string) => void;
  openCatalogItem: (itemId: string | null) => void;
  setUnits: (ingredientId: string, units: number) => void;
  resetUnits: () => void;
  toggleExploded: () => void;
  setExploded: (exploded: boolean) => void;
  select: (ingredientId: string | null) => void;
  /** click the same part again = unselect */
  toggleSelect: (ingredientId: string) => void;
  setHovered: (ingredientId: string | null) => void;
  setLang: (lang: Lang) => void;
}

const firstFood = getFoods()[0];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      foodId: firstFood.id,
      units: defaultUnits(firstFood),
      exploded: false,
      selectedId: null,
      hoveredId: null,
      lang: 'th',
      sheetOpen: false,
      kitchen: true,
      view: 'menu',
      catalogTab: getCatalog()[0]?.id ?? '',
      catalogItemId: null,

      setView: (view) => set({ view, catalogItemId: null, selectedId: null, hoveredId: null }),
      setCatalogTab: (catalogTab) => set({ catalogTab, catalogItemId: null }),
      openCatalogItem: (catalogItemId) => set({ catalogItemId }),

      setKitchen: (kitchen) => set({ kitchen }),

      setSheetOpen: (sheetOpen) => set({ sheetOpen }),
      selectFood: (foodId) => {
        if (foodId === get().foodId) return;
        set({ foodId, units: defaultUnits(getFood(foodId)), selectedId: null, hoveredId: null, exploded: false });
      },
      setUnits: (ingredientId, units) => {
        const ing = getFood(get().foodId).ingredients.find((i) => i.id === ingredientId);
        if (!ing) return;
        const clamped = Math.min(ing.maxUnits, Math.max(ing.minUnits, Math.round(units)));
        set((s) => ({
          units: { ...s.units, [ingredientId]: clamped },
          // a removed ingredient can't stay selected (it is no longer in the 3D model)
          selectedId: clamped === 0 && s.selectedId === ingredientId ? null : s.selectedId,
        }));
      },
      resetUnits: () => set({ units: defaultUnits(getFood(get().foodId)) }),
      toggleExploded: () => set((s) => ({ exploded: !s.exploded })),
      setExploded: (exploded) => set({ exploded }),
      select: (ingredientId) => set({ selectedId: ingredientId }),
      toggleSelect: (ingredientId) => set((s) => ({ selectedId: s.selectedId === ingredientId ? null : ingredientId })),
      setHovered: (hoveredId) => set({ hoveredId }),
      setLang: (lang) => set({ lang }),
    }),
    {
      name: 'nutrilayers',
      // only remember these between visits
      partialize: (s) => ({ lang: s.lang, kitchen: s.kitchen }),
    },
  ),
);

/** the Food object of the current menu */
export function useCurrentFood() {
  return getFood(useAppStore((s) => s.foodId));
}

/** where every layer of the current food sits (recomputed only when food or units change) */
export function useFoodLayout() {
  const food = useCurrentFood();
  const units = useAppStore((s) => s.units);
  return useMemo(() => computeLayout(food, units), [food, units]);
}
