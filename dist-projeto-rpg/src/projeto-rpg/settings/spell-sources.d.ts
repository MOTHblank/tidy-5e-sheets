import type { ProjetoRpgDerivedSheet } from '../host-api';
export interface SpellSourceRow {
    id: string;
    name: string;
    classes: readonly {
        id: string;
        name: string;
    }[];
    grants: readonly string[];
}
type Casting = ProjetoRpgDerivedSheet['spellcasting'];
/** A spell can belong to several classes and be granted separately. A missing
 * class is not permission to assign it; only the host can change progression. */
export declare function spellSourceRows(casting: Casting, names: Record<string, string>): SpellSourceRow[];
export declare function filterSpellSourceRows(rows: readonly SpellSourceRow[], search: string, withoutClass: boolean): SpellSourceRow[];
/** An older bridge has no choices capability; never guess from the spell list. */
export declare function editableSpellSourceChoices(row: SpellSourceRow, choices: import('../host-api').CharacterSheetView['spellClassChoices'], current: string | undefined): {
    id: string;
    name: string;
    stale?: boolean;
}[];
export interface SpellSourceDraft {
    spellId: string;
    expectedClassId: string | null;
    classId: string | null;
}
/** A staged choice can only update a currently exposed row and explicit allowed source. */
export declare function spellSourceDraftIntent(characterId: string, draft: SpellSourceDraft, rows: readonly SpellSourceRow[], choices: import('../host-api').CharacterSheetView['spellClassChoices'], current: Readonly<Record<string, string>> | undefined, canEdit: boolean): Extract<import('../host-api').ProjetoRpgIntent, {
    kind: 'spell.class_source';
}> | undefined;
export {};
