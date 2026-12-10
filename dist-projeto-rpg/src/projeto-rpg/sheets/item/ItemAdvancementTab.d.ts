import type { TidyItemAdvancement, TidyItemSheetData } from '../../host-api';
import type { TidyTheme } from '../../types';
interface Props {
    entries: readonly TidyItemAdvancement[];
    unlocked: boolean;
    theme: TidyTheme;
    onChange?: ((patch: Partial<TidyItemSheetData>) => void) | undefined;
}
/** ItemAdvancementTab.svelte / TidyAdvancementTableRow.svelte. The host's
 * separate progression panel owns all actual character changes. */
export declare function ItemAdvancementTab(props: Props): import("react").JSX.Element;
export {};
