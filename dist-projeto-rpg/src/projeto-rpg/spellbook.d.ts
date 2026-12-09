import type { ProjetoRpgDerivedSheet } from './host-api';
type Spellcasting = ProjetoRpgDerivedSheet['spellcasting'];
export type SpellFilter = 'all' | 'ritual' | 'concentration';
export type SpellSort = 'name' | 'level';
export interface SpellbookRow {
    id: string;
    name: string;
    level: number | undefined;
    ritual: boolean;
    concentration: boolean;
    castable: boolean;
}
export interface SpellbookSection {
    key: string;
    title: string;
    rows: SpellbookRow[];
}
/** Preserve the host's sources and choices; never infer prepared spells or slot costs. */
export declare function spellbookSections(casting: Spellcasting, names: Record<string, string>, search: string, filter: SpellFilter, sort: SpellSort): SpellbookSection[];
export {};
