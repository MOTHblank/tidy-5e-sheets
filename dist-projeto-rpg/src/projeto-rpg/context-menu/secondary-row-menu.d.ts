import type { KeyboardEvent } from 'react';
import type { MenuEvent } from './FloatingContextMenu';
/** Context-menu invocation from a focused descendant, matching its pointer anchor. */
export declare function rowMenuKeyboard(event: KeyboardEvent<HTMLElement>, invoke: (event: MenuEvent) => void): void;
/** Resolve a unique, unchanged row against the latest authorized projection. */
export declare function currentMenuRow<T extends {
    id: string;
}>(rows: readonly T[], expected: T): T | undefined;
