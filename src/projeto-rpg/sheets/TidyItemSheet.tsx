import { TidyPersistentTab, tabPanelAttributes } from '../components/TidyPersistentTab';
import { type ReactNode, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildEffectContextMenu } from '../context-menu/builders';
import type { TidyItemActivity, TidyItemSheetData, TidyItemSubtype } from '../host-api';
import { ItemAdvancementTab } from './item/ItemAdvancementTab';
import { ItemActivitiesTab } from './item/ItemActivitiesTab';
import { humanizeId } from '../labels';
import { useTidyTheme } from '../theme/engine';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { ItemArtwork } from './item/ItemArtwork';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';
import { ItemSubtypeDetails } from './item/ItemSubtypeDetails';
import { TidyTabs } from '../components/TidyTabs';
import type { ProjetoRpgTabDefinition } from '../ProjetoRpgTidyApi';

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
  feat: { label: 'Talento / Característica', icon: 'fas fa-star', hasAdvancement: true },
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
  const builtInTabs: ProjetoRpgTabDefinition[] = [
    { id: 'description', title: 'Descrição', iconClass: 'fas fa-book-open' },
    { id: 'details', title: 'Detalhes', iconClass: 'fas fa-sliders' },
    { id: 'activities', title: 'Atividades', iconClass: 'fas fa-dice-d20', itemCount: () => item.activities?.length ?? 0 },
    ...(showAdvancement ? [{ id: 'advancement', title: 'Progressão', iconClass: 'fas fa-arrow-up-right-dots', itemCount: () => item.advancements?.length ?? 0 }] : []),
    { id: 'effects', title: 'Efeitos', iconClass: 'fas fa-bolt', itemCount: () => item.effects?.length ?? 0 },
  ];
  const tabs = [...builtInTabs, ...customTabs.filter(tab => tab.id !== 'advancement' && !builtInTabs.some(builtIn => builtIn.id === tab.id))];
  const selectedTab = tabs.some(tab => tab.id === activeTab) ? activeTab : 'description';
  const availableCustomTabs = tabs.filter(tab => !builtInTabs.some(builtIn => builtIn.id === tab.id));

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
          <TidyTabs tabs={tabs} selectedTabId={activeTab} onTabSelected={setActiveTab}
            cssClass="item-tabs" label="Seções do item" tabContext={sheetCtx} />
        <hr className="golden-fade" />
        <div className="tidy-tab-contents">
            <TidyPersistentTab active={selectedTab === 'description'}>
              <div {...tabPanelAttributes('description', selectedTab === 'description', 'tidy-tab description')}>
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
            </TidyPersistentTab>

            <TidyPersistentTab active={selectedTab === 'details'}>
              <div {...tabPanelAttributes('details', selectedTab === 'details', 'tidy-tab details')}>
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
            </TidyPersistentTab>

            <TidyPersistentTab active={selectedTab === 'activities'}>
              <ItemActivitiesTab itemId={item.id} entries={item.activities ?? []} effects={item.effects ?? []}
                unlocked={unlocked} theme={theme} onChange={onChange} onUseActivity={onUseActivity}
                renderActivityControls={renderActivityControls} />
            </TidyPersistentTab>

            <TidyPersistentTab active={selectedTab === 'advancement'} available={showAdvancement}>
              <div {...tabPanelAttributes('advancement', selectedTab === 'advancement', 'tidy-tab advancement')}>
                <div className="tab-content">
                  {advancementPanel != null && <div className="tidy5e-embedded-panel">{advancementPanel}</div>}
                  <ItemAdvancementTab subtype={item.subtype} hitDie={item.details?.hitDie} entries={item.advancements ?? []} unlocked={unlocked} theme={theme} onChange={onChange} />
                </div>
              </div>
            </TidyPersistentTab>

            <TidyPersistentTab active={selectedTab === 'effects'}>
              <div {...tabPanelAttributes('effects', selectedTab === 'effects', 'tidy-tab effects')}>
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
                                  onDelete: canEdit && onChange && !(item.activities ?? []).some(activity => activity.configuration?.appliedEffects?.some(row => row.effectId === eff.id))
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
            </TidyPersistentTab>

            {availableCustomTabs.map(tab => (
              <TidyPersistentTab key={tab.id} active={selectedTab === tab.id}>
              <div {...tabPanelAttributes(tab.id, selectedTab === tab.id)} aria-label={tab.title}>
                <div className="tab-content">
                  <SafeExtension id={tab.id} render={tab.render} context={sheetCtx} />
                </div>
              </div>
              </TidyPersistentTab>
            ))}
        </div>
      </main>
    </SheetWindow>
  );
}
