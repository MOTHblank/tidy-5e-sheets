export type DefinitionPosition = 'before' | 'after';
export declare const ACTIVITY_ORDER_MIME = "application/x-tidy5e-activity-order";
export declare const ADVANCEMENT_ORDER_MIME = "application/x-tidy5e-advancement-order";
type Row = {
    id: string;
};
/** Reorder within a single eligible partition, leaving other slots untouched. */
export declare function reorderDefinition<T extends Row>(rows: readonly T[], source: string, target: string, position: DefinitionPosition, group: (row: T) => string | undefined): T[] | undefined;
export declare function activityOrderGroup(row: {
    type: string;
}): string | undefined;
export declare function advancementOrderGroup(row: {
    level: number;
}): string | undefined;
export {};
