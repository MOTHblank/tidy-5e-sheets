import type { TidyItemActivity, TidyItemAdvancement } from '../../host-api';

export type ActivityDraft = { name: string; type: string; activation: string; damage: string; save: string; description: string };
export type AdvancementDraft = { title: string; type: string; level: string; summary: string };

export function activityDraft(entry?: TidyItemActivity): ActivityDraft {
  return { name: entry?.name ?? '', type: entry?.type ?? '', activation: entry?.activation ?? '', damage: entry?.damage ?? '', save: entry?.save ?? '', description: entry?.description ?? '' };
}
export function advancementDraft(entry?: TidyItemAdvancement): AdvancementDraft {
  return { title: entry?.title ?? '', type: entry?.type ?? '', level: String(entry?.level ?? 1), summary: entry?.summary ?? '' };
}

export function parseActivity(id: string, draft: ActivityDraft): TidyItemActivity | undefined {
  const name = draft.name.trim(), type = draft.type.trim();
  if (!name || !type) return undefined;
  const optional = (key: 'activation' | 'damage' | 'save' | 'description') => draft[key].trim() ? { [key]: draft[key].trim() } : {};
  return { id, name, type, ...optional('activation'), ...optional('damage'), ...optional('save'), ...optional('description') };
}

export function parseAdvancement(id: string, draft: AdvancementDraft): TidyItemAdvancement | undefined {
  const title = draft.title.trim(), type = draft.type.trim(), level = Number(draft.level);
  if (!title || !type || !draft.level.trim() || !Number.isInteger(level) || level < 0 || level > 20) return undefined;
  return { id, title, type, level, ...(draft.summary.trim() ? { summary: draft.summary.trim() } : {}) };
}

/** Apply only to the entry that was opened, preserving other concurrent edits. */
export function replaceEntry<T extends { id: string }>(entries: readonly T[], before: T | undefined, next: T): T[] | undefined {
  const current = entries.find(entry => entry.id === next.id);
  if (before === undefined) return current === undefined ? [...entries, next] : undefined;
  if (before.id !== next.id || current === undefined || JSON.stringify(current) !== JSON.stringify(before)) return undefined;
  return entries.map(entry => entry.id === next.id ? next : entry);
}
