import type { TidyCharacterContext } from '../types';
/** CharacterSheetTab.svelte dispatches to the same inventory, feature and
 * spell tables. Activation groups require host activity metadata; the port
 * groups by known origin/type and keeps existing combat panels. */
export declare function ActionsTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
