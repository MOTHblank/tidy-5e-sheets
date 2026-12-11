/** Separate local preference drags from item transfers and section drags. */
export declare const FAVORITE_SORT_MIME = "application/x-tidy5e-favorite-sort";
export declare function favoriteDropPosition(y: number, top: number, height: number): 'before' | 'after';
/** Keep every persisted identity, including temporarily unavailable favorites.
 * Never add a missing ID or remove another entry during a reorder. */
export declare function moveFavorite(current: ReadonlySet<string>, id: string, targetId: string, position: 'before' | 'after'): ReadonlySet<string>;
