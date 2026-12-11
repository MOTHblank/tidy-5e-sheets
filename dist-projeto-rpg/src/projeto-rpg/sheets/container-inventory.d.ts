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
