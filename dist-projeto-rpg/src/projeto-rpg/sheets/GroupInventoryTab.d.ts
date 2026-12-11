import { type ReactNode } from 'react';
import type { TidyGroupSheetData } from '../host-api';
/** GroupInventoryTab.svelte at f4e01c7. The embedded host panel owns stock
 * transfers and edits; these shared tables project only authorized snapshots. */
export declare function GroupInventoryTab({ group, onOpenMember, inventoryPanel }: {
    group: TidyGroupSheetData;
    onOpenMember?: (id: string) => void;
    inventoryPanel?: ReactNode;
}): import("react").JSX.Element;
