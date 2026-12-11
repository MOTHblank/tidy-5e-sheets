import type { BankedInspiration, SessionCharacter } from '../host-api';
export interface BankedResource {
    id: string;
    name: string;
    max: number;
}
/** Legacy bridges expose resources as unknown. Do not synthesize missing maxima. */
export declare function bankedResources(resources: readonly unknown[] | undefined): BankedResource[];
export declare function bankedSource(config: BankedInspiration | undefined, character: Pick<SessionCharacter, 'id' | 'resourcesSpent'>, resources: readonly unknown[] | undefined): {
    available: number;
    id: string;
    name: string;
    max: number;
} | undefined;
export declare function canManageBanked(config: BankedInspiration | undefined, canEdit: boolean, isGm: boolean): boolean;
export declare function validBankedSourceChange(current: string, requested: string, resources: readonly unknown[] | undefined): boolean;
