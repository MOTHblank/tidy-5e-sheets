import { useState } from 'react';
import { DocumentSheetDialog } from '../applications/Dialogs';
import { FieldToggle } from './FieldToggle';
import { GoldHeaderUnderline } from './GoldHeaderUnderline';
import { ATTACK_ROW_ACTIONS, FEATURE_ROW_ACTIONS, INVENTORY_ROW_ACTIONS, SPELL_ROW_ACTIONS } from '../features/row-actions';
import { ACTION_LABELS, COLUMN_OPTIONS, DOMAIN_LABELS, emptyList, emptyTableLayout, orderedEntries, type LayoutEntry, type LayoutList, type TableDomain, type TableLayout } from '../features/table-layout';

const ACTION_OPTIONS: Record<TableDomain, LayoutEntry[]> = {
  attack: ATTACK_ROW_ACTIONS.map(({key}) => ({key,label:ACTION_LABELS[key] ?? key})),
  inventory: INVENTORY_ROW_ACTIONS.map(({key}) => ({key,label:ACTION_LABELS[key] ?? key})),
  feature: FEATURE_ROW_ACTIONS.map(({key}) => ({key,label:ACTION_LABELS[key] ?? key})),
  spell: SPELL_ROW_ACTIONS.map(({key}) => ({key,label:ACTION_LABELS[key] ?? key})),
  container: [],
};
const TAB_DOMAINS: Record<string, TableDomain[]> = {
  actions:['attack','inventory','spell','feature'], inventory:['inventory','container'], 'group-inventory':['container'], features:['feature'], spellbook:['spell'],
};
/** Native SortableListbox hierarchy, with keyboard/button and drag reordering.
 * Visibility is a local presentation preference, never document permissions. */
function SortableList({ entries, value, onChange, visibility }: { entries: readonly LayoutEntry[]; value: LayoutList; onChange: (value: LayoutList) => void; visibility: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [dragged, setDragged] = useState<string | null>(null);
  const rows = orderedEntries(entries, value, true);
  const index = rows.findIndex(row => row.key === selected);
  const move = (from: number, to: number) => {
    if (from < 0 || to < 0 || from >= rows.length || to >= rows.length || from === to) return;
    const order = rows.map(row => row.key);
    const [item] = order.splice(from, 1);
    if (item === undefined) return;
    order.splice(to, 0, item);
    onChange({ ...value, order: [...order, ...value.order.filter(key => !order.includes(key))] });
  };
  return <fieldset className="sortable-listbox">
    <div className="sortable-listbox-header">
      <span className="sortable-listbox-header-label font-label-medium tabs-label">Nome</span>
      {visibility && <span className="sortable-listbox-header-label font-label-medium visibility-label">Mostrar</span>}
    </div>
    <div className="sortable-listbox-body">
      <div className="controls">
        <button type="button" className="button button-primary button-icon-only" aria-label="Mover para cima" disabled={index <= 0} onClick={() => move(index,index-1)}><i className="fas fa-arrow-up" /></button>
        <button type="button" className="button button-primary button-icon-only" aria-label="Mover para baixo" disabled={index < 0 || index >= rows.length-1} onClick={() => move(index,index+1)}><i className="fas fa-arrow-down" /></button>
      </div>
      <ul className="sortable-listbox-items-list" role="listbox" tabIndex={0} aria-label="Ordem" onKeyDown={event => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        const delta = event.key === 'ArrowUp' ? -1 : 1;
        if (event.altKey) move(index,index+delta);
        else setSelected(rows[Math.max(0,Math.min(rows.length-1,index+delta))]?.key ?? null);
      }}>
        {rows.map(row => <li key={row.key} role="option" aria-selected={selected === row.key} draggable
          className={`listbox-item${selected === row.key ? ' focused theme-dark' : ''}${value.hidden.includes(row.key) && visibility ? ' marked-as-hidden' : ''}`}
          onClick={() => setSelected(row.key)} onDragStart={event => {setDragged(row.key); event.dataTransfer.effectAllowed='move'; event.dataTransfer.setData('text/plain',row.key);}}
          onDragEnd={() => setDragged(null)} onDragOver={event => {if (dragged !== null) event.preventDefault();}}
          onDrop={event => {if (dragged === null) return; event.preventDefault(); move(rows.findIndex(item => item.key === dragged),rows.findIndex(item => item.key === row.key)); setDragged(null);}}>
          <i className="drag-grip fa-solid fa-grip-lines fa-fw" aria-hidden="true" />
          <span className="tabs-label flex1">{row.label}</span>
          {visibility && <div className="tab-visibility-switch"><FieldToggle checked={!value.hidden.includes(row.key)} disabled={false} label={'Mostrar ' + row.label}
            onChange={() => onChange({...value,hidden:value.hidden.includes(row.key) ? value.hidden.filter(key => key !== row.key) : [...value.hidden,row.key]})} /></div>}
        </li>)}
      </ul>
    </div>
  </fieldset>;
}

/** SheetTabOptions.svelte section options + standalone column/action partitions.
 * The latter are local adapters to the upstream column and row action runtimes. */
export function TableOptions({ tab, sections, layout, onSave, onClose }: {tab:string; sections:readonly LayoutEntry[]; layout:TableLayout; onSave:(value:TableLayout)=>void; onClose:()=>void}) {
  const [draft,setDraft] = useState(layout);
  const columnOptions = (domain: TableDomain) => tab === 'group-inventory' && domain === 'container' ? [...COLUMN_OPTIONS.container, {key:'uses',label:'Usos'}, {key:'time',label:'Tempo'}, {key:'price',label:'Preço'}, {key:'capacityTracker',label:'Capacidade'}, {key:'capacityBar',label:'Barra de capacidade'}] : COLUMN_OPTIONS[domain];
  return <DocumentSheetDialog title="Configurar aba" iconClass="fas fa-gear" dialogClass="sheet-tab-configuration"
    confirmLabel="Salvar" cancelLabel="Cancelar" onClose={onClose} onConfirm={() => {onSave(draft);onClose();}}>
    <fieldset className="section-config-container">
      <legend>Seções<GoldHeaderUnderline /></legend>
      <SortableList entries={sections} value={draft.sections} visibility onChange={sections => setDraft(previous => ({...previous,sections}))} />
    </fieldset>
    {(TAB_DOMAINS[tab] ?? []).map(domain => <fieldset key={domain}>
      <legend>{DOMAIN_LABELS[domain]}<GoldHeaderUnderline /></legend>
      {columnOptions(domain).length > 0 && <><h3 className="font-title-small">Colunas</h3>
        <SortableList entries={columnOptions(domain)} value={draft.columns[domain] ?? emptyList()} visibility
          onChange={value => setDraft(previous => ({...previous,columns:{...previous.columns,[domain]:value}}))} /></>}
      {ACTION_OPTIONS[domain].length > 0 && <><h3 className="font-title-small">Ordem das ações</h3>
        <SortableList entries={ACTION_OPTIONS[domain]} value={draft.actions[domain] ?? emptyList()} visibility={false}
          onChange={value => setDraft(previous => ({...previous,actions:{...previous.actions,[domain]:value}}))} /></>}
    </fieldset>)}
    <button type="button" className="button button-secondary" onClick={() => setDraft(emptyTableLayout())}>Restaurar padrões</button>
  </DocumentSheetDialog>;
}
