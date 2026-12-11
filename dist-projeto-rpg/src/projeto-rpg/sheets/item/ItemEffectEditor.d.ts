import type { TidyEffectConfiguration as Config, TidyItemEffect, TidyItemSheetData } from '../../host-api';
type EffectSection = 'details' | 'conditions' | 'duration' | 'changes' | 'riders';
export declare function effectConfigurationSections(kind: Config['kind']): readonly {
    id: EffectSection;
    label: string;
}[];
export declare function ItemEffectEditor({ item, entry, linked, onSave, onCancel }: {
    item: TidyItemSheetData;
    entry?: TidyItemEffect | undefined;
    linked: boolean;
    onSave: (next: TidyItemEffect) => boolean;
    onCancel: () => void;
}): import("react").JSX.Element;
export {};
