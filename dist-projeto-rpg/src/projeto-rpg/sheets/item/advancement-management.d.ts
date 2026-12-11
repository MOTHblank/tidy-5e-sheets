import type { TidyItemAdvancement, TidyItemSubtype } from '../../host-api';
export interface AdvancementSection {
    key: string;
    level: number | undefined;
    label: string;
    rows: TidyItemAdvancement[];
}
/** Mirror upstream sections by level, without interpreting grants or applied
 * state. Keep the host's order within each level and unknown levels visible. */
export declare function advancementSections(entries: readonly TidyItemAdvancement[]): AdvancementSection[];
/** Merge the draft into the latest host snapshot; refuse ambiguous identities. */
export declare function saveAdvancement(entries: readonly TidyItemAdvancement[], expected: TidyItemAdvancement | undefined, next: TidyItemAdvancement, subtype: TidyItemSubtype, unlocked: boolean): TidyItemAdvancement[] | undefined;
export declare function changeAdvancement(entries: readonly TidyItemAdvancement[], expected: TidyItemAdvancement, operation: 'duplicate' | 'delete', unlocked: boolean, newId?: string): TidyItemAdvancement[] | undefined;
