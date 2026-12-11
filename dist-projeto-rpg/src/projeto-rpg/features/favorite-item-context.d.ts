import type { InventoryLine, WeaponAttack } from '../host-api';
/** Use the same eligibility in inventory and favorite menus; the Host is authoritative. */
export declare function canEquip(line: Pick<InventoryLine, 'kind'>): boolean;
/** Older host bridges expose charge data as unknown. Never infer a balance
 * from inventory quantity or a spell's price. Only display valid live totals. */
export declare function favoriteCharges(charges: unknown): {
    available: number;
    max: number;
} | undefined;
/** Only route an item favorite to a uniquely identified derived attack.
 * Ambiguous or missing attacks stay inspectable, not executable. */
export declare function favoriteWeaponAttack(line: Pick<InventoryLine, 'instanceId' | 'kind'>, attacks: readonly WeaponAttack[]): WeaponAttack | undefined;
