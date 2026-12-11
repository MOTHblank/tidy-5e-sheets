import type { TidyContainerItem } from '../host-api';
export declare function NestedCapacityCell({ item, column }: {
    item: TidyContainerItem;
    column: string;
}): import("react").JSX.Element;
/** Read-only inline projection. Root-only host mutation callbacks cannot safely
 * target nested documents, so no nested mutation or navigation is invented. */
export declare function InlineContainerContents({ item, ancestors, siblings, search, sort }: {
    item: TidyContainerItem;
    ancestors: readonly string[];
    siblings: readonly TidyContainerItem[];
    search?: string;
    sort?: 'original' | 'name';
}): import("react").JSX.Element;
