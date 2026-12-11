import type { TidyGroupSheetData } from '../host-api';
import type { TidyTheme } from '../types';
import { type GroupBastionCancelRequest, type BastionFacilityAction } from './group-bastions';
export interface GroupBastionActions {
    /** Host opens the specific authorized facility. */
    onOpenFacility?: (bastionId: string, facilityId: string) => void;
    /** Host owns permission, revision checks, confirmations and transaction semantics. */
    onFacilityAction?: (request: {
        groupId: string;
        bastionId: string;
        ownerId: string;
        facilityId: string;
        expectedRevision: number;
        action: BastionFacilityAction;
    }) => Promise<string | null>;
    /** Cancel a queued order without resolving or advancing a turn. */
    onCancelOrder?: (request: GroupBastionCancelRequest) => Promise<string | null>;
    /** Host prompts for group-scoped turn results and validates membership. */
    onAdvanceTurn?: (groupId: string) => Promise<string | null>;
}
export declare function GroupBastionsTab({ group, isGm, theme, onOpenMember, actions }: {
    group: TidyGroupSheetData;
    isGm: boolean;
    theme: TidyTheme;
    onOpenMember?: (id: string) => void;
    actions?: GroupBastionActions;
}): import("react").JSX.Element;
