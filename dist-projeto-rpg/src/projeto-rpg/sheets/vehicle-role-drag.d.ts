import type { TidyVehiclePassenger, TidyVehicleSheetData } from '../host-api';
export declare const VEHICLE_ROLE_DRAG_MIME = "application/x-tidy5e-vehicle-role";
export interface VehicleRoleDrag {
    vehicleId: string;
    member: TidyVehiclePassenger;
    occupantsSnapshot: string;
}
export declare function vehicleRoleDrag(vehicle: TidyVehicleSheetData, member: TidyVehiclePassenger): VehicleRoleDrag | undefined;
/** A role change is not a transfer, station assignment or capacity calculation. */
export declare function resolveVehicleRoleDrop(vehicle: TidyVehicleSheetData, drag: VehicleRoleDrag, target: TidyVehiclePassenger['role']): TidyVehiclePassenger | undefined;
