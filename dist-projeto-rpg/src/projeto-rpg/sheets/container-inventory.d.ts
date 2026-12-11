import type { TidyContainerItem } from '../host-api';
export declare function containerInventorySections(items: readonly TidyContainerItem[], search?: string, sort?: 'original' | 'name'): {
    rows: TidyContainerItem[];
    key: string;
    kind: "weapon" | "tool" | "consumable" | "equipment" | "feat" | "loot" | "spell" | "container" | "other";
    label: "Características" | "Ferramentas" | "Armas" | "Magias" | "Tesouro" | "Recipientes" | "Equipamentos" | "Consumíveis" | "Outros itens";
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
