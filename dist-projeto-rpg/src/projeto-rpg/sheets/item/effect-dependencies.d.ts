import type { TidyItemActivity, TidyItemEffect, TidyItemSheetData } from '../../host-api';
type Kind = 'activities' | 'effects';
export declare function riderOptions(item: TidyItemSheetData, sourceId: string, kind: Kind): {
    id: string;
    name: string;
}[];
export declare function activityRiderReferenced(effects: readonly TidyItemEffect[], id: string): boolean;
export declare function effectRiderReferenced(effects: readonly TidyItemEffect[], id: string): boolean;
export declare function validEffectRiders(item: TidyItemSheetData, entry: TidyItemEffect): boolean;
export declare function activityCreatesCycle(activities: readonly TidyItemActivity[], effects: readonly TidyItemEffect[], entry: TidyItemActivity): boolean;
export {};
