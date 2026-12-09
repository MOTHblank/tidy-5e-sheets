import { type ItemTableControls } from './TidyItemTable';
import type { InventoryContainerView } from '../host-api';
import type { TidyCharacterContext } from '../types';
export interface ContainerNode {
    container: InventoryContainerView;
    children: ContainerNode[];
}
/** Normalize the authoritative parent links. Invalid orphan/cyclic links
 * must not hide entries or recursively mount a container inside itself. */
export declare function containerForest(containers: readonly InventoryContainerView[]): ContainerNode[];
export declare function filterContainerForest(nodes: readonly ContainerNode[], search: string): ContainerNode[];
export declare function containerSectionOptions(nodes: readonly ContainerNode[], parent?: string, parentName?: string): {
    key: string;
    label: string;
}[];
export declare function containerSectionKeys(nodes: readonly ContainerNode[], parent?: string): string[];
/** InlineContainerView.svelte / InventoryTables.svelte, upstream f4e01c7.
 * Stored items are read-only here; the host transfer manager owns mutation
 * permissions, capacity validation and partial quantity operations. */
export declare function InlineContainerTables({ ctx, controls, nodes }: {
    ctx: TidyCharacterContext;
    controls: ItemTableControls;
    nodes: ContainerNode[];
}): import("react").JSX.Element;
