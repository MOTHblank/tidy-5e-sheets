import type { GlobalCustomSectionSetting } from '../settings/types';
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
/** Rename all local assignments in the custom section's domain, including filtered-out rows. */
export declare function renameCustomSection(assignments: Readonly<Record<string, string>>, sectionKey: string, name: string | null): Record<string, string>;
export declare function knownGlobalSectionNames(settings: readonly GlobalCustomSectionSetting[]): string[];
export declare function globalEmptySectionNames(settings: readonly GlobalCustomSectionSetting[], sheetType: string, tab: string): string[];
/** Seed empty presentation sections only after normal row filtering. Never invent items. */
export declare function appendGlobalSections<T>(sections: readonly ItemSection<T>[], domain: TableDomain, names: readonly string[], enabled: boolean): ItemSection<T>[];
