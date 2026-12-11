import type { TidyGroupSheetData, TidyGroupTravel } from '../host-api';
export type GroupPresentationField = 'name' | 'xpPool' | 'summary' | 'description';
export type GroupPresentationEdit = {
    field: GroupPresentationField;
    text: string;
    expectedRevision: number;
};
export type GroupPresentationUpdate = {
    groupId: string;
    expectedRevision: number;
    field: GroupPresentationField;
    value: string | number;
};
export declare function groupFieldText(group: TidyGroupSheetData, field: GroupPresentationField): string;
export declare function groupPresentationUpdate(group: TidyGroupSheetData, edit: GroupPresentationEdit): GroupPresentationUpdate | undefined;
export declare function adjacentGroupPace(travel: TidyGroupTravel | undefined, delta: -1 | 1): {
    key: string;
    label: string;
} | undefined;
