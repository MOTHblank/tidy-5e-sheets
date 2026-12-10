import type { SpellbookSection } from '../spellbook';
import type { TidyCharacterContext } from '../types';
import type { ItemTableControls } from '../components/TidyItemTable';
/** One active row per tab, including mixed Actions sections. Closing or
 * filtering a row discards the host form draft rather than restoring it later. */
export declare function useInlineSpellCasting(ctx: TidyCharacterContext, controls: ItemTableControls, sections: readonly SpellbookSection[]): {
    key: string | undefined;
    toggle: (key: string) => void;
    clear: () => void;
};
