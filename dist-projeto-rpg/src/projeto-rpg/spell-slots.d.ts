import type { ProjetoRpgDerivedSheet, ProjetoRpgIntent, SessionCharacter } from './host-api';
import type { SpellbookSection } from './spellbook';
type Casting = Pick<ProjetoRpgDerivedSheet['spellcasting'], 'slots' | 'pactSlots'>;
type Spent = SessionCharacter['spellSlotsSpent'];
type SlotRef = {
    level: number;
} | 'pact';
export interface SpellSlotPool {
    key: string;
    label: string;
    slot: SlotRef;
    level: number;
    total: number;
    available: number;
    created: number;
}
/** Presentation mirror of the host rules-engine availableSpellSlots helper.
 * The host still computes and validates every spend/restore; no optimistic state. */
export declare function spellSlotPools(casting: Casting, spent: Spent | undefined): SpellSlotPool[];
/** A shared pool is not owned by a class. Place it in an unambiguous level
 * header only, or a dedicated resource header when sorting/filtering or
 * multiclass grouping makes that association ambiguous. Pact is always separate. */
export declare function assignSpellSlotHeaders(pools: readonly SpellSlotPool[], visibleSections: readonly SpellbookSection[], hiddenSectionKeys?: readonly string[]): {
    pool: SpellSlotPool;
    sectionKey?: string;
}[];
/** Only issue one host-supported delta; never set arbitrary counts locally. */
export declare function spellSlotIntent(characterId: string, pool: SpellSlotPool, change: 'spend' | 'restore', canEdit: boolean): ProjetoRpgIntent | undefined;
export {};
