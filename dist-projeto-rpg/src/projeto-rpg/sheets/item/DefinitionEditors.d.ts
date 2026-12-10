import type { TidyItemActivity, TidyItemAdvancement } from '../../host-api';
type EditorProps<T> = {
    entries: readonly T[];
    entry?: T | undefined;
    onSave: (entries: T[]) => void;
    onCancel: () => void;
};
export declare function ActivityEditor({ entries, entry, onSave, onCancel }: EditorProps<TidyItemActivity>): import("react").JSX.Element;
export declare function AdvancementEditor({ entries, entry, initialLevel, onSave, onCancel }: EditorProps<TidyItemAdvancement> & {
    initialLevel?: number;
}): import("react").JSX.Element;
export {};
