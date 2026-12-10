import type { TidyItemAdvancement } from '../../host-api';

export interface AdvancementSection {
  key: string;
  level: number | undefined;
  label: string;
  rows: TidyItemAdvancement[];
}

/** Mirror upstream sections by level, without interpreting grants or applied
 * state. Keep the host's order within each level and unknown levels visible. */
export function advancementSections(entries: readonly TidyItemAdvancement[]): AdvancementSection[] {
  const groups = new Map<number | undefined, TidyItemAdvancement[]>();
  for (const entry of entries) {
    const level = Number.isInteger(entry.level) && entry.level >= 0 && entry.level <= 20 ? entry.level : undefined;
    const rows = groups.get(level) ?? [];
    rows.push(entry);
    groups.set(level, rows);
  }
  return [...groups].sort(([a], [b]) => (a ?? -1) - (b ?? -1)).map(([level, rows]) => ({
    key: level === undefined ? 'unconfigured' : String(level),
    level,
    label: level === undefined ? 'Nível não configurado' : level === 0 ? 'Qualquer nível' : 'Nível ' + level,
    rows,
  }));
}

export function changeAdvancement(entries: readonly TidyItemAdvancement[], expected: TidyItemAdvancement, operation: 'duplicate' | 'delete', unlocked: boolean, newId?: string): TidyItemAdvancement[] | undefined {
  if (!unlocked) return undefined;
  const current = entries.find(entry => entry.id === expected.id);
  if (!current || JSON.stringify(current) !== JSON.stringify(expected)) return undefined;
  if (operation === 'delete') return entries.filter(entry => entry.id !== current.id);
  if (!newId || entries.some(entry => entry.id === newId)) return undefined;
  return [...entries, { ...structuredClone(current), id: newId, title: current.title + ' (cópia)' }];
}
