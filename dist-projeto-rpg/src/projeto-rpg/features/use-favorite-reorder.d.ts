import { type DragEvent } from 'react';
import type { TidyCharacterContext } from '../types';
import type { ContextMenuItem } from '../context-menu/FloatingContextMenu';
import { type FavoritePosition } from './favorite-order';
/** Reorder only live identities from this mounted surface. No document transfer. */
export declare function useFavoriteReorder(ctx: TidyCharacterContext, visibleIds: readonly string[], active: boolean, mime: string, surface: string): {
    enabled: boolean;
    handlers: (id: string, name: string) => {
        draggable: boolean;
        tabIndex: number | undefined;
        'aria-label': string | undefined;
        'aria-keyshortcuts': string | undefined;
        'data-tidy-draggable': string | undefined;
        'data-favorite-drop-position': FavoritePosition | undefined;
        style: {
            boxShadow: string;
        } | undefined;
        onDragStart: (event: DragEvent<HTMLElement>) => void;
        onDragEnd: () => void;
        onDragOver: (event: DragEvent<HTMLElement>) => void;
        onDragLeave: (event: DragEvent<HTMLElement>) => void;
        onDrop: (event: DragEvent<HTMLElement>) => void;
    };
    keyboard: (event: import("react").KeyboardEvent<HTMLElement>, id: string) => void;
    menu: (id: string) => ContextMenuItem[];
};
