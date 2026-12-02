import type { TidyCharacterContext } from '../types';
export interface BastionFacility {
    id: string;
    name: string;
    kind: 'basic' | 'special';
    size: 'cramped' | 'roomy' | 'vast';
    order: string;
    hirelings: number;
    defenders: number;
    disabled: boolean;
    notes: string;
}
/**
 * 1-to-1 React port of `CharacterBastionTab.svelte` (2024 D&D 5e Bastion facilities,
 * orders, defenders, and hirelings).
 */
export declare function BastionTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
