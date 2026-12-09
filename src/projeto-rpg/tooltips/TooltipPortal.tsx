import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

export interface TidyTooltipProps {
  content: ReactNode;
  theme?: 'theme-dark' | 'theme-light';
  delayMs?: number;
  disabled?: boolean;
  children: ReactNode;
}

export function getTooltipPosition(
  trigger: Pick<DOMRect, 'left' | 'top' | 'bottom' | 'width'>,
  tip: Pick<DOMRect, 'width' | 'height'>,
  viewportWidth: number,
  viewportHeight: number,
): { left: number; top: number } {
  const gap = 8;
  const left = Math.max(gap, Math.min(trigger.left + (trigger.width - tip.width) / 2, viewportWidth - tip.width - gap));
  const above = trigger.top - tip.height - gap;
  const below = trigger.bottom + gap;
  const preferred = above >= gap ? above : below;
  return { left, top: Math.max(gap, Math.min(preferred, viewportHeight - tip.height - gap)) };
}

/**
 * Portal-rendered Quadrone tooltip with hover/focus triggers and viewport clamping.
 */
export function TidyTooltip({
  content,
  theme = 'theme-dark',
  delayMs = 220,
  disabled = false,
  children,
}: TidyTooltipProps) {
  const tooltipId = useId();
  const hovered = useRef(false);
  const focused = useRef(false);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number }>({ left: 0, top: 0 });
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const show = useCallback(() => {
    if (disabled) return;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setOpen(true);
    }, delayMs);
  }, [clearTimer, delayMs, disabled]);

  const hide = useCallback(() => {
    clearTimer();
    setOpen(false);
  }, [clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);
  useEffect(() => {
    if (disabled) hide();
  }, [disabled, hide]);

  useLayoutEffect(() => {
    if (!open || disabled) return;
    const trigger = triggerRef.current;
    const tip = tooltipRef.current;
    if (!trigger || !tip) return;
    const reposition = () => {
      const next = getTooltipPosition(trigger.getBoundingClientRect(), tip.getBoundingClientRect(), window.innerWidth, window.innerHeight);
      setCoords((prev) => prev.left === next.left && prev.top === next.top ? prev : next);
    };
    reposition();
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(reposition);
    observer?.observe(trigger);
    observer?.observe(tip);
    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
      observer?.disconnect();
    };
  }, [open, disabled]);

  useEffect(() => {
    if (!open || disabled) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('.floating-context-menu[role="menu"]')) return;
      if (triggerRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        hide();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open, disabled, hide]);

  return (
    <span
      ref={triggerRef}
      style={{ display: 'inline-flex', alignItems: 'center' }}
      aria-describedby={open && !disabled ? tooltipId : undefined}
      onMouseEnter={() => { hovered.current = true; show(); }}
      onMouseLeave={() => { hovered.current = false; if (!focused.current) hide(); }}
      onFocus={() => { focused.current = true; show(); }}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
        focused.current = false;
        if (!hovered.current) hide();
      }}
    >
      {children}
      {open &&
        !disabled &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            className={`tidy5e-sheet tidy-tooltip themed ${theme}`}
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              zIndex: 9998,
              maxWidth: 'min(22rem, calc(100vw - 16px))',
              maxHeight: 'calc(100vh - 16px)',
              overflow: 'hidden',
              padding: '0.55rem 0.75rem',
              borderRadius: '6px',
              pointerEvents: 'none',
              background: theme === 'theme-dark' ? '#1c1e24' : '#f5f1e8',
              border: '1px solid var(--t5e-color-gold, #9f9275)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
              color: theme === 'theme-dark' ? '#e5e7ee' : '#1f2023',
            }}
          >
            {content}
          </div>,
          document.body,
        )}
    </span>
  );
}
