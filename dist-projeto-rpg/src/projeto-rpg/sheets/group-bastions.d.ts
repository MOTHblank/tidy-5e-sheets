import type { TidyGroupBastion, TidyGroupBastionFacility, TidyGroupMember, TidyGroupSheetData } from '../host-api';
import type { ItemColumn } from '../components/TidyItemTable';
export declare const bastionFacilityColumns: readonly ItemColumn[];
export declare const bastionOrderColumns: readonly ItemColumn[];
export declare function bastionProgress(progress: TidyGroupBastionFacility['progress']): number | undefined;
export declare function visibleGroupBastions(bastions: readonly TidyGroupBastion[], members: readonly TidyGroupMember[]): TidyGroupBastion[];
export interface BastionSection {
    bastion: TidyGroupBastion;
    member?: TidyGroupMember;
    facilities: TidyGroupBastionFacility[];
}
export declare function groupBastionSections(bastions: readonly TidyGroupBastion[], members: readonly TidyGroupMember[], search?: string): BastionSection[];
export declare function groupBastionOrders(sections: readonly BastionSection[]): {
    section: BastionSection;
    facility: TidyGroupBastionFacility;
}[];
export type BastionFacilityAction = 'use' | 'increment' | 'decrement' | 'add-hireling' | 'add-defender';
export declare function canGroupBastionAction(bastion: TidyGroupBastion, facility: TidyGroupBastionFacility, action: BastionFacilityAction, isGm: boolean): boolean;
export interface GroupBastionCancelRequest {
    groupId: string;
    bastionId: string;
    ownerId: string;
    facilityId: string;
    expectedRevision: number;
    expectedOrder: string;
}
/** A visible, unique order explicitly approved for cancellation by the Host. */
export declare function groupBastionCancelRequest(group: TidyGroupSheetData, bastionId: string, facilityId: string): GroupBastionCancelRequest | undefined;
