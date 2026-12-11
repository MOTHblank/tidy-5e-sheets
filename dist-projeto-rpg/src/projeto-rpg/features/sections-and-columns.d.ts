import { type PersistenceScope } from '../persistence-scope';
export interface ColumnSpec {
    key: string;
    label: string;
    widthPx: number;
    /** Higher priority columns remain visible longer as the sheet narrows. */
    priority: number;
    required?: boolean;
}
/**
 * Resolves which table columns remain visible for a given container width,
 * preserving primary label space and hiding lowest-priority columns first
 * (matching Tidy 5e Quadrone's responsive column loadout algorithm).
 */
export declare function resolveVisibleColumns(columns: readonly ColumnSpec[], containerWidthPx: number, minPrimaryWidthPx?: number): ColumnSpec[];
/** Never publish a previous document's state under the current key. */
export declare function useDocumentState<T>(key: string, load: (key: string) => T): readonly [T, (transform: (value: T) => T) => void];
export interface CustomSectionMap {
    assignments: Record<string, string>;
    sectionOrder: string[];
}
export declare function loadCustomSections(docId: string, scope?: PersistenceScope): CustomSectionMap;
export declare function saveCustomSections(docId: string, data: CustomSectionMap, scope?: PersistenceScope): void;
export declare function useCustomSections(docId: string): {
    scopeKey: string;
    assignments: Record<string, string>;
    sectionOrder: string[];
    assignSection: (entryId: string, sectionName: string | null) => void;
    assignIfCurrent: (entryId: string, previous: string | undefined, sectionName: string | null) => void;
    setSectionOrder: (order: string[]) => void;
    renameSection: (key: string, name: string | null) => void;
};
export interface SheetPin {
    id: string;
    kind: 'attack' | 'item' | 'spell' | 'feature' | 'custom';
    label: string;
    subtitle?: string;
    badge?: string;
}
export declare function loadSheetPins(docId: string, scope?: PersistenceScope): SheetPin[];
export declare function useSheetPins(docId: string): {
    pins: SheetPin[];
    togglePin: (pin: SheetPin) => void;
    reorderPins: (order: SheetPin[]) => void;
    isPinned: (id: string) => boolean;
};
export declare function useExpansionTracker(scopeKey: string): {
    isExpanded: (key: string, defaultOpen?: boolean) => boolean;
    toggle: (key: string, defaultOpen?: boolean) => void;
    expandAll: (keys: readonly string[]) => void;
    collapseAll: (keys: readonly string[]) => void;
};
