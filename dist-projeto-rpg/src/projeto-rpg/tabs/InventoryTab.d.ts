import { type ItemTableControls } from '../components/TidyItemTable';
import type { InventoryLine } from '../host-api';
import type { TidyCharacterContext } from '../types';
export declare function InventoryTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
/** Native InventoryTable sections; keep host-specific item types and unknowns. */
export declare function inventorySections(ctx: TidyCharacterContext, controls: ItemTableControls, source?: readonly InventoryLine[], includeEmpty?: boolean): import("../features/custom-item-sections").ItemSection<InventoryLine>[];
export declare function InventoryTables({ ctx, controls, sections, showActivityUses }: {
    ctx: TidyCharacterContext;
    controls: ItemTableControls;
    sections: ReturnType<typeof inventorySections>;
    showActivityUses?: boolean;
}): import("react").JSX.Element;
