/** The effective defense bridge exposes condition identifiers/display labels.
 * Match only a canonical ID or exact known label, never free-form text.
 * A published block is not authoritative effective token immunity. */
export declare function npcConditionImmunities(values: readonly string[] | undefined): {
    condition: string;
}[];
