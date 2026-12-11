import type { ContextMenuItem } from './FloatingContextMenu';
/**
 * 1-to-1 React/TS context menu builders replacing all 12 Foundry context menus
 * in `src/context-menu/tidy5e-*-context-menu.ts`.
 */
/** Upstream common/action/customize/be-careful groups, restricted to supplied capabilities. */
export declare function buildItemContextMenu(params: {
    canEdit: boolean;
    equipped?: boolean;
    attuned?: boolean;
    requiresAttunement?: boolean;
    prepared?: boolean | undefined;
    isFavorite?: boolean;
    isPinned?: boolean;
    onUse?: (() => void) | undefined;
    useLabel?: string;
    useIcon?: string;
    onInspect?: (() => void) | undefined;
    onDisplayInChat?: (() => void) | undefined;
    onEdit?: (() => void) | undefined;
    onToggleEquip?: (() => void) | undefined;
    onToggleAttune?: (() => void) | undefined;
    onTogglePrepare?: (() => void) | undefined;
    onToggleFavorite?: (() => void) | undefined;
    onTogglePin?: (() => void) | undefined;
    onChooseSection?: (() => void) | undefined;
    onDelete?: (() => void) | undefined;
}): ContextMenuItem[];
/** Native effect commands. Definition and live effect capabilities are supplied independently. */
export declare function buildEffectContextMenu(params: {
    canEdit: boolean;
    disabled?: boolean | undefined;
    concentration?: boolean;
    inFavorites?: boolean;
    isFavorite?: boolean;
    onViewSource?: (() => void) | undefined;
    onToggle?: (() => void) | undefined;
    onBreakConcentration?: (() => void) | undefined;
    onInspect?: (() => void) | undefined;
    onEdit?: (() => void) | undefined;
    onToggleFavorite?: (() => void) | undefined;
    onDuplicate?: (() => void) | undefined;
    onDelete?: (() => void) | undefined;
}): ContextMenuItem[];
/** Upstream activity menu: definition configuration is distinct from instance execution. */
export declare function buildActivityContextMenu(params: {
    canEdit: boolean;
    configurable?: boolean;
    inFavorites?: boolean;
    isFavorite?: boolean;
    isPinned?: boolean;
    onUse?: (() => void) | undefined;
    onInspect?: (() => void) | undefined;
    onEdit?: (() => void) | undefined;
    onDuplicate?: (() => void) | undefined;
    onDelete?: (() => void) | undefined;
    onToggleFavorite?: (() => void) | undefined;
    onTogglePin?: (() => void) | undefined;
}): ContextMenuItem[];
export declare function buildSkillRollContextMenu(params: {
    label: string;
    canRoll: boolean;
    onRollNormal: () => void;
    onRollAdvantage?: () => void;
    onRollDisadvantage?: () => void;
    onInspect?: () => void;
    isFavorite?: boolean;
    onToggleFavorite?: () => void;
}): ContextMenuItem[];
export declare function buildFavoriteContextMenu(params: {
    onUse?: (() => void) | undefined;
    onInspect?: (() => void) | undefined;
    onRemoveFavorite: () => void;
    pin?: boolean;
}): ContextMenuItem[];
export declare function buildSectionContextMenu(params: {
    canEdit: boolean;
    collapsed: boolean;
    onToggleCollapse?: (() => void) | undefined;
    onRename?: (() => void) | undefined;
    onMoveUp?: () => void;
    onMoveDown?: () => void;
    onResetSort?: () => void;
}): ContextMenuItem[];
export declare function buildJournalContextMenu(params: {
    canEdit: boolean;
    onOpen: () => void;
    onEdit?: (() => void) | undefined;
    onDuplicate?: (() => void) | undefined;
    onDelete?: (() => void) | undefined;
}): ContextMenuItem[];
export declare function buildFacilityContextMenu(params: {
    canEdit: boolean;
    disabled?: boolean;
    onIssueOrder?: () => void;
    onToggleDisabled?: () => void;
    onDelete?: () => void;
}): ContextMenuItem[];
export declare function buildGroupMemberContextMenu(params: {
    canEdit: boolean;
    onOpenSheet?: (() => void) | undefined;
    onRemoveMember?: (() => void) | undefined;
}): ContextMenuItem[];
export declare function buildEncounterMemberContextMenu(params: {
    canEdit: boolean;
    onOpenSheet?: (() => void) | undefined;
    onRollInitiative?: (() => void) | undefined;
    onRemoveMember?: (() => void) | undefined;
}): ContextMenuItem[];
export declare function buildVehicleMemberContextMenu(params: {
    canEdit: boolean;
    role: 'crew' | 'passenger';
    onSwitchRole?: (() => void) | undefined;
    onRemove?: (() => void) | undefined;
}): ContextMenuItem[];
export declare function buildGroupBastionFacilityMenu(params: {
    onOpen?: (() => void) | undefined;
    onUse?: (() => void) | undefined;
    onCancelOrder?: (() => void) | undefined;
}): ContextMenuItem[];
export declare function buildWorldThemeContextMenu(params: {
    isWorldDefault: boolean;
    onEdit: () => void;
    onExport: () => void;
    onSetDefault?: () => void;
    onDuplicate?: () => void;
    onDelete?: () => void;
}): ContextMenuItem[];
/** Upstream description command order; publication needs an explicit authorized host callback. */
export declare function buildDescriptionContextMenu(params: {
    onEdit?: (() => void) | undefined;
    onCopy?: (() => void) | undefined;
    onCopyPlain?: (() => void) | undefined;
    onDisplayCard?: (() => void) | undefined;
}): ContextMenuItem[];
