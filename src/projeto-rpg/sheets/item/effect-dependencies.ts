import type { TidyItemActivity, TidyItemEffect, TidyItemSheetData } from '../../host-api';

type Kind = 'activities' | 'effects';
const key = (kind: Kind, id: string): string => kind + ':' + id;
function unique<T extends { id: string }>(rows: readonly T[]): T[] {
  return rows.filter(row => !!row.id && rows.filter(other => other.id === row.id).length === 1);
}
export function riderOptions(item: TidyItemSheetData, sourceId: string, kind: Kind): { id: string; name: string }[] {
  return kind === 'activities' ? unique(item.activities ?? []).filter(row => row.type !== 'order')
    : unique(item.effects ?? []).filter(row => row.id !== sourceId);
}
export function activityRiderReferenced(effects: readonly TidyItemEffect[], id: string): boolean {
  return effects.some(row => row.configuration?.riders?.activities?.includes(id));
}
export function effectRiderReferenced(effects: readonly TidyItemEffect[], id: string): boolean {
  return effects.some(row => row.id !== id && row.configuration?.riders?.effects?.includes(id));
}
function replace<T extends { id: string }>(rows: readonly T[], entry: T): T[] {
  return [...rows.filter(row => row.id !== entry.id), entry];
}
/** Detect paths returning to the edited node, across activities, forward
 * targets, applied effects and enchantment riders. No external item graph
 * is available. Iterative traversal avoids recursion on imported graphs. */
function returnsToSource(activities: readonly TidyItemActivity[], effects: readonly TidyItemEffect[], source: string): boolean {
  const graph = new Map<string, string[]>();
  for (const row of activities) {
    const next = (row.configuration?.appliedEffects ?? []).map(effect => key('effects', effect.effectId));
    if (row.type === 'forward' && row.forwardTargetId) next.push(key('activities', row.forwardTargetId));
    graph.set(key('activities', row.id), next);
  }
  for (const row of effects) {
    const riders = row.configuration?.riders;
    graph.set(key('effects', row.id), [...(riders?.activities ?? []).map(id => key('activities', id)), ...(riders?.effects ?? []).map(id => key('effects', id))]);
  }
  const seen = new Set<string>(), pending = [...(graph.get(source) ?? [])];
  while (pending.length) {
    const node = pending.pop();
    if (node === undefined || seen.has(node)) continue;
    if (node === source) return true;
    seen.add(node);
    for (const next of graph.get(node) ?? []) pending.push(next);
  }
  return false;
}
export function validEffectRiders(item: TidyItemSheetData, entry: TidyItemEffect): boolean {
  const riders = entry.configuration?.riders;
  if (!riders) return true;
  if (entry.configuration?.kind !== 'enchantment') return false;
  for (const kind of ['activities', 'effects'] as const) {
    const available = new Set(riderOptions(item, entry.id, kind).map(row => row.id));
    const refs = riders[kind] ?? [];
    if (new Set(refs).size !== refs.length || refs.some(id => !available.has(id))) return false;
  }
  return !returnsToSource(item.activities ?? [], replace(item.effects ?? [], entry), key('effects', entry.id));
}
export function activityCreatesCycle(activities: readonly TidyItemActivity[], effects: readonly TidyItemEffect[], entry: TidyItemActivity): boolean {
  return returnsToSource(replace(activities, entry), effects, key('activities', entry.id));
}
