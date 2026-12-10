import type { SpellbookRow, SpellbookSection } from './spellbook';
/** Keep duplicated spell IDs from class/grant/custom sections independent. */
export declare function spellCastRowKey(sectionKey: string, row: SpellbookRow): string;
/** Use host eligibility rather than guessing from preparation or slot counts. */
export declare function canCastSpellRow(row: SpellbookRow, canEdit: boolean, hasForm: boolean, canCast: boolean | undefined): boolean;
export declare function visibleSpellCastRow(key: string, sections: readonly SpellbookSection[], hidden: readonly string[], collapsed: ReadonlySet<string>, canEdit: boolean, hasForm: boolean, canCast: boolean | undefined): boolean;
