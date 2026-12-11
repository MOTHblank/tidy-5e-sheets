import type { InventoryLine, InventoryLoad } from '../host-api';
export declare function attunedInventoryItems(inventory: readonly InventoryLine[]): {
    id: string;
    name: string;
}[];
export declare function inventoryWeightSummary(load: InventoryLoad): {
    entries: {
        id: string;
        name: string;
        weight: number;
        icon: string;
    }[];
    total: number;
    partial: boolean;
    notices: string[];
};
