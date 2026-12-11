import type { TidyTheme } from '../types';
export interface ChoiceOption<T> {
    id: string;
    label: string;
    value: T;
}
interface ChoiceProps<T> {
    title: string;
    message?: string;
    options: readonly ChoiceOption<T>[];
    initialTheme?: TidyTheme;
    onClose: () => void;
}
/** Selection is by unique option identity, not by the displayed label. */
export declare function uniqueChoiceOptions<T>(options: readonly ChoiceOption<T>[]): ChoiceOption<T>[];
export declare function filterChoiceOptions<T>(options: readonly ChoiceOption<T>[], search: string): ChoiceOption<T>[];
export declare function selectedChoiceValues<T>(options: readonly ChoiceOption<T>[], ids: ReadonlySet<string>): T[];
/** ChooseOneDialog.svelte: an explicit option resolves; dismissal never resolves a choice. */
export declare function ChooseOneDialog<T>({ title, message, options, initialTheme, onChoose, onClose }: ChoiceProps<T> & {
    onChoose: (value: T) => void;
}): import("react").JSX.Element;
/** ChooseMultipleDialog.svelte: initially all selected; search never changes selection. */
export declare function ChooseMultipleDialog<T>({ title, message, options, initialTheme, onChoose, onClose }: ChoiceProps<T> & {
    onChoose: (values: T[]) => void;
}): import("react").JSX.Element;
export {};
