import { useTabPanelAttributes } from '../components/TidyPersistentTab';
import { useEffect, useRef, useState } from 'react';
import { SearchActionBar } from '../components/QuadronePrimitives';
import type { CharacterJournalEntry, JournalDraft } from '../host-api';
import type { TidyCharacterContext } from '../types';
import { scopedStorageKey } from '../persistence-scope';

const MAX_ENTRIES = 20;
const MAX_TITLE = 120;
const MAX_CONTENT = 4000;

interface EditDraft {
  id: string | null;
  revision: number | null;
  entry: JournalDraft;
}
interface LocalNote { id: string; title: string; content: string }

function isDraft(value: unknown): value is JournalDraft {
  if (typeof value !== 'object' || value === null) return false;
  const e = value as Record<string, unknown>;
  return typeof e.title === 'string' && typeof e.content === 'string' &&
    (e.visibility === 'private' || e.visibility === 'shared') &&
    e.title.length <= MAX_TITLE && e.content.length <= MAX_CONTENT;
}
function readDraft(key: string): EditDraft | null {
  try {
    const value: unknown = JSON.parse(globalThis.localStorage?.getItem(key) ?? 'null');
    if (typeof value !== 'object' || value === null) return null;
    const e = value as Partial<EditDraft>;
    if (!isDraft(e.entry)) return null;
    if (e.id === null && e.revision === null) return { id: null, revision: null, entry: e.entry };
    if (typeof e.id !== 'string' || typeof e.revision !== 'number' || !Number.isSafeInteger(e.revision) || e.revision < 1) return null;
    return { id: e.id, revision: e.revision, entry: e.entry };
  } catch { return null; }
}
function localNotes(key: string): LocalNote[] {
  try {
    const value: unknown = JSON.parse(globalThis.localStorage?.getItem(key) ?? '[]');
    if (!Array.isArray(value)) return [];
    return (value as unknown[]).flatMap((entry) => {
      if (typeof entry !== 'object' || entry === null) return [];
      const note = entry as Record<string, unknown>;
      return typeof note.id === 'string' && typeof note.title === 'string' && typeof note.content === 'string'
        ? [{ id: note.id, title: note.title, content: note.content }] : [];
    });
  } catch { return []; }
}
function fields(entry: CharacterJournalEntry): JournalDraft {
  return { title: entry.title, content: entry.content, visibility: entry.visibility };
}
function blank(): EditDraft {
  return { id: null, revision: null, entry: { title: '', content: '', visibility: 'private' } };
}

export function SyncedJournalTab({ ctx }: { ctx: TidyCharacterContext }) {
  const panel = useTabPanelAttributes('journal');
  const { character, adapter, canEdit } = ctx;
  const scope = { campaignId: ctx.view.state.campaign.id, playerId: ctx.view.info.playerId };
  const key = scopedStorageKey('vtt:tidy5e:journal-draft', scope, character.id);
  const legacyKey = scopedStorageKey('vtt:tidy5e:journal', scope, character.id);
  const entries = character.journal ?? [];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState<EditDraft | null>(() => canEdit ? readDraft(key) : null);
  const [legacy, setLegacy] = useState<LocalNote[]>(() => canEdit ? localNotes(legacyKey) : []);
  const [legacyId, setLegacyId] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const filtered = entries.filter((entry) => (entry.title + '\n' + entry.content).toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
  const active = entries.find((entry) => entry.id === selectedId) ?? filtered[0];
  const current = draft?.id ? entries.find((entry) => entry.id === draft.id) : undefined;
  const conflict = draft !== null && draft.id !== null && current?.revision !== draft.revision;

  useEffect(() => {
    if (!canEdit) return;
    try {
      if (draft) globalThis.localStorage?.setItem(key, JSON.stringify(draft));
      else globalThis.localStorage?.removeItem(key);
    } catch { /* optional storage */ }
  }, [canEdit, draft, key]);

  async function run(operation: () => Promise<string | null>, applied: () => void) {
    if (!canEdit || pending.current) return;
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      const failure = await operation();
      if (failure === null) applied();
      else setError(failure);
    } catch (failure) { setError(failure instanceof Error ? failure.message : String(failure)); }
    finally { pending.current = false; setBusy(false); }
  }

  function update(entry: Partial<JournalDraft>) {
    if (!canEdit || pending.current) return;
    setDraft((prev) => prev ? { ...prev, entry: { ...prev.entry, ...entry } } : prev);
  }

  function save() {
    if (!draft || conflict || pending.current) return;
    const entry = { ...draft.entry, title: draft.entry.title.trim() };
    if (!entry.title || !isDraft(entry)) { setError('Informe um título válido e respeite os limites de texto.'); return; }
    if (draft.id === null && entries.length >= MAX_ENTRIES) { setError('Limite de anotações atingido.'); return; }
    if (entry.visibility === 'shared' && current?.visibility !== 'shared' &&
      !window.confirm('Compartilhar esta anotação com todos os participantes da campanha?')) return;
    const id = draft.id;
    const revision = draft.revision;
    void run(() => id !== null && revision !== null
      ? adapter.updateJournalEntry(character.id, id, revision, entry)
      : adapter.createJournalEntry(character.id, entry), () => { setDraft(null); setSelectedId(id); });
  }

  function importLocal() {
    if (!canEdit || draft || pending.current || entries.length >= MAX_ENTRIES) return;
    const note = legacy.find((entry) => entry.id === legacyId);
    if (!note) return;
    if (note.title.length > MAX_TITLE || note.content.length > MAX_CONTENT) {
      setError('Anotação local excede os limites. O original permanece intacto; reduza o texto antes de importar.');
      return;
    }
    setDraft({ ...blank(), entry: { title: note.title, content: note.content, visibility: 'private' } });
    setError(null);
    setLegacyId('');
  }

  return <div {...panel}>
    <SearchActionBar value={search} placeholder="Buscar no diário…" onChange={setSearch} trailing={canEdit ?
      <button type="button" className="button button-primary button-small" disabled={busy || draft !== null || entries.length >= MAX_ENTRIES}
        onClick={() => { setDraft(blank()); setError(null); }}>Nova anotação</button> : null} />
    <div className="tab-content flexcol" style={{ gap: '0.6rem', minHeight: 0 }}>
      <p className="color-text-lighter">Privada: dono e mestre. Compartilhada: leitura por todos na mesa. {canEdit && `${entries.length}/${MAX_ENTRIES} entradas.`}</p>
      {canEdit && legacy.length > 0 && <div className="flexrow" style={{ gap: '0.35rem' }}>
        <select aria-label="Anotação local" value={legacyId} disabled={busy || draft !== null} onChange={(e) => setLegacyId(e.target.value)}>
          <option value="">Importar anotação local…</option>
          {legacy.map((note, index) => <option key={note.id + index} value={note.id}>{note.title || 'Sem título'}</option>)}
        </select>
        <button type="button" disabled={!legacyId || busy || draft !== null || entries.length >= MAX_ENTRIES} onClick={importLocal}>Importar como rascunho</button>
        <button type="button" disabled={busy || draft !== null} onClick={() => setLegacy(localNotes(legacyKey))}>Atualizar lista local</button>
      </div>}
      {error && <p role="alert" className="color-text-warning">{error}</p>}
      <div className="flexrow" style={{ gap: '0.75rem', minHeight: 0, alignItems: 'flex-start' }}>
        <section className="tidy-table" style={{ width: '14rem', flexShrink: 0, overflowY: 'auto' }} aria-label="Entradas do diário">
          <header className="tidy-table-header-row"><h3>Entradas</h3></header>
          {filtered.length === 0 && <p className="color-text-lighter">Nenhuma anotação.</p>}
          {filtered.map((entry) => <div key={entry.id} className="tidy-table-row">
            <button type="button" className="unbutton flex1" disabled={busy || draft !== null} onClick={() => { setSelectedId(entry.id); setError(null); }} aria-pressed={active?.id === entry.id && !draft}>
              <i className={entry.visibility === 'shared' ? 'fas fa-users' : 'fas fa-lock'} /> {entry.title}
            </button>
          </div>)}
        </section>
        <section className="flexcol flex1" style={{ gap: '0.5rem', minWidth: 0 }}>
          {draft && canEdit ? <>
            {conflict && <div role="alert" className="flexcol">
              <p>A anotação foi alterada ou removida em outra ficha. Revise a versão atual ou salve o rascunho como uma nova anotação privada.</p>
              {current && <details><summary>Versão atual: {current.title}</summary><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{current.content}</p></details>}
              {current && <button type="button" disabled={busy} onClick={() => { setDraft({ id: current.id, revision: current.revision, entry: fields(current) }); setError(null); }}>Carregar versão atual</button>}
              <button type="button" disabled={busy || entries.length >= MAX_ENTRIES} onClick={() => { setDraft({ id: null, revision: null, entry: { ...draft.entry, visibility: 'private' } }); setError(null); }}>Salvar como nova anotação</button>
            </div>}
            <form className="flexcol" style={{ gap: '0.4rem' }} onSubmit={(event) => { event.preventDefault(); save(); }}>
              <label>Título<input required maxLength={MAX_TITLE} disabled={busy} value={draft.entry.title} onChange={(e) => update({ title: e.target.value })} /></label>
              <label>Visibilidade<select disabled={busy} value={draft.entry.visibility} onChange={(e) => update({ visibility: e.target.value === 'shared' ? 'shared' : 'private' })}>
                <option value="private">Privada (dono e mestre)</option><option value="shared">Compartilhada (mesa)</option>
              </select></label>
              <label>Texto<textarea rows={14} maxLength={MAX_CONTENT} disabled={busy} value={draft.entry.content} onChange={(e) => update({ content: e.target.value })} style={{ width: '100%', resize: 'vertical' }} /></label>
              <span className="color-text-lighter">{draft.entry.content.length}/{MAX_CONTENT}</span>
              <div className="flexrow">
                <button type="submit" disabled={busy || conflict} className="button button-primary">{busy ? 'Salvando…' : 'Salvar'}</button>
                <button type="button" disabled={busy} onClick={() => { if (window.confirm('Descartar o rascunho?')) { setDraft(null); setError(null); } }}>Descartar</button>
              </div>
            </form>
          </> : active ? <>
            <h3>{active.title}</h3>
            <span className="color-text-lighter">{active.visibility === 'shared' ? 'Compartilhada' : 'Privada'} · {new Date(active.updatedAt).toLocaleString('pt-BR')}</span>
            <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{active.content || '—'}</p>
            {canEdit && <div className="flexrow">
              <button type="button" disabled={busy} onClick={() => { setDraft({ id: active.id, revision: active.revision, entry: fields(active) }); setError(null); }}>Editar</button>
              <button type="button" disabled={busy} onClick={() => {
                if (window.confirm('Excluir esta anotação do Host?')) void run(() => adapter.removeJournalEntry(character.id, active.id, active.revision), () => setSelectedId(null));
              }}>Excluir</button>
            </div>}
          </> : <p>Selecione ou crie uma anotação.</p>}
        </section>
      </div>
    </div>
  </div>;
}
