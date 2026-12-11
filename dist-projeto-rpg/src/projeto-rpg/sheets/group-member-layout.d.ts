import type { TidyGroupMember } from '../host-api';
import type { ItemColumn } from '../components/TidyItemTable';
export type GroupMemberKind = 'character' | 'npc' | 'vehicle' | 'other';
export declare function groupMemberKind(member: TidyGroupMember): GroupMemberKind;
export declare function groupMemberSections(members: readonly TidyGroupMember[], search?: string): {
    key: GroupMemberKind;
    label: string;
    members: TidyGroupMember[];
}[];
/** Native Quadrone groupMember partition widths/order/priorities at f4e01c7.
 * Passives remain a low-priority compatibility column until the sidebar is ported. */
export declare function groupMemberColumns(kind: GroupMemberKind, members: readonly TidyGroupMember[]): ItemColumn[];
/** The native partition orders remove before menu. Host capabilities are required. */
export declare function groupMemberActionKeys(member: TidyGroupMember, options: {
    isGm: boolean;
    canRemove: boolean;
    canOpen: boolean;
    menuEnabled: boolean;
}): string[];
/** Native RowActionRuntimeBase reserves 1.5rem per button and 0.1875rem padding. */
export declare function groupMemberActionWidth(members: readonly TidyGroupMember[], options: Parameters<typeof groupMemberActionKeys>[1]): number;
