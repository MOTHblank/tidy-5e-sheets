import { type ItemTableControls } from '../components/TidyItemTable';
import { type SpellFilter, type SpellSort, type SpellbookSection } from '../spellbook';
import type { TidyCharacterContext } from '../types';
export declare function SpellbookTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
export declare function characterSpellSections(ctx: TidyCharacterContext, controls: ItemTableControls, filter?: SpellFilter, sort?: SpellSort): SpellbookSection[];
export declare function SpellTables({ ctx, controls, sections, onCast }: {
    ctx: TidyCharacterContext;
    controls: ItemTableControls;
    sections: SpellbookSection[];
    onCast: (spellId: string) => void;
}): import("react").JSX.Element;
