import { describe, expect, it } from 'vitest';
import { applyTabConfiguration, documentConfigurationKey, effectiveTabConfiguration, partitionHeaderControls, setHeaderControlLocation, toHeaderControlConfiguration, toTabConfiguration } from './sheet-configuration';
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

describe('header control configuration bulk actions', () => {
  const controls = [{id:'a',label:'A',icon:'fa'}, {id:'b',label:'B',icon:'fa'}];
  it('moves only registered controls and deduplicates the menu draft', () => {
    expect(setHeaderControlLocation(['hidden','a','a'], ['a','b'], 'menu')).toEqual(['hidden','a','b']);
    expect(setHeaderControlLocation(['hidden','a','b'], ['a','b'], 'header')).toEqual(['hidden']);
  });
  it('preserves the latest unavailable preferences, not a stale draft', () => {
    const previous = { header: ['later','a','old'], menu: ['old','hidden','b'] };
    expect(toHeaderControlConfiguration(controls, ['a','stale'], previous)).toEqual({
      header: ['later','b'], menu: ['old','hidden','a'],
    });
  });
  it('partitions only currently registered controls after bulk changes', () => {
    const config = toHeaderControlConfiguration(controls, ['a','b'], {header:['hidden'],menu:[]});
    expect(partitionHeaderControls(controls,config)).toEqual({header:[],menu:controls});
  });
});
