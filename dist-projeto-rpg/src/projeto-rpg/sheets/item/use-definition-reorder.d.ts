import { type DragEvent, type KeyboardEvent } from 'react';
import type { ContextMenuItem } from '../../context-menu/FloatingContextMenu';
import { type DefinitionPosition } from './definition-order';
type Row = {
    id: string;
};
export declare function useDefinitionReorder<T extends Row>(params: {
    scope: string;
    rows: readonly T[];
    enabled: boolean;
    group: (row: T) => string | undefined;
    mime: string;
    onChange: (rows: T[]) => void;
}): {
    handlers: (id: string, name: string) => {
        draggable: boolean;
        'data-tidy-draggable': string | undefined;
        tabIndex: number | undefined;
        'aria-label': string | undefined;
        'aria-keyshortcuts': string | undefined;
        'data-definition-drop-position': DefinitionPosition | undefined;
        style: {
            boxShadow: string;
        } | undefined;
        onDragStart: (event: DragEvent<HTMLElement>) => void;
        onDragEnd: () => void;
        onDragOver: (event: DragEvent<HTMLElement>) => void;
        onDragLeave: (event: DragEvent<HTMLElement>) => void;
        onDrop: (event: DragEvent<HTMLElement>) => void;
    };
    keyboard: (event: KeyboardEvent<HTMLElement>, id: string) => void;
    menu: (id: string) => ContextMenuItem[];
};
export {};
