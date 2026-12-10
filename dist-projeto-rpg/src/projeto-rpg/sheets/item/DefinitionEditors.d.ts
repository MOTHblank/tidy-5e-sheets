import type { TidyItemActivity, TidyItemAdvancement, TidyItemSubtype } from '../../host-api';
type EditorProps<T> = {
    entries: readonly T[];
    entry?: T | undefined;
    onSave: (entries: T[]) => void;
    onCancel: () => void;
};
export declare function ActivityEditor({ entries, entry, onSave, onCancel }: EditorProps<TidyItemActivity>): import("react").JSX.Element;
export declare function AdvancementEditor({ entries, entry, subtype, initialLevel, onSave, onCancel }: EditorProps<TidyItemAdvancement> & {
    initialLevel?: number;
    subtype: TidyItemSubtype;
}): import("react").JSX.Element;
export {};
