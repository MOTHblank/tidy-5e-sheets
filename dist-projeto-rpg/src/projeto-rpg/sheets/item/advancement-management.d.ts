import type { TidyItemAdvancement } from '../../host-api';
export interface AdvancementSection {
    key: string;
    level: number | undefined;
    label: string;
    rows: TidyItemAdvancement[];
}
/** Mirror upstream sections by level, without interpreting grants or applied
 * state. Keep the host's order within each level and unknown levels visible. */
export declare function advancementSections(entries: readonly TidyItemAdvancement[]): AdvancementSection[];
export declare function changeAdvancement(entries: readonly TidyItemAdvancement[], expected: TidyItemAdvancement, operation: 'duplicate' | 'delete', unlocked: boolean, newId?: string): TidyItemAdvancement[] | undefined;
