import { useRef, useState, type ReactNode } from 'react';
import type { TidyCharacterContext } from '../types';
import { nameOf } from '../labels';
import { GoldHeaderUnderline } from '../components/GoldHeaderUnderline';
import { editableSpellSourceChoices, filterSpellSourceRows, spellSourceRows } from '../settings/spell-sources';
import { useTidySetting } from '../settings/store';
import { BankedInspirationSourceEditor } from '../components/BankedInspiration';

export type CharacterSettingsKind = 'traits' | 'spells';
function HostEditor({ctx,kind}: {ctx:TidyCharacterContext;kind:CharacterSettingsKind}) {
  if(!ctx.canEdit)return <p className="hint">Somente o dono ou o mestre pode alterar as escolhas do personagem.</p>;
  if(!ctx.slots.characterSettings)return <p className="hint">Este host ainda não fornece o editor integrado. Use as escolhas de construção na aba Características.</p>;
  return <div className="tidy5e-embedded-panel">{ctx.slots.characterSettings({ctx,kind})}</div>;
}
function ReadonlyGroup({label,children}: {label:string;children:ReactNode}) {
  return <div className="form-group"><span className="font-label-medium">{label}</span><div className="form-fields">{children}</div></div>;
}
/** SpecialTraits.svelte: read the derived traits, edit only through the
 * host's origin, choice and adjustment editors. No direct stat mutation. */
export function SpecialTraitsEditor({ctx}: {ctx:TidyCharacterContext}) {
  const {sheet,character,sheetView}=ctx;
  const first=character.steps?.find(step=>step.kind==='class_level')?.classId;
  const names=sheetView.names;
  const list=(ids:readonly string[])=>ids.length?ids.map(id=>nameOf(id,names)).join(', '):'—';
  return <section className="dialog-content-container flexcol">
    <h2>Traços especiais</h2>
    <p className="settings-description">Os valores abaixo são calculados pelo motor a partir das escolhas e ajustes do personagem.</p>
    <fieldset><legend>Classe e origem<GoldHeaderUnderline /></legend>
      <ReadonlyGroup label="Classe original">{first?nameOf(first,names):'—'}</ReadonlyGroup>
      <ReadonlyGroup label="Espécie">{ctx.speciesName??'—'}</ReadonlyGroup>
      <ReadonlyGroup label="Antecedente">{ctx.backgroundName??'—'}</ReadonlyGroup>
    </fieldset>
    <fieldset><legend>Proficiências<GoldHeaderUnderline /></legend>
      <ReadonlyGroup label="Armaduras">{list(sheet.proficiencies.armor)}</ReadonlyGroup>
      <ReadonlyGroup label="Armas">{list(sheet.proficiencies.weapons)}</ReadonlyGroup>
      <ReadonlyGroup label="Ferramentas">{list(sheet.proficiencies.tools.map(t=>t.id))}</ReadonlyGroup>
      <ReadonlyGroup label="Idiomas">{list(sheet.proficiencies.languages)}</ReadonlyGroup>
      <ReadonlyGroup label="Maestrias">{list(sheet.weaponMasteries)}</ReadonlyGroup>
    </fieldset>
    <fieldset><legend>Defesas<GoldHeaderUnderline /></legend>
      <ReadonlyGroup label="Resistências">{list(sheet.defenses.resistances.map(d=>d.damageType))}</ReadonlyGroup>
      <ReadonlyGroup label="Imunidades a dano">{list(sheet.defenses.damageImmunities.map(d=>d.damageType))}</ReadonlyGroup>
      <ReadonlyGroup label="Imunidades a condições">{list(sheet.defenses.conditionImmunities.map(d=>d.condition))}</ReadonlyGroup>
      <ReadonlyGroup label="Vulnerabilidades">{list(sheet.defenses.vulnerabilities.map(d=>d.damageType))}</ReadonlyGroup>
      {sheet.defenses.damageReductions!==undefined&&<ReadonlyGroup label="Reduções de dano">{sheet.defenses.damageReductions.map(d=>nameOf(d.damageType,names)+': '+d.amount).join(', ')||'—'}</ReadonlyGroup>}
    </fieldset>
    <BankedInspirationSourceEditor ctx={ctx}/>
    <HostEditor ctx={ctx} kind="traits" />
  </section>;
}
/** SpellSourceItemAssignmentsQuadrone.svelte: multiple sources are preserved,
 * including grants and unknown class attribution. The host owns assignments. */
export function SpellSourceAssignmentsEditor({ctx}: {ctx:TidyCharacterContext}) {
  const [search,setSearch]=useState('');
  const [withoutClass,setWithoutClass]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const pending=useRef(false);
  const choices=ctx.sheetView.spellClassChoices;
  const save=async(spellId:string,classId:string)=>{
    if(!ctx.canEdit||choices===undefined||pending.current)return;
    pending.current=true;setBusy(true);setError(null);
    try {setError(await ctx.adapter.dispatch({kind:'spell.class_source',data:{characterId:ctx.character.id,spellId,classId:classId||null,expectedClassId:ctx.character.spellClassSources?.[spellId]??null}}));}
    catch(cause){setError(cause instanceof Error?cause.message:String(cause));}
    finally{pending.current=false;setBusy(false);}
  };
  const rows=filterSpellSourceRows(spellSourceRows(ctx.sheet.spellcasting,ctx.sheetView.names),search,withoutClass);
  return <section className="spell-source-item-assignments dialog-content-container flexcol">
    <h2>Fontes das magias</h2>
    <p className="settings-description">Selecione a classe preferida entre as fontes válidas de cada magia. Isso não concede magias, altera a preparação ou modifica fontes fixas. A opção automática mantém a seleção do motor.</p>
    <div className="flexrow flexgap-3">
      <div className="search-container flex1"><i className="fas fa-search" aria-hidden="true" /><input type="search" className="search uninput" aria-label="Buscar magias ou fontes" placeholder="Buscar magias ou fontes…" value={search} onChange={e=>setSearch(e.target.value)} /></div>
      <label className="checkbox flexshrink"><input type="checkbox" checked={withoutClass} onChange={e=>setWithoutClass(e.target.checked)} /> Sem classe</label>
    </div>
    <div className="scroll-container flex1">
      <table className="tidy-table">
        <thead><tr className="tidy-table-header-row theme-dark"><th className="tidy-table-header-cell primary">Magia</th><th className="tidy-table-header-cell">Classe</th>{choices!==undefined&&<th className="tidy-table-header-cell">Fonte preferida</th>}<th className="tidy-table-header-cell">Concessões / identificador</th></tr></thead>
        <tbody>{rows.map(row=><tr className="tidy-table-row" key={row.id}>
          <td className="tidy-table-cell primary">{row.name}</td>
          <td className="tidy-table-cell">{row.classes.map(c=>c.name).join(', ')||'—'}</td>
          {choices!==undefined&&<td className="tidy-table-cell">{(editableSpellSourceChoices(row,choices,ctx.character.spellClassSources?.[row.id]).length>0)?<select aria-label={'Fonte preferida: '+row.name} value={ctx.character.spellClassSources?.[row.id]??''} disabled={!ctx.canEdit||busy} onChange={e=>void save(row.id,e.target.value)}>
            <option value="">Automática</option>{editableSpellSourceChoices(row,choices,ctx.character.spellClassSources?.[row.id]).map(option=><option key={option.id} value={option.id} disabled={option.stale}>{option.name}{option.stale?' (indisponível)':''}</option>)}
          </select>:<span className="hint">Fonte fixa / indisponível</span>}</td>}
          <td className="tidy-table-cell">{row.grants.length?row.grants.join(', '):'—'} <span className="color-text-lighter">({row.id})</span></td>
        </tr>)}</tbody>
      </table>
      {!rows.length&&<p className="hint">Nenhuma magia corresponde ao filtro.</p>}
    </div>
    {error&&<p role="alert">{error}</p>}
    {choices===undefined&&<p className="hint">Este host ainda não permite selecionar a fonte preferida.</p>}
    <HostEditor ctx={ctx} kind="spells" />
  </section>;
}

export function HomebrewSettingsEditor({hostPanel,bankedInspirationPanel}: {hostPanel?:ReactNode;bankedInspirationPanel?:ReactNode}) {
  const [swap,setSwap]=useTidySetting('swapAbilityScoreAndBonus');
  return <section className="dialog-content-container flexcol">
    <h2>Homebrew e regras opcionais</h2>
    <fieldset><legend>Inspiração<GoldHeaderUnderline /></legend>
      <p className="hint">A inspiração acumulada acompanha um recurso de característica. A Inspiração Heroica e o dado de Inspiração de Bardo continuam independentes.</p>
      {bankedInspirationPanel ?? <p className="hint">Este host não fornece a configuração de inspiração acumulada.</p>}
    </fieldset>
    <fieldset><legend>Apresentação dos atributos<GoldHeaderUnderline /></legend>
      <div className="form-group slim"><label>Inverter valor e modificador</label><div className="form-fields"><input type="checkbox" aria-label="Inverter valor e modificador" checked={swap} onChange={e=>setSwap(e.target.checked)} /></div><p className="hint">Preferência visual pessoal; não altera as regras nem os valores calculados.</p></div>
    </fieldset>
    {hostPanel!=null&&<fieldset><legend>Regras da mesa<GoldHeaderUnderline /></legend><div className="tidy5e-embedded-panel">{hostPanel}</div></fieldset>}
  </section>;
}
