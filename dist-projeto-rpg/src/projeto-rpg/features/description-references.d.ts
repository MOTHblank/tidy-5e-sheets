import type { TidyConditionReference } from '../host-api';
type TextPart = {
    text: string;
    reference?: TidyConditionReference;
};
/** Find whole, explicitly supplied terms without interpreting source text as HTML or UUIDs. */
export declare function descriptionReferences(text: string, references: readonly TidyConditionReference[]): TextPart[];
export {};
