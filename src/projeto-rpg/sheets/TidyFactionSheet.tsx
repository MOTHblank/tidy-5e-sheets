import { type ReactNode, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildGroupMemberContextMenu } from '../context-menu/builders';
import type { TidyFactionSheetData } from '../host-api';
import { useTidyTheme } from '../theme/engine';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';

export interface TidyFactionSheetProps {
  faction: TidyFactionSheetData;
  isGm?: boolean;
  onOpenMember?: (memberId: string) => void;
  onRemoveMember?: (memberId: string) => void;
  /** Authoritative editing controls supplied by the host. */
  managementPanel?: ReactNode;
  /** Read-only or editable diplomatic relationships. */
  relationshipsPanel?: ReactNode;
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}

type FactionTabId = 'members' | 'description' | 'relationships' | (string & {});

/**
 * React port of `Tidy5eFactionSheetQuadrone` (`FactionSheet.svelte`).
 */
export function TidyFactionSheet(props: TidyFactionSheetProps) {
  const { scope } = useTidySettingsStore();
  const key = JSON.stringify([scope?.campaignId, scope?.playerId, props.faction.id, props.isGm ?? false]);
  return <TidyContextMenuProvider key={key}><FactionSheetInstance {...props} /></TidyContextMenuProvider>;
}

function FactionSheetInstance({
  faction,
  isGm = false,
  onOpenMember,
  onRemoveMember,
  managementPanel,
  relationshipsPanel,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyFactionSheetProps) {
  const [activeTab, setActiveTab] = useState<FactionTabId>('members');
  const visibleTab = activeTab === 'relationships' && relationshipsPanel == null ? 'members' : activeTab;
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const { openMenu } = useTidyContextMenu();
  useTidyTheme({ id: faction.id, documentName: 'Actor', type: 'faction' });

  const sheetCtx = { sheetKind: 'faction' as const, faction, isGm };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredFactionTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const activeCustomTab = customTabs.find((t) => t.id === activeTab);

  return (
    <SheetWindow
      floating={floating}
      sheetClass="actor group faction"
      sheetId={faction.id}
      title={faction.name}
      subtitle="Facção"
      iconClass="fas fa-flag"
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      onClose={onClose}
    >
      <header className="sheet-header flexcol theme-dark">
        <div className="sheet-header-content flexrow" style={{ padding: '0.5rem 1rem', gap: '0.75rem' }}>
          <div className="flexcol flex1">
            <h1 className="actor-name" style={{ margin: 0 }}>
              <span>{faction.name}</span>
            </h1>
            {faction.motto && (
              <span className="font-default-small color-text-gold" style={{ fontStyle: 'italic' }}>
                “{faction.motto}”
              </span>
            )}
          </div>
        </div>

        <div className="tabs-row">
          <nav className="tidy-tabs actor-tabs" role="tablist" aria-label="Seções da facção">
            <button
              type="button"
              role="tab"
              aria-selected={visibleTab === 'members'}
              className={`tab-option item${visibleTab === 'members' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('members');
              }}
            >
              <i className="fas fa-users" />
              <span className="tab-title">Membros ({faction.members.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visibleTab === 'description'}
              className={`tab-option item${visibleTab === 'description' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('description');
              }}
            >
              <i className="fas fa-book-open" />
              <span className="tab-title">Descrição</span>
            </button>
            {relationshipsPanel != null && (
              <button type="button" role="tab" aria-selected={visibleTab === 'relationships'}
                className={`tab-option item${visibleTab === 'relationships' ? ' active' : ''}`}
                onClick={() => setActiveTab('relationships')}>
                <i className="fas fa-handshake" />
                <span className="tab-title">Relações</span>
              </button>
            )}
            {customTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`tab-option item${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id);
                }}
              >
                {tab.iconClass && <i className={tab.iconClass} />}
                <span className="tab-title">{tab.title}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="sheet-body">
        <div className="main-content">
          <div className="tidy-tab-contents">
            {visibleTab === 'members' && (
              <div className="tidy-tab active" data-tab="members">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Membros</h3>
                      </div>
                      <div className="tidy-table-header-cell" style={{ width: '8rem', justifyContent: 'center' }}>
                        Patente
                      </div>
                      <div className="tidy-table-header-cell" style={{ width: '5rem', justifyContent: 'flex-end' }}>
                        Renome
                      </div>
                    </header>
                    <div className="item-table-body">
                      {faction.members.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter">Nenhum membro listado.</span>
                        </div>
                      ) : (
                        faction.members.map((m) => (
                          <div
                            key={m.id}
                            className="tidy-table-row flexrow"
                            style={{ padding: '0.4rem 0.65rem' }}
                            onContextMenu={(e) => {
                              openMenu(
                                e,
                                buildGroupMemberContextMenu({
                                  canEdit: isGm,
                                  onOpenSheet: onOpenMember ? () => onOpenMember(m.id) : undefined,
                                  onRemoveMember: onRemoveMember ? () => onRemoveMember(m.id) : undefined,
                                }),
                                theme,
                              );
                            }}
                          >
                            <div className="flex1">
                              {onOpenMember ? (
                                <button
                                  type="button"
                                  className="unbutton font-label-medium color-text-default"
                                  onClick={() => {
                                    onOpenMember(m.id);
                                  }}
                                >
                                  {m.name}
                                </button>
                              ) : (
                                <span className="font-label-medium">{m.name}</span>
                              )}
                            </div>
                            <span className="font-default-small color-text-lighter" style={{ width: '8rem', textAlign: 'center' }}>
                              {m.rank ?? '—'}
                            </span>
                            <span className="font-data-medium color-text-gold" style={{ width: '5rem', textAlign: 'right' }}>
                              {m.renown ?? '—'}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                  {isGm && managementPanel != null && <div className="tidy5e-embedded-panel">{managementPanel}</div>}
                </div>
              </div>
            )}

            {visibleTab === 'description' && (
              <div className="tidy-tab active" data-tab="description">
                <div className="tab-content">
                  <p className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                    {faction.description && faction.description.trim() !== ''
                      ? faction.description
                      : 'Sem descrição da facção.'}
                  </p>
                </div>
              </div>
            )}

            {visibleTab === 'relationships' && relationshipsPanel != null && (
              <div className="tidy-tab active" data-tab="relationships">
                <div className="tab-content">{relationshipsPanel}</div>
              </div>
            )}

            {activeCustomTab && (
              <div className="tidy-tab active" data-tab={activeCustomTab.id}>
                <div className="tab-content">
                  <SafeExtension id={activeCustomTab.id} render={activeCustomTab.render} context={sheetCtx} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SheetWindow>
  );
}
