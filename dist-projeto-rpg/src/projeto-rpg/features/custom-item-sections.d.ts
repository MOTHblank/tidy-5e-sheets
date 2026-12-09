import type { TableDomain } from './table-layout';
export interface ItemSection<T> {
    key: string;
    title: string;
    rows: T[];
}
export declare function assignedSection(assignments: Readonly<Record<string, string>>, id: string): string | undefined;
/** Upstream custom section flags redirect presentation, never the source document.
 * Keep domains separate because their column and action registries differ. */
export declare function applyCustomSections<T>(sections: readonly ItemSection<T>[], domain: TableDomain, assignments: Readonly<Record<string, string>>, id: (row: T) => string): ItemSection<T>[];
