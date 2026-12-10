import type { TidyItemSubtype } from '../../host-api';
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
 * 1-to-1 field definitions for all 13 Quadrone item subtype detail tabs
 * (`src/sheets/quadrone/item/tabs/Item*DetailsTab.svelte`).
 */
export declare const ITEM_SUBTYPE_FIELDS: Record<TidyItemSubtype, readonly ItemDetailFieldSpec[]>;
export interface ItemSubtypeDetailsProps {
    subtype: TidyItemSubtype;
    details: Readonly<Record<string, string | number | boolean | undefined>>;
    editable: boolean;
    onChangeDetail?: (key: string, value: string | number | boolean) => void;
}
/**
 * Renders the dedicated Quadrone Details form for any of the 13 item subtypes,
 * plus any additional custom keys present in `details`.
 */
export declare function ItemSubtypeDetails({ subtype, details, editable, onChangeDetail, }: ItemSubtypeDetailsProps): import("react").JSX.Element;
