import type { TidyItemActivity, TidyItemAdvancement, TidyItemSubtype, TidyItemEffect } from '../../host-api';
type EditorProps<T> = {
    entries: readonly T[];
    entry?: T | undefined;
    onSave: (entries: T[]) => void;
    onCancel: () => void;
};
export declare function ActivityEditor({ entries, entry, effects, onSave, onCancel }: EditorProps<TidyItemActivity> & {
    effects?: readonly TidyItemEffect[];
}): import("react").JSX.Element;
export declare function AdvancementEditor({ entries, entry, subtype, hitDie, initialLevel, onSave, onCancel }: EditorProps<TidyItemAdvancement> & {
    initialLevel?: number;
    subtype: TidyItemSubtype;
    hitDie?: string | number | boolean | undefined;
}): import("react").JSX.Element;
export {};
