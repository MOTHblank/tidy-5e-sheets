import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyEncounterSheetData } from '../host-api';
export interface TidyEncounterSheetProps {
    encounter: TidyEncounterSheetData;
    isGm?: boolean;
    onStartCombat?: () => void;
    /** Host-authoritative combat controls, including selection and surprise. */
    combatPanel?: ReactNode;
    /** Host-owned saved encounter editor and treasure controls. */
    managementPanel?: ReactNode;
    lootPanel?: ReactNode;
    onOpenMember?: (memberId: string) => void;
    onRollMemberInitiative?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eEncounterSheetQuadrone` (`EncounterSheet.svelte`).
 */
export declare function TidyEncounterSheet(props: TidyEncounterSheetProps): import("react").JSX.Element;
