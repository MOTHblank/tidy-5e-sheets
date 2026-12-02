import {
  type ReactNode,
  useCallback,
  useEffect,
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
      setOpen(true);
    }, delayMs);
  }, [clearTimer, delayMs, disabled]);

  const hide = useCallback(() => {
    clearTimer();
    setOpen(false);
  }, [clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !tooltipRef.current) return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tipRect = tooltipRef.current.getBoundingClientRect();
    const left = Math.max(
      8,
      Math.min(
        triggerRect.left + triggerRect.width / 2 - tipRect.width / 2,
        window.innerWidth - tipRect.width - 8,
      ),
    );
    const spaceAbove = triggerRect.top - tipRect.height - 8;
    const top = spaceAbove >= 8 ? spaceAbove : triggerRect.bottom + 8;
    setCoords({ left, top });
  }, [open, content]);

  return (
    <span
      ref={triggerRef}
      style={{ display: 'inline-flex', alignItems: 'center' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {open &&
        !disabled &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tooltipRef}
            role="tooltip"
            className={`tidy5e-sheet tidy-tooltip themed ${theme}`}
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              zIndex: 9998,
              maxWidth: '22rem',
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
