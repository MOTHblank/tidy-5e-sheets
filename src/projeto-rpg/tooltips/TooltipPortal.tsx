import {
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { useTabPanelActive } from '../components/TidyPersistentTab';
import { createTooltipOwnership, isTooltipAnchorUsable } from './tooltip-lifecycle';

const ownership = createTooltipOwnership();

type TooltipTriggerProps = Pick<HTMLAttributes<HTMLElement>,
  'aria-describedby' | 'onMouseEnter' | 'onMouseLeave' | 'onFocus' | 'onBlur'
> & { ref: (element: HTMLElement | null) => void };

export interface TidyTooltipProps {
  content: ReactNode;
  theme?: 'theme-dark' | 'theme-light';
  delayMs?: number;
  disabled?: boolean;
  children: ReactNode;
}

type TooltipProps =
  | (TidyTooltipProps & { renderTrigger?: never })
  | (Omit<TidyTooltipProps, 'children'> & {
    children?: never;
    /** Attach all trigger props to a single existing DOM element. */
    renderTrigger: (props: TooltipTriggerProps) => ReactNode;
  });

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
  renderTrigger,
}: TooltipProps) {
  const active = useTabPanelActive();
  const tooltipId = useId();
  const hovered = useRef(false);
  const focused = useRef(false);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ left: number; top: number }>({ left: 0, top: 0 });
  const triggerRef = useRef<HTMLElement | null>(null);
  const setTriggerRef = useCallback((element: HTMLElement | null) => {
    triggerRef.current = element;
  }, []);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const cancellationRef = useRef<(() => void) | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hide: () => void = useCallback(() => {
    clearTimer();
    cancellationRef.current?.();
    cancellationRef.current = null;
    ownership.release(hide);
    hovered.current = false;
    focused.current = false;
    setOpen(false);
  }, [clearTimer]);

  const show = useCallback(() => {
    if (!active || disabled || !isTooltipAnchorUsable(triggerRef.current)) return;
    if (ownership.owns(hide)) return;
    ownership.claim(hide);
    const onVisibility = () => { if (document.hidden) hide(); };
    window.addEventListener('blur', hide);
    document.addEventListener('visibilitychange', onVisibility);
    cancellationRef.current = () => {
      window.removeEventListener('blur', hide);
      document.removeEventListener('visibilitychange', onVisibility);
    };
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (!ownership.owns(hide)) return;
      if (!isTooltipAnchorUsable(triggerRef.current) || document.hidden) {
        hide();
        return;
      }
      setOpen(true);
    }, delayMs);
  }, [active, disabled, delayMs, hide]);

  // Activity disconnects layout effects when a retained tab is hidden.
  // Invalidate both pending timers and retained open state before reactivation.
  useLayoutEffect(() => {
    if (!active || disabled) hide();
    return hide;
  }, [active, disabled, hide]);

  useLayoutEffect(() => {
    if (!active || !open || disabled) return;
    const trigger = triggerRef.current;
    const tip = tooltipRef.current;
    if (!trigger || !tip) return;
    const reposition = () => {
      if (!ownership.owns(hide) || !isTooltipAnchorUsable(trigger)) { hide(); return; }
      const next = getTooltipPosition(trigger.getBoundingClientRect(), tip.getBoundingClientRect(), window.innerWidth, window.innerHeight);
      setCoords((prev) => prev.left === next.left && prev.top === next.top ? prev : next);
    };
    reposition();
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(reposition);
    observer?.observe(trigger);
    observer?.observe(tip);
    const mutations = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(reposition);
    for (let node: HTMLElement | null = trigger; node; node = node.parentElement) {
      mutations?.observe(node, { childList: true, attributes: true, attributeFilter: ['hidden', 'inert', 'aria-hidden', 'style', 'class'] });
    }
    return () => {
      mutations?.disconnect();
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
      observer?.disconnect();
    };
  }, [active, open, disabled, hide]);

  useEffect(() => {
    if (!active || !open || disabled) return;
    const onKey = (event: KeyboardEvent) => {
      if (!ownership.owns(hide) || event.isComposing || event.key !== 'Escape' || event.defaultPrevented || document.querySelector('.floating-context-menu[role="menu"]')) return;
      if (triggerRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        hide();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [active, open, disabled, hide]);

  const triggerProps: TooltipTriggerProps = {
    ref: setTriggerRef,
    'aria-describedby': active && open && !disabled ? tooltipId : undefined,
    onMouseEnter: () => { hovered.current = true; show(); },
    onMouseLeave: () => { hovered.current = false; if (!focused.current) hide(); },
    onFocus: () => { focused.current = true; show(); },
    onBlur: (event) => {
      if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
      focused.current = false;
      if (!hovered.current) hide();
    },
  };

  const portal = active && open &&
    !disabled &&
    typeof document !== 'undefined' &&
    createPortal(
      <div
        ref={tooltipRef}
        id={tooltipId}
        role="tooltip"
        className={`tidy5e-sheet application quadrone tooltip tidy-tooltip themed ${theme}`}
        style={{
          position: 'fixed',
          left: `${coords.left}px`,
          top: `${coords.top}px`,
          zIndex: 9998,
          maxWidth: 'min(22rem, calc(100vw - 16px))',
          maxHeight: 'calc(100vh - 16px)',
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {content}
      </div>,
      document.body,
    );

  if (renderTrigger) return <>{renderTrigger(triggerProps)}{portal}</>;
  return <span {...triggerProps} style={{ display: 'inline-flex', alignItems: 'center' }}>{children}{portal}</span>;
}
