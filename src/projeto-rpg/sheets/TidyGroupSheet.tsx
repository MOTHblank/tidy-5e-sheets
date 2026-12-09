import { type CSSProperties, type ReactNode, useRef, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildGroupMemberContextMenu } from '../context-menu/builders';
import type { TidyGroupSheetData } from '../host-api';
import { useTidyTheme } from '../theme/engine';
import { GroupMemberHpTooltip } from '../tooltips/QuadroneTooltips';
import { TidyTooltip } from '../tooltips/TooltipPortal';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';

export interface TidyGroupSheetProps {
  group: TidyGroupSheetData;
  isGm?: boolean;
  onOpenMember?: (memberId: string) => void;
  onRemoveMember?: (memberId: string) => void;
  onGroupRest?: (kind: 'short' | 'long') => Promise<string | null>;
  restDisabled?: boolean;
  supportsBastions?: boolean;
  memberPanel?: ReactNode;
  inventoryPanel?: ReactNode;
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}

type GroupTabId = 'members' | 'inventory' | 'bastions' | 'description' | (string & {});

/**
 * React port of `Tidy5eGroupSheetQuadrone` (`GroupSheet.svelte`).
 * Supports party-wide Short/Long Rest via `api.adapter.startGroupRest(...)`.
 */
export function TidyGroupSheet(props: TidyGroupSheetProps) {
  const { scope } = useTidySettingsStore();
  const key = JSON.stringify([scope?.campaignId, scope?.playerId, props.group.id, props.isGm ?? false]);
  return <TidyContextMenuProvider key={key}><GroupSheetInstance {...props} /></TidyContextMenuProvider>;
}

function GroupSheetInstance({
  group,
  isGm = false,
  onOpenMember,
  onRemoveMember,
  onGroupRest,
  restDisabled = false,
  supportsBastions = true,
  memberPanel,
  inventoryPanel,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyGroupSheetProps) {
  const [activeTab, setActiveTab] = useState<GroupTabId>('members');
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [restPending, setRestPending] = useState(false);
  const restLock = useRef(false);
  const visibleTab = activeTab === 'bastions' && !supportsBastions ? 'members' : activeTab;
  const { openMenu } = useTidyContextMenu();
  useTidyTheme({ id: group.id, documentName: 'Actor', type: 'group' });

  const characterIds = group.members.filter((m) => m.isCharacter !== false).map((m) => m.id);
  const sheetCtx = { sheetKind: 'group' as const, group, isGm };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredGroupTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const activeCustomTab = customTabs.find((t) => t.id === activeTab);

  const triggerPartyRest = async (kind: 'short' | 'long'): Promise<void> => {
    if (!isGm || characterIds.length === 0 || restDisabled || restLock.current) return;
    if (!window.confirm(kind === 'short' ? 'Iniciar descanso curto do grupo?' : 'Iniciar descanso longo do grupo?')) return;
    restLock.current = true;
    setRestPending(true);
    setErrorBanner(null);
    try {
      setErrorBanner(await (onGroupRest ? onGroupRest(kind) : api.adapter.startGroupRest(characterIds, kind)));
    } catch (error) {
      setErrorBanner(error instanceof Error ? error.message : String(error));
    } finally { restLock.current = false; setRestPending(false); }
  };

  return (
    <SheetWindow
      floating={floating}
      sheetClass="actor group"
      sheetId={group.id}
      title={group.name}
      subtitle={`${group.members.length} membro${group.members.length === 1 ? '' : 's'}`}
      iconClass="fas fa-users"
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      errorBanner={errorBanner}
      onDismissError={() => {
        setErrorBanner(null);
      }}
      onClose={onClose}
    >
      <header className="sheet-header flexcol theme-dark">
        <div className="sheet-header-content flexrow" style={{ padding: '0.5rem 1rem', gap: '0.75rem' }}>
          <div className="flexcol flex1">
            <div className="actor-details-name-row">
              <h1 className="actor-name flex1">
                <span>{group.name}</span>
              </h1>
              {isGm && characterIds.length > 0 && (
                <div className="sheet-header-actions flexrow">
                  <button
                    type="button"
                    className="button button-icon-only button-gold"
                    title="Descanso curto para todo o grupo"
                    aria-label="Descanso curto do grupo"
                    disabled={restDisabled || restPending}
                    onClick={() => {
                      void triggerPartyRest('short');
                    }}
                  >
                    <i className="fas fa-utensils" />
                  </button>
                  <button
                    type="button"
                    className="button button-icon-only button-gold"
                    title="Descanso longo para todo o grupo"
                    aria-label="Descanso longo do grupo"
                    disabled={restDisabled || restPending}
                    onClick={() => {
                      void triggerPartyRest('long');
                    }}
                  >
                    <i className="fas fa-campground" />
                  </button>
                </div>
              )}
            </div>
            <div className="actor-subtitle flexrow" style={{ gap: '0.5rem' }}>
              <span className="font-label-medium color-text-gold">Grupo / Equipe</span>
              {group.travelPace && (
                <>
                  <div className="divider-dot" />
                  <span className="font-default-small color-text-lighter">
                    Ritmo: {group.travelPace}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="tabs-row">
          <nav className="tidy-tabs actor-tabs" role="tablist" aria-label="Seções do grupo">
            {[
              { id: 'members', label: `Membros (${group.members.length})`, icon: 'fas fa-users' },
              { id: 'inventory', label: 'Inventário', icon: 'fas fa-box-open' },
              { id: 'bastions', label: 'Bastiões', icon: 'fas fa-chess-rook' },
              { id: 'description', label: 'Descrição', icon: 'fas fa-book-open' },
            ].filter((tab) => tab.id !== 'bastions' || supportsBastions).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={visibleTab === tab.id}
                className={`tab-option item${visibleTab === tab.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id);
                }}
              >
                <i className={tab.icon} />
                <span className="tab-title">{tab.label}</span>
              </button>
            ))}
            {customTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={visibleTab === tab.id}
                className={`tab-option item${visibleTab === tab.id ? ' active' : ''}`}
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
                        <h3>Membros do Grupo</h3>
                      </div>
                      <div className="tidy-table-header-cell" style={{ width: '9rem', justifyContent: 'center' }}>
                        <TidyTooltip
                          theme={theme}
                          content={
                            <GroupMemberHpTooltip
                              members={group.members.filter((m) => m.hpKnown !== false).map((m) => ({
                                id: m.id,
                                name: m.name,
                                value: m.hp.value,
                                max: m.hp.max,
                                temp: m.hp.temp,
                              }))}
                            />
                          }
                        >
                          <span>PV</span>
                        </TidyTooltip>
                      </div>
                      <div className="tidy-table-header-cell" style={{ width: '3.5rem', justifyContent: 'center' }}>
                        CA
                      </div>
                      <div className="tidy-table-header-cell" style={{ width: '7.5rem', justifyContent: 'center' }}>
                        Passivas
                      </div>
                    </header>
                    <div className="item-table-body">
                      {group.members.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter">Nenhum membro no grupo.</span>
                        </div>
                      ) : (
                        group.members.map((m) => {
                          const pct =
                            m.hp.max > 0
                              ? Math.max(0, Math.min(100, Math.round((m.hp.value / m.hp.max) * 100)))
                              : 0;
                          return (
                            <div
                              key={m.id}
                              className="tidy-table-row flexrow"
                              style={{ padding: '0.45rem 0.65rem', gap: '0.5rem' }}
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
                              <div className="flexcol flex1" style={{ minWidth: 0 }}>
                                {onOpenMember ? (
                                  <button
                                    type="button"
                                    className="unbutton font-label-medium color-text-default"
                                    style={{ textAlign: 'left' }}
                                    onClick={() => {
                                      onOpenMember(m.id);
                                    }}
                                  >
                                    {m.name}
                                  </button>
                                ) : (
                                  <span className="font-label-medium color-text-default">{m.name}</span>
                                )}
                                {m.subtitle && (
                                  <span className="font-default-small color-text-lighter">{m.subtitle}</span>
                                )}
                              </div>
                              <div style={{ width: '9rem' }}>
                                <div
                                  className="meter progress hit-points"
                                  style={{ '--bar-percentage': `${pct}%` } as CSSProperties}
                                >
                                  <span className="label font-data-small">
                                    {m.hpKnown === false ? '—' : `${m.hp.value}/${m.hp.max}`}
                                    {m.hp.temp ? ` (+${m.hp.temp})` : ''}
                                  </span>
                                </div>
                              </div>
                              <span className="font-data-medium" style={{ width: '3.5rem', textAlign: 'center' }}>
                                {m.ac ?? '—'}
                              </span>
                              <span className="font-default-small color-text-lighter" style={{ width: '7.5rem', textAlign: 'center' }}>
                                P:{m.passivePerception ?? '—'} · I:{m.passiveInvestigation ?? '—'} · N:{m.passiveInsight ?? '—'}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </section>
                  {memberPanel && <div className="tidy5e-embedded-panel">{memberPanel}</div>}
                </div>
              </div>
            )}

            {visibleTab === 'inventory' && (
              <div className="tidy-tab active" data-tab="inventory">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Inventário Compartilhado</h3>
                        <span className="table-header-count">{group.inventory.length}</span>
                      </div>
                    </header>
                    <div className="item-table-body">
                      {group.inventory.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter">Nenhum item no estoque do grupo.</span>
                        </div>
                      ) : (
                        group.inventory.map((item) => (
                          <div key={item.id} className="tidy-table-row flexrow" style={{ padding: '0.4rem 0.65rem' }}>
                            <span className="font-label-medium color-text-default flex1">{item.name}</span>
                            <span className="font-data-medium color-text-lighter">×{item.quantity}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                  {inventoryPanel && <div className="tidy5e-embedded-panel">{inventoryPanel}</div>}
                </div>
                <div className="sheet-footer flexrow inventory-footer footer-pinned" style={{ padding: '0.4rem 1rem', gap: '0.75rem' }}>
                  <span className="font-label-medium color-text-gold">Tesouro:</span>
                  <span className="font-data-small">{group.currency.pp} PL</span>
                  <span className="font-data-small">{group.currency.gp} PO</span>
                  <span className="font-data-small">{group.currency.ep} PE</span>
                  <span className="font-data-small">{group.currency.sp} PP</span>
                  <span className="font-data-small">{group.currency.cp} PC</span>
                </div>
              </div>
            )}

            {visibleTab === 'bastions' && (
              <div className="tidy-tab active" data-tab="bastions">
                <div className="tab-content">
                  {!group.bastions || group.bastions.length === 0 ? (
                    <p className="color-text-lighter font-default-medium">
                      Nenhum bastião registrado para este grupo.
                    </p>
                  ) : (
                    <section className="tidy-table">
                      <header className="tidy-table-header-row theme-dark">
                        <div className="tidy-table-header-cell header-label-cell primary">
                          <h3>Bastiões</h3>
                        </div>
                      </header>
                      <div className="item-table-body">
                        {group.bastions.map((b) => (
                          <div key={b.id} className="tidy-table-row flexcol" style={{ padding: '0.45rem 0.65rem' }}>
                            <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                              {onOpenMember && b.ownerId ? <button type="button" className="unbutton font-label-medium" onClick={() => onOpenMember(b.ownerId!)}>{b.name}</button> : <strong className="font-label-medium">{b.name}</strong>}
                              {b.ownerName && (
                                <span className="font-default-small color-text-lighter">{b.ownerName}</span>
                              )}
                            </div>
                            {b.summary && (
                              <span className="font-default-small color-text-lighter">{b.summary}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            )}

            {visibleTab === 'description' && (
              <div className="tidy-tab active" data-tab="description">
                <div className="tab-content">
                  <p className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                    {group.description && group.description.trim() !== ''
                      ? group.description
                      : 'Sem descrição do grupo.'}
                  </p>
                </div>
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
