import type { CreatureData } from '../host-api';
type Gear = NonNullable<CreatureData['gear']>[number];
export type NpcGearSort = 'name' | 'quantity';
/** Statblock equipment is not an inventory instance; never mutate or deduplicate it. */
export declare function npcGearRows(gear: readonly Gear[], search: string, sort: NpcGearSort): {
    item: {
        name: string;
        itemId?: string;
        quantity?: number;
    };
    index: number;
}[];
export {};
