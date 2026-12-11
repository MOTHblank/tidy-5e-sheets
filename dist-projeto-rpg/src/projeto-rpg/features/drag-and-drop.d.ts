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
/** Identifiers are opaque: never trim or normalize a source identity into another. */
export declare function validDragIdentity(value: unknown): value is string;
export declare function parseDragPayload(raw: string | null | undefined): TidyDragPayload | null;
export declare function tidyDragKindMime(kind: TidyDragPayload['kind']): string;
export declare function advertisedDragKind(types: readonly string[]): TidyDragPayload['kind'] | null;
export declare function acceptsTidyDrag(types: readonly string[], accept?: readonly TidyDragPayload['kind'][]): boolean;
type DragData = Pick<DataTransfer, 'types' | 'getData'>;
export declare function readTidyDrop(data: DragData, accept?: readonly TidyDragPayload['kind'][]): TidyDragPayload | null;
export declare function createDragHandlers(payload: TidyDragPayload): {
    draggable: boolean;
    onDragStart: (e: ReactDragEvent) => void;
};
export declare function createDropZoneHandlers(params: {
    accept?: readonly TidyDragPayload['kind'][];
    /** Current eligibility, including nested recipient boundaries, before highlighting. */
    canTarget?: (event: ReactDragEvent) => boolean;
    canDrop?: (payload: TidyDragPayload, event: ReactDragEvent) => boolean;
    onDrop: (payload: TidyDragPayload, event: ReactDragEvent) => void;
    onDragStateChange?: (over: boolean) => void;
}): {
    onDragOver: (e: ReactDragEvent) => void;
    onDragLeave: (e: ReactDragEvent) => void;
    onDrop: (e: ReactDragEvent) => void;
};
/** Immutably moves an item in an array from `fromIndex` to `toIndex`. */
export declare function reorderArray<T>(list: readonly T[], fromIndex: number, toIndex: number): T[];
export {};
