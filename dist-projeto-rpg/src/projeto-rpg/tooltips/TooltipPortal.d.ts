import { type ReactNode } from 'react';
export interface TidyTooltipProps {
    content: ReactNode;
    theme?: 'theme-dark' | 'theme-light';
    delayMs?: number;
    disabled?: boolean;
    children: ReactNode;
}
export declare function getTooltipPosition(trigger: Pick<DOMRect, 'left' | 'top' | 'bottom' | 'width'>, tip: Pick<DOMRect, 'width' | 'height'>, viewportWidth: number, viewportHeight: number): {
    left: number;
    top: number;
};
/**
 * Portal-rendered Quadrone tooltip with hover/focus triggers and viewport clamping.
 */
export declare function TidyTooltip({ content, theme, delayMs, disabled, children, }: TidyTooltipProps): import("react").JSX.Element;
