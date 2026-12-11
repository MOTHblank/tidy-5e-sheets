import type { ProjetoRpgDerivedSheet, TidySpellPresentation } from './host-api';
type Spellcasting = ProjetoRpgDerivedSheet['spellcasting'];
export type SpellFilter = 'all' | 'ritual' | 'concentration' | 'prepared' | 'unprepared';
export declare const SPELL_TIMING_KEYS: readonly ["action", "bonus", "reaction"];
export type SpellTimingKey = typeof SPELL_TIMING_KEYS[number];
type SpellPropertyFilter = 'ritual' | 'concentration' | 'prepared';
export type SpellFilterKey = SpellPropertyFilter | SpellTimingKey;
export type SpellFilterChoices = Readonly<Partial<Record<SpellFilterKey, boolean>>>;
export type SpellFilterQuery = SpellFilter | SpellFilterChoices;
export type SpellSort = 'name' | 'level';
export interface SpellbookRow {
    id: string;
    name: string;
    level: number | undefined;
    ritual: boolean | undefined;
    concentration: boolean | undefined;
    castable: boolean;
    prepared: boolean | undefined;
    sourceLabel?: string;
    sourceKey?: string;
    /** Source-specific grant eligibility, not the host’s aggregate castability. */
    grantUsesSlots?: boolean;
    alwaysPrepared?: true;
}
export interface SpellbookSection {
    key: string;
    title: string;
    rows: SpellbookRow[];
}
/** Svelte FilterToggle uses primary click for inclusion and context click
 * for exclusion. Repeating the same choice restores the unset state. */
export declare function toggleSpellFilter(filters: SpellFilterChoices, key: SpellFilterKey, include: boolean): SpellFilterChoices;
export declare function hasSpellFilters(filter: SpellFilterQuery): boolean;
/** Preserve the host's sources and choices; never infer prepared spells or slot costs. */
export declare function spellbookSections(casting: Spellcasting, names: Record<string, string>, search: string, filter: SpellFilterQuery, sort: SpellSort, presentation?: Readonly<Record<string, TidySpellPresentation>>): SpellbookSection[];
/** The host accepts a complete, unique selection of exactly this size. */
export declare function wizardPreparationLimit(known: readonly string[], limit: number): number;
export declare function wizardPreparationSelection(known: readonly string[], limit: number, selected: ReadonlySet<string>): string[] | undefined;
export declare function toggleWizardPreparation(known: readonly string[], limit: number, selected: ReadonlySet<string>, id: string): ReadonlySet<string>;
export type PreparationClass = 'wizard' | 'druid';
export declare function spellPreparationClass(sectionKey: string, row: SpellbookRow): PreparationClass | undefined;
export declare function isWizardPreparationRow(sectionKey: string, row: SpellbookRow): boolean;
/** Native Host descriptions are namespaced; retain legacy unqualified keys. */
export declare function spellDescription(details: Readonly<Record<string, string>> | undefined, spellId: string): string | undefined;
/** The native Host message limit is 2000 UTF-16 code units. This is an
 * ordinary description, not a cast, roll, spell-slot spend, or private note. */
export declare function spellChatMessage(row: Pick<SpellbookRow, 'name' | 'level'>, metadata: TidySpellPresentation | undefined, description: string | undefined): string;
/** Do not conflate a preparation draft, availability, or granted spells
 * with the authoritative preparation status. */
export declare function spellPreparationPresentation(row: Pick<SpellbookRow, 'level' | 'prepared' | 'alwaysPrepared'>): {
    className: string;
    label: string;
    icon: string;
};
export {};
