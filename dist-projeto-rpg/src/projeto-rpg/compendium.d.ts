import type { Currency } from './host-api';
export interface CompendiumOption {
    id: string;
    name: string;
}
export interface CompendiumItem extends CompendiumOption {
    kind: 'weapon' | 'armor' | 'tool' | 'gear' | 'magic_item';
    attunement: boolean;
    variants: (CompendiumOption & {
        spells?: CompendiumOption[];
    })[];
    bases: CompendiumOption[];
    cost?: {
        amount: number;
        coin: keyof Currency;
    };
    service?: {
        per?: 'day' | 'mile';
    };
    mount?: {
        monsterId: string;
        monsterName: string;
        carryingCapacity: number;
    };
}
export interface CompendiumSelection {
    quantity: number;
    variantId?: string;
    baseItemId?: string;
    spellId?: string;
}
export declare function isCompendiumItem(value: unknown): value is CompendiumItem;
export declare function compendiumIntentData(item: CompendiumItem, selection: CompendiumSelection): {
    kind: "inventory.pay";
    data: {
        itemId: string;
        quantity: number;
    };
} | {
    kind: "inventory.add";
    data: {
        spellId?: string | undefined;
        baseItemId?: string | undefined;
        variantId?: string | undefined;
        itemId: string;
        quantity: number;
    };
} | null;
