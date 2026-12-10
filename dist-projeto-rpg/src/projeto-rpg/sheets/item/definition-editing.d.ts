import type { TidyItemActivity, TidyItemAdvancement, TidyItemSubtype } from '../../host-api';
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
/** Configurable types from DND5E.activityTypes (dnd5e@1e7d2d8).
 * Foundry's facility order is explicitly non-configurable; the standalone
 * host has no general executable activity-document creation API. */
export declare const ACTIVITY_TYPE_CHOICES: readonly [{
    readonly value: "attack";
    readonly label: "Ataque";
}, {
    readonly value: "cast";
    readonly label: "Conjurar magia";
}, {
    readonly value: "check";
    readonly label: "Teste de atributo";
}, {
    readonly value: "damage";
    readonly label: "Dano";
}, {
    readonly value: "enchant";
    readonly label: "Encantar";
}, {
    readonly value: "forward";
    readonly label: "Encaminhar atividade";
}, {
    readonly value: "heal";
    readonly label: "Cura";
}, {
    readonly value: "save";
    readonly label: "Salvaguarda";
}, {
    readonly value: "summon";
    readonly label: "Invocar";
}, {
    readonly value: "teleport";
    readonly label: "Teletransportar";
}, {
    readonly value: "transform";
    readonly label: "Transformar";
}, {
    readonly value: "utility";
    readonly label: "Utilidade";
}];
export declare function activityTypeLabel(type: string): string;
export declare function activityFieldVisibility(draft: ActivityDraft): {
    damage: boolean;
    save: boolean;
    damageLabel: string;
};
export declare function activityDraft(entry?: TidyItemActivity): ActivityDraft;
interface AdvancementTypeChoice {
    value: string;
    label: string;
    subtypes: readonly TidyItemSubtype[];
    summaryLabel: string;
}
export declare const ADVANCEMENT_TYPE_CHOICES: readonly AdvancementTypeChoice[];
export declare function advancementTypeChoices(subtype: TidyItemSubtype): readonly AdvancementTypeChoice[];
export declare function advancementTypeLabel(type: string): string;
export declare function advancementSummaryLabel(type: string): string;
export declare function advancementDraft(entry?: TidyItemAdvancement): AdvancementDraft;
export declare function parseActivity(id: string, draft: ActivityDraft, before?: TidyItemActivity): TidyItemActivity | undefined;
export declare function parseAdvancement(id: string, draft: AdvancementDraft, before: TidyItemAdvancement | undefined, subtype: TidyItemSubtype): TidyItemAdvancement | undefined;
/** Apply only to the entry that was opened, preserving other concurrent edits. */
export declare function replaceEntry<T extends {
    id: string;
}>(entries: readonly T[], before: T | undefined, next: T): T[] | undefined;
export {};
