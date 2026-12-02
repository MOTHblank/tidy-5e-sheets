import { type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
export interface ContextMenuItem {
    id: string;
    label: string;
    icon?: string;
    group?: string;
    danger?: boolean;
    disabled?: boolean;
    visible?: boolean;
    onSelect: () => void;
}
interface ContextMenuController {
    openMenu: (event: Pick<MouseEvent, 'clientX' | 'clientY' | 'preventDefault' | 'stopPropagation'> | ReactMouseEvent, items: readonly ContextMenuItem[], theme?: 'theme-dark' | 'theme-light') => void;
    closeMenu: () => void;
}
/**
 * Floating Context Menu portal matching Tidy 5e Quadrone's `.floating-context-menu`.
 */
export declare function TidyContextMenuProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function useTidyContextMenu(): ContextMenuController;
export {};
