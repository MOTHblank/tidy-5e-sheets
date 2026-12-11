import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { type TidyTooltipProps } from './TooltipPortal';
interface Props {
    enabled: boolean;
    theme: TidyTooltipProps['theme'];
    name: string;
    text?: string;
    buttonProps: Pick<ComponentPropsWithoutRef<'button'>, 'type' | 'title' | 'className' | 'onClick' | 'aria-label'>;
    children: ReactNode;
}
/** Standalone reference content is text from the current Host projection, not a Foundry UUID. */
export declare function FavoriteReference({ enabled, theme, name, text, buttonProps, children }: Props): import("react").JSX.Element;
export {};
