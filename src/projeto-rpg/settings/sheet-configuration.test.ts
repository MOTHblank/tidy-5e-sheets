import { describe, expect, it } from 'vitest';
import { applyTabConfiguration, documentConfigurationKey, effectiveTabConfiguration, partitionHeaderControls, toTabConfiguration } from './sheet-configuration';
import { DEFAULT_TIDY_SETTINGS, TidySettingsStore } from './store';

const a = { id: 'a', title: 'A' };
const b = { id: 'b', title: 'B' };
const c = { id: 'c', title: 'C' };
const config = toTabConfiguration([{ ...b, show: true }, { ...a, show: false }]);
describe('sheet presentation configuration', () => {
  it('orders and hides only supplied tabs, retaining new extensions', () => {
    expect(applyTabConfiguration([a,b,c], config).map(t => t.id)).toEqual(['b','c']);
    expect(applyTabConfiguration([c], config)).toEqual([c]);
  });
  it('keeps one reachable tab when every available tab is hidden', () => {
    expect(applyTabConfiguration([a], config)).toEqual([a]);
  });
  it('uses per-document overrides without changing other sheets', () => {
    const target = { documentName: 'Actor', type: 'character', id: 'one' };
    const state = { ...DEFAULT_TIDY_SETTINGS, tabConfiguration: { Actor: { character: config } },
      documentTabConfiguration: { [documentConfigurationKey(target)]: { tabs: {} } } };
    expect(effectiveTabConfiguration(state, target)).toEqual({ tabs: {} });
    expect(effectiveTabConfiguration(state, { ...target, id: 'two' })).toEqual(config);
  });
  it('persists scoped document configurations', () => {
    const data = new Map<string,string>();
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key,value); } };
    const scope = { campaignId: 'c', playerId: 'p' };
    const store = new TidySettingsStore(storage,scope);
    store.set('documentTabConfiguration', { one: config });
    expect(new TidySettingsStore(storage,scope).get('documentTabConfiguration')).toEqual({ one: config });
    expect(new TidySettingsStore(storage,{...scope,playerId:'q'}).get('documentTabConfiguration')).toEqual({});
  });
  it('never resurrects hidden or unavailable header controls', () => {
    const control = { id:'a', label:'A', icon:'fa' };
    expect(partitionHeaderControls([control], { header: [], menu: ['a','missing'] })).toEqual({header:[],menu:[control]});
  });
});
