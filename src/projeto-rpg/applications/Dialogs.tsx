import { GoldHeaderUnderline } from '../components/GoldHeaderUnderline';
import { type ReactNode, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { SheetWindow } from '../sheets/SheetWindow';
import type { JournalEntry } from '../tabs/JournalTab';
import type { TidyTheme } from '../types';

export interface DocumentSheetDialogProps {
  title: string;
  subtitle?: string;
  /** Additional native dialog selectors, e.g. tidy-sheet-settings. */
  dialogClass?: string;
  iconClass?: string;
  confirmLabel?: string;
  /** Applications with native in-content controls do not need a second footer. */
  hideFooter?: boolean;
  initialTheme?: TidyTheme;
  cancelLabel?: string;
  onConfirm?: () => void;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
  children: ReactNode;
}

/**
 * 1-to-1 React port of `DocumentSheetDialog.svelte.ts`.
 */
export function DocumentSheetDialog({
  title,
  subtitle,
  dialogClass = '',
  iconClass = 'fas fa-window-maximize',
  confirmLabel,
  hideFooter = false,
  initialTheme,
  cancelLabel = 'Fechar',
  onConfirm,
  onClose,
  api = tidy5eProjetoRpgApi,
  children,
}: DocumentSheetDialogProps) {
  const [theme, setTheme] = useState<TidyTheme>(initialTheme ?? api.config.defaultTheme);

  return (
    <SheetWindow
      sheetClass={`dialog ${dialogClass}`}
      title={title}
      subtitle={subtitle}
      iconClass={iconClass}
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      onClose={onClose}
    >
      <div className="dialog-content-container flexcol">
        {children}
      </div>
      {!hideFooter && <footer className="button-bar">
        <button type="button" className="button button-secondary" onClick={onClose}>
          {cancelLabel}
        </button>
        {onConfirm && confirmLabel && (
          <button type="button" className="button button-primary" onClick={onConfirm}>
            {confirmLabel}
          </button>
        )}
      </footer>}
    </SheetWindow>
  );
}

/**
 * 1-to-1 React port of `JournalEntryApplication.svelte.ts`.
 */
export function JournalEntryDialog({
  entry,
  canEdit = true,
  onSave,
  onDelete,
  onClose,
}: {
  entry: JournalEntry;
  canEdit?: boolean;
  onSave: (next: JournalEntry) => void;
  onDelete?: () => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(entry.title);
  const [content, setContent] = useState(entry.content);

  return (
    <DocumentSheetDialog
      title={title || 'Anotação'}
      subtitle="Diário"
      iconClass="fas fa-book-open"
      confirmLabel={canEdit ? 'Salvar' : undefined}
      onConfirm={
        canEdit
          ? () => {
              onSave({ ...entry, title: title.trim() || 'Sem título', content, updatedAt: new Date().toISOString() });
              onClose();
            }
          : undefined
      }
      onClose={onClose}
    >
      <div className="flexcol" style={{ gap: '0.75rem' }}>
        <label className="flexcol" style={{ gap: '0.25rem' }}>
          <span className="font-label-medium color-text-gold">Título</span>
          <input
            type="text"
            disabled={!canEdit}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="dialog-text-field"
          />
        </label>
        <label className="flexcol" style={{ gap: '0.25rem' }}>
          <span className="font-label-medium color-text-gold">Conteúdo</span>
          <textarea
            rows={14}
            disabled={!canEdit}
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
            }}
            className="dialog-textarea"
          />
        </label>
        {canEdit && onDelete && (
          <div>
            <button
              type="button"
              className="button button-secondary button-small"
              onClick={() => {
                onDelete();
                onClose();
              }}
            >
              <i className="fas fa-trash" /> Excluir Anotação
            </button>
          </div>
        )}
      </div>
    </DocumentSheetDialog>
  );
}

/**
 * 1-to-1 React port of `SectionSelectorApplication.svelte.ts`.
 */
export function SectionSelectorDialog({
  itemName,
  currentSection,
  availableSections,
  initialTheme,
  onSelectSection,
  onClose,
}: {
  itemName: string;
  currentSection?: string;
  availableSections: readonly string[];
  initialTheme?: TidyTheme;
  onSelectSection: (sectionName: string | null) => void;
  onClose: () => void;
}) {
  const [customSection, setCustomSection] = useState(currentSection ?? '');
  const [search,setSearch] = useState('');
  const select = (name:string|null) => { onSelectSection(name); onClose(); };
  return <DocumentSheetDialog dialogClass="tidy-section-selector-application scrollable-window-content" title="Escolher seção" subtitle={itemName} iconClass="fas fa-folder-open" initialTheme={initialTheme} hideFooter onClose={onClose}>
    <h2>Seções</h2>
    <form onSubmit={event=>{event.preventDefault();event.stopPropagation();if(customSection.trim())select(customSection.trim());}}>
      <fieldset>
        <legend>Criar nova<GoldHeaderUnderline /></legend>
        <div className="flexrow button-bar">
          <input type="text" className="flex2" autoFocus aria-label="Nome da nova seção" placeholder="Nome da seção" value={customSection} onFocus={event=>event.currentTarget.select()} onChange={event=>setCustomSection(event.target.value)} />
          <button type="submit" className="button flex1" disabled={!customSection.trim()}>Salvar</button>
        </div>
      </fieldset>
    </form>
    <fieldset>
      <legend>Seções existentes<GoldHeaderUnderline /></legend>
      <search className="clearable-input"><span className="icon-and-input"><i className="fa-fw fa-solid fa-magnifying-glass" /><input type="text" aria-label="Buscar seção" value={search} onChange={event=>setSearch(event.target.value)} /></span>
        {search && <button type="button" className="unbutton clear-input" aria-label="Limpar busca" onClick={()=>setSearch('')}><i className="fas fa-xmark fa-fw" /></button>}
      </search>
      <section className="existing-sections">
        <button type="button" className={`button button-toggle${!currentSection ? ' button-primary' : ''}`} aria-pressed={!currentSection} onClick={()=>select(null)}>{!currentSection && <i className="fa-solid fa-check" />} Usar padrão</button>
        {availableSections.filter(section=>section.toLocaleLowerCase('pt-BR').includes(search.trim().toLocaleLowerCase('pt-BR'))).map(section=><button key={section} type="button" className={`button button-toggle${currentSection===section?' active':''}`} aria-pressed={currentSection===section} onClick={()=>select(section)}>{currentSection===section && <i className="fa-solid fa-check" />} {section}</button>)}
      </section>
    </fieldset>
  </DocumentSheetDialog>;
}

/**
 * 1-to-1 React port of `MaxPreparedSpellsConfigFormApplication.svelte.ts`.
 */
export function MaxPreparedSpellsDialog({
  className,
  currentFormula,
  derivedValue,
  onSave,
  onClose,
}: {
  className: string;
  currentFormula: string;
  derivedValue: number;
  onSave: (formula: string) => void;
  onClose: () => void;
}) {
  const [formula, setFormula] = useState(currentFormula);

  return (
    <DocumentSheetDialog
      title="Máximo de Magias Preparadas"
      subtitle={className}
      iconClass="fas fa-wand-sparkles"
      confirmLabel="Salvar"
      onConfirm={() => {
        onSave(formula.trim());
        onClose();
      }}
      onClose={onClose}
    >
      <div className="flexcol" style={{ gap: '0.75rem' }}>
        <p className="font-default-small color-text-lighter" style={{ margin: 0 }}>
          Valor calculado pelas regras: <strong>{derivedValue}</strong>. Informe uma fórmula ou
          número personalizado (deixe em branco para usar o valor padrão).
        </p>
        <input
          type="text"
          placeholder={`Padrão (${derivedValue})`}
          value={formula}
          onChange={(e) => {
            setFormula(e.target.value);
          }}
          className="dialog-text-field"
        />
      </div>
    </DocumentSheetDialog>
  );
}
