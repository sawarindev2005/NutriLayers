# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

NutriLayers is a client-only React + three.js app. Its two views:
- **3D dishes:** a dish rendered as stacked layers that can "explode" apart, with per-layer and whole-dish nutrition.
- **Nutrient guide:** single foods grouped by carbs / protein / fat / vegetables, each with its own small 3D model.

The owner is a beginner. Keep code readable, comment the 3D-specific parts, and write user-facing summaries in Thai. UI text is bilingual Thai/English.

## Commands

```bash
npm run dev          # Vite dev server on http://localhost:5173
npm run build        # tsc -b (strict, noUnusedLocals) + vite build
npm test             # vitest run (node environment, src/**/*.test.ts only)
npx vitest run src/lib/layout.test.ts        # one file
npx vitest run -t "stacks layers"            # tests whose name matches
```

- There is no linter. `npm run build` is the type gate.
- TypeScript is v7. Vite is v8 (rolldown).
- Append `?nowebgl` to the URL to force the no-WebGL table fallback.

## Hard project rules

- **No runtime downloads.** No model, image, HDR or font files from the internet; everything is procedural.
  - Geometry is built from three primitives / lathe / extrude.
  - Textures are drawn on a canvas in `src/lib/proceduralTextures.ts`.
  - Lighting uses drei `<Environment>` + `<Lightformer>`.
  - Icons are `@phosphor-icons/react`; the font comes from `@fontsource`.
- **Nutrition values come from USDA FoodData Central SR Legacy (per 100 g), never guessed.**
  - Every ingredient/item has `source.fdcId` and a `verified` flag. Proxies (e.g. Italian bread for pizza crust, sweet basil for holy basil) are `verified: false` and must be reported to the user.
  - Nutrients USDA does not report are listed in `notReported` and rendered as "–", not 0.
  - The README "แหล่งที่มาของข้อมูลโภชนาการ" section lists sources and unverified items; keep it in sync.
- **Macro colours are fixed:** protein `#d4573b`, carbs `#e2a32c`, fat `#3f7fb8`. They were validated for colour-blind separation. The UI theme is white/grey with charcoal `ink` as the accent; tokens live in `src/index.css` `@theme`.
- **Commits:** one commit per phase, with `npm test` and `npm run build` passing first.

## Architecture

### Data → model, never hard-coded

- **Dishes:** `src/data/foods/*.json` and `src/data/catalog/*.json` are discovered with `import.meta.glob` in `lib/foodRepository.ts` and `lib/catalogRepository.ts`. Adding a JSON file adds a menu or tab with no imports. These repositories are the only data-access layer; the planned Express + MySQL migration would only change them.
- **Validation:** data is checked at load time (`validateFood.ts` / `validateCatalog.ts`, which throw) and by tests (`foodData.test.ts`, `catalogData.test.ts`, `icons.test.ts`).
- **Ingredients:** each dish lists ingredients **bottom → top**. An ingredient names its 3D component by string (`"part": "CheeseSlice"`), resolved in `components/foods/partRegistry.ts`. Catalog items do the same via `"model"` → `components/foods/catalog/catalogRegistry.ts`. Unknown names render a pink `MissingPart` box.
- **Icons:** JSON `"icon"` names map to Phosphor components through `lib/icons.tsx` (`ICONS`).

### Layer layout and units

- `lib/layout.ts` `computeLayout(food, units)` computes each layer's `assembledY` / `explodedY` from `thickness`. The JSON stores no Y positions, so adding units pushes the layers above it up.
- **Convention:** every part component renders sitting on y = 0 and receives `PartProps { height, count, scale, index }`.
- `unitMode` controls how extra units appear:
  - `stack`: `LayerPart` renders N copies stacked.
  - `count`: the part draws N pieces.
  - `scale`: one piece grows by cbrt(units).
- `yOffset` sinks hidden layers (sauces, oil) into the layer below.
- `LayerPart.tsx` owns the per-layer react-spring explode animation, hover/click, and provides `PartStateContext`.
  - Every part must use `parts/shared/FoodMaterial` (not a raw material); it reads that context to glow (selected/hovered) or fade (dimmed).
  - `FoodMaterial` also applies procedural `texture` / `bumpScale` / `clearcoat`.

### State

- One zustand store, `store/useAppStore.ts`. Only `lang` and `kitchen` are persisted to localStorage.
- `useCurrentFood()` / `useFoodLayout()` derive the current dish and its layout.
- `lib/useHashRoute.ts` syncs `view` / `catalogTab` / `catalogItemId` with the URL hash (`#catalog/<tab>/<item>`) both ways. Unknown ids fall back and the hash is rewritten.
- Nutrition math lives in `lib/calcNutrition.ts` (`calcNutrition(ingredient, grams)`, totals, Atwater energy split). Daily values (FDA, 2,000 kcal) are in `lib/dailyValues.ts`.

### Rendering structure

- `App.tsx` lazy-loads the three.js chunk (`scene/FoodCanvas`). It switches between three layouts:
  - catalog page;
  - no-WebGL fallback (`lib/webgl.ts` + `CanvasErrorBoundary`);
  - 3D view: desktop ≥1024px uses side panels, smaller screens use `MobileSheet`, and the canvas height shrinks to the visible area.
- `scene/CameraRig.tsx` drives drei `CameraControls`:
  - target and distance follow selection / explode / aspect ratio;
  - the polar angle is lower (75°) when the kitchen backdrop is on.
- `scene/kitchen/*` is static scenery with no event handlers. It uses `KitchenMaterial`, not `FoodMaterial`.
- The catalog detail dialog uses one shared `CatalogModelCanvas` with drei `<Bounds fit>`. Never create one canvas per card; WebGL context limits apply.
- The top bar is `ui/TopBar.tsx`, containing `ViewSwitch`, `FoodSelect` (listbox) and `SettingsMenu`. Its popovers share `ui/usePopover.ts`.

### GPU memory (dispose) rules

R3F disposes only objects declared as JSX children, and disposes them on an idle callback.
- **Geometries you construct** (`new THREE.XxxGeometry`) must go through `useDisposable()` in `lib/hooks.ts`.
- **Textures** from `getFoodTexture(name, repeat)` are cached app-wide and must **not** be disposed.
- **Instanced meshes:** use `parts/shared/ScatterInstances` (seeded placement via `lib/random.ts`). It is keyed by count.
- **drei `ContactShadows`:** keep its props constant. Changing `scale` / `resolution` leaks render targets.
- **Leak checks:** in dev, `window.__NUTRI_GL__.info.memory` (and `__NUTRI_CATALOG_GL__`) expose the renderer, so leaks can be checked after switching menus or toggling the kitchen.

### i18n

- `lib/i18n.ts` holds the UI string dictionary (`useT()` in `lib/hooks.ts`). Every key needs both `th` and `en`.
- Food and ingredient names live in the JSON as `{ th, en }`.
