import type { TidyGroupMember, TidyGroupTrait, TidyGroupTraitKind } from '../host-api';
export interface GroupTraitEntry {
    member: TidyGroupMember;
    trait: TidyGroupTrait;
}
export interface GroupTraitAggregate {
    key: string;
    label: string;
    members: GroupTraitEntry[];
    value?: number;
    units?: string;
}
export declare function aggregateTraitMeasure(entries: readonly GroupTraitEntry[]): Pick<GroupTraitAggregate, 'value' | 'units'>;
export declare function groupTraits(members: readonly TidyGroupMember[], kind: TidyGroupTraitKind): GroupTraitAggregate[];
export declare function groupTraitPresentation(group: GroupTraitAggregate, emphasizedId?: string): {
    label: string;
    value: number | undefined;
    units: string | undefined;
    emphasized: boolean;
    diminished: boolean;
};
