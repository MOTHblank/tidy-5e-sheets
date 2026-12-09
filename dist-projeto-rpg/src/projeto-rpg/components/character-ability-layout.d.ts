import { type RefObject } from 'react';
/** Quadrone character thresholds from upstream AbilitiesContainer.svelte.
 * The constant accounts for portrait/vitals, AC, initiative and header spacing.
 */
export declare function characterAbilityLayout(widthRems: number, abilityCount: number): '' | 'abilities-size-small' | 'abilities-size-compact';
/** Observe the actual sheet, not the viewport (floating windows resize independently). */
export declare function useCharacterAbilityLayout(headerRef: RefObject<HTMLElement | null>, abilityCount: number, enabled?: boolean): "" | "abilities-size-small" | "abilities-size-compact";
