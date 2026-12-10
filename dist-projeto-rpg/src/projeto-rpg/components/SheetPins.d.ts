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
}
export declare function liveSheetPins(ctx: Pick<TidyCharacterContext, 'sheet' | 'sheetView' | 'favorites'>, tab: PinTab, search: string): LiveSheetPin[];
/** SheetPinItem.svelte / SheetPinActivity.svelte (f4e01c7): native pin
 * hierarchy, using the existing scoped favorite IDs as the host adapter.
 * No fabricated aliases, activities, or resource counters. */
export declare function SheetPins({ ctx, tab, search, onCast }: {
    ctx: TidyCharacterContext;
    tab: PinTab;
    search: string;
    onCast?: (spellId: string) => void;
}): import("react").JSX.Element;
