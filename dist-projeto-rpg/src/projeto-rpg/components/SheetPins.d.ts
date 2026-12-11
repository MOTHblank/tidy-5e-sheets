import { type TabPinPreference } from '../features/tab-pin-preferences';
import { type ReactNode } from 'react';
import type { TidyCharacterContext } from '../types';
export type PinTab = 'actions' | 'inventory' | 'features' | 'spellbook';
export interface LiveSheetPin {
    id: string;
    kind: 'attack' | 'item' | 'feature' | 'spell';
    name: string;
    icon: string;
    subtitle?: string;
    image?: string;
    value?: number | string;
    quantity?: number;
    uses?: string;
}
export declare function sheetPinCandidates(ctx: Pick<TidyCharacterContext, 'sheet' | 'sheetView'>, tab: PinTab): LiveSheetPin[];
export declare function liveSheetPins(ctx: Pick<TidyCharacterContext, 'sheet' | 'sheetView' | 'favorites'>, tab: PinTab, search: string, preferences?: readonly TabPinPreference[]): LiveSheetPin[];
/** SheetPinItem.svelte / SheetPinActivity.svelte (f4e01c7): native pin
 * hierarchy, using the existing scoped favorite IDs as the host adapter.
 * No fabricated aliases, activities, or resource counters. */
export declare function SheetPins({ ctx, tab, search, onCast, renderControls }: {
    ctx: TidyCharacterContext;
    tab: PinTab;
    search: string;
    onCast?: (spellId: string) => void;
    renderControls?: (pinControl: ReactNode) => ReactNode;
}): import("react").JSX.Element;
