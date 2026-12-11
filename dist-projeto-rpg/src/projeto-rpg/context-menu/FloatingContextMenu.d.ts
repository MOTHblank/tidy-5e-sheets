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
export type MenuEvent = Pick<MouseEvent, 'clientX' | 'clientY' | 'preventDefault' | 'stopPropagation'> & Partial<Pick<MouseEvent, 'detail' | 'target' | 'currentTarget'>>;
interface ContextMenuController {
    openMenu: (event: MenuEvent | ReactMouseEvent, items: readonly ContextMenuItem[], theme?: 'theme-dark' | 'theme-light') => void;
    closeMenu: () => void;
}
export declare function getContextMenuPosition(x: number, y: number, width: number, height: number, viewportWidth: number, viewportHeight: number, viewportLeft?: number, viewportTop?: number): {
    left: number;
    top: number;
};
/** Keyboard-activated buttons often report (0,0); anchor to the invoking element instead. */
export declare function getContextMenuAnchor(event: Pick<MenuEvent, 'clientX' | 'clientY' | 'detail'>, rect?: Pick<DOMRect, 'left' | 'bottom'>): {
    x: number;
    y: number;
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
