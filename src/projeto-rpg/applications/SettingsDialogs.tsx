import { useRef, useState } from 'react';
import type { SyncedSheetPreferences, SyncedSheetPreferenceRecord } from '../host-api';
import { TidyToggle } from '../components/QuadronePrimitives';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildWorldThemeContextMenu } from '../context-menu/builders';
import { TidySettingsScope, useTidySettings, useTidySettingsStore } from '../settings/store';
import { type PersistenceScope } from '../persistence-scope';
import { getColorWithContrast } from '../theme/color-functions';
import { TidyThemeEngine, tidyThemeEngine } from '../theme/engine';
import { ThemeImportService } from '../theme/import-service';
import type { ThemeDocumentTarget, ThemeSettings, WorldThemeSetting } from '../theme/types';
import type { PortraitShape } from '../types';
import { DocumentSheetDialog } from './Dialogs';

/**
 * 1-to-1 React port of `TidySheetSettingsQuadroneApplication.svelte.ts` —
 * per-sheet Theme 3.0 customization (accent color with APCA contrast check,
 * header background, portrait shape, rarity & spellcasting colors).
 */
export function TidySheetSettingsDialog(props: {
  doc: ThemeDocumentTarget;
  sheetTitle: string;
  onClose: () => void;
}) {
  const { scope } = useTidySettingsStore();
  const doc = { ...props.doc, scope: props.doc.scope ?? scope };
  return <SheetSettingsInstance key={JSON.stringify([doc.scope?.campaignId, doc.scope?.playerId, doc.id])} {...props} doc={doc} />;
}

function SheetSettingsInstance({
  doc,
  sheetTitle,
  onClose,
}: {
  doc: ThemeDocumentTarget;
  sheetTitle: string;
  onClose: () => void;
}) {
  const initial = tidyThemeEngine.getSheetThemeSettings({ doc });
  const [draft, setDraft] = useState<ThemeSettings>(initial);

  const contrast = getColorWithContrast(draft.accentColor);

  const update = <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]): void => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <DocumentSheetDialog
      title="Configurações da Ficha"
      subtitle={sheetTitle}
      iconClass="fas fa-palette"
      confirmLabel="Salvar Tema"
      onConfirm={() => {
        tidyThemeEngine.saveSheetThemeSettings(doc, draft);
        onClose();
      }}
      onClose={onClose}
    >
      <div className="flexcol" style={{ gap: '0.85rem' }}>
        <div className="tidy5e-embedded-panel flexcol" style={{ gap: '0.6rem' }}>
          <h4 className="font-title-small color-text-gold">Cor de Destaque (Theme 3.0)</h4>
          <div className="flexrow" style={{ gap: '0.6rem' }}>
            <input
              type="color"
              aria-label="Seletor de cor de destaque"
              value={draft.accentColor.startsWith('#') ? draft.accentColor : '#741b2b'}
              onChange={(e) => {
                update('accentColor', e.target.value);
              }}
              style={{ width: '3rem', height: '2rem', padding: 0, cursor: 'pointer' }}
            />
            <input
              type="text"
              className="flex1"
              value={draft.accentColor}
              onChange={(e) => {
                update('accentColor', e.target.value);
              }}
              style={{
                background: 'rgba(0,0,0,0.22)',
                border: '1px solid rgba(159, 146, 117, 0.35)',
                borderRadius: '4px',
                padding: '0.35rem 0.5rem',
              }}
            />
            <span
              className="pill pill-small"
              style={{
                background: contrast.backgroundColor,
                color: contrast.foregroundColor,
              }}
            >
              APCA Lc {Math.round(contrast.contrastLc)}
            </span>
          </div>
        </div>

        <div className="tidy5e-embedded-panel flexcol" style={{ gap: '0.6rem' }}>
          <h4 className="font-title-small color-text-gold">Cabeçalho &amp; Retrato</h4>
          <TidyToggle
            checked={draft.useHeaderBackground}
            label="Usar imagem de fundo no cabeçalho"
            onChange={(next) => {
              update('useHeaderBackground', next);
            }}
          />
          <label className="flexcol" style={{ gap: '0.25rem' }}>
            <span className="font-label-small color-text-lighter">URL da imagem de cabeçalho</span>
            <input
              type="text"
              placeholder="vtt-asset://... ou caminho relativo"
              value={draft.actorHeaderBackground}
              onChange={(e) => {
                update('actorHeaderBackground', e.target.value);
              }}
              style={{
                background: 'rgba(0,0,0,0.22)',
                border: '1px solid rgba(159, 146, 117, 0.35)',
                borderRadius: '4px',
                padding: '0.35rem 0.5rem',
              }}
            />
          </label>
          <label className="flexrow" style={{ justifyContent: 'space-between', gap: '0.5rem' }}>
            <span className="font-label-medium">Formato do Retrato</span>
            <select
              value={draft.portraitShape ?? 'round'}
              onChange={(e) => {
                update('portraitShape', e.target.value as PortraitShape);
              }}
              style={{
                background: 'rgba(0,0,0,0.22)',
                border: '1px solid rgba(159, 146, 117, 0.35)',
                borderRadius: '4px',
                padding: '0.3rem 0.5rem',
              }}
            >
              {TidyThemeEngine.getActorPortraitShapes().map((shape) => (
                <option key={shape} value={shape}>
                  {shape}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <button
            type="button"
            className="button button-secondary button-small"
            onClick={() => {
              tidyThemeEngine.clearSheetThemeSettings(doc);
              setDraft(tidyThemeEngine.getWorldTheme(doc));
            }}
          >
            <i className="fas fa-rotate-left" /> Restaurar Padrão da Mesa
          </button>
        </div>
      </div>
    </DocumentSheetDialog>
  );
}

/**
 * 1-to-1 React port of `TidyWorldSettingsQuadroneApplication.svelte.ts` —
 * global user/world settings + Theme 3.0 library management with `.tidy5e-theme` import/export.
 */
interface PreferenceSync {
  record: SyncedSheetPreferenceRecord | null;
  save: (expectedRevision: number, settings: SyncedSheetPreferences) => Promise<string | null>;
}
interface WorldSettingsProps { onClose: () => void; persistenceScope?: PersistenceScope; preferenceSync?: PreferenceSync }
export function TidyWorldSettingsDialog(props: WorldSettingsProps) {
  return props.persistenceScope
    ? <TidySettingsScope scope={props.persistenceScope}><ScopedWorldSettingsDialog {...props} /></TidySettingsScope>
    : <ScopedWorldSettingsDialog {...props} />;
}

function ScopedWorldSettingsDialog({ onClose, preferenceSync }: WorldSettingsProps) {
  const { scope } = useTidySettingsStore();
  return <TidyContextMenuProvider key={JSON.stringify([scope?.campaignId, scope?.playerId])}><WorldSettingsInstance onClose={onClose} preferenceSync={preferenceSync} /></TidyContextMenuProvider>;
}

function WorldSettingsInstance({ onClose, preferenceSync }: WorldSettingsProps) {
  const store = useTidySettingsStore();
  const { scope } = store;
  const settings = useTidySettings();
  const [tab, setTab] = useState<'general' | 'themes'>('general');
  const [worldThemes, setWorldThemes] = useState<WorldThemeSetting[]>(() =>
    Object.values(tidyThemeEngine.getWorldThemes(scope)).sort((a, b) => a.sort - b.sort),
  );
  const [newThemeName, setNewThemeName] = useState('');
  const [newThemeAccent, setNewThemeAccent] = useState('#741b2b');
  const { openMenu } = useTidyContextMenu();

  const refreshThemes = (): void => {
    setWorldThemes(Object.values(tidyThemeEngine.getWorldThemes(scope)).sort((a, b) => a.sort - b.sort));
  };

  const addWorldTheme = (): void => {
    const name = newThemeName.trim() || `Tema ${worldThemes.length + 1}`;
    const theme: WorldThemeSetting = {
      id: `theme-${Date.now()}`,
      name,
      isWorldDefault: worldThemes.length === 0,
      sort: worldThemes.length,
      filterMode: 'basic',
      settings: { accentColor: newThemeAccent },
    };
    tidyThemeEngine.upsertWorldTheme(theme, scope);
    setNewThemeName('');
    refreshThemes();
  };

  return (
    <DocumentSheetDialog
      title="Configurações Globais Tidy 5e"
      subtitle="Mesa & Preferências"
      iconClass="fas fa-gears"
      onClose={onClose}
    >
      <div className="flexcol" style={{ gap: '0.85rem' }}>
        <div className="flexrow" style={{ gap: '0.4rem' }}>
          <button
            type="button"
            className={`button button-small ${tab === 'general' ? 'button-primary' : 'button-secondary'}`}
            onClick={() => {
              setTab('general');
            }}
          >
            <i className="fas fa-sliders" /> Geral
          </button>
          <button
            type="button"
            className={`button button-small ${tab === 'themes' ? 'button-primary' : 'button-secondary'}`}
            onClick={() => {
              setTab('themes');
            }}
          >
            <i className="fas fa-palette" /> Temas da Mesa ({worldThemes.length})
          </button>
        </div>

        {tab === 'general' && (
          <div className="tidy5e-embedded-panel flexcol" style={{ gap: '0.6rem' }}>
            {preferenceSync && <PreferenceSyncPanel sync={preferenceSync} />}
            <TidyToggle
              checked={settings.useContextMenu}
              label="Ativar menus de contexto com botão direito"
              onChange={(v) => {
                store.set('useContextMenu', v);
              }}
            />
            <TidyToggle
              checked={settings.swapAbilityScoreAndBonus}
              label="Inverter posição de Valor e Modificador nos atributos"
              onChange={(v) => {
                store.set('swapAbilityScoreAndBonus', v);
              }}
            />
            <TidyToggle
              checked={settings.applyThemeToEmbeddedDocuments}
              label="Herdar tema da ficha para documentos embutidos (itens/magias)"
              onChange={(v) => {
                store.set('applyThemeToEmbeddedDocuments', v);
              }}
            />
            <TidyToggle
              checked={settings.referenceTooltipCondition}
              label="Exibir tooltips de referência em condições"
              onChange={(v) => {
                store.set('referenceTooltipCondition', v);
              }}
            />
            <TidyToggle
              checked={settings.actionListIncludeConsumables}
              label="Incluir consumíveis na aba de Ações"
              onChange={(v) => {
                store.set('actionListIncludeConsumables', v);
              }}
            />
            <div style={{ marginTop: '0.5rem' }}>
              <button
                type="button"
                className="button button-secondary button-small"
                onClick={() => {
                  store.reset();
                }}
              >
                <i className="fas fa-rotate-left" /> Restaurar Padrões
              </button>
            </div>
          </div>
        )}

        {tab === 'themes' && (
          <div className="flexcol" style={{ gap: '0.75rem' }}>
            <div className="tidy5e-embedded-panel flexrow" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
              <input
                type="color"
                value={newThemeAccent}
                onChange={(e) => {
                  setNewThemeAccent(e.target.value);
                }}
                style={{ width: '2.5rem', height: '1.85rem', padding: 0 }}
              />
              <input
                type="text"
                className="flex1"
                placeholder="Nome do novo tema da mesa…"
                value={newThemeName}
                onChange={(e) => {
                  setNewThemeName(e.target.value);
                }}
                style={{
                  background: 'rgba(0,0,0,0.22)',
                  border: '1px solid rgba(159, 146, 117, 0.35)',
                  borderRadius: '4px',
                  padding: '0.3rem 0.5rem',
                }}
              />
              <button type="button" className="button button-primary button-small" onClick={addWorldTheme}>
                <i className="fas fa-plus" /> Criar Tema
              </button>
              <label className="button button-secondary button-small" style={{ cursor: 'pointer' }}>
                <i className="fas fa-file-import" /> Importar
                <input
                  type="file"
                  accept=".tidy5e-theme,.tidy5e-themes,.json"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    void ThemeImportService.importFromFile(file).then((imported) => {
                      if (imported) {
                        tidyThemeEngine.upsertWorldTheme(imported, scope);
                        refreshThemes();
                      }
                    });
                  }}
                />
              </label>
            </div>

            <section className="tidy-table">
              <header className="tidy-table-header-row theme-dark">
                <div className="tidy-table-header-cell header-label-cell primary">
                  <h3>Temas Configurados</h3>
                </div>
              </header>
              <div className="item-table-body">
                {worldThemes.length === 0 ? (
                  <div className="empty-state-container" style={{ padding: '0.75rem' }}>
                    <span className="color-text-lighter font-default-small">
                      Nenhum tema personalizado cadastrado.
                    </span>
                  </div>
                ) : (
                  worldThemes.map((t) => (
                    <div
                      key={t.id}
                      className="tidy-table-row flexrow"
                      style={{ padding: '0.4rem 0.65rem', gap: '0.5rem' }}
                      onContextMenu={(e) => {
                        openMenu(
                          e,
                          buildWorldThemeContextMenu({
                            isWorldDefault: t.isWorldDefault,
                            onEdit: () => {},
                            onExport: () => {
                              ThemeImportService.downloadTheme(t, t.name || 'theme');
                            },
                            onSetDefault: () => {
                              const all = tidyThemeEngine.getWorldThemes(scope);
                              for (const entry of Object.values(all)) {
                                entry.isWorldDefault = entry.id === t.id;
                              }
                              tidyThemeEngine.saveWorldThemes(all, scope);
                              refreshThemes();
                            },
                            onDelete: () => {
                              tidyThemeEngine.removeWorldTheme(t.id, scope);
                              refreshThemes();
                            },
                          }),
                          settings.colorScheme,
                        );
                      }}
                    >
                      <span
                        style={{
                          width: '1rem',
                          height: '1rem',
                          borderRadius: '50%',
                          background: t.settings.accentColor ?? '#741b2b',
                          border: '1px solid rgba(255,255,255,0.35)',
                        }}
                      />
                      <span className="font-label-medium flex1">{t.name}</span>
                      {t.isWorldDefault && (
                        <span className="pill pill-small color-text-gold">Padrão</span>
                      )}
                      <button
                        type="button"
                        className="button button-borderless button-icon-only"
                        title="Exportar tema"
                        onClick={() => {
                          ThemeImportService.downloadTheme(t, t.name || 'theme');
                        }}
                      >
                        <i className="fas fa-file-export color-text-lighter" />
                      </button>
                      <button
                        type="button"
                        className="button button-borderless button-icon-only"
                        title="Excluir tema"
                        onClick={() => {
                          tidyThemeEngine.removeWorldTheme(t.id, scope);
                          refreshThemes();
                        }}
                      >
                        <i className="fas fa-trash color-text-lighter" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </DocumentSheetDialog>
  );
}

function PreferenceSyncPanel({ sync }: { sync: PreferenceSync }) {
  const store = useTidySettingsStore();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const pending = useRef(false);
  const read = (): SyncedSheetPreferences => {
    const s = store.getSnapshot();
    return { colorScheme: s.colorScheme, useContextMenu: s.useContextMenu,
      swapAbilityScoreAndBonus: s.swapAbilityScoreAndBonus, inlineActivitiesPosition: s.inlineActivitiesPosition,
      characterSheetTabOrganization: s.characterSheetTabOrganization,
      referenceTooltipCondition: s.referenceTooltipCondition, referenceTooltipCreatureType: s.referenceTooltipCreatureType,
      referenceTooltipFavorite: s.referenceTooltipFavorite, referenceTooltipSkill: s.referenceTooltipSkill,
      referenceTooltipTool: s.referenceTooltipTool, referenceTooltipMastery: s.referenceTooltipMastery,
      referenceTooltipProperty: s.referenceTooltipProperty };
  };
  async function save() {
    if (pending.current || !window.confirm('Salvar as preferências visuais deste dispositivo na campanha?')) return;
    pending.current = true; setBusy(true); setMessage(null);
    try {
      const error = await sync.save(sync.record?.revision ?? 0, read());
      setMessage(error ?? 'Preferências salvas na campanha.');
    } catch (error) { setMessage(error instanceof Error ? error.message : String(error)); }
    finally { pending.current = false; setBusy(false); }
  }
  return <section className="tidy5e-embedded-panel flexcol">
    <h4>Preferências entre dispositivos</h4>
    <p>Perfil pessoal desta campanha: tema, menus, organização e tooltips. As alterações locais não são enviadas automaticamente.</p>
    <p>{sync.record ? `Perfil salvo · revisão ${sync.record.revision}` : 'Nenhum perfil salvo.'}</p>
    <div className="flexrow">
      <button type="button" disabled={busy} onClick={() => { void save(); }}>Salvar na campanha</button>
      <button type="button" disabled={busy || !sync.record} onClick={() => {
        if (!sync.record || !window.confirm('Substituir as preferências visuais locais pelo perfil salvo?')) return;
        store.update(sync.record.settings);
        setMessage('Preferências carregadas.');
      }}>Carregar perfil</button>
    </div>
    {message && <p role="status">{message}</p>}
  </section>;
}
