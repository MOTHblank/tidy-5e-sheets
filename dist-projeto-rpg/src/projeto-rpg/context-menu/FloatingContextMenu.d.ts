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
export declare function getContextMenuPosition(x: number, y: number, width: number, height: number, viewportWidth: number, viewportHeight: number): {
    left: number;
    top: number;
};
/**
 * Floating Context Menu portal matching Tidy 5e Quadrone's `.floating-context-menu`.
 */
export declare function TidyContextMenuProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function useTidyContextMenu(): ContextMenuController;
/** Reuse the owning provider when the sheet already has one. */
export declare function TidyContextMenuBoundary({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export {};
