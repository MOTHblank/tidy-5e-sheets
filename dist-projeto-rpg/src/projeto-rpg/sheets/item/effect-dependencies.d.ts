import type { TidyItemActivity, TidyItemEffect, TidyItemSheetData } from '../../host-api';
type Kind = 'activities' | 'effects';
export declare function riderOptions(item: TidyItemSheetData, sourceId: string, kind: Kind): {
    id: string;
    name: string;
}[];
export declare function activityRiderReferenced(effects: readonly TidyItemEffect[], id: string): boolean;
export declare function effectRiderReferenced(effects: readonly TidyItemEffect[], id: string): boolean;
/** Distinguish local reference errors from cycles for the editor. External
 * item references are opaque and continue to be checked by the host. */
export declare function effectRiderIssues(item: TidyItemSheetData, entry: TidyItemEffect): {
    invalidKind: boolean;
    unavailable: Record<Kind, string[]>;
    duplicates: Record<Kind, string[]>;
    cycle: boolean;
};
export declare function validEffectRiders(item: TidyItemSheetData, entry: TidyItemEffect): boolean;
export declare function activityCreatesCycle(activities: readonly TidyItemActivity[], effects: readonly TidyItemEffect[], entry: TidyItemActivity): boolean;
export {};
