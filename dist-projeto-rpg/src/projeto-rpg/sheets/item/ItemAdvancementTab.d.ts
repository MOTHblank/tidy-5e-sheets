import type { TidyItemAdvancement, TidyItemSheetData, TidyItemSubtype } from '../../host-api';
import type { TidyTheme } from '../../types';
interface Props {
    itemId: string;
    entries: readonly TidyItemAdvancement[];
    subtype: TidyItemSubtype;
    hitDie?: string | number | boolean | undefined;
    unlocked: boolean;
    theme: TidyTheme;
    onChange?: ((patch: Partial<TidyItemSheetData>) => void) | undefined;
}
/** ItemAdvancementTab.svelte / TidyAdvancementTableRow.svelte. The host's
 * separate progression panel owns all actual character changes. */
export declare function ItemAdvancementTab(props: Props): import("react").JSX.Element;
export {};
