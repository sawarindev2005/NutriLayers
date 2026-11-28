import { createContext, useContext } from 'react';

/**
 * Visual state of one layer. `LayerPart` provides it, and every `FoodMaterial`
 * inside that layer reads it to glow (selected/hovered) or fade (dimmed).
 * Using React context means part components don't need extra props for this.
 */
export type PartVisualState = 'idle' | 'hovered' | 'selected' | 'dimmed';

export const PartStateContext = createContext<PartVisualState>('idle');

export function usePartState() {
  return useContext(PartStateContext);
}

/** Props every 3D part component receives from `LayerPart`. */
export interface PartProps {
  /** height of this piece in scene units (the piece sits on y = 0) */
  height: number;
  /** "count" mode: how many pieces to draw */
  count: number;
  /** "scale" mode: size multiplier (1 = default) */
  scale: number;
  /** index of the copy in "stack" mode (0, 1, 2...) — use it to vary rotation a bit */
  index: number;
}
