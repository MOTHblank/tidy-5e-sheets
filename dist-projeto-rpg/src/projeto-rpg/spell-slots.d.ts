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
/** A pool-only heading or user-defined section is not a compendium circle. */
export declare function spellbookCircleLevel(sectionKey: string): number | undefined;
export declare const spellSlotSectionKey: (pool: SpellSlotPool) => string;
/** Native circle headers are independent of spell sources and survive filtering.
 * Custom sections still own their assigned rows; free/unknown grants retain their source group. */
export declare function groupSpellbookByCircle(sections: readonly SpellbookSection[], pools: readonly SpellSlotPool[]): SpellbookSection[];
/** A shared pool is not owned by a class. Place it in an unambiguous level
 * header only, or the compact resource strip when sorting/filtering or
 * multiclass grouping makes that association ambiguous. Pact is always separate. */
export declare function assignSpellSlotHeaders(pools: readonly SpellSlotPool[], visibleSections: readonly SpellbookSection[], hiddenSectionKeys?: readonly string[]): {
    pool: SpellSlotPool;
    sectionKey?: string;
}[];
/** Only issue one host-supported delta; never set arbitrary counts locally. */
export declare function spellSlotIntent(characterId: string, pool: SpellSlotPool, change: 'spend' | 'restore', canEdit: boolean): ProjetoRpgIntent | undefined;
export {};
