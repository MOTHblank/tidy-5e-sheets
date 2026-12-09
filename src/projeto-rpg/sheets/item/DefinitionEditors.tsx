import { useState } from 'react';
import type { TidyItemActivity, TidyItemAdvancement } from '../../host-api';
import { activityDraft, advancementDraft, parseActivity, parseAdvancement, replaceEntry, type ActivityDraft, type AdvancementDraft } from './definition-editing';

type EditorProps<T> = {
  entries: readonly T[];
  entry?: T | undefined;
  onSave: (entries: T[]) => void;
  onCancel: () => void;
};

const conflict = 'A entrada mudou no Host. Cancele e abra novamente.';

export function ActivityEditor({ entries, entry, onSave, onCancel }: EditorProps<TidyItemActivity>) {
  const [before] = useState(entry);
  const [draft, setDraft] = useState(() => activityDraft(entry));
  const [error, setError] = useState('');
  const field = (key: keyof ActivityDraft, label: string) => (
    <label className="flexcol">{label}<input value={draft[key]} onChange={e => setDraft(d => ({ ...d, [key]: e.target.value }))} /></label>
  );
  const save = () => {
    const next = parseActivity(before?.id ?? crypto.randomUUID(), draft);
    if (!next) { setError('Informe o nome e o tipo da atividade.'); return; }
    const result = replaceEntry(entries, before, next);
    if (!result) { setError(conflict); return; }
    onSave(result);
  };
  return (
    <div className="inline-content-view flexcol" style={{ gap: '0.5rem', padding: '0.5rem' }}>
      <strong>{before ? 'Editar atividade' : 'Nova atividade'}</strong>
      {field('name', 'Nome')}{field('type', 'Tipo')}{field('activation', 'Ativação')}
      {field('damage', 'Dano')}{field('save', 'Salvaguarda')}
      <label className="flexcol">Descrição<textarea value={draft.description} onChange={e => setDraft(d => ({ ...d, description: e.target.value }))} /></label>
      {error && <p role="alert">{error}</p>}
      <div className="flexrow">
        <button type="button" className="button button-primary" onClick={save}>Salvar atividade</button>
        <button type="button" className="button button-secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}

export function AdvancementEditor({ entries, entry, onSave, onCancel }: EditorProps<TidyItemAdvancement>) {
  const [before] = useState(entry);
  const [draft, setDraft] = useState(() => advancementDraft(entry));
  const [error, setError] = useState('');
  const field = (key: keyof AdvancementDraft, label: string) => (
    <label className="flexcol">{label}<input value={draft[key]} onChange={e => setDraft(d => ({ ...d, [key]: e.target.value }))} /></label>
  );
  const save = () => {
    const next = parseAdvancement(before?.id ?? crypto.randomUUID(), draft);
    if (!next) { setError('Informe o título, o tipo e um nível inteiro de 0 a 20.'); return; }
    const result = replaceEntry(entries, before, next);
    if (!result) { setError(conflict); return; }
    onSave(result);
  };
  return (
    <div className="inline-content-view flexcol" style={{ gap: '0.5rem', padding: '0.5rem' }}>
      <strong>{before ? 'Editar progressão' : 'Nova progressão'}</strong>
      {field('title', 'Título')}{field('type', 'Tipo')}
      <label className="flexcol">Nível<input type="number" min={0} max={20} step={1} value={draft.level} onChange={e => setDraft(d => ({ ...d, level: e.target.value }))} /></label>
      <label className="flexcol">Resumo<textarea value={draft.summary} onChange={e => setDraft(d => ({ ...d, summary: e.target.value }))} /></label>
      {error && <p role="alert">{error}</p>}
      <div className="flexrow">
        <button type="button" className="button button-primary" onClick={save}>Salvar progressão</button>
        <button type="button" className="button button-secondary" onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}
