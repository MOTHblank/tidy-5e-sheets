import { useTabPanelAttributes, useTabPanelActive } from '../../components/TidyPersistentTab';
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { ActivityEditor } from './DefinitionEditors';
import { changeActivity } from './activity-management';
import { useResizeWidth } from '../../components/QuadronePrimitives';
import { visibleItemColumns, type ItemColumn } from '../../components/TidyItemTable';
import { GameIcon } from '../../components/GameIcon';
import { useTidyContextMenu } from '../../context-menu/FloatingContextMenu';
import { buildActivityContextMenu } from '../../context-menu/builders';
import { useTidySettings } from '../../settings/store';
import { calculateRowActionWidthRems } from '../../features/row-actions';
import { activityTypeLabel } from './definition-editing';
import { activityUsesLabel } from './activity-uses';
import { activityConfigurationLabels } from './activity-configuration';
import { activityRiderReferenced } from './effect-dependencies';
import { resolveForwardTarget, hasForwardReferences } from './activity-forward-links';
import type { TidyItemActivity, TidyItemSheetData, TidyItemEffect } from '../../host-api';
import type { TidyTheme } from '../../types';

// Upstream activity column registry: uses/time/formulas, 5rem each,
// descending priority 500/400/300, 10rem minimum primary width.
const COLUMNS: readonly ItemColumn[] = [
  { key: 'uses', label: 'Usos', widthRems: 5, priority: 500 },
  { key: 'time', label: 'Tempo', widthRems: 5, priority: 400 },
  { key: 'formulas', label: 'Fórmula', widthRems: 5, priority: 300 },
];
const widthStyle = (width: number): CSSProperties => ({ '--tidy-table-column-width': width + 'rem' } as CSSProperties);

interface Props {
  itemId: string;
  entries: readonly TidyItemActivity[];
  effects?: readonly TidyItemEffect[];
  unlocked: boolean;
  theme: TidyTheme;
  onChange?: ((patch: Partial<TidyItemSheetData>) => void) | undefined;
  onUseActivity?: ((id: string) => void) | undefined;
  renderActivityControls?: ((activity: TidyItemActivity) => ReactNode) | undefined;
}

/** Quadrone ItemActivitiesTab / TidyActivityTableRow. The host supplies
 * executable controls and display strings, not Foundry Activity documents. */
export function ItemActivitiesTab(props: Props) {
  const panel = useTabPanelAttributes('activities');
  const { itemId, entries, effects = [], unlocked, theme, onChange, onUseActivity, renderActivityControls } = props;
  const panelActive = useTabPanelActive();
  const activeRef = useRef(panelActive);
  activeRef.current = panelActive;
  const editable = unlocked && onChange !== undefined && panelActive;
  const { openMenu, closeMenu } = useTidyContextMenu();
  const { useContextMenu } = useTidySettings();
  const ref = useRef<HTMLDivElement>(null);
  const width = useResizeWidth(ref);
  const [editing, setEditing] = useState<{ entry?: TidyItemActivity } | null>(null);
  const [active, setActive] = useState<string | undefined>();
  const [error, setError] = useState('');
  // Context menus keep callbacks from the opening render. Read the latest
  // props before applying any definition mutation or opening a stale editor.
  const latest = useRef(props);
  latest.current = props;
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; closeMenu(); };
  }, [closeMenu]);
  useEffect(() => { if (!editable) setEditing(null); }, [editable]);
  useEffect(() => { if (!panelActive) setActive(undefined); }, [panelActive]);
  const actionCount = editable ? 3 : useContextMenu ? 1 : 0;
  const actionWidth = actionCount ? calculateRowActionWidthRems(actionCount) : 0;
  const rootFont = typeof document === 'undefined' ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const columns = visibleItemColumns(COLUMNS, width, rootFont, actionWidth, 10);
  const currentEntry = (entry: TidyItemActivity) => {
    const current = latest.current.entries.find(act => act.id === entry.id);
    return current && JSON.stringify(current) === JSON.stringify(entry) ? current : undefined;
  };
  const edit = (entry?: TidyItemActivity) => {
    if (!mounted.current || !activeRef.current || !latest.current.unlocked || !latest.current.onChange) return;
    if (entry?.type === 'order') return;
    if (entry && !currentEntry(entry)) { setError('A atividade mudou. Abra novamente.'); return; }
    setError(''); setActive(undefined); setEditing(entry ? { entry } : {});
  };
  const mutate = (entry: TidyItemActivity, operation: 'duplicate' | 'delete') => {
    if (!mounted.current || !activeRef.current || !latest.current.unlocked || !latest.current.onChange) return;
    if (entry.type === 'order') return;
    if (operation === 'delete' && (hasForwardReferences(latest.current.entries, entry.id) || activityRiderReferenced(latest.current.effects ?? [], entry.id))) { setError('Remova os vínculos de encaminhamento ou encantamento antes de excluir a atividade.'); return; }
    if (operation === 'delete' && !window.confirm('Remover esta atividade?')) return;
    const current = latest.current;
    const next = changeActivity(current.entries, entry, operation, current.unlocked, operation === 'duplicate' ? crypto.randomUUID() : undefined, current.effects ?? []);
    if (!next) { setError('A atividade mudou. Abra novamente.'); return; }
    setError('');
    if (editing?.entry?.id === entry.id) setEditing(null);
    if (active === entry.id) setActive(undefined);
    current.onChange?.({ activities: next });
  };
  const editor = editable && editing && <ActivityEditor key={editing.entry?.id ?? 'new'} entries={entries} entry={editing.entry} effects={effects}
    onSave={activities => { if (mounted.current && activeRef.current && latest.current.unlocked) latest.current.onChange?.({ activities }); setEditing(null); }} onCancel={() => setEditing(null)} />;
  const add = <button type="button" className="button button-primary" onClick={() => edit()}><i className="fas fa-plus" aria-hidden="true" /> Criar atividade</button>;
  return <div {...panel}>
    <div ref={ref} className="tab-content">
      {error && <p role="alert">{error}</p>}
      {!entries.length ? <>
        {editable ? add : <div className="empty-state-container">Nenhuma atividade configurada neste item.</div>}
        {editor}
      </> : <section className="tidy-table" data-tidy-sheet-part="activity-table">
        <header className="tidy-table-header-row theme-dark" data-tidy-sheet-part="table-header-row">
          <div className="tidy-table-header-cell header-label-cell primary"><h3>Atividades</h3></div>
          {columns.map(column => <div key={column.key} className="tidy-table-header-cell" data-tidy-column-key={column.key} style={widthStyle(column.widthRems)}>{column.label}</div>)}
          {actionWidth > 0 && <div className="tidy-table-header-cell header-cell-actions" data-tidy-column-key="row-actions" style={widthStyle(actionWidth)}>
            {editable && <button type="button" className="tidy-table-button button button-borderless button-icon-only" title="Criar atividade" aria-label="Criar atividade" onClick={() => edit()}><i className="fas fa-plus" aria-hidden="true" /></button>}
          </div>}
        </header>
        <div className="item-table-body">
          {editing && !editing.entry && editor}
          {entries.map(entry => {
            // Host render callbacks must return React elements, not invoke hooks.
            // A read-only definition can still have executable instance controls.
            const target = resolveForwardTarget(entries, entry);
            const valid = entry.type !== 'forward' || target !== undefined;
            const hostControls = valid && panelActive ? renderActivityControls?.(entry) : undefined;
            const hasControls = hostControls != null && hostControls !== false;
            const currentUsable = () => mounted.current && activeRef.current && currentEntry(entry) &&
              (entry.type !== 'forward' || resolveForwardTarget(latest.current.entries, entry) !== undefined);
            const use = hasControls ? () => { if (currentUsable()) { setEditing(null); setActive(id => id === entry.id ? undefined : entry.id); } } :
              valid && !renderActivityControls && onUseActivity ? () => { if (currentUsable() && !latest.current.renderActivityControls) latest.current.onUseActivity?.(entry.id); } : undefined;
            const openTarget = () => {
              if (!mounted.current || !activeRef.current || !currentEntry(entry)) return;
              const current = resolveForwardTarget(latest.current.entries, entry);
              if (!current || !target || current.id !== target.id) { setError('O vínculo mudou. Abra novamente.'); return; }
              const row = Array.from(ref.current?.querySelectorAll<HTMLElement>('[data-activity-id]') ?? []).find(node => node.dataset.activityId === current.id);
              if (!row) return;
              row.scrollIntoView({ block: 'nearest' });
              row.focus();
            };
            const rowEditable = editable && entry.type !== 'order';
            const menuItems = buildActivityContextMenu({ canEdit: rowEditable, onUse: use, onEdit: () => edit(entry), onDuplicate: () => mutate(entry, 'duplicate'), onDelete: () => mutate(entry, 'delete') });
            const menu = (event: Parameters<typeof openMenu>[0]) => openMenu(event, menuItems, theme);
            const usage = activityUsesLabel(entry.uses);
            const configurationLabels = activityConfigurationLabels(entry.configuration, effects);
            const data: Record<string, string | undefined> = { time: entry.activation, formulas: entry.damage, uses: usage?.text };
            const rowEditing = editing?.entry?.id === entry.id;
            return <div key={entry.id} className="tidy-table-row-container activity" data-item-id={itemId} data-activity-id={entry.id} data-configurable={rowEditable} tabIndex={-1}>
              <div className="tidy-table-row tidy-table-row-v2" data-tidy-table-row="" data-tidy-sheet-part="activity-table-row" data-context-menu="activities" onContextMenu={menu}>
                <div className="highlight" />
                <button type="button" className="tidy-table-row-use-button" aria-label={'Usar ' + entry.name} disabled={!use} onClick={use}
                  aria-expanded={hasControls ? active === entry.id : undefined}>
                  <GameIcon name={entry.type === 'attack' ? 'weapon' : entry.type === 'cast' ? 'spell' : 'feature'} className="item-image" />
                  <span className="roll-prompt"><i className="fas fa-dice-d20" aria-hidden="true" /></span>
                </button>
                <div className="tidy-table-cell primary item-label text-cell"><span className="item-name"><span className="cell-text"><span className="cell-name">{entry.name}</span><span className="cell-context">{activityTypeLabel(entry.type)}</span></span></span></div>
                {columns.map(column => <div key={column.key} className={'tidy-table-cell' + (column.key === 'uses' ? ' inline-uses' : '')} data-tidy-column-key={column.key} style={widthStyle(column.widthRems)}>
                  <span className={data[column.key] ? 'truncate' : 'color-text-disabled'} title={column.key === 'uses' ? usage?.title : data[column.key]}>{data[column.key] || '—'}</span>
                </div>)}
                {actionWidth > 0 && <div className="tidy-table-cell tidy-table-actions" data-tidy-column-key="row-actions" style={widthStyle(actionWidth)}>
                  {rowEditable && <>
                    <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Editar ' + entry.name} title="Editar atividade" onClick={() => edit(entry)}><i className="fas fa-pen-to-square" aria-hidden="true" /></button>
                    <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Remover ' + entry.name} title="Remover atividade" onClick={() => mutate(entry, 'delete')}><i className="fas fa-trash" aria-hidden="true" /></button>
                    {!useContextMenu && <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Duplicar ' + entry.name} title="Duplicar atividade" onClick={() => mutate(entry, 'duplicate')}><i className="fas fa-copy" aria-hidden="true" /></button>}
                  </>}
                  {useContextMenu && <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Opções de ' + entry.name} disabled={!menuItems.length} onClick={menu}><i className="fas fa-ellipsis-vertical" aria-hidden="true" /></button>}
                </div>}
              </div>
              {/* Preserve supplied information even when the matching column is hidden. */}
              {(entry.description || entry.save || configurationLabels.length > 0 || (usage && !columns.some(col => col.key === 'uses')) || (entry.activation && !columns.some(col => col.key === 'time')) || (entry.damage && !columns.some(col => col.key === 'formulas'))) && <div className="editor-rendered-content" data-tidy-sheet-part="activity-details">
                {usage && !columns.some(col => col.key === 'uses') && <span title={usage.title}>Usos: {usage.text} · </span>}
                {entry.activation && !columns.some(col => col.key === 'time') && <span>Tempo: {entry.activation} · </span>}
                {entry.damage && !columns.some(col => col.key === 'formulas') && <span>Fórmula: {entry.damage} · </span>}
                {entry.save && <span>Salvaguarda: {entry.save}</span>}
                {entry.description && <p className="user-select-text">{entry.description}</p>}
                {configurationLabels.length > 0 && <div data-tidy-sheet-part="activity-configuration"><span className="color-text-lighter">Configuração declarada (Host valida)</span>{configurationLabels.map((label, index) => <p key={index}>{label}</p>)}</div>}
              </div>}
              {entry.type === 'forward' && <div className="editor-rendered-content" data-tidy-sheet-part="activity-forward-link">
                {target ? <button type="button" className="button button-borderless" onClick={openTarget}>Abrir atividade vinculada: {target.name}</button> : <span className="color-text-disabled">Atividade vinculada indisponível.</span>}
              </div>}
              {rowEditing && editor}
              {active === entry.id && hasControls && <div className="tidy5e-embedded-panel" data-tidy-sheet-part="activity-use">
                <button type="button" className="button button-borderless button-icon-only" aria-label={'Fechar uso de ' + entry.name} onClick={() => setActive(undefined)}><i className="fas fa-times" aria-hidden="true" /></button>
                {hostControls}
              </div>}
            </div>;
          })}
        </div>
      </section>}
    </div>
  </div>;
}
