import type { TidyContainerItem } from '../host-api';
import { type TidyDragPayload } from '../features/drag-and-drop';
export declare function containerHasMatchingDescendant(item: TidyContainerItem, search: string, ancestors: readonly string[], siblings: readonly TidyContainerItem[]): boolean;
export declare function containerInventorySections(items: readonly TidyContainerItem[], search?: string, sort?: 'original' | 'name', ancestors?: readonly string[]): {
    rows: TidyContainerItem[];
    key: string;
    kind: "weapon" | "tool" | "consumable" | "equipment" | "feat" | "loot" | "spell" | "container" | "other";
    label: "Características" | "Ferramentas" | "Magias" | "Armas" | "Tesouro" | "Recipientes" | "Equipamentos" | "Consumíveis" | "Outros itens";
    icon: "weapon" | "armor" | "tool" | "gear" | "spell" | "coin" | "feature" | "other";
}[];
export declare function containerInventoryColumns(kind: string): {
    key: string;
    label: string;
    widthRems: number;
    priority: number;
}[];
export declare function containerItemValue(item: TidyContainerItem, key: string): string;
/** Bounded path-local traversal: imported cycles or ambiguous sibling IDs
 * must not create navigable projections. */
export declare const MAX_INLINE_CONTAINER_DEPTH = 8;
export declare function inlineContainerStatus(item: TidyContainerItem, ancestors: readonly string[], siblings: readonly TidyContainerItem[]): 'available' | 'unknown' | 'invalid';
/** Root callbacks cannot target a nested recipient. The host validates all
 * cross-document containment, capacity and ownership rules. */
export declare function canDropIntoContainer(payload: TidyDragPayload, containerId: string, _items: readonly TidyContainerItem[]): boolean;
