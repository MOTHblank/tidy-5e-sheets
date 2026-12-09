import { type RefObject } from 'react';
/** Focused/targeted sheets win; otherwise only a modal may consume Escape. */
export declare function selectEscapeWindow<T extends {
    floating: boolean;
}>(entries: readonly T[], targeted: T | undefined, outsideHostControl: boolean): T | undefined;
export declare function useSheetEscape(root: RefObject<HTMLDivElement | null>, floating: boolean, onClose: () => void): void;
