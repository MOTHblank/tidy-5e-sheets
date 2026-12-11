import { type FavoritePosition } from './favorite-order';
export type PinResource = 'default' | 'quantity' | 'limited-uses' | 'none';
export interface TabPinPreference {
    id: string;
    alias?: string;
    resource?: PinResource;
}
export declare function isTabPinPreference(value: unknown): value is TabPinPreference;
export declare function validTabPinList(value: unknown): value is TabPinPreference[];
/** Undefined means legacy inheritance; an explicitly empty tab stays empty. */
export declare function effectiveTabPins(saved: readonly TabPinPreference[] | undefined, favorites: ReadonlySet<string>): TabPinPreference[];
/** Compare the menu's observed membership with the latest preferences. */
export declare function changeTabPinMembership(rows: readonly TabPinPreference[], id: string, wasPinned: boolean): readonly TabPinPreference[];
export declare function tabPinScope(campaignId: string, playerId: string, characterId: string, tab: string): string;
export declare function reorderTabPins(rows: readonly TabPinPreference[], id: string, target: string, position: FavoritePosition): TabPinPreference[];
export declare function pinCounter(preference: TabPinPreference | undefined, available: {
    defaultValue?: number | string;
    quantity?: number;
    uses?: string;
}): number | string | undefined;
