import { describe, expect, it } from 'vitest';
import type { ProjetoRpgDerivedSheet } from '../host-api';
import { editableSpellSourceChoices, filterSpellSourceRows, spellSourceRows } from './spell-sources';

const stat={total:0,parts:[]};
const casting:ProjetoRpgDerivedSheet['spellcasting']={
  classes:[
    {classId:'wizard',ability:'int',saveDc:stat,attack:stat,preparedSpells:1,cantrips:['shared','shared'],spells:['class_spell']},
    {classId:'cleric',ability:'wis',saveDc:stat,attack:stat,preparedSpells:1,cantrips:[],spells:['shared']},
  ],
  granted:[{spellId:'shared',source:{name:'Feat'}},{spellId:'grant',source:{name:'Species'}},{spellId:'grant',source:{name:'Species'}}],
  castable:[{spellId:'unknown',level:1,ritual:false,concentration:false}],concentration:[],slots:[],
};
describe('host-authoritative spell sources',()=>{
  const rows=spellSourceRows(casting,{shared:'Shared',wizard:'Wizard',cleric:'Cleric',grant:'Grant'});
  it('keeps each distinct class and independent grant',()=>{
    expect(rows.find(r=>r.id==='shared')).toMatchObject({classes:[{id:'wizard',name:'Wizard'},{id:'cleric',name:'Cleric'}],grants:['Feat']});
    expect(rows.find(r=>r.id==='grant')?.grants).toEqual(['Species']);
  });
  it('does not infer a class for castable or granted spells',()=>{
    expect(rows.find(r=>r.id==='unknown')).toMatchObject({classes:[],grants:[]});
    expect(filterSpellSourceRows(rows,'',true).map(r=>r.id).sort()).toEqual(['grant','unknown']);
  });
  it('searches by spell, class and grant, without changing source data',()=>{
    expect(filterSpellSourceRows(rows,'cleric',false).map(r=>r.id)).toEqual(['shared']);
    expect(filterSpellSourceRows(rows,'species',true).map(r=>r.id)).toEqual(['grant']);
  });
});

describe('explicit spell source choices',()=>{
  const row={id:'light',name:'Light',classes:[{id:'wizard',name:'Wizard'},{id:'cleric',name:'Cleric'}],grants:[]};
  it('shows only the host-approved classes and never infers an option',()=>{
    expect(editableSpellSourceChoices(row,undefined,undefined)).toEqual([]);
    expect(editableSpellSourceChoices(row,{light:[{classId:'cleric',ability:'wis',modes:['free']}]},undefined)).toEqual([{id:'cleric',name:'Cleric'}]);
  });
  it('allows clearing stale assignments without making them selectable',()=>{
    expect(editableSpellSourceChoices(row,{},'wizard')).toEqual([{id:'wizard',name:'wizard',stale:true}]);
  });
});
