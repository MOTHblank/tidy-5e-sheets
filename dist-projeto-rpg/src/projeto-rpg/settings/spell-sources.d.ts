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
export {};
