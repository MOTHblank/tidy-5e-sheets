import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyFactionSheetData } from '../host-api';
export interface TidyFactionSheetProps {
    faction: TidyFactionSheetData;
    isGm?: boolean;
    onOpenMember?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eFactionSheetQuadrone` (`FactionSheet.svelte`).
 */
export declare function TidyFactionSheet({ faction, isGm, onOpenMember, onRemoveMember, onClose, api, }: TidyFactionSheetProps): import("react").JSX.Element;
