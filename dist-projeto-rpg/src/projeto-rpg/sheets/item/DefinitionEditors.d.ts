import type { TidyItemActivity, TidyItemAdvancement, TidyItemSubtype, TidyItemEffect } from '../../host-api';
type EditorProps<T> = {
    entry?: T | undefined;
    onSave: (next: T) => boolean;
    onCancel: () => void;
};
export declare function ActivityEditor({ entries, entry, effects, onSave, onCancel }: EditorProps<TidyItemActivity> & {
    entries: readonly TidyItemActivity[];
    effects?: readonly TidyItemEffect[];
}): import("react").JSX.Element;
export declare function AdvancementEditor({ entry, subtype, hitDie, initialLevel, onSave, onCancel }: EditorProps<TidyItemAdvancement> & {
    initialLevel?: number;
    subtype: TidyItemSubtype;
    hitDie?: string | number | boolean | undefined;
}): import("react").JSX.Element;
export {};
