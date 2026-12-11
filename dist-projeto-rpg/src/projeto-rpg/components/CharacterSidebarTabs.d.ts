import type { TidySidebarTabId } from '../types';
export declare const SIDEBAR_TABS: ReadonlyArray<{
    id: TidySidebarTabId;
    title: string;
    iconClass: string;
}>;
export declare function normalizeSidebarTabs(value: unknown): TidySidebarTabId[];
/** Preserve the selected sidebar tab across sheet reopenings. Configured tabs
 * are per actor and viewer; no unsupported Foundry document flags are written. */
export declare function useCharacterSidebarTabs(characterId: string): {
    tabs: {
        id: TidySidebarTabId;
        title: string;
        iconClass: string;
    }[];
    ids: TidySidebarTabId[];
    selectedTabId: TidySidebarTabId;
    select: (id: string) => void;
    configure: (next: readonly TidySidebarTabId[]) => void;
};
/** Foundry's sidebar tab settings action mapped onto the existing local
 * settings store. The dialog edits an ordered draft, not actor rules data. */
export declare function CharacterSidebarConfiguration({ ids, onSave, visible }: {
    ids: readonly TidySidebarTabId[];
    onSave: (ids: readonly TidySidebarTabId[]) => void;
    visible?: boolean;
}): import("react").JSX.Element;
