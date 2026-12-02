import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyGroupSheetData } from '../host-api';
export interface TidyGroupSheetProps {
    group: TidyGroupSheetData;
    isGm?: boolean;
    onOpenMember?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eGroupSheetQuadrone` (`GroupSheet.svelte`).
 * Supports party-wide Short/Long Rest via `api.adapter.startGroupRest(...)`.
 */
export declare function TidyGroupSheet({ group, isGm, onOpenMember, onRemoveMember, onClose, api, }: TidyGroupSheetProps): import("react").JSX.Element;
