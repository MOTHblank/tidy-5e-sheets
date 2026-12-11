import type { InventoryLine, ProjetoRpgIntent } from '../host-api';
/** Wire contract from projeto_rpg renderer container-drag.ts. Distinct from generic Tidy document MIME. */
export declare const HOST_INVENTORY_DRAG_MIME = "application/x-projeto-rpg-inventory";
export interface HostInventoryDrag {
    characterId: string;
    instanceId: string;
    sourceId: string | null;
    quantity: number;
    kind: 'item' | 'container';
}
export declare function validInventoryIdentity(value: unknown): value is string;
export declare function parseHostInventoryDrag(raw: string | null | undefined): HostInventoryDrag | null;
export declare function rootInventoryDrag(characterId: string, line: InventoryLine, rows: readonly InventoryLine[], options: {
    editable: boolean;
    inCombat: boolean;
    transformed: boolean;
    hasManager: boolean;
    pactInstanceId?: string;
}): HostInventoryDrag | null;
export declare function writeHostInventoryDrag(data: Pick<DataTransfer, 'effectAllowed' | 'setData'>, payload: HostInventoryDrag): boolean;
type TransferData = Extract<ProjetoRpgIntent, {
    kind: 'container.transfer';
}>['data'];
export declare function validContainerTransfer(data: TransferData): boolean;
export {};
