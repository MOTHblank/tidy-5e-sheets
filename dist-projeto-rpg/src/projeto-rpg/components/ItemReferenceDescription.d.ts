import type { TidyConditionReference } from '../host-api';
/** Host dictionaries replace Foundry enrichers; description content stays React text. */
export declare function ItemReferenceDescription({ text, conditions }: {
    text: string;
    conditions?: readonly TidyConditionReference[];
}): import("react").JSX.Element;
