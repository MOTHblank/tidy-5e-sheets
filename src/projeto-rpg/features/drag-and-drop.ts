import type { DragEvent as ReactDragEvent } from 'react';

export const TIDY_DRAG_MIME = 'application/x-tidy5e-drag';

export type TidyDragPayload =
  | { kind: 'item'; docId: string; itemId: string; sourceSection?: string }
  | { kind: 'spell'; docId: string; spellId: string }
  | { kind: 'pin'; docId: string; pinId: string }
  | { kind: 'section'; docId: string; sectionKey: string }
  | { kind: 'compendium-item'; itemId: string; name: string }
  | { kind: 'actor'; actorId: string; actorType: string };

export function serializeDragPayload(payload: TidyDragPayload): string {
  return JSON.stringify(payload);
}

export function parseDragPayload(raw: string | null | undefined): TidyDragPayload | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'object' && parsed !== null && 'kind' in parsed) {
      return parsed as TidyDragPayload;
    }
    return null;
  } catch {
    return null;
  }
}

export function createDragHandlers(payload: TidyDragPayload) {
  return {
    draggable: true,
    onDragStart: (e: ReactDragEvent) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData(TIDY_DRAG_MIME, serializeDragPayload(payload));
      e.dataTransfer.setData('text/plain', serializeDragPayload(payload));
    },
  };
}

export function createDropZoneHandlers(params: {
  accept?: readonly TidyDragPayload['kind'][];
  onDrop: (payload: TidyDragPayload, event: ReactDragEvent) => void;
  onDragStateChange?: (over: boolean) => void;
}) {
  return {
    onDragOver: (e: ReactDragEvent) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      params.onDragStateChange?.(true);
    },
    onDragLeave: () => {
      params.onDragStateChange?.(false);
    },
    onDrop: (e: ReactDragEvent) => {
      e.preventDefault();
      params.onDragStateChange?.(false);
      const raw = e.dataTransfer.getData(TIDY_DRAG_MIME) || e.dataTransfer.getData('text/plain');
      const payload = parseDragPayload(raw);
      if (!payload) return;
      if (params.accept && !params.accept.includes(payload.kind)) return;
      params.onDrop(payload, e);
    },
  };
}

/** Immutably moves an item in an array from `fromIndex` to `toIndex`. */
export function reorderArray<T>(list: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= list.length ||
    toIndex >= list.length ||
    fromIndex === toIndex
  ) {
    return [...list];
  }
  const next = [...list];
  const [moved] = next.splice(fromIndex, 1);
  if (moved !== undefined) {
    next.splice(toIndex, 0, moved);
  }
  return next;
}
