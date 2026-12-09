import type { TableDomain } from './table-layout';

export interface ItemSection<T> { key: string; title: string; rows: T[] }
export function assignedSection(assignments: Readonly<Record<string,string>>, id: string): string | undefined {
  return Object.hasOwn(assignments,id) ? assignments[id]?.trim() || undefined : undefined;
}
/** Upstream custom section flags redirect presentation, never the source document.
 * Keep domains separate because their column and action registries differ. */
export function applyCustomSections<T>(sections: readonly ItemSection<T>[], domain: TableDomain, assignments: Readonly<Record<string,string>>, id: (row:T)=>string): ItemSection<T>[] {
  const defaults: ItemSection<T>[] = [];
  const custom = new Map<string, ItemSection<T>>();
  for (const section of sections) {
    const remaining: T[] = [];
    for (const row of section.rows) {
      const title = assignedSection(assignments,id(row));
      if (!title) { remaining.push(row); continue; }
      const key = 'custom:' + domain + ':' + title;
      const target = custom.get(key) ?? {key,title,rows:[]};
      target.rows.push(row);
      custom.set(key,target);
    }
    if (remaining.length) defaults.push({...section, rows:remaining});
  }
  return [...defaults,...custom.values()];
}
