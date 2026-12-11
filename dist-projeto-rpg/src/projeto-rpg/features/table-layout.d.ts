export type TableDomain = 'attack' | 'inventory' | 'spell' | 'feature' | 'container';
export interface LayoutList {
    order: string[];
    hidden: string[];
}
export interface TableLayout {
    sections: LayoutList;
    columns: Partial<Record<TableDomain, LayoutList>>;
    actions: Partial<Record<TableDomain, LayoutList>>;
}
export interface LayoutEntry {
    key: string;
    label: string;
}
export declare const emptyList: () => LayoutList;
export declare const emptyTableLayout: () => TableLayout;
export declare function parseTableLayout(value: unknown): TableLayout;
export declare function useTableLayout(documentId: string, tab: string): readonly [TableLayout, (transform: (value: TableLayout) => TableLayout) => void];
export declare function orderedEntries<T extends {
    key: string;
}>(entries: readonly T[], list: LayoutList | undefined, includeHidden?: boolean): T[];
export declare function actionPartition(keys: readonly string[], list: LayoutList | undefined): string[];
export declare function sectionDomain(key: string): TableDomain;
export declare const DOMAIN_LABELS: Record<TableDomain, string>;
export declare const COLUMN_OPTIONS: Record<TableDomain, LayoutEntry[]>;
export declare const ACTION_LABELS: Record<string, string>;
/** Keep unavailable layout preferences when reordering the currently supplied rows. */
export declare function mergeLayoutOrder(visibleOrder: readonly string[], previousOrder: readonly string[]): string[];
