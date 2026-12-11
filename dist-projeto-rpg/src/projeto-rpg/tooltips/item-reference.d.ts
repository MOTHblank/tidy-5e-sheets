/** Read the exact inventory instance's own Host-projected definition text.
 * Never fall back to a shared catalog ID or synthesize unavailable rules. */
export declare function inventoryReferenceDescription(details: Readonly<Record<string, {
    definition: unknown;
}>> | undefined, instanceId: string): string | undefined;
