/**
 * One definition of the three macronutrients, shared by every chart, bar and icon,
 * so "protein" always has the same colour and icon across the whole site.
 * (Colours also exist as CSS tokens in index.css: bg-protein, bg-carbs, bg-fat.)
 */
export const MACROS = [
  { key: 'protein', color: '#d4573b', bgClass: 'bg-protein', kcalPerGram: 4 },
  { key: 'carbs', color: '#e2a32c', bgClass: 'bg-carbs', kcalPerGram: 4 },
  { key: 'fat', color: '#3f7fb8', bgClass: 'bg-fat', kcalPerGram: 9 },
] as const;

export type MacroKey = (typeof MACROS)[number]['key'];
