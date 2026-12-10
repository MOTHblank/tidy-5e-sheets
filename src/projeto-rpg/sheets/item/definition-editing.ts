import type { TidyItemActivity, TidyItemAdvancement } from '../../host-api';

export type ActivityDraft = { name: string; type: string; activation: string; damage: string; save: string; description: string };
export type AdvancementDraft = { title: string; type: string; level: string; summary: string };

/** Configurable types from DND5E.activityTypes (dnd5e@1e7d2d8).
 * Foundry's facility order is explicitly non-configurable; the standalone
 * host has no general executable activity-document creation API. */
export const ACTIVITY_TYPE_CHOICES = [
  { value: 'attack', label: 'Ataque' },
  { value: 'cast', label: 'Conjurar magia' },
  { value: 'check', label: 'Teste de atributo' },
  { value: 'damage', label: 'Dano' },
  { value: 'enchant', label: 'Encantar' },
  { value: 'forward', label: 'Encaminhar atividade' },
  { value: 'heal', label: 'Cura' },
  { value: 'save', label: 'Salvaguarda' },
  { value: 'summon', label: 'Invocar' },
  { value: 'teleport', label: 'Teletransportar' },
  { value: 'transform', label: 'Transformar' },
  { value: 'utility', label: 'Utilidade' },
] as const;

export function activityTypeLabel(type: string): string {
  return ACTIVITY_TYPE_CHOICES.find(choice => choice.value === type)?.label ?? type;
}

export function activityFieldVisibility(draft: ActivityDraft): { damage: boolean; save: boolean; damageLabel: string } {
  const known = ACTIVITY_TYPE_CHOICES.some(choice => choice.value === draft.type);
  return {
    // Keep imported free-form data visible even if not typical of the type.
    damage: !known || ['attack', 'damage', 'save', 'heal'].includes(draft.type) || !!draft.damage.trim(),
    save: !known || draft.type === 'save' || !!draft.save.trim(),
    damageLabel: draft.type === 'heal' ? 'Fórmula de cura' : 'Fórmula de dano',
  };
}

export function activityDraft(entry?: TidyItemActivity): ActivityDraft {
  return { name: entry?.name ?? '', type: entry?.type ?? '', activation: entry?.activation ?? '', damage: entry?.damage ?? '', save: entry?.save ?? '', description: entry?.description ?? '' };
}
export function advancementDraft(entry?: TidyItemAdvancement): AdvancementDraft {
  return { title: entry?.title ?? '', type: entry?.type ?? '', level: String(entry?.level ?? 1), summary: entry?.summary ?? '' };
}

export function parseActivity(id: string, draft: ActivityDraft, before?: TidyItemActivity): TidyItemActivity | undefined {
  const name = draft.name.trim(), type = before?.type ?? draft.type.trim();
  if (!id || !name || !type.trim() || type === 'order') return undefined;
  if (before && (before.id !== id || draft.type !== before.type)) return undefined;
  if (!before && !ACTIVITY_TYPE_CHOICES.some(choice => choice.value === type)) return undefined;
  // Preserve opaque host/extension properties on existing definitions while
  // allowing the explicitly editable optional strings to be cleared.
  const next: TidyItemActivity = { ...before, id, name, type };
  for (const key of ['activation', 'damage', 'save', 'description'] as const) {
    const value = draft[key].trim();
    if (value) next[key] = value; else delete next[key];
  }
  return next;
}

export function parseAdvancement(id: string, draft: AdvancementDraft, before?: TidyItemAdvancement): TidyItemAdvancement | undefined {
  const title = draft.title.trim(), type = draft.type.trim(), level = Number(draft.level);
  if (!id || !title || !type || !/^\\d+$/.test(draft.level.trim()) || !Number.isInteger(level) || level < 0 || level > 20 || (before && before.id !== id)) return undefined;
  const next: TidyItemAdvancement = { ...before, id, title, type, level };
  if (draft.summary.trim()) next.summary = draft.summary.trim(); else delete next.summary;
  return next;
}

/** Apply only to the entry that was opened, preserving other concurrent edits. */
export function replaceEntry<T extends { id: string }>(entries: readonly T[], before: T | undefined, next: T): T[] | undefined {
  const current = entries.find(entry => entry.id === next.id);
  if (before === undefined) return current === undefined ? [...entries, next] : undefined;
  if (before.id !== next.id || current === undefined || JSON.stringify(current) !== JSON.stringify(before)) return undefined;
  return entries.map(entry => entry.id === next.id ? next : entry);
}
