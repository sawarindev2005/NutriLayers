import { MACROS, type MacroKey } from '../../lib/macros';

/**
 * Small icons so macros are never told apart by colour alone:
 * protein = drumstick, carbs = wheat grain, fat = droplet.
 */
export function MacroIcon({ macro, size = 16 }: { macro: MacroKey; size?: number }) {
  const color = MACROS.find((m) => m.key === macro)!.color;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      {macro === 'protein' && (
        <>
          <ellipse cx="9.5" cy="6.5" rx="5" ry="4.2" transform="rotate(-40 9.5 6.5)" fill={color} />
          <rect x="3.2" y="9.2" width="2.2" height="5" rx="1" transform="rotate(45 4.3 11.7)" fill={color} />
          <circle cx="2.6" cy="13.4" r="1.4" fill={color} />
        </>
      )}
      {macro === 'carbs' && (
        <>
          <path d="M8 15V5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="8" cy="3.2" rx="1.6" ry="2.4" fill={color} />
          <ellipse cx="5.4" cy="7" rx="1.5" ry="2.3" transform="rotate(-35 5.4 7)" fill={color} />
          <ellipse cx="10.6" cy="7" rx="1.5" ry="2.3" transform="rotate(35 10.6 7)" fill={color} />
          <ellipse cx="5.4" cy="11" rx="1.5" ry="2.3" transform="rotate(-35 5.4 11)" fill={color} />
          <ellipse cx="10.6" cy="11" rx="1.5" ry="2.3" transform="rotate(35 10.6 11)" fill={color} />
        </>
      )}
      {macro === 'fat' && <path d="M8 1.5C8 1.5 3 7.4 3 10.4a5 5 0 0 0 10 0C13 7.4 8 1.5 8 1.5Z" fill={color} />}
    </svg>
  );
}
