import type { ProjetoRpgDerivedSheet, TidyProgressionSource } from '../host-api';

export const FEATURE_CATEGORIES = [
  { key: 'class', label: 'Classes' },
  { key: 'subclass', label: 'Subclasses' },
  { key: 'species', label: 'Espécie' },
  { key: 'background', label: 'Antecedente' },
  { key: 'feat', label: 'Talentos' },
  { key: 'other', label: 'Outras origens' },
] as const;
export type FeatureCategory = typeof FEATURE_CATEGORIES[number]['key'];
type Source = { id: string; name: string; kind?: string };
type Identity = Pick<ProjetoRpgDerivedSheet, 'classes' | 'speciesId' | 'backgroundId'>;

/** Prefer the native source kind. Older bridges may omit it; only unique
 * matching progression identities are safe fallbacks. */
export function featureCategory(source: Source, sheet: Identity): FeatureCategory {
  if (source.kind !== undefined) return FEATURE_CATEGORIES.find(row => row.key === source.kind)?.key ?? 'other';
  const candidates: FeatureCategory[] = [];
  if (sheet.classes.some(row => row.classId === source.id)) candidates.push('class');
  if (sheet.classes.some(row => row.subclassId === source.id)) candidates.push('subclass');
  if (sheet.speciesId === source.id) candidates.push('species');
  if (sheet.backgroundId === source.id) candidates.push('background');
  return candidates.length === 1 ? candidates[0]! : 'other';
}

export function progressionForFeatureSection(section: { key: string; rows: readonly { source: Source }[] }, sources?: readonly TidyProgressionSource[]) {
  if (!section.key.startsWith('feature:') || !section.rows.length) return undefined;
  const first = section.rows[0]!.source;
  if (section.key !== 'feature:' + first.id || section.rows.some(row => row.source.id !== first.id || row.source.kind !== first.kind)) return undefined;
  const matches = (sources ?? []).filter(row => row.id === first.id && (first.kind === undefined || first.kind === row.kind));
  return matches.length === 1 ? { kind: matches[0]!.kind, id: matches[0]!.id } : undefined;
}

export interface ActivityRow {
  id: string; name: string; source: Source; activation?: string;
  resource?: string; balance?: string; costLabel?: string;
  originFeatureId?: string; manual: boolean; duringShortRest: boolean;
}
const object = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const text = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const integer = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

/** Read only the host's explicit activity/resource IDs. A shared pool is not
 * an activity-specific use count; display the raw balance and cost separately. */
export function featureActivityRows(uses: readonly unknown[] | undefined, resources: readonly unknown[] | undefined,
  spent: Readonly<Partial<Record<string, number>>>): ActivityRow[] {
  const counts = new Map<string, number>();
  for (const use of uses ?? []) if (object(use) && text(use.id)) counts.set(use.id, (counts.get(use.id) ?? 0) + 1);
  const pool = (id: string) => {
    const matches = (resources ?? []).filter(value => object(value) && value.id === id);
    const resource = matches[0];
    if (matches.length !== 1 || !object(resource) || !text(resource.name) || !integer(resource.max) || resource.max === 0) return undefined;
    const used = Object.hasOwn(spent, id) ? spent[id] : 0;
    if (!integer(used)) return undefined;
    return { name: resource.name, balance: Math.max(0, resource.max - used) + '/' + resource.max };
  };
  return (uses ?? []).flatMap(use => {
    if (!object(use) || !text(use.id) || counts.get(use.id) !== 1 || !text(use.name) ||
        !object(use.source) || !text(use.source.id) || !text(use.source.name)) return [];
    const source: Source = { id: use.source.id, name: use.source.name, ...(text(use.source.kind) ? { kind: use.source.kind } : {}) };
    const row: ActivityRow = { id: use.id, name: use.name, source,
      manual: use.onHit === undefined, duringShortRest: use.during === 'short_rest',
      ...(text(use.originFeatureId) ? { originFeatureId: use.originFeatureId } : {}),
      ...(text(use.action) ? { activation: use.action } : {}) };
    if (object(use.cost) && text(use.cost.resourceId) && integer(use.cost.amount) && use.cost.amount > 0) {
      const primary = pool(use.cost.resourceId);
      row.resource = primary?.name ?? use.cost.resourceId;
      row.balance = primary?.balance;
      row.costLabel = use.cost.amount + ' · ' + row.resource;
      const fallback = use.cost.fallback;
      if (object(fallback) && text(fallback.resourceId) && integer(fallback.amount) && fallback.amount > 0) {
        row.costLabel += ' / ' + fallback.amount + ' · ' + (pool(fallback.resourceId)?.name ?? fallback.resourceId);
      }
    } else if (object(use.slotCost) && integer(use.slotCost.minLevel) && integer(use.slotCost.maxLevel) && use.slotCost.minLevel > 0 && use.slotCost.maxLevel >= use.slotCost.minLevel) {
      row.costLabel = 'Espaço ' + use.slotCost.minLevel + '–' + use.slotCost.maxLevel;
    }
    return [row];
  });
}


/** A same-named activity or a shared resource does not establish ownership. */
export function activitiesForFeature(activities: readonly ActivityRow[], source: Source, featureId: string): ActivityRow[] {
  return activities.filter(row => row.originFeatureId === featureId && row.source.id === source.id && row.source.kind === source.kind);
}

export function mayOpenFeatureActivity(activity: ActivityRow, shortRest: boolean): boolean {
  return activity.manual && (!activity.duringShortRest || shortRest);
}
