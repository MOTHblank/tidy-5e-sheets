import type { InventoryLoad } from '../host-api';
export declare const formatWeight: (value: number) => string;
/** Read the host's calculated values; older hosts do not provide a load. */
export declare function EncumbranceBar({ load }: {
    load: InventoryLoad;
}): import("react").JSX.Element;
