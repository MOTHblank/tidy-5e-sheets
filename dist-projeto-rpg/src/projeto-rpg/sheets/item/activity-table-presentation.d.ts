import type { TidyItemActivity, TidyItemEffect } from '../../host-api';
/** Local theme-tinted icon fallbacks; the host does not project native activity images. */
export declare function activityIcon(type: string): string;
/** Read-only direct declarations; never apply effects or infer target eligibility. */
export declare function activityEffectRows(entry: TidyItemActivity, effects: readonly TidyItemEffect[]): {
    key: string;
    name: string;
    unavailable: boolean;
    disabled: boolean;
    levels: string | undefined;
}[];
