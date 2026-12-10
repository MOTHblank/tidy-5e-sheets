import type { TidyItemSheetData } from '../../host-api';
import type { TidyTheme } from '../../types';
interface Props {
    item: TidyItemSheetData;
    unlocked: boolean;
    theme: TidyTheme;
    onChange?: ((patch: Partial<TidyItemSheetData>) => void) | undefined;
}
export declare function ItemEffectsTab(props: Props): import("react").JSX.Element;
export {};
