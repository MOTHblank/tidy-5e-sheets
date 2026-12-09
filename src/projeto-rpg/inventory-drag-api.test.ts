import { describe, expect, it, vi } from 'vitest';
import { parseDragPayload, reorderArray } from './features/drag-and-drop';
import { FoundryBridgeAdapter } from './FoundryBridgeAdapter';
import { ProjetoRpgTidyApi } from './ProjetoRpgTidyApi';
import type { IpcResult, ProjetoRpgHostBridge, ProjetoRpgIntentOutcome } from './host-api';

const applied: IpcResult<ProjetoRpgIntentOutcome> = { ok: true, value: { status: 'applied' } };
const bridge: ProjetoRpgHostBridge = {
  characterSheet: async () => ({ ok: false, error: { code: 'TEST', message: 'stub' } }),
  sendIntent: async () => applied,
};

describe('drag payload validation', () => {
  it('rejects unknown kinds, missing identifiers, malformed fields and oversized data', () => {
    for (const payload of [
      { kind: 'unknown' }, { kind: 'item', docId: 'pc' },
      { kind: 'spell', docId: 'pc', spellId: 7 },
      { kind: 'actor', actorId: '', actorType: 'npc' },
      { kind: 'item', docId: 'pc', itemId: 'x', sourceSection: false },
    ]) {
      expect(parseDragPayload(JSON.stringify(payload))).toBeNull();
    }
    expect(parseDragPayload(' '.repeat(20_000))).toBeNull();
  });

  it('accepts a valid payload and discards extra fields', () => {
    expect(parseDragPayload(JSON.stringify({ kind: 'item', docId: 'pc', itemId: 'x', extra: true })))
      .toEqual({ kind: 'item', docId: 'pc', itemId: 'x' });
  });

  it('rejects fractional indices and preserves undefined array entries', () => {
    expect(reorderArray(['a', 'b'], 0.5, 1)).toEqual(['a', 'b']);
    expect(reorderArray([undefined, 'a'], 0, 1)).toEqual(['a', undefined]);
  });
});

describe('inventory mutation guard', () => {
  it('rejects malformed quantities and currency without sending intents', async () => {
    const sendIntent = vi.fn(bridge.sendIntent);
    const adapter = new FoundryBridgeAdapter({ ...bridge, sendIntent });
    for (const quantity of [NaN, Infinity, -1, 0, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
      expect(await adapter.updateInventoryItem('pc', 'item', { quantity })).not.toBeNull();
      expect(await adapter.removeInventoryItem('pc', 'item', quantity)).not.toBeNull();
    }
    expect(await adapter.updateCurrency('pc', { pp: 0, gp: -1, ep: 0, sp: 0, cp: 0 })).not.toBeNull();
    expect(sendIntent).not.toHaveBeenCalled();
  });

  it('rejects overlap on the same item and releases the lock when finished', async () => {
    let finish!: (value: IpcResult<ProjetoRpgIntentOutcome>) => void;
    const first = new Promise<IpcResult<ProjetoRpgIntentOutcome>>((resolve) => { finish = resolve; });
    const sendIntent = vi.fn(bridge.sendIntent).mockImplementationOnce(() => first);
    const adapter = new FoundryBridgeAdapter({ ...bridge, sendIntent });
    const pending = adapter.updateInventoryItem('pc', 'item', { quantity: 2 });
    expect(await adapter.removeInventoryItem('pc', 'item')).not.toBeNull();
    expect(await adapter.updateInventoryItem('pc', 'other', { quantity: 3 })).toBeNull();
    finish(applied);
    expect(await pending).toBeNull();
    expect(await adapter.removeInventoryItem('pc', 'item')).toBeNull();
    expect(sendIntent).toHaveBeenCalledTimes(3);
  });
});

describe('extension lifecycle', () => {
  it('notifies readiness only once and does not skip listeners after a failure', () => {
    const api = ProjetoRpgTidyApi.create(bridge);
    const ready = vi.fn();
    api.onReady(() => { throw new Error('extension failure'); });
    api.onReady(ready);
    expect(() => api.markReady()).toThrow(AggregateError);
    expect(ready).toHaveBeenCalledTimes(1);
    api.markReady();
    expect(ready).toHaveBeenCalledTimes(1);
    const late = vi.fn();
    api.onReady(late);
    expect(late).toHaveBeenCalledWith(api);
  });

  it('isolates registered definitions from caller mutations', () => {
    const api = ProjetoRpgTidyApi.create(bridge);
    const tab = { id: 'custom', title: 'Original' };
    api.registerCharacterTab(tab);
    tab.title = 'Changed';
    const snapshot = api.getRegisteredCharacterTabs();
    if (snapshot[0]) snapshot[0].title = 'Changed again';
    expect(api.getRegisteredCharacterTabs()[0]?.title).toBe('Original');
  });
});
