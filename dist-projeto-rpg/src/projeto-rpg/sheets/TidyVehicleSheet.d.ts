import { type ReactNode } from 'react';
import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { Ability, TidyVehicleSheetData } from '../host-api';
export interface TidyVehicleSheetProps {
    vehicle: TidyVehicleSheetData;
    isGm?: boolean;
    /** Optional host-provided roll actions; no generic vehicle roll is assumed. */
    onRollAbility?: (ability: Ability) => void;
    onRollSave?: (ability: Ability) => void;
    onSwitchMemberRole?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    hiredCrew?: number;
    supportsEffects?: boolean;
    statusPanel?: ReactNode;
    crewPanel?: ReactNode;
    cargoPanel?: ReactNode;
    floating?: boolean;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eVehicleSheetQuadrone` (`VehicleSheet.svelte`).
 */
export declare function TidyVehicleSheet(props: TidyVehicleSheetProps): import("react").JSX.Element;
