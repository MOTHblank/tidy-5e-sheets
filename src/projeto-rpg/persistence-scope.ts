export interface PersistenceScope {
  campaignId: string;
  playerId: string;
}

/** Keep identifiers as separate tuple elements to prevent delimiter collisions.
 * Legacy unscoped records are deliberately not imported: their owner is unknown.
 */
export function scopedStorageKey(
  namespace: string,
  scope: PersistenceScope,
  ...parts: string[]
): string {
  return `${namespace}:v2:${JSON.stringify([scope.campaignId, scope.playerId, ...parts])}`;
}
