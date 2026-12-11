/** Standalone translation of RowActionRuntimeBase.ts at upstream f4e01c7.
 * A domain's partition orders registered actions; eligibility is evaluated
 * once against row data and the same list determines presentation and width. */
export interface RowActionDefinition<T> {
    key: string;
    condition?: (data: T) => boolean;
}
export declare function resolveRowActions<T>(definitions: readonly RowActionDefinition<T>[], data: T, partition?: readonly string[]): string[];
export declare function calculateRowActionWidthRems(count: number): number;
export declare function getRowActionWidthRems<T>(entries: readonly T[], getActions: (entry: T) => readonly string[], sectionActions?: readonly string[]): number;
export interface InventoryActionData {
    editable: boolean;
    inspect: boolean;
    read: boolean;
    use: boolean;
    equip: boolean;
    attune: boolean;
}
export declare const INVENTORY_ROW_ACTIONS: readonly RowActionDefinition<InventoryActionData>[];
export declare const ATTACK_ROW_ACTIONS: readonly RowActionDefinition<boolean>[];
export declare const FEATURE_ROW_ACTIONS: readonly RowActionDefinition<undefined>[];
export declare const SPELL_ROW_ACTIONS: readonly RowActionDefinition<{
    cast: boolean;
    prepare: boolean;
    menu?: boolean;
}>[];
