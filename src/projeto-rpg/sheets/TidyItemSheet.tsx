import { type ReactNode, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildActivityContextMenu, buildEffectContextMenu } from '../context-menu/builders';
import type { TidyItemSheetData, TidyItemSubtype } from '../host-api';
import { humanizeId } from '../labels';
import { useTidyTheme } from '../theme/engine';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';
import { ItemSubtypeDetails } from './item/ItemSubtypeDetails';

export interface TidyItemSheetProps {
  item: TidyItemSheetData;
  canEdit?: boolean;
  onChange?: (patch: Partial<TidyItemSheetData>) => void;
  /** Host-owned instance controls; the definition can remain read-only. */
  instancePanel?: ReactNode;
  onUseActivity?: (activityId: string) => void;
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}

type ItemTabId = 'description' | 'details' | 'activities' | 'advancement' | 'effects' | (string & {});

const SUBTYPE_META: Record<TidyItemSubtype, { label: string; icon: string; hasAdvancement?: boolean }> = {
  background: { label: 'Antecedente', icon: 'fas fa-scroll', hasAdvancement: true },
  class: { label: 'Classe', icon: 'fas fa-shield-halved', hasAdvancement: true },
  consumable: { label: 'Consumível', icon: 'fas fa-flask' },
  equipment: { label: 'Equipamento', icon: 'fas fa-vest' },
  facility: { label: 'Instalação (Bastião)', icon: 'fas fa-chess-rook' },
  feat: { label: 'Talento / Característica', icon: 'fas fa-star' },
  loot: { label: 'Tesouro / Saque', icon: 'fas fa-coins' },
  renown: { label: 'Renome', icon: 'fas fa-award' },
  species: { label: 'Espécie', icon: 'fas fa-dna', hasAdvancement: true },
  spell: { label: 'Magia', icon: 'fas fa-wand-sparkles' },
  subclass: { label: 'Subclasse', icon: 'fas fa-chess-knight', hasAdvancement: true },
  tool: { label: 'Ferramenta', icon: 'fas fa-hammer' },
  weapon: { label: 'Arma', icon: 'fas fa-sword' },
};

/**
 * Unified React port of `Tidy5eItemSheetQuadrone`, covering all 13 Quadrone item subtypes
 * (`background`, `class`, `consumable`, `equipment`, `facility`, `feat`, `loot`, `renown`,
 * `species`, `spell`, `subclass`, `tool`, `weapon`).
 */
export function TidyItemSheet(props: TidyItemSheetProps) {
  const { scope } = useTidySettingsStore();
  const key = JSON.stringify([scope?.campaignId, scope?.playerId, props.item.id, props.item.subtype, props.canEdit ?? false]);
  return <TidyContextMenuProvider key={key}><ItemSheetInstance {...props} /></TidyContextMenuProvider>;
}

function ItemSheetInstance({
  item,
  canEdit = false,
  onChange,
  instancePanel,
  onUseActivity,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyItemSheetProps) {
  const [activeTab, setActiveTab] = useState<ItemTabId>('description');
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const [editMode, setUnlocked] = useState(false);
  const unlocked = canEdit && onChange !== undefined && editMode;
  const { openMenu } = useTidyContextMenu();
  useTidyTheme({ id: item.id, documentName: 'Item', type: item.subtype });

  const meta = SUBTYPE_META[item.subtype];
  const showAdvancement = Boolean(meta.hasAdvancement || (item.advancements && item.advancements.length > 0));

  const sheetCtx = { sheetKind: 'item' as const, item, canEdit, unlocked };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredItemTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const activeCustomTab = customTabs.find((t) => t.id === activeTab);

  return (
    <SheetWindow
      floating={floating}
      sheetClass={`item ${item.subtype}`}
      sheetId={item.id}
      title={item.name}
      subtitle={meta.label}
      iconClass={meta.icon}
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      canEdit={canEdit && onChange !== undefined}
      unlocked={unlocked}
      onToggleUnlocked={() => {
        setUnlocked((u) => !u);
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      onClose={onClose}
    >
      <header className="sheet-header flexcol theme-dark">
        <div className="sheet-header-content flexrow" style={{ padding: '0.5rem 1rem', gap: '0.75rem' }}>
          <div className="flexcol flex1" style={{ gap: '0.25rem' }}>
            {unlocked && onChange ? (
              <input
                type="text"
                className="actor-name h1 uninput"
                aria-label="Nome do item"
                value={item.name}
                onChange={(e) => {
                  onChange({ name: e.target.value });
                }}
              />
            ) : (
              <h1 className="actor-name" style={{ margin: 0 }}>
                <span>{item.name}</span>
              </h1>
            )}
            <div className="actor-subtitle flexrow" style={{ gap: '0.4rem', flexWrap: 'wrap' }}>
              <span className="pill pill-small color-text-gold">{meta.label}</span>
              {item.subtitle && <span className="font-label-medium color-text-lighter">{item.subtitle}</span>}
              {item.rarity && <span className="pill pill-small">{humanizeId(item.rarity)}</span>}
              {item.attunement && item.attunement !== 'none' && (
                <span className="pill pill-small color-text-gold">
                  {item.attunement === 'attuned' ? 'Sintonizado' : 'Requer Sintonia'}
                </span>
              )}
              {item.equipped && <span className="pill pill-small color-text-gold">Equipado</span>}
            </div>
          </div>
        </div>

        <div className="tabs-row">
          <nav className="tidy-tabs item-tabs" role="tablist" aria-label="Seções do item">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'description'}
              className={`tab-option item${activeTab === 'description' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('description');
              }}
            >
              <i className="fas fa-book-open" />
              <span className="tab-title">Descrição</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'details'}
              className={`tab-option item${activeTab === 'details' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('details');
              }}
            >
              <i className="fas fa-sliders" />
              <span className="tab-title">Detalhes</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'activities'}
              className={`tab-option item${activeTab === 'activities' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('activities');
              }}
            >
              <i className="fas fa-dice-d20" />
              <span className="tab-title">Atividades</span>
            </button>
            {showAdvancement && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'advancement'}
                className={`tab-option item${activeTab === 'advancement' ? ' active' : ''}`}
                onClick={() => {
                  setActiveTab('advancement');
                }}
              >
                <i className="fas fa-arrow-up-right-dots" />
                <span className="tab-title">Progressão</span>
              </button>
            )}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'effects'}
              className={`tab-option item${activeTab === 'effects' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('effects');
              }}
            >
              <i className="fas fa-bolt" />
              <span className="tab-title">Efeitos</span>
            </button>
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
          {/* Item Sidebar */}
          <aside className="sidebar flexcol expanded" style={{ padding: '0.75rem', gap: '0.75rem' }}>
            <div className="actor-image square" style={{ minHeight: '7rem', overflow: 'hidden', borderRadius: '6px' }}>
              {item.image ? (
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div className="portrait-placeholder">
                  <i className={meta.icon} />
                </div>
              )}
            </div>

            <div className="flexcol" style={{ gap: '0.4rem' }}>
              {item.quantity !== undefined && (
                <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                  <span className="font-label-medium color-text-lighter">Quantidade</span>
                  <strong className="font-data-medium">{item.quantity}</strong>
                </div>
              )}
              {item.weight !== undefined && (
                <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                  <span className="font-label-medium color-text-lighter">Peso</span>
                  <strong className="font-data-medium">{item.weight} lb</strong>
                </div>
              )}
              {item.price && (
                <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                  <span className="font-label-medium color-text-lighter">Valor</span>
                  <strong className="font-data-medium">
                    {item.price.value} {item.price.denomination.toUpperCase()}
                  </strong>
                </div>
              )}
            </div>

            {item.properties && item.properties.length > 0 && (
              <div className="list-entry">
                <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.3rem' }}>
                  Propriedades
                </h4>
                <ul className="pills">
                  {item.properties.map((prop) => (
                    <li key={prop} className="pill pill-small">
                      {humanizeId(prop)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Item Tab Contents */}
          <div className="tidy-tab-contents">
            {activeTab === 'description' && (
              <div className="tidy-tab active" data-tab="description">
                <div className="tab-content" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {instancePanel != null && <div className="tidy5e-embedded-panel">{instancePanel}</div>}
                  <div>
                    <h4 className="font-title-small color-text-gold" style={{ marginBottom: '0.3rem' }}>
                      Descrição
                    </h4>
                    {unlocked && onChange ? (
                      <textarea
                        rows={8}
                        style={{
                          width: '100%',
                          resize: 'vertical',
                          background: 'rgba(0,0,0,0.2)',
                          color: 'var(--t5e-color-text-default)',
                          border: '1px solid rgba(159, 146, 117, 0.35)',
                          borderRadius: '4px',
                          padding: '0.5rem',
                          fontFamily: 'var(--t5e-font-family-longform)',
                        }}
                        value={item.description ?? ''}
                        onChange={(e) => {
                          onChange({ description: e.target.value });
                        }}
                      />
                    ) : (
                      <div className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                        {item.description && item.description.trim() !== ''
                          ? item.description
                          : 'Sem descrição cadastrada.'}
                      </div>
                    )}
                  </div>

                  {(unlocked || (item.unidentifiedDescription && item.unidentifiedDescription.trim() !== '')) && (
                    <div>
                      <h4 className="font-title-small color-text-gold" style={{ marginBottom: '0.3rem' }}>
                        Descrição Não-Identificada
                      </h4>
                      {unlocked && onChange ? (
                        <textarea
                          rows={3}
                          style={{
                            width: '100%',
                            resize: 'vertical',
                            background: 'rgba(0,0,0,0.2)',
                            color: 'var(--t5e-color-text-default)',
                            border: '1px solid rgba(159, 146, 117, 0.35)',
                            borderRadius: '4px',
                            padding: '0.5rem',
                            fontFamily: 'var(--t5e-font-family-longform)',
                          }}
                          value={item.unidentifiedDescription ?? ''}
                          onChange={(e) => {
                            onChange({ unidentifiedDescription: e.target.value });
                          }}
                        />
                      ) : (
                        <div className="font-default-longform color-text-lighter" style={{ whiteSpace: 'pre-wrap' }}>
                          {item.unidentifiedDescription}
                        </div>
                      )}
                    </div>
                  )}

                  {(unlocked || (item.chatDescription && item.chatDescription.trim() !== '')) && (
                    <div>
                      <h4 className="font-title-small color-text-gold" style={{ marginBottom: '0.3rem' }}>
                        Descrição de Chat
                      </h4>
                      {unlocked && onChange ? (
                        <textarea
                          rows={2}
                          style={{
                            width: '100%',
                            resize: 'vertical',
                            background: 'rgba(0,0,0,0.2)',
                            color: 'var(--t5e-color-text-default)',
                            border: '1px solid rgba(159, 146, 117, 0.35)',
                            borderRadius: '4px',
                            padding: '0.5rem',
                            fontFamily: 'var(--t5e-font-family-longform)',
                          }}
                          value={item.chatDescription ?? ''}
                          onChange={(e) => {
                            onChange({ chatDescription: e.target.value });
                          }}
                        />
                      ) : (
                        <div className="font-default-longform color-text-lighter" style={{ whiteSpace: 'pre-wrap' }}>
                          {item.chatDescription}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="tidy-tab active" data-tab="details">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Detalhes — {meta.label}</h3>
                      </div>
                    </header>
                    <ItemSubtypeDetails
                      subtype={item.subtype}
                      details={item.details ?? {}}
                      editable={unlocked && canEdit && onChange !== undefined}
                      onChangeDetail={
                        canEdit && onChange
                          ? (key, val) => {
                              onChange({ details: { ...(item.details ?? {}), [key]: val } });
                            }
                          : undefined
                      }
                    />
                  </section>
                </div>
              </div>
            )}

            {activeTab === 'activities' && (
              <div className="tidy-tab active" data-tab="activities">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Atividades</h3>
                        <span className="table-header-count">{item.activities?.length ?? 0}</span>
                      </div>
                    </header>
                    <div className="item-table-body">
                      {!item.activities || item.activities.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter font-default-medium">
                            Nenhuma atividade configurada neste item.
                          </span>
                        </div>
                      ) : (
                        item.activities.map((act) => (
                          <div
                            key={act.id}
                            className="tidy-table-row flexcol"
                            style={{ padding: '0.45rem 0.65rem', gap: '0.25rem' }}
                            onContextMenu={(e) => {
                              openMenu(
                                e,
                                buildActivityContextMenu({
                                  canEdit,
                                  onUse: onUseActivity ? () => onUseActivity(act.id) : undefined,
                                }),
                                theme,
                              );
                            }}
                          >
                            <div className="flexrow" style={{ gap: '0.5rem', width: '100%' }}>
                              <strong className="font-label-medium color-text-default flex1">{act.name}</strong>
                              <span className="pill pill-small">{humanizeId(act.type)}</span>
                              {act.activation && <span className="pill pill-small">{act.activation}</span>}
                              {act.damage && <span className="font-data-small color-text-gold">{act.damage}</span>}
                              {act.save && <span className="font-data-small color-text-lighter">{act.save}</span>}
                              {onUseActivity && (
                                <button
                                  type="button"
                                  className="button button-primary button-small"
                                  onClick={() => {
                                    onUseActivity(act.id);
                                  }}
                                >
                                  Usar
                                </button>
                              )}
                            </div>
                            {act.description && (
                              <p className="font-default-small color-text-lighter" style={{ margin: 0 }}>
                                {act.description}
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                </div>
              </div>
            )}

            {activeTab === 'advancement' && showAdvancement && (
              <div className="tidy-tab active" data-tab="advancement">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Progressão por Nível</h3>
                        <span className="table-header-count">{item.advancements?.length ?? 0}</span>
                      </div>
                    </header>
                    <div className="item-table-body">
                      {!item.advancements || item.advancements.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter font-default-medium">
                            Nenhuma etapa de progressão listada.
                          </span>
                        </div>
                      ) : (
                        [...item.advancements]
                          .sort((a, b) => a.level - b.level)
                          .map((adv) => (
                            <div key={adv.id} className="tidy-table-row flexrow" style={{ padding: '0.4rem 0.65rem', gap: '0.5rem' }}>
                              <span className="pill pill-small color-text-gold">Nv. {adv.level}</span>
                              <div className="flexcol flex1">
                                <strong className="font-label-medium color-text-default">{adv.title}</strong>
                                {adv.summary && (
                                  <span className="font-default-small color-text-lighter">{adv.summary}</span>
                                )}
                              </div>
                              <span className="font-default-small color-text-lighter">{humanizeId(adv.type)}</span>
                            </div>
                          ))
                      )}
                    </div>
                  </section>
                </div>
              </div>
            )}

            {activeTab === 'effects' && (
              <div className="tidy-tab active" data-tab="effects">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Efeitos</h3>
                        <span className="table-header-count">{item.effects?.length ?? 0}</span>
                      </div>
                    </header>
                    <div className="item-table-body">
                      {!item.effects || item.effects.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter font-default-medium">
                            Nenhum efeito ativo associado a este item.
                          </span>
                        </div>
                      ) : (
                        item.effects.map((eff) => (
                          <div
                            key={eff.id}
                            className="tidy-table-row flexrow"
                            style={{ padding: '0.4rem 0.65rem', gap: '0.5rem' }}
                            onContextMenu={(e) => {
                              openMenu(
                                e,
                                buildEffectContextMenu({
                                  canEdit,
                                  disabled: eff.disabled,
                                  onToggle: canEdit && onChange
                                    ? () => {
                                        onChange({
                                          effects: (item.effects ?? []).map((x) =>
                                            x.id === eff.id ? { ...x, disabled: !x.disabled } : x,
                                          ),
                                        });
                                      }
                                    : undefined,
                                  onDelete: canEdit && onChange
                                    ? () => {
                                        onChange({
                                          effects: (item.effects ?? []).filter((x) => x.id !== eff.id),
                                        });
                                      }
                                    : undefined,
                                }),
                                theme,
                              );
                            }}
                          >
                            <i className={`fas fa-bolt ${eff.disabled ? 'color-text-lightest' : 'color-text-gold'}`} />
                            <div className="flexcol flex1">
                              <strong className="font-label-medium color-text-default">{eff.name}</strong>
                              {eff.summary && (
                                <span className="font-default-small color-text-lighter">{eff.summary}</span>
                              )}
                            </div>
                            {eff.disabled && <span className="pill pill-small">Desativado</span>}
                          </div>
                        ))
                      )}
                    </div>
                  </section>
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
