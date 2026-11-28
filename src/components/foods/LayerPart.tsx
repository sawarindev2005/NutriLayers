import { useEffect } from 'react';
import { animated, easings, useSpring } from '@react-spring/three';
import { Html } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import type { LayerLayout } from '../../lib/layout';
import { localize } from '../../lib/i18n';
import { usePrefersReducedMotion } from '../../lib/hooks';
import { useAppStore } from '../../store/useAppStore';
import { PART_COMPONENTS } from './partRegistry';
import { MissingPart } from './parts/shared/MissingPart';
import { PartStateContext, type PartVisualState } from './parts/shared/partState';

/** a click that moved more than this many pixels was a camera drag, not a click */
const CLICK_TOLERANCE_PX = 5;

/**
 * One ingredient layer of the food. It:
 *  1. decides how many copies to draw from `unitMode`
 *  2. animates its Y between the assembled and exploded positions (react-spring)
 *  3. handles hover (cursor + tooltip) and click (select)
 *  4. tells its materials whether to glow or fade (PartStateContext)
 */
export function LayerPart({ layer }: { layer: LayerLayout }) {
  const { ingredient, units } = layer;
  const id = ingredient.id;
  const Part = PART_COMPONENTS[ingredient.part] ?? MissingPart;

  const exploded = useAppStore((s) => s.exploded);
  const isSelected = useAppStore((s) => s.selectedId === id);
  const somethingSelected = useAppStore((s) => s.selectedId !== null);
  const isHovered = useAppStore((s) => s.hoveredId === id);
  const lang = useAppStore((s) => s.lang);
  const toggleSelect = useAppStore((s) => s.toggleSelect);
  const setHovered = useAppStore((s) => s.setHovered);
  const reducedMotion = usePrefersReducedMotion();

  const visualState: PartVisualState = isSelected
    ? 'selected'
    : somethingSelected
      ? 'dimmed'
      : isHovered
        ? 'hovered'
        : 'idle';

  /**
   * SPRING ANIMATION
   * We only say WHERE the layer should be; react-spring moves it there over 0.8 s
   * with an ease-out curve (fast start, gentle stop). `immediate` = jump with no
   * animation, for users who prefer reduced motion.
   */
  const { y, scale } = useSpring({
    y: exploded ? layer.explodedY : layer.assembledY,
    scale: isSelected ? 1.04 : 1,
    config: { duration: 800, easing: easings.easeOutCubic },
    immediate: reducedMotion,
  });

  // if this layer disappears while hovered (e.g. quantity set to 0), reset the cursor
  useEffect(
    () => () => {
      document.body.style.cursor = '';
    },
    [],
  );

  const onPointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation(); // only the front-most part reacts, not the ones behind it
    setHovered(id);
    document.body.style.cursor = 'pointer';
  };
  const onPointerOut = () => {
    if (useAppStore.getState().hoveredId === id) setHovered(null);
    document.body.style.cursor = '';
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > CLICK_TOLERANCE_PX) return;
    toggleSelect(id);
  };

  return (
    <PartStateContext.Provider value={visualState}>
      <animated.group
        position-y={y}
        scale={scale}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        onClick={onClick}
      >
        {ingredient.unitMode === 'stack' ? (
          // "stack": one copy per unit, each one `thickness` higher than the previous
          Array.from({ length: units }, (_, i) => (
            <group key={i} position-y={i * ingredient.thickness}>
              <Part height={ingredient.thickness} count={1} scale={1} index={i} />
            </group>
          ))
        ) : (
          <Part height={layer.height} count={units} scale={layer.scale} index={0} />
        )}

        {/* Html = a normal DOM element that follows a 3D position (used as the tooltip) */}
        {isHovered && !isSelected && (
          <Html position={[0, layer.height + 0.3, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
            <div className="whitespace-nowrap rounded-full bg-ink/90 px-3 py-1 text-sm font-medium text-cream shadow-lg">
              {localize(ingredient.name, lang)}
            </div>
          </Html>
        )}
      </animated.group>
    </PartStateContext.Provider>
  );
}
