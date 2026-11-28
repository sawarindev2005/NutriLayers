import { WarningCircle } from '@phosphor-icons/react';
import { useT } from '../../lib/hooks';

/** Small red warning icon shown next to values that are not confirmed against the source. */
export function UnverifiedMark({ size = 14 }: { size?: number }) {
  const t = useT();
  return (
    <span className="ml-1 inline-flex align-[-2px] text-alert" title={t('unverifiedHint')} role="img" aria-label={t('unverified')}>
      <WarningCircle size={size} weight="fill" aria-hidden="true" />
    </span>
  );
}
