import { type HTMLAttributes, type ReactNode } from 'react';
type TooltipTriggerProps = Pick<HTMLAttributes<HTMLElement>, 'aria-describedby' | 'onMouseEnter' | 'onMouseLeave' | 'onFocus' | 'onBlur'> & {
    ref: (element: HTMLElement | null) => void;
};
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
type TooltipProps = (TidyTooltipProps & {
    renderTrigger?: never;
}) | (Omit<TidyTooltipProps, 'children'> & {
    children?: never;
    /** Attach all trigger props to a single existing DOM element. */
    renderTrigger: (props: TooltipTriggerProps) => ReactNode;
});
export declare function getTooltipPosition(trigger: Pick<DOMRect, 'left' | 'top' | 'bottom' | 'width'>, tip: Pick<DOMRect, 'width' | 'height'>, viewportWidth: number, viewportHeight: number, viewportLeft?: number, viewportTop?: number, direction?: 'RIGHT'): {
    left: number;
    top: number;
};
/**
 * Portal-rendered Quadrone tooltip with hover/focus triggers and viewport clamping.
 */
export declare function TidyTooltip({ content, theme, delayMs, disabled, accessibleDescription, focusable, onAnchorChange, children, renderTrigger, }: TooltipProps): import("react").JSX.Element;
export {};
