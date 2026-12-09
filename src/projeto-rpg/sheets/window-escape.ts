import { useEffect, useRef, type RefObject } from 'react';

interface SheetRegistration {
  root: HTMLElement;
  floating: boolean;
  close: () => void;
}

const windows: SheetRegistration[] = [];

function activate(entry: SheetRegistration): void {
  const index = windows.indexOf(entry);
  if (index >= 0) windows.splice(index, 1);
  windows.push(entry);
}

/** Focused/targeted sheets win; otherwise only a modal may consume Escape. */
export function selectEscapeWindow<T extends { floating: boolean }>(
  entries: readonly T[],
  targeted: T | undefined,
  outsideHostControl: boolean,
): T | undefined {
  if (targeted) return targeted;
  if (!outsideHostControl) return undefined;
  return [...entries].reverse().find((entry) => !entry.floating);
}

function onEscape(event: KeyboardEvent): void {
  if (event.key !== 'Escape' || event.defaultPrevented || event.repeat || event.isComposing) return;
  const connected = windows.filter((entry) => entry.root.isConnected);
  const target = event.target;
  const element = target instanceof Element ? target : null;
  const nearest = element?.closest('[data-tidy-window]');
  const targeted = connected.find((entry) => entry.root === nearest);
  const outsideHostControl = !element || element === document.body || element === document.documentElement;
  const chosen = selectEscapeWindow(connected, targeted, outsideHostControl);
  if (!chosen) return;
  event.preventDefault();
  chosen.close();
}

export function useSheetEscape(
  root: RefObject<HTMLDivElement | null>,
  floating: boolean,
  onClose: () => void,
): void {
  const callback = useRef(onClose);
  useEffect(() => { callback.current = onClose; }, [onClose]);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const entry: SheetRegistration = { root: element, floating, close: () => callback.current() };
    const onActivate = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('[data-tidy-window]') === element) activate(entry);
    };
    if (windows.length === 0) window.addEventListener('keydown', onEscape);
    windows.push(entry);
    element.addEventListener('pointerdown', onActivate);
    element.addEventListener('focusin', onActivate);
    return () => {
      element.removeEventListener('pointerdown', onActivate);
      element.removeEventListener('focusin', onActivate);
      const index = windows.indexOf(entry);
      if (index >= 0) windows.splice(index, 1);
      if (windows.length === 0) window.removeEventListener('keydown', onEscape);
    };
  }, [root, floating]);
}
