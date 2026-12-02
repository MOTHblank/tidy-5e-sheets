import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyEncounterSheetData } from '../host-api';
export interface TidyEncounterSheetProps {
    encounter: TidyEncounterSheetData;
    isGm?: boolean;
    onStartCombat?: () => void;
    onOpenMember?: (memberId: string) => void;
    onRollMemberInitiative?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eEncounterSheetQuadrone` (`EncounterSheet.svelte`).
 */
export declare function TidyEncounterSheet({ encounter, isGm, onStartCombat, onOpenMember, onRollMemberInitiative, onRemoveMember, onClose, api, }: TidyEncounterSheetProps): import("react").JSX.Element;
