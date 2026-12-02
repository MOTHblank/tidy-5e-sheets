import { useCallback, useState } from 'react';
import { tidySettingsStore } from '../settings/store';

// --- Configurable Responsive Column Loadouts ---

export interface ColumnSpec {
  key: string;
  label: string;
  widthPx: number;
  /** Higher priority columns remain visible longer as the sheet narrows. */
  priority: number;
  required?: boolean;
}

/**
 * Resolves which table columns remain visible for a given container width,
 * preserving primary label space and hiding lowest-priority columns first
 * (matching Tidy 5e Quadrone's responsive column loadout algorithm).
 */
export function resolveVisibleColumns(
  columns: readonly ColumnSpec[],
  containerWidthPx: number,
  minPrimaryWidthPx = 220,
): ColumnSpec[] {
  if (containerWidthPx <= 0) return [...columns];
  const budget = Math.max(0, containerWidthPx - minPrimaryWidthPx);

  const required = columns.filter((c) => c.required);
  const optional = columns.filter((c) => !c.required).sort((a, b) => b.priority - a.priority);

  let used = required.reduce((sum, c) => sum + c.widthPx, 0);
  const visibleKeys = new Set(required.map((c) => c.key));

  for (const col of optional) {
    if (used + col.widthPx <= budget) {
      visibleKeys.add(col.key);
      used += col.widthPx;
    }
  }

  return columns.filter((c) => visibleKeys.has(c.key));
}

// --- Custom Sections Assignment & Ordering ---

const CUSTOM_SECTION_PREFIX = 'tidy5e:projeto-rpg:custom-sections:';

export interface CustomSectionMap {
  /** Maps item/feature/spell ID → custom section name. */
  assignments: Record<string, string>;
  /** Custom ordering of section keys. */
  sectionOrder: string[];
}

export function loadCustomSections(docId: string): CustomSectionMap {
  try {
    const raw = globalThis.localStorage?.getItem(`${CUSTOM_SECTION_PREFIX}${docId}`);
    if (!raw) return { assignments: {}, sectionOrder: [] };
    const parsed = JSON.parse(raw) as Partial<CustomSectionMap>;
    return {
      assignments: parsed.assignments ?? {},
      sectionOrder: Array.isArray(parsed.sectionOrder) ? parsed.sectionOrder : [],
    };
  } catch {
    return { assignments: {}, sectionOrder: [] };
  }
}

export function saveCustomSections(docId: string, data: CustomSectionMap): void {
  try {
    globalThis.localStorage?.setItem(`${CUSTOM_SECTION_PREFIX}${docId}`, JSON.stringify(data));
  } catch {
    // Ignore quota errors
  }
}

export function useCustomSections(docId: string) {
  const [data, setData] = useState<CustomSectionMap>(() => loadCustomSections(docId));

  const assignSection = useCallback(
    (entryId: string, sectionName: string | null) => {
      setData((prev) => {
        const nextAssignments = { ...prev.assignments };
        if (sectionName === null || sectionName.trim() === '') {
          delete nextAssignments[entryId];
        } else {
          nextAssignments[entryId] = sectionName.trim();
        }
        const next = { ...prev, assignments: nextAssignments };
        saveCustomSections(docId, next);
        return next;
      });
    },
    [docId],
  );

  const setSectionOrder = useCallback(
    (order: string[]) => {
      setData((prev) => {
        const next = { ...prev, sectionOrder: order };
        saveCustomSections(docId, next);
        return next;
      });
    },
    [docId],
  );

  return {
    assignments: data.assignments,
    sectionOrder: data.sectionOrder,
    assignSection,
    setSectionOrder,
  };
}

// --- Sheet Pins (Pinned Cards on Sheet Tab) ---

const PINS_STORAGE_PREFIX = 'tidy5e:projeto-rpg:pins:';

export interface SheetPin {
  id: string;
  kind: 'attack' | 'item' | 'spell' | 'feature' | 'custom';
  label: string;
  subtitle?: string;
  badge?: string;
}

export function loadSheetPins(docId: string): SheetPin[] {
  try {
    const raw = globalThis.localStorage?.getItem(`${PINS_STORAGE_PREFIX}${docId}`);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SheetPin[]) : [];
  } catch {
    return [];
  }
}

export function useSheetPins(docId: string) {
  const [pins, setPins] = useState<SheetPin[]>(() => loadSheetPins(docId));

  const persist = useCallback(
    (next: SheetPin[]) => {
      try {
        globalThis.localStorage?.setItem(`${PINS_STORAGE_PREFIX}${docId}`, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
    },
    [docId],
  );

  const togglePin = useCallback(
    (pin: SheetPin) => {
      setPins((prev) => {
        const exists = prev.some((p) => p.id === pin.id);
        const next = exists ? prev.filter((p) => p.id !== pin.id) : [...prev, pin];
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const reorderPins = useCallback(
    (nextOrder: SheetPin[]) => {
      setPins(nextOrder);
      persist(nextOrder);
    },
    [persist],
  );

  const isPinned = useCallback((id: string) => pins.some((p) => p.id === id), [pins]);

  return { pins, togglePin, reorderPins, isPinned };
}

// --- Expansion Tracker (Section Collapse + Inline Item Drawers) ---

export function useExpansionTracker(scopeKey: string) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    () => tidySettingsStore.get('sectionExpansionState')[scopeKey] ?? {},
  );

  const isExpanded = useCallback(
    (key: string, defaultOpen = true): boolean => expanded[key] ?? defaultOpen,
    [expanded],
  );

  const toggle = useCallback(
    (key: string, defaultOpen = true): void => {
      setExpanded((prev) => {
        const current = prev[key] ?? defaultOpen;
        const next = { ...prev, [key]: !current };
        const all = tidySettingsStore.get('sectionExpansionState');
        tidySettingsStore.set('sectionExpansionState', { ...all, [scopeKey]: next });
        return next;
      });
    },
    [scopeKey],
  );

  const expandAll = useCallback(
    (keys: readonly string[]) => {
      setExpanded((prev) => {
        const next = { ...prev };
        for (const k of keys) next[k] = true;
        const all = tidySettingsStore.get('sectionExpansionState');
        tidySettingsStore.set('sectionExpansionState', { ...all, [scopeKey]: next });
        return next;
      });
    },
    [scopeKey],
  );

  const collapseAll = useCallback(
    (keys: readonly string[]) => {
      setExpanded((prev) => {
        const next = { ...prev };
        for (const k of keys) next[k] = false;
        const all = tidySettingsStore.get('sectionExpansionState');
        tidySettingsStore.set('sectionExpansionState', { ...all, [scopeKey]: next });
        return next;
      });
    },
    [scopeKey],
  );

  return { isExpanded, toggle, expandAll, collapseAll };
}
