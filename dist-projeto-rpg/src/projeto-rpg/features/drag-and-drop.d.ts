import type { DragEvent as ReactDragEvent } from 'react';
export declare const TIDY_DRAG_MIME = "application/x-tidy5e-drag";
export type TidyDragPayload = {
    kind: 'item';
    docId: string;
    itemId: string;
    sourceSection?: string;
} | {
    kind: 'spell';
    docId: string;
    spellId: string;
} | {
    kind: 'pin';
    docId: string;
    pinId: string;
} | {
    kind: 'section';
    docId: string;
    sectionKey: string;
} | {
    kind: 'compendium-item';
    itemId: string;
    name: string;
} | {
    kind: 'actor';
    actorId: string;
    actorType: string;
};
export declare function serializeDragPayload(payload: TidyDragPayload): string;
export declare function parseDragPayload(raw: string | null | undefined): TidyDragPayload | null;
export declare function createDragHandlers(payload: TidyDragPayload): {
    draggable: boolean;
    onDragStart: (e: ReactDragEvent) => void;
};
export declare function createDropZoneHandlers(params: {
    accept?: readonly TidyDragPayload['kind'][];
    onDrop: (payload: TidyDragPayload, event: ReactDragEvent) => void;
    onDragStateChange?: (over: boolean) => void;
}): {
    onDragOver: (e: ReactDragEvent) => void;
    onDragLeave: () => void;
    onDrop: (e: ReactDragEvent) => void;
};
/** Immutably moves an item in an array from `fromIndex` to `toIndex`. */
export declare function reorderArray<T>(list: readonly T[], fromIndex: number, toIndex: number): T[];
