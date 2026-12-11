import { type RefObject } from 'react';
/** A visible modal covers other Tidy windows. Unrelated Host controls keep Escape. */
export declare function selectEscapeWindow<T extends {
    floating: boolean;
}>(entries: readonly T[], targeted: T | undefined, outsideHostControl: boolean): T | undefined;
export declare function useSheetEscape(root: RefObject<HTMLDivElement | null>, floating: boolean, onClose: () => void): void;
