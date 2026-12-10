import type { TidyCharacterContext } from '../types';
/** Native SidebarTabFavorites/FavoriteRollButton layout. Resolve persisted
 * identifiers against the current authorized sheet, never cached rules data. */
export declare function CharacterFavorites({ ctx, visible }: {
    ctx: TidyCharacterContext;
    visible: boolean;
}): import("react").JSX.Element;
