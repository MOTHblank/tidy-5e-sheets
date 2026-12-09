import { type ReactNode, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildActivityContextMenu, buildEffectContextMenu } from '../context-menu/builders';
import type { TidyItemActivity, TidyItemAdvancement, TidyItemSheetData, TidyItemSubtype } from '../host-api';
import { ActivityEditor, AdvancementEditor } from './item/DefinitionEditors';
import { humanizeId } from '../labels';
import { useTidyTheme } from '../theme/engine';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { ItemArtwork } from './item/ItemArtwork';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';
import { ItemSubtypeDetails } from './item/ItemSubtypeDetails';

export interface TidyItemSheetProps {
  item: TidyItemSheetData;
  canEdit?: boolean;
  onChange?: (patch: Partial<TidyItemSheetData>) => void;
  /** Host-owned instance controls; the definition can remain read-only. */
  instancePanel?: ReactNode;
  /** Native progression controls, separate from editable compendium definitions. */
  advancementPanel?: ReactNode;
  initialTab?: 'description' | 'advancement';
  onUseActivity?: (activityId: string) => void;
  /** Optional row-level host controls (targets, resource costs, rolls). Independent of definition editing. */
  renderActivityControls?: (activity: TidyItemActivity) => ReactNode;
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
  advancementPanel,
  initialTab = 'description',
  onUseActivity,
  renderActivityControls,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyItemSheetProps) {
  const [activeTab, setActiveTab] = useState<ItemTabId>(initialTab === 'advancement' && (SUBTYPE_META[item.subtype].hasAdvancement || !!item.advancements?.length || advancementPanel != null) ? 'advancement' : 'description');
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const [editMode, setUnlocked] = useState(false);
  const [activityEdit, setActivityEdit] = useState<{ entry?: TidyItemActivity } | null>(null);
  const [advancementEdit, setAdvancementEdit] = useState<{ entry?: TidyItemAdvancement } | null>(null);
  const unlocked = canEdit && onChange !== undefined && editMode;
  const { openMenu } = useTidyContextMenu();
  useTidyTheme({ id: item.id, documentName: 'Item', type: item.subtype });

  const meta = SUBTYPE_META[item.subtype];
  const showAdvancement = Boolean(meta.hasAdvancement || (item.advancements && item.advancements.length > 0) || advancementPanel != null);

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
      itemLayout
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
        setActivityEdit(null);
        setAdvancementEdit(null);
        setUnlocked((u) => !u);
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      onClose={onClose}
    >
      <aside className="sidebar theme-dark">
        <ItemArtwork image={item.image} name={item.name} icon={meta.icon} rarity={item.rarity} />
        <ul className="pills stacked">
          {item.equipped !== undefined && (
            <li className="pill centered"><i className={item.equipped ? 'fas fa-hand-fist' : 'far fa-hand'} /> {item.equipped ? 'Equipado' : 'Desequipado'}</li>
          )}
          {item.attunement && item.attunement !== 'none' && (
            <li className="pill centered"><i className="fas fa-sun" /> {item.attunement === 'attuned' ? 'Sintonizado' : 'Requer Sintonia'}</li>
          )}
        </ul>
        {item.properties && item.properties.length > 0 && (
          <div>
            <h4>Propriedades</h4>
            <ul className="pills stacked">
              {item.properties.map((prop) => (
                <li key={prop} className="pill centered">{humanizeId(prop)}</li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <main className="item-content">
        <div className="item-name-wrapper flexrow">
          {unlocked && onChange ? (
            <input type="text" className="document-name" aria-label="Nome do item"
              value={item.name} onChange={(e) => onChange({ name: e.target.value })} />
          ) : (
            <h1 className="document-name" title={item.name}>{item.name}</h1>
          )}
        </div>
        <div className="subtitle">{item.subtitle || meta.label}</div>
        <div className="item-header-summary">
          {item.price && (
            <div className="item-price" title="Valor">
              <i className="fas fa-coins color-text-gold" />
              <span className="font-data-medium">{item.price.value}</span>
              <span className="item-price-denomination font-label-medium color-text-lighter">{item.price.denomination}</span>
            </div>
          )}
          {item.weight !== undefined && (
            <div className="item-weight" title="Peso">
              <i className="fas fa-weight-hanging color-text-gold" />
              <span className="font-data-medium">{item.weight}</span>
              <span className="font-label-medium color-text-lighter">lb</span>
            </div>
          )}
          {item.quantity !== undefined && (
            <div className="item-quantity" title="Quantidade">
              <i className="fas fa-boxes-stacked color-text-gold" />
              <span className="font-data-medium">{item.quantity}</span>
            </div>
          )}
        </div>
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
        <hr className="golden-fade" />
        <div className="tidy-tab-contents">
            {activeTab === 'description' && (
              <div className="tidy-tab description active" data-tab="description">
                <div className="tab-content item-descriptions">
                  {instancePanel != null && <div className="tidy5e-embedded-panel">{instancePanel}</div>}
                  <div>
                    <h4 className="font-title-small color-text-gold" style={{ marginBottom: '0.3rem' }}>
                      Descrição
                    </h4>
                    {unlocked && onChange ? (
                      <textarea
                        rows={8}
                        className="item-description-editor"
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
                          className="item-description-editor"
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
                          className="item-description-editor"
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
              <div className="tidy-tab details active" data-tab="details">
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
              <div className="tidy-tab activities active" data-tab="activities">
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Atividades</h3>
                        <span className="table-header-count">{item.activities?.length ?? 0}</span>
                      </div>
                      {unlocked && <button type="button" className="button button-small" onClick={() => setActivityEdit({})}>+ Atividade</button>}
                    </header>
                    <div className="item-table-body">
                      {unlocked && activityEdit && <ActivityEditor key={activityEdit.entry?.id ?? 'new'} entries={item.activities ?? []} entry={activityEdit.entry}
                        onSave={activities => { onChange?.({ activities }); setActivityEdit(null); }} onCancel={() => setActivityEdit(null)} />}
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
                                  canEdit: unlocked,
                                  onUse: !renderActivityControls && onUseActivity ? () => onUseActivity(act.id) : undefined,
                                  onEdit: () => setActivityEdit({ entry: act }),
                                  onDelete: () => {
                                    if (unlocked && window.confirm('Remover esta atividade?')) onChange?.({ activities: (item.activities ?? []).filter(x => x.id !== act.id) });
                                  },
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
                              {unlocked && <>
                                <button type="button" className="button button-small" onClick={() => setActivityEdit({ entry: act })} aria-label={`Editar ${act.name}`}>Editar</button>
                                <button type="button" className="button button-small" onClick={() => { onChange?.({ activities: [...(item.activities ?? []), { ...act, id: crypto.randomUUID(), name: `${act.name} (cópia)` }] }); }} aria-label={`Duplicar ${act.name}`}>Duplicar</button>
                                <button type="button" className="button button-small" onClick={() => { if (window.confirm('Remover esta atividade?')) onChange?.({ activities: (item.activities ?? []).filter(x => x.id !== act.id) }); }} aria-label={`Remover ${act.name}`}>Remover</button>
                              </>}
                              {!renderActivityControls && onUseActivity && (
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
                            {renderActivityControls?.(act)}
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                </div>
              </div>
            )}

            {activeTab === 'advancement' && showAdvancement && (
              <div className="tidy-tab advancement active" data-tab="advancement">
                <div className="tab-content">
                  {advancementPanel != null && <div className="tidy5e-embedded-panel">{advancementPanel}</div>}
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Progressão por Nível</h3>
                        <span className="table-header-count">{item.advancements?.length ?? 0}</span>
                      </div>
                      {unlocked && <button type="button" className="button button-small" onClick={() => setAdvancementEdit({})}>+ Progressão</button>}
                    </header>
                    <div className="item-table-body">
                      {unlocked && advancementEdit && <AdvancementEditor key={advancementEdit.entry?.id ?? 'new'} entries={item.advancements ?? []} entry={advancementEdit.entry}
                        onSave={advancements => { onChange?.({ advancements }); setAdvancementEdit(null); }} onCancel={() => setAdvancementEdit(null)} />}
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
                              {unlocked && <>
                                <button type="button" className="button button-small" onClick={() => setAdvancementEdit({ entry: adv })} aria-label={`Editar ${adv.title}`}>Editar</button>
                                <button type="button" className="button button-small" onClick={() => { onChange?.({ advancements: [...(item.advancements ?? []), { ...adv, id: crypto.randomUUID(), title: `${adv.title} (cópia)` }] }); }} aria-label={`Duplicar ${adv.title}`}>Duplicar</button>
                                <button type="button" className="button button-small" onClick={() => { if (window.confirm('Remover esta progressão?')) onChange?.({ advancements: (item.advancements ?? []).filter(x => x.id !== adv.id) }); }} aria-label={`Remover ${adv.title}`}>Remover</button>
                              </>}
                            </div>
                          ))
                      )}
                    </div>
                  </section>
                </div>
              </div>
            )}

            {activeTab === 'effects' && (
              <div className="tidy-tab effects active" data-tab="effects">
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
      </main>
    </SheetWindow>
  );
}
