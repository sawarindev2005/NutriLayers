import { Stack } from '@phosphor-icons/react';
import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { FoodSelect } from './FoodSelect';
import { SettingsMenu } from './SettingsMenu';
import { ViewSwitch } from './ViewSwitch';

/** Height of the top bar; pages leave this much space at the top. */
export const TOP_BAR_HEIGHT = '3.5rem';

/**
 * One slim bar across the top:  logo | [3D | catalog] [dish ▾] ……… ⚙
 * Rarely-used settings (kitchen backdrop, language) live in the ⚙ menu.
 */
export function TopBar({ webgl }: { webgl: boolean }) {
  const t = useT();
  const view = useAppStore((s) => s.view);

  return (
    <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center gap-2 border-b border-line bg-paper/85 px-3 backdrop-blur-md sm:gap-3 sm:px-4">
      <div className="flex shrink-0 items-center gap-2" title={t('appTagline')}>
        <span className="grid size-9 place-items-center rounded-xl bg-ink text-paper">
          <Stack size={20} weight="fill" aria-hidden="true" />
        </span>
        {/* visually hidden on phones (only the logo shows) but always read by screen readers */}
        <h1 className="sr-only text-lg font-bold tracking-tight text-ink sm:not-sr-only">NutriLayers</h1>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
        <ViewSwitch />
        {view === 'menu' && <FoodSelect />}
      </div>

      <SettingsMenu showKitchen={webgl && view === 'menu'} />
    </header>
  );
}
