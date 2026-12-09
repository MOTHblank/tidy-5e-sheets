import { type BastionFacilityDetails } from '../host-api';
import type { TidyCharacterContext } from '../types';
/** Compatibility type for extensions that imported the former local-only model. */
export interface BastionFacility extends BastionFacilityDetails {
    id: string;
    order: string;
}
export declare function BastionTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
