import { type ReactNode } from 'react';
import type { TidyItemActivity, TidyItemSheetData, TidyItemEffect } from '../../host-api';
import type { TidyTheme } from '../../types';
interface Props {
    itemId: string;
    entries: readonly TidyItemActivity[];
    effects?: readonly TidyItemEffect[];
    unlocked: boolean;
    theme: TidyTheme;
    onChange?: ((patch: Partial<TidyItemSheetData>) => void) | undefined;
    onUseActivity?: ((id: string) => void) | undefined;
    renderActivityControls?: ((activity: TidyItemActivity) => ReactNode) | undefined;
}
/** Quadrone ItemActivitiesTab / TidyActivityTableRow. The host supplies
 * executable controls and display strings, not Foundry Activity documents. */
export declare function ItemActivitiesTab(props: Props): import("react").JSX.Element;
export {};
