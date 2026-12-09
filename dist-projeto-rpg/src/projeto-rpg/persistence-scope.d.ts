export interface PersistenceScope {
    campaignId: string;
    playerId: string;
}
/** Keep identifiers as separate tuple elements to prevent delimiter collisions.
 * Legacy unscoped records are deliberately not imported: their owner is unknown.
 */
export declare function scopedStorageKey(namespace: string, scope: PersistenceScope, ...parts: string[]): string;
/** CSS-safe, collision-free representation of the campaign and player tuple. */
export declare function themeScopeAttribute(scope: PersistenceScope): string;
