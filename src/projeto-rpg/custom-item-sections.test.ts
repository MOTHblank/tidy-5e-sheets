import {describe,expect,it} from 'vitest';
import {applyCustomSections,assignedSection} from './features/custom-item-sections';
import {sectionDomain} from './features/table-layout';
describe('custom item sections',()=>{
  const groups=[{key:'feature:one',title:'Origem 1',rows:[{id:'a',origin:'1'},{id:'b',origin:'1'}]},{key:'feature:two',title:'Origem 2',rows:[{id:'c',origin:'2'}]}];
  it('moves rows while preserving origin metadata and default group order',()=>{
    expect(applyCustomSections(groups,'feature',{a:' Favoritos ',c:'Favoritos'},r=>r.id)).toEqual([{...groups[0],rows:[groups[0].rows[1]]},{key:'custom:feature:Favoritos',title:'Favoritos',rows:[groups[0].rows[0],groups[1].rows[0]]}]);
    expect(applyCustomSections(groups,'feature',{},r=>r.id)).toEqual(groups);
  });
  it('keeps domains independent, ignores inherited values and empty assignments',()=>{
    expect(assignedSection(Object.create({a:'hidden'}),'a')).toBeUndefined();
    expect(assignedSection({a:'  '},'a')).toBeUndefined();
    expect(sectionDomain('custom:attack:Poções')).toBe('attack');
    expect(sectionDomain('custom:spell:Poções')).toBe('spell');
    expect(sectionDomain('custom:inventory:Poções')).toBe('inventory');
  });
});