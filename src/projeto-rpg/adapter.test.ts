import { describe, expect, it } from 'vitest';
import { FoundryBridgeAdapter } from './FoundryBridgeAdapter';
import { tidy5eProjetoRpgApi } from './ProjetoRpgTidyApi';
import { splitModifier } from './adapter';
import type { ProjetoRpgHostBridge, ProjetoRpgIntent } from './host-api';

describe('tidy-sheet adapter helpers', () => {
  it('splits positive, zero, and negative modifiers cleanly', () => {
    expect(splitModifier(4)).toEqual({ sign: '+', value: '4' });
    expect(splitModifier(0)).toEqual({ sign: '+', value: '0' });
    expect(splitModifier(-2)).toEqual({ sign: '-', value: '2' });
  });

  it('dispatches monster and group intents through FoundryBridgeAdapter', async () => {
    const sent: ProjetoRpgIntent[] = [];
    const bridge: ProjetoRpgHostBridge = {
      characterSheet: async () => ({ ok: false, error: { code: 'TEST', message: 'stub' } }),
      sendIntent: async (intent) => {
        sent.push(intent);
        return { ok: true, value: { accepted: true } };
      },
    };
    const adapter = new FoundryBridgeAdapter(bridge);

    expect(await adapter.monsterUse('tok-1', 'breath', 'spend')).toBeNull();
    expect(await adapter.monsterCast('tok-1', 'fireball', 'act-cast')).toBeNull();
    expect(await adapter.monsterSetLair('tok-1', true)).toBeNull();
    expect(await adapter.monsterRest('tok-1', 'long')).toBeNull();
    expect(await adapter.startGroupRest(['pc-1', 'pc-2'], 'short')).toBeNull();
    expect(await adapter.setHeroicInspiration('pc-1', true)).toBeNull();

    expect(sent.map((i) => i.kind)).toEqual([
      'monster.use',
      'monster.cast',
      'monster.lair',
      'monster.rest',
      'rest.start',
      'heroic.set',
    ]);
  });

  it('registers tabs and identifies all ported Quadrone sheet kinds', () => {
    expect(tidy5eProjetoRpgApi.isTidy5eCharacterSheet({ sheetKind: 'character' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eNpcSheet({ sheetKind: 'npc' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eItemSheet({ sheetKind: 'item' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eContainerSheet({ sheetKind: 'container' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eGroupSheet({ sheetKind: 'group' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eEncounterSheet({ sheetKind: 'encounter' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eVehicleSheet({ sheetKind: 'vehicle' })).toBe(true);
    expect(tidy5eProjetoRpgApi.isTidy5eFactionSheet({ sheetKind: 'faction' })).toBe(true);
  });
});
