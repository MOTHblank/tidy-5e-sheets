import { useEffect, useId, useRef, useState } from 'react';
import type { TidySidebarTabId } from '../types';
import { useTidySetting, useTidySettingsStore } from '../settings/store';

export const SIDEBAR_TABS: ReadonlyArray<{ id: TidySidebarTabId; title: string; iconClass: string }> = [
  { id: 'favorites', title: 'Favoritos', iconClass: 'fa-solid fa-star' },
  { id: 'skills-and-traits', title: 'Perícias e Traços', iconClass: 'fa-solid fa-briefcase' },
  { id: 'skills', title: 'Perícias', iconClass: 'fa-solid fa-briefcase' },
  { id: 'traits', title: 'Traços', iconClass: 'fa-solid fa-user-tag' },
];

const DEFAULT_IDS: readonly TidySidebarTabId[] = ['favorites', 'skills-and-traits'];

function isTabId(id: unknown): id is TidySidebarTabId {
  return SIDEBAR_TABS.some(tab => tab.id === id);
}

export function normalizeSidebarTabs(value: unknown): TidySidebarTabId[] {
  const ids = Array.isArray(value) ? [...new Set(value.filter(isTabId))] : [];
  return ids.length ? ids : [...DEFAULT_IDS];
}

/** Preserve the selected sidebar tab across sheet reopenings. Configured tabs
 * are per actor and viewer; no unsupported Foundry document flags are written. */
export function useCharacterSidebarTabs(characterId: string) {
  const store = useTidySettingsStore();
  const [config] = useTidySetting('characterSidebarTabs');
  const [selection] = useTidySetting('characterSidebarSelection');
  const ids = normalizeSidebarTabs(Object.hasOwn(config, characterId) ? config[characterId] : undefined);
  const saved = Object.hasOwn(selection, characterId) ? selection[characterId] : undefined;
  const selectedTabId = isTabId(saved) && ids.includes(saved) ? saved : ids[0]!;
  const tabs = ids.flatMap(id => SIDEBAR_TABS.filter(tab => tab.id === id));
  const select = (id: string) => {
    if (!isTabId(id) || !ids.includes(id)) return;
    store.set('characterSidebarSelection', { ...store.get('characterSidebarSelection'), [characterId]: id });
  };
  const configure = (next: readonly TidySidebarTabId[]) => {
    const normalized = normalizeSidebarTabs(next);
    const current = store.get('characterSidebarSelection');
    const prior = Object.hasOwn(current, characterId) ? current[characterId] : undefined;
    store.update({
      characterSidebarTabs: { ...store.get('characterSidebarTabs'), [characterId]: normalized },
      characterSidebarSelection: {
        ...current,
        [characterId]: isTabId(prior) && normalized.includes(prior) ? prior : normalized[0]!,
      },
    });
  };
  return { tabs, ids, selectedTabId, select, configure };
}

/** Foundry's sidebar tab settings action mapped onto the existing local
 * settings store. The dialog edits an ordered draft, not actor rules data. */
export function CharacterSidebarConfiguration({ ids, onSave, visible = true }: {
  ids: readonly TidySidebarTabId[];
  onSave: (ids: readonly TidySidebarTabId[]) => void;
  visible?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [draft, setDraft] = useState<TidySidebarTabId[]>([]);
  useEffect(() => {
    const node = dialog.current;
    if (!visible) node?.close();
    return () => node?.close();
  }, [visible]);
  const open = () => {
    if (!visible) return;
    setDraft([...ids]);
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const move = (index: number, delta: number) => {
    setDraft(previous => {
      const next = [...previous];
      const to = index + delta;
      if (to < 0 || to >= next.length) return previous;
      const entry = next.splice(index, 1)[0];
      if (entry === undefined) return previous;
      next.splice(to, 0, entry);
      return next;
    });
  };
  return <>
    <button type="button" className="flexshrink button button-borderless button-icon-only button-config"
      disabled={!visible} data-action="openSidebarTabConfiguration" title="Configurar abas da barra lateral"
      aria-label="Configurar abas da barra lateral" aria-haspopup="dialog" onClick={open}>
      <i className="fas fa-cog" aria-hidden="true" />
    </button>
    <dialog ref={dialog} className="tidy-sidebar-config" aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); event.stopPropagation(); dialog.current?.close(); }}
      onKeyDown={event => {
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); dialog.current?.close(); }
      }}>
      <h2 id={titleId}>Abas da barra lateral</h2>
      <div className="flexcol">
        {SIDEBAR_TABS.map(tab => (
          <label key={tab.id} className="flexrow">
            <input type="checkbox" checked={draft.includes(tab.id)}
              onChange={event => setDraft(previous => event.target.checked ? [...previous, tab.id] : previous.filter(id => id !== tab.id))} />
            <span>{tab.title}</span>
          </label>
        ))}
        <h3>Ordem das abas</h3>
        {draft.map((id, index) => (
          <div className="flexrow" key={id}>
            <span className="flex1">{SIDEBAR_TABS.find(tab => tab.id === id)?.title}</span>
            <button type="button" className="button button-borderless button-icon-only" disabled={index === 0}
              aria-label="Mover para cima" onClick={() => move(index, -1)}><i className="fas fa-arrow-up" aria-hidden="true" /></button>
            <button type="button" className="button button-borderless button-icon-only" disabled={index === draft.length - 1}
              aria-label="Mover para baixo" onClick={() => move(index, 1)}><i className="fas fa-arrow-down" aria-hidden="true" /></button>
          </div>
        ))}
        <div className="flexrow">
          <button type="button" className="button button-secondary" onClick={() => setDraft([...DEFAULT_IDS])}>Restaurar padrão</button>
          <button type="button" className="button button-secondary" onClick={() => dialog.current?.close()}>Cancelar</button>
          <button type="button" className="button button-primary" disabled={!draft.length}
            onClick={() => { if (visible && draft.length) { onSave(draft); dialog.current?.close(); } }}>Salvar</button>
        </div>
      </div>
    </dialog>
  </>;
}
