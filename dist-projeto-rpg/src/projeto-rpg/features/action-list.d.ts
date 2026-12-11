import type { CharacterSheetView, InventoryLine, TidySpellPresentation } from '../host-api';
import type { SpellbookSection } from '../spellbook';
declare const ACTIVATIONS: readonly [readonly ["action", "Ações — Magias"], readonly ["bonus", "Ações bônus — Magias"], readonly ["reaction", "Reações — Magias"], readonly ["other", "Outras magias"]];
type Activation = typeof ACTIVATIONS[number][0];
export type ActionSpellGrouping = 'timing' | 'origin';
/** The native spell catalog exposes castingTime text, not Foundry activation
 * objects. Recognize only the explicit canonical English labels and their
 * conditional suffixes. Mixed or unknown casting times remain unclassified. */
export declare function spellActivation(time?: string): Activation;
export declare function actionInventory(lines: readonly InventoryLine[], details: CharacterSheetView['inventoryDetails'], includeConsumables: boolean, includeUsable?: boolean): InventoryLine[];
/** Only recognize unambiguous canonical casting-time labels from the Host. */
export declare function longSpellCastingTime(time?: string): boolean;
/** Preserve source identity for duplicated class/grant rows and custom
 * sections. Do not infer damage, duration or effect flags from descriptions. */
export declare function actionSpellSections(sections: readonly SpellbookSection[], presentation: Readonly<Record<string, TidySpellPresentation>> | undefined, options: {
    limitToCantrips: boolean;
    hasCastableList: boolean;
    search: string;
    includeLongCasting?: boolean;
    grouping?: ActionSpellGrouping;
}): SpellbookSection[];
export {};
