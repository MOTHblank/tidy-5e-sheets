import type { TidyItemActivity, TidyItemAdvancement } from '../../host-api';
export type ActivityDraft = {
    name: string;
    type: string;
    activation: string;
    damage: string;
    save: string;
    description: string;
};
export type AdvancementDraft = {
    title: string;
    type: string;
    level: string;
    summary: string;
};
export declare function activityDraft(entry?: TidyItemActivity): ActivityDraft;
export declare function advancementDraft(entry?: TidyItemAdvancement): AdvancementDraft;
export declare function parseActivity(id: string, draft: ActivityDraft): TidyItemActivity | undefined;
export declare function parseAdvancement(id: string, draft: AdvancementDraft): TidyItemAdvancement | undefined;
/** Apply only to the entry that was opened, preserving other concurrent edits. */
export declare function replaceEntry<T extends {
    id: string;
}>(entries: readonly T[], before: T | undefined, next: T): T[] | undefined;
