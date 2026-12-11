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
import { registerEscapeLayer } from '../overlays/escape-router';
import { constrainOverlay, overlayAnchorVisible, overlayViewport, watchOverlayViewport, OVERLAY_GAP } from '../overlays/overlay-viewport';
import { resolveOverlayTheme, watchOverlayTheme } from '../overlays/overlay-theme';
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
  /** Plain text available to assistive technology before the visual delay. */
  accessibleDescription?: string;
  /** Opt in only when the default wrapper contains no focusable controls. */
  focusable?: boolean;
  /** Keep a caller-owned DOM ref synchronized with the actual trigger. */
  onAnchorChange?: (element: HTMLElement | null) => void;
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
  viewportLeft = 0,
  viewportTop = 0,
  direction?: 'RIGHT',
): { left: number; top: number } {
  const gap = OVERLAY_GAP;
  const left = Math.max(viewportLeft + gap, Math.min(trigger.left + (trigger.width - tip.width) / 2, viewportLeft + viewportWidth - tip.width - gap));
  if (direction === 'RIGHT') {
    const right = trigger.left + trigger.width + gap;
    const before = trigger.left - tip.width - gap;
    const side = right + tip.width <= viewportLeft + viewportWidth - gap ? right : before;
    if (side >= viewportLeft + gap) {
      return { left: side, top: Math.max(viewportTop + gap, Math.min((trigger.top + trigger.bottom - tip.height) / 2, viewportTop + viewportHeight - tip.height - gap)) };
    }
  }
  const above = trigger.top - tip.height - gap;
  const below = trigger.bottom + gap;
  const preferred = above >= viewportTop + gap ? above : below;
  return { left, top: Math.max(viewportTop + gap, Math.min(preferred, viewportTop + viewportHeight - tip.height - gap)) };
}

/**
 * Portal-rendered Quadrone tooltip with hover/focus triggers and viewport clamping.
 */
export function TidyTooltip({
  content,
  theme,
  delayMs = 220,
  disabled = false,
  accessibleDescription,
  focusable = false,
  onAnchorChange,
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
    onAnchorChange?.(element);
  }, [onAnchorChange]);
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
    const view = trigger?.ownerDocument.defaultView;
    if (!trigger || !tip || !view) return;
    const releaseTheme = watchOverlayTheme(trigger, tip, theme);
    let listening = true;
    const reposition = () => {
      if (!listening) return;
      if (!ownership.owns(hide) || !isTooltipAnchorUsable(trigger)) { hide(); return; }
      const bounds = overlayViewport(view);
      const rect = trigger.getBoundingClientRect();
      if (!overlayAnchorVisible(rect, bounds)) { hide(); return; }
      constrainOverlay(tip, bounds, '22rem');
      const next = getTooltipPosition(rect, tip.getBoundingClientRect(), bounds.width, bounds.height, bounds.left, bounds.top,
        trigger.closest('[data-tooltip-direction]')?.getAttribute('data-tooltip-direction') === 'RIGHT' ? 'RIGHT' : undefined);
      setCoords((prev) => prev.left === next.left && prev.top === next.top ? prev : next);
    };
    reposition();
    const releaseViewport = watchOverlayViewport(view, reposition);
    view.addEventListener('scroll', reposition, true);
    const intersection = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver(entries => {
      const entry = [...entries].reverse().find(candidate => candidate.target === trigger);
      if (listening && entry && (!entry.isIntersecting || entry.intersectionRect.width <= 0 || entry.intersectionRect.height <= 0)) hide();
    });
    intersection?.observe(trigger);
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(reposition);
    observer?.observe(trigger);
    observer?.observe(tip);
    const mutations = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(reposition);
    for (let node: HTMLElement | null = trigger; node; node = node.parentElement) {
      mutations?.observe(node, { childList: true, attributes: true, attributeFilter: ['hidden', 'inert', 'aria-hidden', 'style', 'class', 'open'] });
    }
    return () => {
      listening = false;
      mutations?.disconnect();
      view.removeEventListener('scroll', reposition, true);
      intersection?.disconnect();
      observer?.disconnect();
      releaseViewport();
      releaseTheme();
    };
  }, [active, open, disabled, hide, theme]);

  useEffect(() => {
    if (!active || !open || disabled) return;
    const anchor = triggerRef.current;
    const view = anchor?.ownerDocument.defaultView;
    if (!anchor || !view) return;
    return registerEscapeLayer(view, 'tooltip', () =>
      ownership.owns(hide) && isTooltipAnchorUsable(anchor) && anchor.contains(anchor.ownerDocument.activeElement)
        ? hide
        : undefined,
    );
  }, [active, open, disabled, hide]);

  const description = active && !disabled ? accessibleDescription?.trim() : undefined;
  const descriptionId = description ? tooltipId + '-description' : undefined;
  const accessibleText = descriptionId && <span id={descriptionId} hidden>{description}</span>;

  const triggerProps: TooltipTriggerProps = {
    ref: setTriggerRef,
    'aria-describedby': descriptionId ?? (active && open && !disabled ? tooltipId : undefined),
    onMouseEnter: () => { hovered.current = true; show(); },
    onMouseLeave: () => { hovered.current = false; if (!focused.current) hide(); },
    onFocus: () => { focused.current = true; show(); },
    onBlur: (event) => {
      if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
      focused.current = false;
      if (!hovered.current) hide();
    },
  };

  const portalDocument = triggerRef.current?.ownerDocument;
  const portalTarget = triggerRef.current?.closest('dialog[open]') ?? portalDocument?.body;
  const portal = active && open &&
    !disabled &&
    portalTarget &&
    createPortal(
      <div
        ref={tooltipRef}
        id={tooltipId}
        role="tooltip"
        className={`tidy5e-sheet application quadrone tooltip tidy-tooltip themed ${resolveOverlayTheme(triggerRef.current, theme)}`}
        style={{
          position: 'fixed',
          left: `${coords.left}px`,
          top: `${coords.top}px`,
          zIndex: 9998,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {content}
      </div>,
      portalTarget,
    );

  if (renderTrigger) return <>{renderTrigger(triggerProps)}{accessibleText}{portal}</>;
  return <span {...triggerProps} tabIndex={focusable && active && !disabled ? 0 : undefined}
    style={{ display: 'inline-flex', alignItems: 'center' }}>{children}{accessibleText}{portal}</span>;
}
