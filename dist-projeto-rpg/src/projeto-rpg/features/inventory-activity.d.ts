import type { InventoryLine } from '../host-api';
export type InventoryActivityRoute = 'scroll' | 'inline' | 'sheet';
export declare function inventoryActivityRoute(line: InventoryLine, capabilities: {
    canEdit: boolean;
    useForm: boolean;
    chargesForm: boolean;
    itemSheet: boolean;
}): InventoryActivityRoute | undefined;
/** Only mount interaction controls for a live row in a visible section. */
export declare function visibleInventoryRow(id: string, sections: readonly {
    key: string;
    rows: readonly Pick<InventoryLine, 'instanceId'>[];
}[], hidden: readonly string[], collapsed: ReadonlySet<string>): boolean;
