import type { TidyItemEffect, TidyItemSheetData } from '../../host-api';
export declare function ItemEffectEditor({ item, entry, linked, onSave, onCancel }: {
    item: TidyItemSheetData;
    entry?: TidyItemEffect | undefined;
    linked: boolean;
    onSave: (next: TidyItemEffect) => boolean;
    onCancel: () => void;
}): import("react").JSX.Element;
