import type { ProjetoRpgDerivedSheet, TidySpellPresentation } from './host-api';
type Spellcasting = ProjetoRpgDerivedSheet['spellcasting'];
export type SpellFilter = 'all' | 'ritual' | 'concentration' | 'prepared' | 'unprepared';
export type SpellSort = 'name' | 'level';
export interface SpellbookRow {
    id: string;
    name: string;
    level: number | undefined;
    ritual: boolean;
    concentration: boolean;
    castable: boolean;
    prepared: boolean | undefined;
    sourceLabel?: string;
    sourceKey?: string;
}
export interface SpellbookSection {
    key: string;
    title: string;
    rows: SpellbookRow[];
}
/** Preserve the host's sources and choices; never infer prepared spells or slot costs. */
export declare function spellbookSections(casting: Spellcasting, names: Record<string, string>, search: string, filter: SpellFilter, sort: SpellSort, presentation?: Readonly<Record<string, TidySpellPresentation>>): SpellbookSection[];
/** The host accepts a complete, unique selection of exactly this size. */
export declare function wizardPreparationLimit(known: readonly string[], limit: number): number;
export declare function wizardPreparationSelection(known: readonly string[], limit: number, selected: ReadonlySet<string>): string[] | undefined;
export declare function toggleWizardPreparation(known: readonly string[], limit: number, selected: ReadonlySet<string>, id: string): ReadonlySet<string>;
export declare function isWizardPreparationRow(sectionKey: string, row: SpellbookRow): boolean;
/** Native Host descriptions are namespaced; retain legacy unqualified keys. */
export declare function spellDescription(details: Readonly<Record<string, string>> | undefined, spellId: string): string | undefined;
/** Do not conflate a preparation draft, availability, or granted spells
 * with the authoritative preparation status. */
export declare function spellPreparationPresentation(row: Pick<SpellbookRow, 'level' | 'prepared'>): {
    className: string;
    label: string;
    icon: string;
};
export {};
