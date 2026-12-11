import type { TidyContainerSheetData } from '../host-api';
export type ContainerCapacity = NonNullable<TidyContainerSheetData['capacity']>;
/** Display the Host's known lower bound, never calculate capacity from rows. */
export declare function capacityPresentation(capacity: ContainerCapacity): {
    percent: number | undefined;
    severity: string;
    units: string;
    current: string;
    maximum: string;
    note: string | undefined;
    partial: boolean;
    empty: boolean;
    label: string;
} | undefined;
