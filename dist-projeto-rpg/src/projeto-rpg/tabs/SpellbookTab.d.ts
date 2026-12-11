import { type ItemTableControls } from '../components/TidyItemTable';
import { type PreparationClass, type SpellFilterQuery, type SpellSort, type SpellbookSection } from '../spellbook';
import type { TidyCharacterContext } from '../types';
export declare function SpellbookTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
export declare function characterSpellSections(ctx: TidyCharacterContext, controls: ItemTableControls, filter?: SpellFilterQuery, sort?: SpellSort, byCircle?: boolean, onlyCastable?: boolean): SpellbookSection[];
interface SpellTablesProps {
    ctx: TidyCharacterContext;
    controls: ItemTableControls;
    sections: SpellbookSection[];
    castingRowKey: string | undefined;
    onCastRow: (key: string) => void;
}
interface PreparationControls {
    selected: ReadonlySet<string>;
    disabled: (id: string) => boolean;
    toggle: (id: string) => void;
}
export declare function SpellTables({ ctx, controls, sections, castingRowKey, onCastRow, preparations, showSlotHeaders }: SpellTablesProps & {
    preparations?: Partial<Record<PreparationClass, PreparationControls>>;
    showSlotHeaders?: boolean;
}): import("react").JSX.Element;
export {};
