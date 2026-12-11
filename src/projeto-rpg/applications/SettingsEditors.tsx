import { useState, useRef, useId, type CSSProperties } from 'react';
import { tidy5eProjetoRpgApi, type ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
import { configuredTabRows, documentConfigurationKey, effectiveHeaderConfiguration, effectiveTabConfiguration, moveTabToGap, setHeaderControlLocation, toHeaderControlConfiguration, toTabConfiguration, type ConfigurableTab, type ConfigurableControl, type SheetConfigurationTarget } from '../settings/sheet-configuration';
import { useTidySettingsStore } from '../settings/store';
import { FieldToggle } from '../components/FieldToggle';
import { SIDEBAR_TABS, normalizeSidebarTabs } from '../components/CharacterSidebarTabs';
import type { TidySidebarTabId } from '../types';

const labels: Record<string,string> = { actions:'Ações', attributes:'Atributos', inventory:'Inventário', spellbook:'Magias', features:'Características', effects:'Efeitos', biography:'Biografia', journal:'Diário', bastion:'Bastião', statblock:'Estatísticas', members:'Membros', bastions:'Bastiões', description:'Descrição', combat:'Combate', crew:'Tripulação', cargo:'Carga', relationships:'Relações', contents:'Conteúdo', details:'Detalhes', activities:'Atividades', advancement:'Progressão' };
const actorTabs: Record<string,string[]> = {
  character:['actions','attributes','inventory','spellbook','features','effects','biography','journal','bastion'],
  npc:['statblock','inventory','spellbook','effects','biography','journal'],
  group:['members','inventory','bastions','description'],
  encounter:['members','combat','inventory','description'],
  vehicle:['statblock','crew','cargo','effects','description'],
  faction:['members','description','relationships'],
};
const itemTypes = ['background','class','consumable','equipment','facility','feat','loot','renown','species','spell','subclass','tool','weapon','container'];
export const SETTINGS_TARGETS: readonly SheetConfigurationTarget[] = [
  ...Object.keys(actorTabs).map(type => ({ documentName:'Actor',type })),
  ...itemTypes.map(type => ({ documentName:'Item',type })),
];
const typeLabels: Record<string,string> = { character:'Personagem', npc:'NPC', group:'Grupo', encounter:'Encontro', vehicle:'Veículo', faction:'Facção', background:'Antecedente', class:'Classe', consumable:'Consumível', equipment:'Equipamento', facility:'Instalação', feat:'Talento', loot:'Tesouro', renown:'Renome', species:'Espécie', spell:'Magia', subclass:'Subclasse', tool:'Ferramenta', weapon:'Arma', container:'Contêiner' };
export const sheetTypeLabel = (type: string) => typeLabels[type] ?? type;
export function settingsTabsFor(target: SheetConfigurationTarget, api: ProjetoRpgTidyApi): ConfigurableTab[] {
  const ids = target.documentName === 'Actor' ? actorTabs[target.type] ?? [] :
    target.documentName === 'Item' ? target.type === 'container' ? ['contents','details'] : ['description','details','activities','advancement','effects'] : [];
  const built = ids.map(id => ({ id, title: labels[id] ?? id }));
  const ext = target.documentName === 'Actor' ? (
    target.type === 'character' ? api.getRegisteredCharacterTabs() : target.type === 'npc' ? api.getRegisteredNpcTabs() :
    target.type === 'group' ? api.getRegisteredGroupTabs() : target.type === 'encounter' ? api.getRegisteredEncounterTabs() :
    target.type === 'vehicle' ? api.getRegisteredVehicleTabs() : target.type === 'faction' ? api.getRegisteredFactionTabs() : []
  ) : target.documentName === 'Item' ? target.type === 'container' ? api.getRegisteredContainerTabs() : api.getRegisteredItemTabs() : [];
  return [...built, ...ext.filter(t => !ids.includes(t.id))];
}

type TabRow = ConfigurableTab & { show: boolean };
/** SortableListbox.svelte and TabConfigurationSortableListbox.svelte: preserve
 * native list hierarchy and keyboard reorder, without Foundry's ownership levels. */
export function TabConfigurationEditor({ target, tabs, onSaved }: {
  target: SheetConfigurationTarget;
  tabs: readonly ConfigurableTab[];
  onSaved?: () => void;
}) {
  const store = useTidySettingsStore();
  const key = documentConfigurationKey(target);
  const read = () => effectiveTabConfiguration(store.getSnapshot(), target);
  const [rows,setRows] = useState<TabRow[]>(() => configuredTabRows(tabs,read()));
  const [selected,setSelected] = useState<string | null>(null);
  const [message,setMessage] = useState('');
  const dragged = useRef<string | null>(null);
  const [dragging,setDragging] = useState<string | null>(null);
  const [dropGap,setDropGap] = useState<number | null>(null);
  const rowRefs = useRef(new Map<string, HTMLLIElement>());
  const clearDrag = () => { dragged.current = null; setDragging(null); setDropGap(null); };
  const gapAt = (clientY: number) => {
    const index = rows.findIndex(row => { const rect = rowRefs.current.get(row.id)?.getBoundingClientRect(); return rect !== undefined && clientY < rect.top + rect.height / 2; });
    return index < 0 ? rows.length : index;
  };
  const indicatorTop = dropGap === null ? undefined : dropGap < rows.length
    ? (rowRefs.current.get(rows[dropGap]!.id)?.offsetTop ?? 0) - 6
    : (() => { const last = rowRefs.current.get(rows[rows.length - 1]?.id ?? ''); return last ? last.offsetTop + last.offsetHeight + 4 : 0; })();
  const move = (from: string, to: string) => {
    setRows(prev => {
      const i = prev.findIndex(x => x.id === from), j = prev.findIndex(x => x.id === to);
      if (i < 0 || j < 0 || i === j) return prev;
      const next = [...prev]; const row = next.splice(i,1)[0]; if (!row) return prev;
      next.splice(j,0,row); return next;
    });
    setSelected(from); setMessage('');
  };
  const selectedIndex = rows.findIndex(row => row.id === selected);
  const shift = (delta: number) => {
    const from = rows[selectedIndex], to = rows[selectedIndex + delta];
    if (from && to) move(from.id,to.id);
  };
  const save = () => {
    if (!rows.some(row => row.show)) return;
    const next = toTabConfiguration(rows,read());
    if (target.id !== undefined) store.set('documentTabConfiguration', { ...store.get('documentTabConfiguration'), [key]:next });
    else {
      const all = store.get('tabConfiguration');
      store.set('tabConfiguration',{ ...all,[target.documentName]:{ ...all[target.documentName],[target.type]:next } });
    }
    setMessage('Configuração salva.'); onSaved?.();
  };
  const reset = () => {
    if (target.id !== undefined) {
      const all = { ...store.get('documentTabConfiguration') }; delete all[key]; store.set('documentTabConfiguration',all);
    } else {
      const all = { ...store.get('tabConfiguration') };
      const category = { ...all[target.documentName] }; delete category[target.type];
      store.set('tabConfiguration',{ ...all,[target.documentName]:category });
    }
    setRows(configuredTabRows(tabs,read())); setMessage('Padrão restaurado.');
  };
  if (!rows.length) return <p className="hint">Nenhuma aba configurável disponível.</p>;
  return <div className="dialog-content-container flexcol">
    <h2>Configuração de abas — {sheetTypeLabel(target.type)}</h2>
    <p className="settings-description">Ordene as abas e selecione as que deseja exibir. As permissões e a disponibilidade continuam sob controle da mesa.</p>
    <fieldset className="sortable-listbox">
      <div className="sortable-listbox-header"><span className="sortable-listbox-header-label font-label-medium tabs-label">Abas</span><span className="sortable-listbox-header-label visibility-label">Visível</span></div>
      <div className="sortable-listbox-body">
        <div className="controls">
          <button type="button" className="button button-primary button-icon-only" aria-label="Mover para cima" aria-keyshortcuts="Alt+ArrowUp" disabled={selectedIndex <= 0} onClick={() => shift(-1)}><i className="fas fa-arrow-up" aria-hidden="true" /></button>
          <button type="button" className="button button-primary button-icon-only" aria-label="Mover para baixo" aria-keyshortcuts="Alt+ArrowDown" disabled={selectedIndex < 0 || selectedIndex >= rows.length-1} onClick={() => shift(1)}><i className="fas fa-arrow-down" aria-hidden="true" /></button>
        </div>
        <ul className="sortable-listbox-items-list" aria-label="Ordem das abas"
          onDragOver={event => {
            const id = dragged.current;
            if (!id) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
            const gap = gapAt(event.clientY);
            const index = rows.findIndex(row => row.id === id);
            setDropGap(index < 0 || gap === index || gap === index + 1 ? null : gap);
          }}
          onDragLeave={event => { if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDropGap(null); }}
          onDrop={event => {
            const id = dragged.current;
            if (!id) return;
            event.preventDefault(); event.stopPropagation();
            const gap = gapAt(event.clientY);
            setRows(previous => moveTabToGap(previous,id,gap));
            setSelected(id); setMessage(''); clearDrag();
          }}>
          {rows.map(row => <li key={row.id} ref={element => { if (element) rowRefs.current.set(row.id,element); else rowRefs.current.delete(row.id); }}
            className={`listbox-item${selected === row.id ? ' focused theme-dark' : ''}${row.show ? '' : ' marked-as-hidden'}${dragging === row.id ? ' dragging' : ''}`}
            draggable onDragStart={event => { dragged.current = row.id; setDragging(row.id); setSelected(row.id); event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain',row.id); }}
            onDragEnd={clearDrag}>
            <i className="drag-grip fa-solid fa-grip-lines fa-fw" aria-hidden="true" />
            {row.iconClass && <i className={row.iconClass + ' fa-fw tab-row-icon'} aria-hidden="true" />}
            <button type="button" className="button button-borderless sortable-listbox-item-label font-label-medium" data-section-key={row.id} aria-pressed={selected === row.id} onFocus={()=>setSelected(row.id)} onClick={() => setSelected(row.id)}
              onKeyDown={event => {
                if (!['ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
                event.preventDefault(); event.stopPropagation();
                const i=rows.findIndex(x=>x.id===row.id);
                const next=event.key==='Home'?0:event.key==='End'?rows.length-1:i+(event.key==='ArrowUp'?-1:1);
                const other=rows[next];
                if (!other) return;
                if (event.altKey && (event.key==='ArrowUp'||event.key==='ArrowDown')) move(row.id,other.id);
                else if (!event.altKey) { setSelected(other.id); rowRefs.current.get(other.id)?.querySelector<HTMLButtonElement>('button.sortable-listbox-item-label')?.focus(); }
              }}>{row.title}</button>
            <div className="tab-visibility-switch"><FieldToggle label={`Exibir ${row.title}`} checked={row.show} disabled={false} onChange={() => { setRows(prev => prev.map(x => x.id === row.id ? {...x,show:!x.show}:x)); setMessage(''); }} /></div>
          </li>)}
          {indicatorTop !== undefined && <li className="drop-line" style={{top:indicatorTop}} role="presentation" aria-hidden="true" />}
        </ul>
      </div>
    </fieldset>
    <div className="controls-row flexrow">
      <button type="button" className="button button-secondary" onClick={reset}>{target.id !== undefined ? 'Usar padrão da mesa' : 'Restaurar padrão'}</button>
      <button type="button" className="button button-primary" disabled={!rows.some(row => row.show)} onClick={save}>Salvar abas</button>
    </div>
    {!rows.some(row => row.show) && <p role="alert">Mantenha pelo menos uma aba visível.</p>}
    {message && <p role="status">{message}</p>}
  </div>;
}

/** Header control configuration applies only to registered optional controls.
 * Lock, close, host actions and permissions remain outside this editor. */
export function HeaderControlConfigurationEditor({ target, controls }: { target: SheetConfigurationTarget; controls: readonly ConfigurableControl[] }) {
  const store = useTidySettingsStore();
  const key = documentConfigurationKey(target);
  const read = () => effectiveHeaderConfiguration(store.getSnapshot(),target);
  const [menu,setMenu] = useState<string[]>(() => [...(read()?.menu ?? [])]);
  const [message,setMessage] = useState('');
  const name = useId();
  const columnWidth = { '--tidy-table-column-width': '8rem' } as CSSProperties;
  const moveControls = (ids: readonly string[], location: 'menu' | 'header') => {
    setMenu(previous => setHeaderControlLocation(previous, ids, location));
    setMessage('');
  };
  const save = () => {
    const config = toHeaderControlConfiguration(controls, menu, read());
    if (target.id !== undefined) store.set('documentHeaderControlConfiguration',{...store.get('documentHeaderControlConfiguration'),[key]:config});
    else {
      const all = store.get('headerControlConfiguration');
      store.set('headerControlConfiguration',{...all,[target.documentName]:{...all[target.documentName],[target.type]:config}});
    }
    setMessage('Configuração salva.');
  };
  const reset = () => {
    if (target.id !== undefined) {
      const all={...store.get('documentHeaderControlConfiguration')}; delete all[key]; store.set('documentHeaderControlConfiguration',all);
    } else {
      const all={...store.get('headerControlConfiguration')}; const category={...all[target.documentName]}; delete category[target.type]; store.set('headerControlConfiguration',{...all,[target.documentName]:category});
    }
    setMenu([...(read()?.menu ?? [])]); setMessage('Padrão restaurado.');
  };
  return <div className="dialog-content-container flexcol">
    <h2>Controles do cabeçalho</h2>
    <p className="settings-description">Mova os controles opcionais registrados entre o cabeçalho e o menu. Os controles obrigatórios da ficha não são alterados.</p>
    <div className="header-controls-preview">
      <div className="header-controls-preview-label font-label-medium">Prévia</div>
      <div className="flexrow" inert aria-hidden="true">
        <button type="button" className="button button-icon-only button-borderless" title="Menu"><i className="fas fa-ellipsis-vertical" /></button>
        {controls.filter(c=>!menu.includes(c.id)).map(c=><button key={c.id} type="button" className="button button-icon-only button-borderless" title={c.label}><i className={c.icon} /></button>)}
        <button type="button" className="button button-icon-only button-borderless" title="Fechar"><i className="fas fa-close" /></button>
      </div>
    </div>
    {!controls.length ? <p className="hint">Nenhum controle opcional registrado para configurar.</p> :
      <>
        <section className="tidy-table sheet-preferences-table" role="table" aria-label="Controles do cabeçalho" data-tidy-sheet-part="item-table">
          <header className="tidy-table-header-row unset-header-height theme-dark" role="row" data-tidy-sheet-part="table-header-row">
            <div className="tidy-table-header-cell primary" role="columnheader"><h3 className="sheet-preferences-label">Controle</h3></div>
            <div className="tidy-table-header-cell sheet-preferences-column-label" role="columnheader" style={columnWidth}><i className="fas fa-square-list header-cell-icon" aria-hidden="true" /><span className="header-cell-label">Menu</span></div>
            <div className="tidy-table-header-cell sheet-preferences-column-label" role="columnheader" style={columnWidth}><i className="fas fa-ellipsis-horizontal header-cell-icon" aria-hidden="true" /><span className="header-cell-label">Cabeçalho</span></div>
          </header>
          <div className="item-table-body" role="rowgroup">
            {controls.map(control => <div className="tidy-table-row-container" role="presentation" key={control.id}>
              <div className="tidy-table-row" role="row" data-tidy-table-row="">
                <div className="tidy-table-cell primary" role="rowheader"><i className={control.icon} aria-hidden="true" /> {control.label}</div>
                <div className="tidy-table-cell" role="cell" style={columnWidth}><label className="radio"><input type="radio" name={name+control.id} aria-label={control.label+' no menu'} checked={menu.includes(control.id)} onChange={()=>moveControls([control.id],'menu')} /><span className="hidden">Menu</span></label></div>
                <div className="tidy-table-cell" role="cell" style={columnWidth}><label className="radio"><input type="radio" name={name+control.id} aria-label={control.label+' no cabeçalho'} checked={!menu.includes(control.id)} onChange={()=>moveControls([control.id],'header')} /><span className="hidden">Cabeçalho</span></label></div>
              </div>
            </div>)}
          </div>
        </section>
        <div className="controls-row">
          <button type="button" className="button button-secondary" onClick={()=>moveControls(controls.map(c=>c.id),'menu')}><i className="fas fa-square-list" aria-hidden="true" /> Mover todos para o menu</button>
          <button type="button" className="button button-secondary" onClick={()=>moveControls(controls.map(c=>c.id),'header')}><i className="fas fa-ellipsis-vertical" aria-hidden="true" /> Mover todos para o cabeçalho</button>
        </div>
      </>}
    <div className="controls-row flexrow">
      <button type="button" className="button button-secondary" onClick={reset}>Restaurar padrão</button>
      <button type="button" className="button button-primary" disabled={!controls.length} onClick={save}>Salvar controles</button>
    </div>{message && <p role="status">{message}</p>}
  </div>;
}
export function SidebarPreferencesEditor({ characterId }: { characterId: string }) {
  const store=useTidySettingsStore();
  const [ids,setIds]=useState<TidySidebarTabId[]>(()=>normalizeSidebarTabs(store.get('characterSidebarTabs')[characterId]));
  const [message,setMessage]=useState('');
  const move=(i:number,delta:number)=>setIds(prev=>{const next=[...prev];const j=i+delta;const a=next[i],b=next[j];if(a===undefined||b===undefined)return prev;next[i]=b;next[j]=a;return next;});
  return <div className="dialog-content-container flexcol"><h2>Abas da barra lateral</h2>
    {SIDEBAR_TABS.map(t=><label className="checkbox" key={t.id}><input type="checkbox" checked={ids.includes(t.id)} onChange={e=>{const checked=e.target.checked;setIds(prev=>checked?[...prev,t.id]:prev.filter(id=>id!==t.id));setMessage('');}} /> {t.title}</label>)}
    <ul className="sortable-listbox-items-list">{ids.map((id,i)=><li className="listbox-item flexrow" key={id}><span className="flex1">{SIDEBAR_TABS.find(t=>t.id===id)?.title}</span>
      <button type="button" className="button button-icon-only" aria-label="Mover para cima" disabled={i===0} onClick={()=>move(i,-1)}><i className="fas fa-arrow-up" /></button>
      <button type="button" className="button button-icon-only" aria-label="Mover para baixo" disabled={i===ids.length-1} onClick={()=>move(i,1)}><i className="fas fa-arrow-down" /></button></li>)}</ul>
    <button type="button" className="button button-primary" disabled={!ids.length} onClick={()=>{store.set('characterSidebarTabs',{...store.get('characterSidebarTabs'),[characterId]:normalizeSidebarTabs(ids)});setMessage('Configuração salva.');}}>Salvar barra lateral</button>
    {message&&<p role="status">{message}</p>}
  </div>;
}
export function WorldSheetConfiguration({ api=tidy5eProjetoRpgApi }: {api?:ProjetoRpgTidyApi}) {
  const [index,setIndex]=useState(0);
  const [pane,setPane]=useState<'tabs'|'header'>('tabs');
  const target=SETTINGS_TARGETS[index] ?? SETTINGS_TARGETS[0]!;
  return <div className="dialog-content-container flexcol">
    <h2>Preferências padrão das fichas</h2>
    <p className="settings-description">Preferências deste jogador nesta campanha. As fichas podem substituir estes padrões individualmente.</p>
    <label className="form-group"><span>Tipo de ficha</span><select value={index} onChange={e=>setIndex(Number(e.target.value))}>{SETTINGS_TARGETS.map((t,i)=><option key={t.documentName+t.type} value={i}>{sheetTypeLabel(t.type)}</option>)}</select></label>
    <div className="tabs-row tab-configuration-tabs"><div className="tidy-tabs item-tabs" role="tablist" aria-label="Configuração">
      <button type="button" role="tab" aria-selected={pane==='tabs'} className={`tab-option item${pane==='tabs'?' active':''}`} onClick={()=>setPane('tabs')}>Abas</button>
      <button type="button" role="tab" aria-selected={pane==='header'} className={`tab-option item${pane==='header'?' active':''}`} onClick={()=>setPane('header')}>Cabeçalho</button>
    </div><hr className="golden-fade" /></div>
    {pane==='tabs'?<TabConfigurationEditor key={index} target={target} tabs={settingsTabsFor(target,api)} />:<HeaderControlConfigurationEditor key={index} target={target} controls={api.getRegisteredHeaderControls()} />}
  </div>;
}
