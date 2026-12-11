import type { TidyItemEffect, TidyItemSheetData } from '../../host-api';
/** Declaration categories only. Actual temporary/passive/suppressed states
 * require the host's runtime effect context and are not inferred here. */
export declare function itemEffectSections(entries: readonly TidyItemEffect[]): {
    key: string;
    label: string;
    rows: TidyItemEffect[];
}[];
/** Show references, not duplicated effect documents. Ambiguous or missing
 * targets stay visible and no traversal of imported cyclic graphs is needed. */
export declare function itemEffectRiderRows(item: TidyItemSheetData, entry: TidyItemEffect): {
    key: string;
    kind: "items" | "effects" | "activities";
    id: string;
    name: string;
    unavailable: boolean;
}[];
export declare function itemEffectTags(entry: TidyItemEffect): string[];
