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
  cancelLabel = 'Fechar',
  onConfirm,
  onClose,
  api = tidy5eProjetoRpgApi,
  children,
}: DocumentSheetDialogProps) {
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);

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
      <footer className="button-bar">
        <button type="button" className="button button-secondary" onClick={onClose}>
          {cancelLabel}
        </button>
        {onConfirm && confirmLabel && (
          <button type="button" className="button button-primary" onClick={onConfirm}>
            {confirmLabel}
          </button>
        )}
      </footer>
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
  onSelectSection,
  onClose,
}: {
  itemName: string;
  currentSection?: string;
  availableSections: readonly string[];
  onSelectSection: (sectionName: string | null) => void;
  onClose: () => void;
}) {
  const [customSection, setCustomSection] = useState(currentSection ?? '');

  return (
    <DocumentSheetDialog
      dialogClass="tidy-section-selector-application"
      title="Escolher Seção"
      subtitle={itemName}
      iconClass="fas fa-folder-open"
      confirmLabel="Aplicar"
      onConfirm={() => {
        onSelectSection(customSection.trim() === '' ? null : customSection.trim());
        onClose();
      }}
      onClose={onClose}
    >
      <div className="flexcol" style={{ gap: '0.75rem' }}>
        <label className="flexcol" style={{ gap: '0.25rem' }}>
          <span className="font-label-medium color-text-gold">Seção personalizada (vazio = padrão)</span>
          <input
            type="text"
            placeholder="Ex.: Ações Principais, Poções, Favoritos…"
            value={customSection}
            onChange={(e) => {
              setCustomSection(e.target.value);
            }}
            className="dialog-text-field"
          />
        </label>

        {availableSections.length > 0 && (
          <div className="flexcol" style={{ gap: '0.35rem' }}>
            <span className="font-label-small color-text-lighter">Seções existentes</span>
            <div className="existing-sections">
              {availableSections.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`button button-small ${customSection === sec ? 'button-primary' : 'button-secondary'}`}
                  onClick={() => {
                    setCustomSection(sec);
                  }}
                >
                  {sec}
                </button>
              ))}
              <button
                type="button"
                className="button button-borderless button-small"
                onClick={() => {
                  setCustomSection('');
                }}
              >
                Padrão
              </button>
            </div>
          </div>
        )}
      </div>
    </DocumentSheetDialog>
  );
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
