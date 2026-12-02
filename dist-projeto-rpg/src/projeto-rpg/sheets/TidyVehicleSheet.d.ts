import { type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import type { TidyVehicleSheetData } from '../host-api';
export interface TidyVehicleSheetProps {
    vehicle: TidyVehicleSheetData;
    isGm?: boolean;
    onSwitchMemberRole?: (memberId: string) => void;
    onRemoveMember?: (memberId: string) => void;
    onClose: () => void;
    api?: ProjetoRpgTidyApi;
}
/**
 * React port of `Tidy5eVehicleSheetQuadrone` (`VehicleSheet.svelte`).
 */
export declare function TidyVehicleSheet({ vehicle, isGm, onSwitchMemberRole, onRemoveMember, onClose, api, }: TidyVehicleSheetProps): import("react").JSX.Element;
