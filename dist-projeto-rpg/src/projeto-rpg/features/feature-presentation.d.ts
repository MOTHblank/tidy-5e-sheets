import type { ProjetoRpgDerivedSheet, TidyProgressionSource } from '../host-api';
export declare const FEATURE_CATEGORIES: readonly [{
    readonly key: "class";
    readonly label: "Classes";
}, {
    readonly key: "subclass";
    readonly label: "Subclasses";
}, {
    readonly key: "species";
    readonly label: "Espécie";
}, {
    readonly key: "background";
    readonly label: "Antecedente";
}, {
    readonly key: "feat";
    readonly label: "Talentos";
}, {
    readonly key: "other";
    readonly label: "Outras origens";
}];
export type FeatureCategory = typeof FEATURE_CATEGORIES[number]['key'];
type Source = {
    id: string;
    name: string;
    kind?: string;
};
type Identity = Pick<ProjetoRpgDerivedSheet, 'classes' | 'speciesId' | 'backgroundId'>;
/** Prefer the native source kind. Older bridges may omit it; only unique
 * matching progression identities are safe fallbacks. */
export declare function featureCategory(source: Source, sheet: Identity): FeatureCategory;
export declare function progressionForFeatureSection(section: {
    key: string;
    rows: readonly {
        source: Source;
    }[];
}, sources?: readonly TidyProgressionSource[]): {
    kind: import("../host-api").ProgressionSourceKind;
    id: string;
} | undefined;
export interface ActivityRow {
    id: string;
    name: string;
    source: Source;
    activation?: string;
    resource?: string;
    balance?: string;
    costLabel?: string;
    originFeatureId?: string;
    manual: boolean;
    duringShortRest: boolean;
}
/** Read only the host's explicit activity/resource IDs. A shared pool is not
 * an activity-specific use count; display the raw balance and cost separately. */
export declare function featureActivityRows(uses: readonly unknown[] | undefined, resources: readonly unknown[] | undefined, spent: Readonly<Partial<Record<string, number>>>): ActivityRow[];
/** A same-named activity or a shared resource does not establish ownership. */
export declare function activitiesForFeature(activities: readonly ActivityRow[], source: Source, featureId: string): ActivityRow[];
export declare function mayOpenFeatureActivity(activity: ActivityRow, shortRest: boolean): boolean;
export {};
