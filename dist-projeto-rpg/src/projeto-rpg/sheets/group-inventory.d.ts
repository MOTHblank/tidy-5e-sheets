import type { TidyContainerItem, TidyGroupMember } from '../host-api';
/** Group weapon/default inventory partition and native widths at f4e01c7.
 * Unsupported optional columns are omitted rather than populated with defaults. */
export declare function groupInventoryColumns(kind: string, rows: readonly TidyContainerItem[]): {
    key: string;
    label: string;
    widthRems: number;
    priority: number;
}[];
export declare function groupInventoryCellValue(item: TidyContainerItem, key: string): string;
/** Do not infer death, currency value, or load from unavailable/hidden data. */
export declare function groupInventoryMemberSummary(member: TidyGroupMember): {
    wealth?: {
        value: number;
        denomination: string;
    };
    load?: {
        value: number;
        max: number;
        units?: string;
    };
    dead?: boolean;
} | undefined;
/** Use stable stock identity across sorting/filtering; duplicates are never expandable. */
export declare function groupInventoryExpansionKey(item: TidyContainerItem, groupId: string, items: readonly TidyContainerItem[]): string | undefined;
