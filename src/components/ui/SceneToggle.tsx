import { useT } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { CookingPot } from '@phosphor-icons/react';

/** Kitchen button: show / hide the 3D chef's kitchen behind the food (remembered between visits). */
export function SceneToggle() {
  const t = useT();
  const kitchen = useAppStore((s) => s.kitchen);
  const setKitchen = useAppStore((s) => s.setKitchen);
  return (
    <button
      type="button"
      onClick={() => setKitchen(!kitchen)}
      aria-pressed={kitchen}
      title={t('kitchenScene')}
      className={`pointer-events-auto flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-bold shadow-lg backdrop-blur transition ${
        kitchen ? 'bg-ink text-paper' : 'bg-paper/85 text-ink-soft hover:text-ink'
      }`}
    >
      <CookingPot size={18} weight="duotone" aria-hidden="true" />
      <span className="hidden sm:inline">{t('kitchenScene')}</span>
      <span className="sr-only sm:hidden">{t('kitchenScene')}</span>
    </button>
  );
}
