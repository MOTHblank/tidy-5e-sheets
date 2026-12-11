import type { InventoryContainerView, TidyContainerSheetData } from '../host-api';
export declare function containerCapacity(container: InventoryContainerView): TidyContainerSheetData['capacity'];
/** Navigate only direct children, never a stored-item ID or an ancestor. */
export declare function childContainer(parent: InventoryContainerView, id: string, containers: readonly InventoryContainerView[], visited: readonly string[]): InventoryContainerView | undefined;
export declare function containerPreview(characterId: string, container: InventoryContainerView, containers: readonly InventoryContainerView[]): TidyContainerSheetData;
