import { useRef, useState } from 'react';
import type { TidyCharacterContext } from '../types';
import { bankedResources, bankedSource, canManageBanked } from '../settings/banked-inspiration';
import { GoldHeaderUnderline } from './GoldHeaderUnderline';

export function BankedInspirationBadge({ctx}: {ctx:TidyCharacterContext}) {
  const config=ctx.view.state.bankedInspiration;
  const source=bankedSource(config,ctx.character,ctx.sheet.resources);
  const canManage=canManageBanked(config,ctx.canEdit,ctx.isGm);
  const [busy,setBusy]=useState(false);
  const pending=useRef(false);
  if(!source)return null;
  const change=async(direction:'spend'|'restore')=>{
    if(!canManage||pending.current)return;
    pending.current=true;setBusy(true);
    try {
      const error=await ctx.adapter.dispatch({kind:'banked_inspiration.change',data:{characterId:ctx.character.id,resourceId:source.id,direction,expectedAvailable:source.available}});
      ctx.setErrorBanner(error);
    } finally {pending.current=false;setBusy(false);}
  };
  return <div className="inspiration-badge theme-dark stacked" data-tidy-sheet-part="inspiration-tracker-container" title={source.name+' — '+source.available+'/'+source.max}>
    <button type="button" className={'inspiration button button-borderless button-icon-only stacked'+(source.available>0?' inspired':'')} data-tidy-sheet-part="banked-inspiration-value"
      aria-label={`Inspiração acumulada: ${source.available} de ${source.max} — ${source.name}`} onClick={()=>ctx.setDetail({title:'Inspiração acumulada',text:`${source.name}: ${source.available}/${source.max} usos restantes. Este é o recurso da característica, não um novo estoque de Inspiração Heroica.`})}>
      <span className="inspiration-level theme-dark"><span className="level font-data-large color-text-inverse">{source.available}</span></span>
    </button>
    {canManage&&<div className="inspiration-controls" data-tidy-sheet-part="banked-inspiration-controls-container">
      <button type="button" className="button button-borderless button-icon-only inspiration-control" aria-label="Diminuir inspiração acumulada" data-tidy-sheet-part="banked-inspiration-decrementer" disabled={busy||source.available===0} onClick={()=>void change('spend')}><i className="fas fa-hexagon-minus" aria-hidden="true" /></button>
      <button type="button" className="button button-borderless button-icon-only inspiration-control" aria-label="Aumentar inspiração acumulada" data-tidy-sheet-part="banked-inspiration-incrementer" disabled={busy||source.available>=source.max} onClick={()=>void change('restore')}><i className="fas fa-hexagon-plus" aria-hidden="true" /></button>
    </div>}
  </div>;
}

export function BankedInspirationSourceEditor({ctx}: {ctx:TidyCharacterContext}) {
  const config=ctx.view.state.bankedInspiration;
  const sourceId=config?.sources[ctx.character.id]??'';
  const resources=bankedResources(ctx.sheet.resources);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const pending=useRef(false);
  if(!config?.enabled)return null;
  const canManage=canManageBanked(config,ctx.canEdit,ctx.isGm);
  const change=async(id:string)=>{
    if(pending.current||!canManage)return;
    pending.current=true;setBusy(true);setError(null);
    try {setError(await ctx.adapter.dispatch({kind:'banked_inspiration.source',data:{characterId:ctx.character.id,resourceId:id||null}}));}
    finally{pending.current=false;setBusy(false);}
  };
  return <fieldset>
    <legend>Inspiração acumulada<GoldHeaderUnderline /></legend>
    <label className="form-group"><span>Fonte de inspiração</span><select aria-label="Fonte de inspiração acumulada" value={sourceId} disabled={!canManage||busy} onChange={e=>void change(e.target.value)}>
      <option value="">Nenhuma</option>
      {sourceId&&!resources.some(r=>r.id===sourceId)&&<option value={sourceId}>Fonte indisponível ({sourceId})</option>}
      {resources.map(r=><option key={r.id} value={r.id}>{r.name} ({r.max})</option>)}
    </select></label>
    <p className="hint">A ficha acompanha os usos do recurso escolhido. Alterar ou remover a fonte não concede usos.</p>
    {!canManage&&<p className="hint">A configuração atual não permite que você gerencie a fonte.</p>}
    {error&&<p role="alert">{error}</p>}
  </fieldset>;
}
