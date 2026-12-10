import { useEffect, useRef, useState } from 'react';
import type { TidyItemEffect, TidyItemSheetData } from '../../host-api';
import type { TidyTheme } from '../../types';
import { useTidyContextMenu, type ContextMenuItem } from '../../context-menu/FloatingContextMenu';
import { useTidySettings } from '../../settings/store';
import { ItemEffectEditor } from './ItemEffectEditor';
import { changeEffect, effectActivityLinked, effectReferenced, effectDurationLabel, saveEffect, EFFECT_KINDS } from './effect-configuration';

interface Props { item: TidyItemSheetData; unlocked: boolean; theme: TidyTheme; onChange?: ((patch: Partial<TidyItemSheetData>) => void) | undefined }
export function ItemEffectsTab(props: Props) {
  const { item, unlocked, theme, onChange } = props;
  const editable = unlocked && onChange !== undefined;
  const entries = item.effects ?? [];
  const latest = useRef(props);
  latest.current = props;
  const mounted = useRef(true);
  const { openMenu, closeMenu } = useTidyContextMenu();
  const { useContextMenu } = useTidySettings();
  const [editing, setEditing] = useState<{ entry?: TidyItemEffect } | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [error, setError] = useState('');
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; closeMenu(); }; }, [closeMenu]);
  useEffect(() => { if (!editable) setEditing(null); }, [editable]);
  const edit = (entry?: TidyItemEffect) => {
    const current = latest.current;
    if (!mounted.current || !current.unlocked || !current.onChange) return;
    if (entry && !(current.item.effects ?? []).some(row => row.id === entry.id && JSON.stringify(row) === JSON.stringify(entry))) { setError('O efeito mudou. Abra novamente.'); return; }
    setError(''); setEditing(entry ? { entry } : {});
  };
  const mutate = (entry: TidyItemEffect, action: 'toggle' | 'delete' | 'duplicate') => {
    if (!mounted.current || !latest.current.unlocked || !latest.current.onChange) return;
    if (action === 'delete' && !window.confirm('Remover este efeito?')) return;
    const current = latest.current;
    const next = changeEffect(current.item, entry, action, current.unlocked, action === 'duplicate' ? crypto.randomUUID() : undefined);
    if (!next) { setError('O efeito mudou ou está vinculado. Revise os vínculos.'); return; }
    setError(''); setEditing(previous => previous?.entry?.id === entry.id ? null : previous);
    current.onChange?.({ effects: next });
  };
  const editor = editable && editing && <ItemEffectEditor key={editing.entry?.id ?? 'new'} item={item} entry={editing.entry}
    linked={editing.entry !== undefined && effectActivityLinked(item, editing.entry.id)} onCancel={() => setEditing(null)}
    onSave={next => {
      const current = latest.current;
      if (!mounted.current || !current.onChange) return false;
      const effects = saveEffect(current.item, editing.entry, next, current.unlocked);
      if (!effects) return false;
      current.onChange({ effects }); setEditing(null); return true;
    }} />;
  return <div className="tidy-table-container" data-tidy-sheet-part="item-effect-tables">
    {error && <p role="alert">{error}</p>}
    <section className="tidy-table">
      <header className="tidy-table-header-row theme-dark" data-tidy-sheet-part="table-header-row">
        <div className="tidy-table-header-cell header-label-cell primary"><h3>Efeitos</h3><span className="table-header-count">{entries.length}</span></div>
        {editable && <div className="tidy-table-header-cell header-cell-actions"><button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label="Criar efeito" onClick={() => edit()}><i className="fas fa-plus" aria-hidden="true" /></button></div>}
      </header>
      <div className="item-table-body">
        {!entries.length && <div className="empty-state-container">Nenhum efeito associado a este item.</div>}
        {editing && !editing.entry && editor}
        {entries.map(entry => {
          const linked = effectActivityLinked(item, entry.id), referenced = effectReferenced(item, entry.id);
          const config = entry.configuration, duration = effectDurationLabel(config), open = expanded === entry.id;
          const actions: ContextMenuItem[] = editable ? [
            { id: 'edit', label: 'Editar efeito', icon: 'fas fa-pen-to-square', onSelect: () => edit(entry) },
            { id: 'duplicate', label: 'Duplicar efeito', icon: 'fas fa-copy', onSelect: () => mutate(entry, 'duplicate') },
            ...(!linked ? [{ id: 'toggle', label: entry.disabled ? 'Ativar efeito' : 'Desativar efeito', icon: 'fas fa-toggle-on', onSelect: () => mutate(entry, 'toggle') }] : []),
            ...(!referenced ? [{ id: 'delete', label: 'Remover efeito', icon: 'fas fa-trash', danger: true, group: 'danger', onSelect: () => mutate(entry, 'delete') }] : []),
          ] : [];
          return <div key={entry.id} className="tidy-table-row-container" data-effect-id={entry.id}>
            <div className={'tidy-table-row tidy-table-row-v2' + (open ? ' expanded' : '')} data-tidy-table-row="" data-tidy-sheet-part="effect-table-row" onContextMenu={event => { if (editable) openMenu(event, actions, theme); }}>
              <div className="highlight" />
              <span className="tidy-table-row-use-button disabled"><i className={'fas fa-bolt ' + (entry.disabled ? 'color-text-lightest' : 'color-text-gold')} /></span>
              <div className="tidy-table-cell primary item-label text-cell"><button type="button" className="item-name" aria-expanded={open} onClick={() => setExpanded(open ? null : entry.id)}>
                <span className="cell-text"><span className="cell-name">{entry.name}</span></span>
                <span className={'row-detail-expand-indicator ' + (open ? 'expanded' : 'collapsed')}><i className="fas fa-angle-right expand-indicator" /></span>
              </button></div>
              {entry.disabled && <span className="pill pill-small">Desativado</span>}
              {linked && <span className="pill pill-small">Atividade</span>}
              {editable && <div className="tidy-table-cell tidy-table-actions">
                <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Editar ' + entry.name} onClick={() => edit(entry)}><i className="fas fa-pen-to-square" /></button>
                {useContextMenu ? <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Opções de ' + entry.name} onClick={event => openMenu(event, actions, theme)}><i className="fas fa-ellipsis-vertical" /></button> : <>
                  <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Duplicar ' + entry.name} onClick={() => mutate(entry, 'duplicate')}><i className="fas fa-copy" /></button>
                  {!linked && <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={(entry.disabled ? 'Ativar ' : 'Desativar ') + entry.name} onClick={() => mutate(entry, 'toggle')}><i className="fas fa-toggle-on" /></button>}
                  {!referenced && <button type="button" className="tidy-table-button button button-borderless button-icon-only" aria-label={'Remover ' + entry.name} onClick={() => mutate(entry, 'delete')}><i className="fas fa-trash" /></button>}
                </>}
              </div>}
            </div>
            {open && <div className="editor-rendered-content" data-tidy-sheet-part="effect-summary">
              {entry.summary && <p>{entry.summary}</p>}
              {config && <>
                <p>Tipo: {EFFECT_KINDS[config.kind] ?? config.kind}</p>
                {config.description && <p className="user-select-text">{config.description}</p>}
                {duration && <p>Duração declarada: {duration}</p>}
                {config.statuses?.length ? <p>Estados: {config.statuses.join(', ')}</p> : null}
                {config.condition && <p>Condição: {config.condition.type}{config.condition.level === undefined ? '' : ' · nível ' + config.condition.level}</p>}
                {config.riders && <div className="flexcol" data-tidy-sheet-part="enchantment-riders">
                  {config.riders.activities?.map(id => <p key={'activity:' + id}>Atividade vinculada: {(item.activities ?? []).find(row => row.id === id)?.name ?? id + ' (indisponível)'}</p>)}
                  {config.riders.effects?.map(id => <p key={'effect:' + id}>Efeito vinculado: {(item.effects ?? []).find(row => row.id === id)?.name ?? id + ' (indisponível)'}</p>)}
                  {config.riders.items?.map(id => <p key={'item:' + id}>Item vinculado: {id}</p>)}
                </div>}
                {config.changes.map(row => <p key={row.id}>{row.key} · {row.type} · {row.value}{row.priority === undefined ? '' : ' · prioridade ' + row.priority}</p>)}
              </>}
              {referenced && <p className="color-text-lighter">Referenciado por outra definição deste item.</p>}
            </div>}
            {editing?.entry?.id === entry.id && editor}
          </div>;
        })}
      </div>
    </section>
  </div>;
}
