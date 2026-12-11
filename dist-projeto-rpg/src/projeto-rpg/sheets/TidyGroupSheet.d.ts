import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyGroupSheetData } from '../host-api';
import { type GroupBastionActions } from './GroupBastionsTab';
export interface TidyGroupSheetProps {
    group: TidyGroupSheetData;
    isGm?: boolean;
    onOpenMember?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    onGroupRest?: (kind: 'short' | 'long') => Promise<string | null>;
    restDisabled?: boolean;
    supportsBastions?: boolean;
    bastionActions?: GroupBastionActions;
    memberPanel?: ReactNode;
    inventoryPanel?: ReactNode;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eGroupSheetQuadrone` (`GroupSheet.svelte`).
 * Supports party-wide Short/Long Rest via `api.adapter.startGroupRest(...)`.
 */
export declare function TidyGroupSheet(props: TidyGroupSheetProps): import("react").JSX.Element;
