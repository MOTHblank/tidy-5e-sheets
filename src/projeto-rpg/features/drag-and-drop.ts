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

const MAX_DRAG_PAYLOAD_LENGTH = 16_384;

export function parseDragPayload(raw: string | null | undefined): TidyDragPayload | null {
  if (!raw || raw.length > MAX_DRAG_PAYLOAD_LENGTH) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const p = parsed as Record<string, unknown>;
    const valid = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
    switch (p.kind) {
      case 'item':
        if (!valid(p.docId) || !valid(p.itemId) || (p.sourceSection !== undefined && !valid(p.sourceSection))) return null;
        return { kind: 'item', docId: p.docId, itemId: p.itemId, ...(typeof p.sourceSection === 'string' ? { sourceSection: p.sourceSection } : {}) };
      case 'spell':
        return valid(p.docId) && valid(p.spellId) ? { kind: 'spell', docId: p.docId, spellId: p.spellId } : null;
      case 'pin':
        return valid(p.docId) && valid(p.pinId) ? { kind: 'pin', docId: p.docId, pinId: p.pinId } : null;
      case 'section':
        return valid(p.docId) && valid(p.sectionKey) ? { kind: 'section', docId: p.docId, sectionKey: p.sectionKey } : null;
      case 'compendium-item':
        return valid(p.itemId) && valid(p.name) ? { kind: 'compendium-item', itemId: p.itemId, name: p.name } : null;
      case 'actor':
        return valid(p.actorId) && valid(p.actorType) ? { kind: 'actor', actorId: p.actorId, actorType: p.actorType } : null;
      default:
        return null;
    }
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
      if (!Array.from(e.dataTransfer.types).some((type) => type === TIDY_DRAG_MIME || type === 'text/plain')) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      params.onDragStateChange?.(true);
    },
    onDragLeave: () => {
      params.onDragStateChange?.(false);
    },
    onDrop: (e: ReactDragEvent) => {
      params.onDragStateChange?.(false);
      const raw = e.dataTransfer.getData(TIDY_DRAG_MIME) || e.dataTransfer.getData('text/plain');
      const payload = parseDragPayload(raw);
      if (!payload) return;
      if (params.accept && !params.accept.includes(payload.kind)) return;
      e.preventDefault();
      e.stopPropagation();
      params.onDrop(payload, e);
    },
  };
}

/** Immutably moves an item in an array from `fromIndex` to `toIndex`. */
export function reorderArray<T>(list: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (
    !Number.isInteger(fromIndex) || !Number.isInteger(toIndex) ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= list.length ||
    toIndex >= list.length ||
    fromIndex === toIndex
  ) {
    return [...list];
  }
  const next = [...list];
  const moved = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, ...moved);
  return next;
}
