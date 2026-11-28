import type { CatalogCategory, CatalogItem } from './types';
import { validateCatalog } from './validateCatalog';

/**
 * Loads the nutrition catalog (src/data/catalog/*.json), same idea as foodRepository.ts:
 * add a JSON file → a new tab appears. Later this can become `fetch('/api/catalog')`.
 */
const modules = import.meta.glob<{ default: CatalogCategory }>('../data/catalog/*.json', { eager: true });

const categories: CatalogCategory[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order);

for (const cat of categories) {
  const problems = validateCatalog(cat);
  if (problems.length > 0) throw new Error(`Invalid catalog data:\n${problems.join('\n')}`);
}

export function getCatalog(): CatalogCategory[] {
  return categories;
}

export function findCatalogItem(itemId: string): { category: CatalogCategory; item: CatalogItem } | null {
  for (const category of categories) {
    const item = category.items.find((i) => i.id === itemId);
    if (item) return { category, item };
  }
  return null;
}
