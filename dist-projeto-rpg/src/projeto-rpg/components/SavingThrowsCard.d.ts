import type { TidyCharacterContext } from '../types';
/** Same two-column reading order as Quadrone, in the DOM rather than CSS,
 * so tabbing through the one-column list does not jump over visible rows. */
export declare function savingThrowReadingOrder<T>(abilities: readonly T[]): T[];
/** Direct adaptation of upstream character-parts/SavingThrowsCard.svelte. */
export declare function SavingThrowsCard({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
