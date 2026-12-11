import { type SpellFilterChoices } from '../spellbook';
interface SpellbookFiltersProps {
    filters: SpellFilterChoices;
    onChange: (next: SpellFilterChoices) => void;
    hasRitual: boolean;
    hasPreparation: boolean;
}
export declare function SpellbookFilters({ filters, onChange, hasRitual, hasPreparation }: SpellbookFiltersProps): import("react").JSX.Element;
export {};
