import { type CSSProperties, type ReactNode, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { splitModifier } from '../adapter';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildVehicleMemberContextMenu } from '../context-menu/builders';
import type { TidyVehicleSheetData } from '../host-api';
import { ABILITIES, ABILITY_LABEL, conditionLabel, sizeLabel } from '../labels';
import { useTidyTheme } from '../theme/engine';
import { OccupantSummaryTooltip } from '../tooltips/QuadroneTooltips';
import { TidyTooltip } from '../tooltips/TooltipPortal';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';

export interface TidyVehicleSheetProps {
  vehicle: TidyVehicleSheetData;
  isGm?: boolean;
  onSwitchMemberRole?: (memberId: string) => void;
  onRemoveMember?: (memberId: string) => void;
  hiredCrew?: number;
  supportsEffects?: boolean;
  statusPanel?: ReactNode;
  crewPanel?: ReactNode;
  cargoPanel?: ReactNode;
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}

type VehicleTabId = 'statblock' | 'crew' | 'cargo' | 'effects' | 'description' | (string & {});

/**
 * React port of `Tidy5eVehicleSheetQuadrone` (`VehicleSheet.svelte`).
 */
export function TidyVehicleSheet(props: TidyVehicleSheetProps) {
  const { scope } = useTidySettingsStore();
  const key = JSON.stringify([scope?.campaignId, scope?.playerId, props.vehicle.id, props.isGm ?? false]);
  return <TidyContextMenuProvider key={key}><VehicleSheetInstance {...props} /></TidyContextMenuProvider>;
}

function VehicleSheetInstance({
  vehicle,
  isGm = false,
  onSwitchMemberRole,
  onRemoveMember,
  hiredCrew = 0,
  supportsEffects = true,
  statusPanel,
  crewPanel,
  cargoPanel,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyVehicleSheetProps) {
  const [activeTab, setActiveTab] = useState<VehicleTabId>('statblock');
  const visibleTab = activeTab === 'effects' && !supportsEffects ? 'statblock' : activeTab;
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const { openMenu } = useTidyContextMenu();
  useTidyTheme({ id: vehicle.id, documentName: 'Actor', type: 'vehicle' });

  const hpPct =
    vehicle.hp.max > 0
      ? Math.max(0, Math.min(100, Math.round((vehicle.hp.value / vehicle.hp.max) * 100)))
      : 0;
  const crew = (vehicle.crewAndPassengers ?? []).filter((p) => p.role === 'crew');
  const passengers = (vehicle.crewAndPassengers ?? []).filter((p) => p.role === 'passenger');

  const sheetCtx = { sheetKind: 'vehicle' as const, vehicle, isGm };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredVehicleTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const activeCustomTab = customTabs.find((t) => t.id === activeTab);

  return (
    <SheetWindow
      floating={floating}
      sheetClass="actor vehicle"
      sheetId={vehicle.id}
      title={vehicle.name}
      subtitle={vehicle.vehicleType ?? 'Veículo'}
      iconClass="fas fa-ship"
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      onClose={onClose}
    >
      <header className="sheet-header flexcol theme-dark">
        <div className="sheet-header-content flexrow" style={{ padding: '0.5rem 1rem', gap: '1rem' }}>
          <div className="actor-details-container flexcol flex1">
            <h1 className="actor-name" style={{ margin: 0 }}>
              <span>{vehicle.name}</span>
            </h1>
            <div className="actor-subtitle flexrow" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
              {vehicle.size && (
                <span className="font-label-medium color-text-gold">{sizeLabel(vehicle.size)}</span>
              )}
              {vehicle.vehicleType && (
                <>
                  <div className="divider-dot" />
                  <span className="font-label-medium color-text-lighter">{vehicle.vehicleType}</span>
                </>
              )}
              {vehicle.speed && (
                <>
                  <div className="divider-dot" />
                  <span className="font-default-medium">{vehicle.speed}</span>
                </>
              )}
              {vehicle.damageThreshold !== undefined && (
                <>
                  <div className="divider-dot" />
                  <span className="font-label-medium color-text-gold">
                    Limiar de Dano {vehicle.damageThreshold}
                  </span>
                </>
              )}
              {vehicle.mishapThreshold !== undefined && (
                <>
                  <div className="divider-dot" />
                  <span className="font-label-medium color-text-lighter">
                    Avaria {vehicle.mishapThreshold}
                  </span>
                </>
              )}
            </div>

            {!vehicle.abilities && <span className="font-label-medium">CA {vehicle.ac}</span>}
            {vehicle.abilities && (
              <div className="abilities-container" style={{ marginTop: '0.5rem' }}>
                <div className="abilities-container-inner">
                  <div className="ac-container flexcol">
                    <div className="shield">
                      <span className="ac-value color-text-default">{vehicle.ac}</span>
                      <span className="ac-label font-label-medium color-text-gold">CA</span>
                    </div>
                  </div>
                  {ABILITIES.map((ab) => {
                    const score = vehicle.abilities?.[ab] ?? 10;
                    const mod = splitModifier(Math.floor((score - 10) / 2));
                    return (
                      <div key={ab} className={`ability ${ab}`}>
                        <div className="ability-bonus-container">
                          <span className="ability-abbr color-text-gold">{ABILITY_LABEL[ab].short}</span>
                          <span className="ability-label-container">
                            <span className="modifier font-label-xlarge color-text-lightest">{mod.sign}</span>
                            <span className="value bonus font-data-xlarge color-text-default">{mod.value}</span>
                          </span>
                        </div>
                        <div className="ability-score-container">
                          <span className="ability-score font-title-small color-text-default">{score}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="actor-vitals-container">
            <div className="actor-image round">
              {vehicle.image ? (
                <img src={vehicle.image} alt={vehicle.name} />
              ) : (
                <div className="portrait-placeholder">
                  <i className="fas fa-ship" />
                </div>
              )}
            </div>
            <div className="actor-vitals theme-dark">
              <div
                className="meter progress hit-points"
                style={{ '--bar-percentage': `${hpPct}%` } as CSSProperties}
              >
                <span className="label font-data-medium">
                  {vehicle.hp.value} / {vehicle.hp.max}
                  {vehicle.hp.temp ? ` (+${vehicle.hp.temp})` : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="tabs-row">
          <nav className="tidy-tabs actor-tabs" role="tablist" aria-label="Seções do veículo">
            {[
              { id: 'statblock', label: 'Veículo', icon: 'fas fa-compass' },
              { id: 'crew', label: 'Tripulação', icon: 'fas fa-users' },
              { id: 'cargo', label: 'Carga', icon: 'fas fa-boxes-stacked' },
              { id: 'effects', label: 'Efeitos', icon: 'fas fa-bolt' },
              { id: 'description', label: 'Descrição', icon: 'fas fa-book-open' },
            ].filter((tab) => tab.id !== 'effects' || supportsEffects).map((tab) => (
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
            {visibleTab === 'statblock' && (
              <div className="tidy-tab active" data-tab="statblock">
                <div className="tab-content">
                  <div className="tidy-table-container">
                    {statusPanel && <div className="tidy5e-embedded-panel">{statusPanel}</div>}
                    {vehicle.traits && vehicle.traits.length > 0 && (
                      <section className="tidy-table">
                        <header className="tidy-table-header-row theme-dark">
                          <div className="tidy-table-header-cell header-label-cell primary">
                            <h3>Traços do Veículo</h3>
                          </div>
                        </header>
                        <div className="item-table-body">
                          {vehicle.traits.map((t) => (
                            <div key={t.id} className="tidy-table-row flexcol" style={{ padding: '0.45rem 0.65rem' }}>
                              <strong className="font-label-medium">{t.name}</strong>
                              {t.description && (
                                <p className="font-default-small color-text-lighter" style={{ margin: '0.2rem 0 0' }}>
                                  {t.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {(!statusPanel || (vehicle.actions?.length ?? 0) > 0) && <section className="tidy-table">
                      <header className="tidy-table-header-row theme-dark">
                        <div className="tidy-table-header-cell header-label-cell primary">
                          <h3>Estações &amp; Ações</h3>
                          <span className="table-header-count">{vehicle.actions?.length ?? 0}</span>
                        </div>
                      </header>
                      <div className="item-table-body">
                        {!vehicle.actions || vehicle.actions.length === 0 ? (
                          <div className="empty-state-container" style={{ padding: '1rem' }}>
                            <span className="color-text-lighter">Nenhuma estação ou ação configurada.</span>
                          </div>
                        ) : (
                          vehicle.actions.map((act) => (
                            <div key={act.id} className="tidy-table-row flexcol" style={{ padding: '0.45rem 0.65rem' }}>
                              <div className="flexrow" style={{ gap: '0.5rem' }}>
                                <strong className="font-label-medium flex1">{act.name}</strong>
                                {act.crewRequired !== undefined && (
                                  <span className="pill pill-small">Tripulação: {act.crewRequired}</span>
                                )}
                                {act.activation && <span className="pill pill-small">{act.activation}</span>}
                              </div>
                              {act.description && (
                                <p className="font-default-small color-text-lighter" style={{ margin: '0.2rem 0 0' }}>
                                  {act.description}
                                </p>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </section>}
                  </div>
                </div>
              </div>
            )}

            {visibleTab === 'crew' && (
              <div className="tidy-tab active" data-tab="crew">
                <div className="tab-content">
                  <div className="tidy-table-container">
                    <section className="tidy-table">
                      <header className="tidy-table-header-row theme-dark">
                        <div className="tidy-table-header-cell header-label-cell primary">
                          <TidyTooltip
                            theme={theme}
                            content={
                              <OccupantSummaryTooltip
                                title="Tripulação"
                                occupants={crew.map((c) => ({ id: c.id, name: c.name, role: c.station }))}
                                capacity={vehicle.crewCapacity}
                              />
                            }
                          >
                            <h3>Tripulação</h3>
                          </TidyTooltip>
                          <span className="table-header-count">
                            {crew.length + hiredCrew}
                            {vehicle.crewCapacity !== undefined ? `/${vehicle.crewCapacity} mínimo` : ''}
                          </span>
                        </div>
                      </header>
                      <div className="item-table-body">
                        {hiredCrew > 0 && <p className="font-default-small">{hiredCrew} tripulante(s) contratado(s)</p>}
                        {crew.length === 0 && hiredCrew === 0 ? (
                          <div className="empty-state-container" style={{ padding: '0.75rem' }}>
                            <span className="color-text-lighter">Nenhum tripulante designado.</span>
                          </div>
                        ) : (
                          crew.map((p) => (
                            <div
                              key={p.id}
                              className="tidy-table-row flexrow"
                              style={{ padding: '0.4rem 0.65rem' }}
                              onContextMenu={(e) => {
                                openMenu(
                                  e,
                                  buildVehicleMemberContextMenu({
                                    canEdit: isGm,
                                    role: 'crew',
                                    onSwitchRole: onSwitchMemberRole ? () => onSwitchMemberRole(p.id) : undefined,
                                    onRemove: onRemoveMember ? () => onRemoveMember(p.id) : undefined,
                                  }),
                                  theme,
                                );
                              }}
                            >
                              <span className="font-label-medium flex1">{p.name}</span>
                              {p.station && <span className="pill pill-small">{p.station}</span>}
                            </div>
                          ))
                        )}
                      </div>
                    </section>

                    <section className="tidy-table">
                      <header className="tidy-table-header-row theme-dark">
                        <div className="tidy-table-header-cell header-label-cell primary">
                          <h3>Passageiros</h3>
                          <span className="table-header-count">
                            {passengers.length}
                            {vehicle.passengerCapacity !== undefined ? `/${vehicle.passengerCapacity}` : ''}
                          </span>
                        </div>
                      </header>
                      <div className="item-table-body">
                        {passengers.length === 0 ? (
                          <div className="empty-state-container" style={{ padding: '0.75rem' }}>
                            <span className="color-text-lighter">Nenhum passageiro a bordo.</span>
                          </div>
                        ) : (
                          passengers.map((p) => (
                            <div key={p.id} className="tidy-table-row flexrow" style={{ padding: '0.4rem 0.65rem' }}>
                              <span className="font-label-medium flex1">{p.name}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </section>
                    {crewPanel && <div className="tidy5e-embedded-panel">{crewPanel}</div>}
                  </div>
                </div>
              </div>
            )}

            {visibleTab === 'cargo' && (
              <div className="tidy-tab active" data-tab="cargo">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Carga</h3>
                        <span className="table-header-count">{vehicle.cargo?.length ?? 0}</span>
                      </div>
                      {vehicle.cargoCapacity && (
                        <div className="tidy-table-header-cell">
                          {vehicle.cargoCapacity.value}/{vehicle.cargoCapacity.max}{' '}
                          {vehicle.cargoCapacity.units ?? 'ton'}
                        </div>
                      )}
                    </header>
                    <div className="item-table-body">
                      {!vehicle.cargo || vehicle.cargo.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter">Porão vazio.</span>
                        </div>
                      ) : (
                        vehicle.cargo.map((item) => (
                          <div key={item.id} className="tidy-table-row flexrow" style={{ padding: '0.4rem 0.65rem' }}>
                            <span className="font-label-medium flex1">{item.name}</span>
                            <span className="font-data-medium color-text-lighter">×{item.quantity}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                  {cargoPanel && <div className="tidy5e-embedded-panel">{cargoPanel}</div>}
                </div>
              </div>
            )}

            {visibleTab === 'effects' && (
              <div className="tidy-tab active" data-tab="effects">
                <div className="tab-content">
                  {!vehicle.conditions || vehicle.conditions.length === 0 ? (
                    <p className="color-text-lighter font-default-medium">
                      Nenhuma condição ativa neste veículo.
                    </p>
                  ) : (
                    <ul className="pills">
                      {vehicle.conditions.map((c) => (
                        <li key={c} className="pill pill-medium">
                          {conditionLabel(c)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {visibleTab === 'description' && (
              <div className="tidy-tab active" data-tab="description">
                <div className="tab-content">
                  <p className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                    {vehicle.description && vehicle.description.trim() !== ''
                      ? vehicle.description
                      : 'Sem descrição do veículo.'}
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
