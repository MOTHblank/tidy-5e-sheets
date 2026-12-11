import {describe,it,expect} from 'vitest';
import {containerInventorySections,containerInventoryColumns,containerItemValue,inlineContainerStatus,MAX_INLINE_CONTAINER_DEPTH} from './container-inventory';
import type {TidyContainerItem} from '../host-api';
const rows: TidyContainerItem[] = [{id:'a',name:'Zagaia',kind:'weapon',quantity:1},{id:'b',name:'Arco',kind:'weapon',quantity:0,weight:0},{id:'c',name:'Bolsa',kind:'container',quantity:1},{id:'d',name:'Custom',kind:'custom',quantity:2}];
describe('container inventory presentation',()=>{
  it('groups known item kinds and preserves unknown kinds and host order',()=>{
    expect(containerInventorySections(rows).map(s=>[s.kind,s.rows.map(r=>r.id)])).toEqual([['weapon',['a','b']],['container',['c']],['other',['d']]]);
    expect(containerInventorySections(rows,'','name')[0]?.rows.map(r=>r.id)).toEqual(['b','a']);
    expect(rows.map(r=>r.id)).toEqual(['a','b','c','d']);
    expect(containerInventorySections(rows,'recipientes').map(s=>s.kind)).toEqual(['container']);
    expect(containerInventorySections(rows,'custom')[0]?.rows[0]?.id).toBe('d');
  });
  it('uses native widths and preserves zero and missing weight',()=>{
    expect(containerInventoryColumns('consumable').map(c=>[c.key,c.widthRems,c.priority])).toEqual([['quantity',5,400],['weight',5,100]]);
    expect(containerItemValue(rows[1]!,'weight')).toBe('0 lb');
    expect(containerItemValue(rows[0]!,'weight')).toBe('—');
    expect(containerItemValue(rows[1]!,'quantity')).toBe('0');
  });
});


it('uses nested capacity columns and distinguishes missing, empty and cyclic projections',()=>{
  const bag:TidyContainerItem={id:'bag',name:'Bag',kind:'container',quantity:1,containerContents:{items:[]}};
  expect(containerInventoryColumns('container').map(c=>[c.key,c.widthRems])).toEqual([['capacityTracker',7],['capacityBar',7]]);
  expect(inlineContainerStatus(bag,['root'],[bag])).toBe('available');
  expect(inlineContainerStatus({...bag,containerContents:{}},['root'],[bag])).toBe('unknown');
  expect(inlineContainerStatus(bag,['bag'],[bag])).toBe('invalid');
  expect(inlineContainerStatus(bag,['root'],[bag,bag])).toBe('invalid');
  expect(inlineContainerStatus(bag,Array.from({length:MAX_INLINE_CONTAINER_DEPTH+1},(_,i)=>String(i)),[bag])).toBe('invalid');
});
