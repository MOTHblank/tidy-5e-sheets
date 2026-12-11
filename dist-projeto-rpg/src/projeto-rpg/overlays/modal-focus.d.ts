import { type RefObject } from 'react';
export declare function isModalFocusTarget(element: Element | null | undefined): element is HTMLElement;
export declare function tabBoundaryTarget<T>(stops: readonly T[], active: T | null, frame: T, backward: boolean): T | undefined;
export declare function canRestoreModalFocus(current: Element | null, body: HTMLElement, closing: HTMLElement, opener: HTMLElement, top?: HTMLElement): boolean;
/** Apply only to standalone modals; floating windows remain Host-managed. */
export declare function useModalFocus(root: RefObject<HTMLDivElement | null>, enabled: boolean): void;
