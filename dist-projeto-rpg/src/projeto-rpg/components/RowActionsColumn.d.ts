import { type ReactNode } from 'react';
/** RowActionsColumn.svelte at upstream f4e01c7. The shared TidyItemRow
 * owns the cell; this component renders the resolved ordered partition. */
export declare function RowActionsColumn({ keys, renderers }: {
    keys: readonly string[];
    renderers: Readonly<Record<string, () => ReactNode>>;
}): import("react").JSX.Element;
