import type { ContextMenuItem } from './FloatingContextMenu';
/**
 * 1-to-1 React/TS context menu builders replacing all 12 Foundry context menus
 * in `src/context-menu/tidy5e-*-context-menu.ts`.
 */
export declare function buildItemContextMenu(params: {
    canEdit: boolean;
    equipped?: boolean;
    attuned?: boolean;
    requiresAttunement?: boolean;
    isFavorite?: boolean;
    isPinned?: boolean;
    onUse?: () => void;
    onInspect?: () => void;
    onToggleEquip?: () => void;
    onToggleAttune?: () => void;
    onToggleFavorite?: () => void;
    onTogglePin?: () => void;
    onChooseSection?: () => void;
    onDelete?: () => void;
}): ContextMenuItem[];
export declare function buildEffectContextMenu(params: {
    canEdit: boolean;
    disabled?: boolean;
    onToggle?: () => void;
    onInspect?: () => void;
    onDelete?: () => void;
}): ContextMenuItem[];
export declare function buildActivityContextMenu(params: {
    canEdit: boolean;
    onUse?: () => void;
    onEdit?: () => void;
    onDuplicate?: () => void;
    onDelete?: () => void;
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
    onUse?: () => void;
    onRemoveFavorite: () => void;
}): ContextMenuItem[];
export declare function buildSectionContextMenu(params: {
    canEdit: boolean;
    collapsed: boolean;
    onToggleCollapse: () => void;
    onMoveUp?: () => void;
    onMoveDown?: () => void;
    onResetSort?: () => void;
}): ContextMenuItem[];
export declare function buildJournalContextMenu(params: {
    canEdit: boolean;
    onOpen: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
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
    onOpenSheet?: () => void;
    onRemoveMember?: () => void;
}): ContextMenuItem[];
export declare function buildEncounterMemberContextMenu(params: {
    canEdit: boolean;
    onOpenSheet?: () => void;
    onRollInitiative?: () => void;
    onRemoveMember?: () => void;
}): ContextMenuItem[];
export declare function buildVehicleMemberContextMenu(params: {
    canEdit: boolean;
    role: 'crew' | 'passenger';
    onSwitchRole?: () => void;
    onRemove?: () => void;
}): ContextMenuItem[];
export declare function buildWorldThemeContextMenu(params: {
    isWorldDefault: boolean;
    onEdit: () => void;
    onExport: () => void;
    onSetDefault?: () => void;
    onDuplicate?: () => void;
    onDelete?: () => void;
}): ContextMenuItem[];
