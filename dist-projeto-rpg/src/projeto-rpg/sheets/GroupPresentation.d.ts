import type { TidyGroupSheetData } from '../host-api';
import type { PortraitShape, TidyTheme } from '../types';
import { type GroupPresentationField, type GroupPresentationUpdate } from './group-presentation';
export interface GroupPresentationActions {
    editableFields?: readonly GroupPresentationField[];
    onUpdateField?: (request: GroupPresentationUpdate) => Promise<string | null>;
    onChangePace?: (request: {
        groupId: string;
        expectedRevision: number;
        paceKey: string;
    }) => Promise<string | null>;
    onPlaceMembers?: (groupId: string) => Promise<string | null>;
    onAward?: (groupId: string) => Promise<string | null>;
    onConfigureMovement?: (groupId: string) => void;
}
/** GroupSheet and GroupSubtitle at upstream f4e01c7. Host-defined values only. */
export declare function GroupHeader({ group, isGm, unlocked, portraitShape, actions, onError, onSelectMembers, onSelectInventory, onRest, restDisabled }: {
    group: TidyGroupSheetData;
    isGm: boolean;
    unlocked: boolean;
    portraitShape: PortraitShape;
    actions?: GroupPresentationActions;
    onError: (error: string | null) => void;
    onSelectMembers?: () => void;
    onSelectInventory?: () => void;
    onRest?: (kind: 'short' | 'long') => void;
    restDisabled: boolean;
}): import("react").JSX.Element;
export declare function GroupDescriptionTab({ group, theme, isGm, actions, active, onError }: {
    group: TidyGroupSheetData;
    theme: TidyTheme;
    isGm: boolean;
    actions?: GroupPresentationActions;
    active: boolean;
    onError: (error: string | null) => void;
}): import("react").JSX.Element;
