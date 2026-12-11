import type { TidyContainerSheetData } from '../host-api';
export type ContainerCapacity = NonNullable<TidyContainerSheetData['capacity']>;
/** Display the Host's known lower bound, never calculate capacity from rows. */
export declare function capacityPresentation(capacity: ContainerCapacity): {
    percent: number | undefined;
    usagePercent: number | undefined;
    usageLabel: string;
    severity: string;
    units: string;
    current: string;
    maximum: string;
    note: string | undefined;
    partial: boolean;
    status: string | undefined;
    empty: boolean;
    label: string;
} | undefined;
