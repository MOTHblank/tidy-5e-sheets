import type { ActionSpellGrouping } from '../features/action-list';
export declare function useActionSpellGrouping(documentId: string): readonly [ActionSpellGrouping, (transform: (value: ActionSpellGrouping) => ActionSpellGrouping) => void];
/** This is a viewer preference, not an actor edit. Keep it available on a read-only sheet. */
export declare function ActionSpellOrganization({ grouping, onChange }: {
    grouping: ActionSpellGrouping;
    onChange: (grouping: ActionSpellGrouping) => void;
}): import("react").JSX.Element;
