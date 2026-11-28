import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Shared behaviour for small pop-up menus (food select, settings):
 *  - click / tap outside → close
 *  - Esc → close and put keyboard focus back on the button that opened it
 * Put `wrapperRef` on an element that contains BOTH the button and the menu.
 */
export function usePopover<TTrigger extends HTMLElement = HTMLButtonElement>() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<TTrigger>(null);

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) close(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation(); // don't also trigger the global "Esc = clear selection" shortcut
        close();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, close]);

  return { open, setOpen, close, wrapperRef, triggerRef };
}
