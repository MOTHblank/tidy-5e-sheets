import type { TidyItemSheetData, TidyItemSubtype } from '../../host-api';
export interface ItemDetailFieldSpec {
    key: string;
    label: string;
    kind: 'text' | 'number' | 'boolean' | 'select';
    options?: readonly {
        value: string;
        label: string;
    }[];
    placeholder?: string;
}
/**
 * Host-projected fields for the 13 Quadrone item subtype detail tabs
 * (`src/sheets/quadrone/item/tabs/Item*DetailsTab.svelte`).
 */
export declare const ITEM_SUBTYPE_FIELDS: Record<TidyItemSubtype, readonly ItemDetailFieldSpec[]>;
type DetailGroup = {
    label: string;
    keys: readonly string[];
    split?: {
        label: string;
        keys: readonly string[];
    };
};
export declare const ITEM_DETAIL_GROUPS: Record<TidyItemSubtype, readonly DetailGroup[]>;
type PhysicalSummary = Pick<TidyItemSheetData, 'quantity' | 'weight' | 'price' | 'rarity'>;
export declare function physicalDetailRows(subtype: TidyItemSubtype, summary: PhysicalSummary | undefined): readonly {
    label: string;
    value: string;
}[];
export interface ItemSubtypeDetailsProps {
    subtype: TidyItemSubtype;
    physicalSummary?: PhysicalSummary;
    details: Readonly<Record<string, string | number | boolean | undefined>>;
    editable: boolean;
    onChangeDetail?: (key: string, value: string | number | boolean) => void;
}
export declare function ItemSubtypeDetails({ subtype, details, editable, onChangeDetail, physicalSummary }: ItemSubtypeDetailsProps): import("react").JSX.Element;
export {};
