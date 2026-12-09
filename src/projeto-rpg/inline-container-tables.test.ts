import { describe, expect, it } from 'vitest';
import { containerForest, filterContainerForest, containerSectionKeys } from './components/InlineContainerTables';
import type { InventoryContainerView } from './host-api';
function container(id: string, parentId: string | null, items: InventoryContainerView['items'] = []): InventoryContainerView {
  return { id, parentId, name: id, items, currency: {pp:0,gp:0,ep:0,sp:0,cp:0}, weightlessContents:false, contentWeight:0, unknownItems:0, carriedWeight:0, carriedUnknown:0, coinWeight:0, carriedCoinWeight:0 };
}
describe('nested inventory presentation', () => {
  it('preserves ancestors of matching stored items and does not duplicate containers', () => {
    const forest = containerForest([container('bag',null),container('box','bag',[{id:'gem',name:'Ruby',quantity:1}])]);
    expect(forest.length).toBe(1);
    expect(filterContainerForest(forest,'ruby')[0]?.children[0]?.container.items[0]?.name).toBe('Ruby');
    expect(filterContainerForest(forest,'unknown')).toEqual([]);
    expect(containerSectionKeys(forest)).toEqual(['containers:root','containers:bag','container-items:box:other']);
  });
  it('retains orphan and cyclic entries without recursing forever', () => {
    const forest = containerForest([container('a','b'),container('b','a'),container('c','missing')]);
    expect(forest.map(node => node.container.id)).toEqual(['a','b','c']);
    expect(forest.every(node => !node.children.length)).toBe(true);
  });
});
