import { macroEnergySplit } from '../../lib/calcNutrition';
import { formatNumber } from '../../lib/i18n';
import { useT } from '../../lib/hooks';
import { MACROS } from '../../lib/macros';
import type { Nutrients } from '../../lib/types';
import { useAppStore } from '../../store/useAppStore';
import { MacroIcon } from './MacroIcon';

const R = 40;
const STROKE = 14;
const C = 2 * Math.PI * R; // circumference
const GAP = 2.5; // small gap between segments (in path length units)

/**
 * Donut chart (plain SVG) of where the energy comes from: protein / carbs / fat.
 *
 * Trick: each segment is a circle with a dashed stroke. `strokeDasharray="len rest"`
 * draws one dash of length `len`, and `strokeDashoffset` slides it around the ring.
 */
export function MacroDonut({ nutrients, size = 132 }: { nutrients: Nutrients; size?: number }) {
  const t = useT();
  const lang = useAppStore((s) => s.lang);
  const split = macroEnergySplit(nutrients);
  const hasEnergy = split.protein + split.carbs + split.fat > 0;

  let offset = 0;
  const segments = MACROS.map((m) => {
    const pct = split[m.key];
    const len = (pct / 100) * C;
    const seg = { ...m, pct, len, offset };
    offset += len;
    return seg;
  });

  const label = `${t('energySplit')}: ${segments
    .map((s) => `${t(s.key)} ${formatNumber(s.pct, lang, 0)}%`)
    .join(', ')}`;

  return (
    <div className="flex items-center gap-4">
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={label} className="shrink-0">
        <title>{label}</title>
        <circle cx="50" cy="50" r={R} fill="none" stroke="var(--color-cream-deep)" strokeWidth={STROKE} />
        {hasEnergy &&
          segments.map(
            (s) =>
              s.len > 0 && (
                <circle
                  key={s.key}
                  cx="50"
                  cy="50"
                  r={R}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={STROKE}
                  strokeDasharray={`${Math.max(s.len - GAP, 0.01)} ${C}`}
                  strokeDashoffset={-s.offset}
                  transform="rotate(-90 50 50)"
                  className="transition-[stroke-dasharray,stroke-dashoffset] duration-500 ease-out"
                >
                  <title>{`${t(s.key)} ${formatNumber(s.pct, lang, 0)}%`}</title>
                </circle>
              ),
          )}
        <text x="50" y="47" textAnchor="middle" className="fill-ink text-[15px] font-bold tabular">
          {formatNumber(nutrients.kcal, lang, 0)}
        </text>
        <text x="50" y="62" textAnchor="middle" className="fill-ink-soft text-[10px]">
          kcal
        </text>
      </svg>

      {/* legend with direct labels: identity is never colour-only */}
      <ul className="min-w-0 flex-1 space-y-1.5 text-sm">
        <li className="text-xs text-ink-soft">{t('energySplit')}</li>
        {segments.map((s) => (
          <li key={s.key} className="flex items-center gap-2">
            <MacroIcon macro={s.key} />
            <span className="flex-1 text-ink">{t(s.key)}</span>
            <span className="tabular font-semibold text-ink">{formatNumber(s.pct, lang, 0)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
