import type { ProjetoRpgDerivedSheet, ProjetoRpgIntent, SessionCharacter } from './host-api';
import type { SpellbookSection } from './spellbook';

type Casting = Pick<ProjetoRpgDerivedSheet['spellcasting'], 'slots' | 'pactSlots'>;
type Spent = SessionCharacter['spellSlotsSpent'];
type SlotRef = { level: number } | 'pact';

export interface SpellSlotPool {
  key: string;
  label: string;
  slot: SlotRef;
  level: number;
  total: number;
  available: number;
  created: number;
}

/** Presentation mirror of the host rules-engine availableSpellSlots helper.
 * The host still computes and validates every spend/restore; no optimistic state. */
export function spellSlotPools(casting: Casting, spent: Spent | undefined): SpellSlotPool[] {
  if (!spent) return [];
  const pools: SpellSlotPool[] = [];
  for (let level = 1; level <= 9; level++) {
    const created = spent.created?.[String(level)] ?? 0;
    const total = (casting.slots[level - 1] ?? 0) + created;
    if (total <= 0) continue;
    pools.push({
      key: 'level:' + level, label: 'Espaços compartilhados — ' + level + 'º círculo', slot: { level },
      level, total, created, available: Math.max(0, total - (spent.byLevel[String(level)] ?? 0)),
    });
  }
  const pact = casting.pactSlots;
  if (pact && pact.count > 0) {
    pools.push({ key: 'pact', label: 'Magia de Pacto — ' + pact.level + 'º círculo', slot: 'pact',
      level: pact.level, total: pact.count, available: Math.max(0, pact.count - spent.pact), created: 0 });
  }
  return pools;
}

/** A shared pool is not owned by a class. Place it in an unambiguous level
 * header only, or a dedicated resource header when sorting/filtering or
 * multiclass grouping makes that association ambiguous. Pact is always separate. */
export function assignSpellSlotHeaders(pools: readonly SpellSlotPool[], visibleSections: readonly SpellbookSection[], hiddenSectionKeys: readonly string[] = []): { pool: SpellSlotPool; sectionKey?: string }[] {
  return pools.map(pool => {
    const matches = pool.slot === 'pact' ? [] : visibleSections.filter(section =>
      !hiddenSectionKeys.includes(section.key) && section.key.startsWith('spell:class:') &&
      section.key.endsWith(':' + pool.level) &&
      section.rows.length > 0 && section.rows.every(row => row.level === pool.level));
    const match = matches.length === 1 ? matches[0] : undefined;
    return match ? { pool, sectionKey: match.key } : { pool };
  });
}

/** Only issue one host-supported delta; never set arbitrary counts locally. */
export function spellSlotIntent(characterId: string, pool: SpellSlotPool, change: 'spend' | 'restore', canEdit: boolean): ProjetoRpgIntent | undefined {
  if (!canEdit || (change === 'spend' ? pool.available <= 0 : pool.available >= pool.total)) return undefined;
  return { kind: change === 'spend' ? 'spell_slot.spend' : 'spell_slot.restore', data: { characterId, slot: pool.slot } };
}
