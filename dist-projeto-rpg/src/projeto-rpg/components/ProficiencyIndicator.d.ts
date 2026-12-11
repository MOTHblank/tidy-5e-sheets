export type ProficiencyValue = 0 | 0.5 | 1 | 2;
export declare function proficiencyValue(level: 'none' | 'half' | 'proficient' | 'expertise'): ProficiencyValue;
/** ProficiencyCycle.svelte's native control shape. Unlike Foundry, the host
 * derives proficiency from sources rather than a writable actor field.
 * Never cycle a derived value or suggest that it can be changed directly. */
export declare function ProficiencyIndicator({ value, name }: {
    value: ProficiencyValue;
    name: string;
}): import("react").JSX.Element;
