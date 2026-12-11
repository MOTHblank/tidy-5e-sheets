/** Separate local preference drags from item transfers and section drags. */
export declare const FAVORITE_SORT_MIME = "application/x-tidy5e-favorite-sort";
export declare function favoriteDropPosition(y: number, top: number, height: number): 'before' | 'after';
/** Keep every persisted identity, including temporarily unavailable favorites.
 * Never add a missing ID or remove another entry during a reorder. */
export declare function moveFavorite(current: ReadonlySet<string>, id: string, targetId: string, position: 'before' | 'after'): ReadonlySet<string>;
export declare const PIN_SORT_MIME = "application/x-tidy5e-pin-sort";
export type FavoritePosition = 'before' | 'after';
export declare function sameFavoriteOrder(a: readonly string[], b: readonly string[]): boolean;
export declare function favoriteOrderNeighbor(visible: readonly string[], id: string, direction: -1 | 1): string | undefined;
/** A drag must still refer to the same visible and persisted ordering. */
export declare function canReorderFavorites(current: ReadonlySet<string>, visible: readonly string[], id: string, target: string): boolean;
