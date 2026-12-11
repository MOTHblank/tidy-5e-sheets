import { useConfiguredTabs } from '../settings/sheet-configuration';
import { TidyTabs } from '../components/TidyTabs';
import { TidyPersistentTab, tabPanelAttributes } from '../components/TidyPersistentTab';
import { GameIcon } from '../components/GameIcon';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { ContainerCapacityBar } from '../components/ContainerCapacityBar';
import { capacityPresentation } from './container-capacity';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildItemContextMenu } from '../context-menu/builders';
import { createDropZoneHandlers, type TidyDragPayload } from '../features/drag-and-drop';
import type { Currency, TidyContainerSheetData } from '../host-api';
import { humanizeId } from '../labels';
import { useTidyTheme } from '../theme/engine';
import { ContainerCapacityTooltip } from '../tooltips/QuadroneTooltips';
import { TidyTooltip } from '../tooltips/TooltipPortal';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { ItemArtwork } from './item/ItemArtwork';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { useTidySettingsStore } from '../settings/store';
import { containerCurrencyEditResult, type ContainerCurrencyDraft } from './container-currency';

export interface TidyContainerSheetProps {
  container: TidyContainerSheetData;
  canEdit?: boolean;
  onRemoveItem?: (itemId: string) => void;
  onOpenItem?: (itemId: string) => void;
  canOpenItem?: (itemId: string) => boolean;
  onBack?: () => void;
  onDropItem?: (payload: TidyDragPayload) => void;
  onUpdateCurrency?: (currency: Currency) => void;
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}

type ContainerTabId = 'contents' | 'details' | (string & {});

const CURRENCIES = [
  { key: 'pp', abbr: 'PL', label: 'Platina' },
  { key: 'gp', abbr: 'PO', label: 'Ouro' },
  { key: 'ep', abbr: 'PE', label: 'Electro' },
  { key: 'sp', abbr: 'PP', label: 'Prata' },
  { key: 'cp', abbr: 'PC', label: 'Cobre' },
] as const;

/**
 * React port of `Tidy5eContainerSheetQuadrone` (`ContainerSheet.svelte`).
 */
export function TidyContainerSheet(props: TidyContainerSheetProps) {
  const { scope } = useTidySettingsStore();
  const key = JSON.stringify([scope?.campaignId, scope?.playerId, props.container.id, props.canEdit ?? false]);
  return <TidyContextMenuProvider key={key}><ContainerSheetInstance {...props} /></TidyContextMenuProvider>;
}

function ContainerSheetInstance({
  container,
  canEdit = false,
  onRemoveItem,
  onOpenItem,
  canOpenItem,
  onBack,
  onDropItem,
  onUpdateCurrency,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyContainerSheetProps) {
  const [activeTab, setActiveTab] = useState<ContainerTabId>('contents');
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const [search, setSearch] = useState('');
  const [currencyDraft, setCurrencyDraft] = useState<ContainerCurrencyDraft | null>(null);
  const currencyDraftRef = useRef<ContainerCurrencyDraft | null>(null);
  const [currencyError, setCurrencyError] = useState('');
  const currencyHost = useRef({ currency: container.currency, canEdit, onUpdateCurrency });
  currencyHost.current = { currency: container.currency, canEdit, onUpdateCurrency };
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; currencyDraftRef.current = null; }; }, []);
  const updateCurrencyDraft = (draft: ContainerCurrencyDraft | null) => {
    currencyDraftRef.current = draft;
    setCurrencyDraft(draft);
  };
  useEffect(() => {
    if (!canEdit || !onUpdateCurrency) {
      currencyDraftRef.current = null;
      setCurrencyDraft(null);
      setCurrencyError('');
    }
  }, [canEdit, onUpdateCurrency]);
  const commitCurrency = (key: keyof Currency) => {
    const draft = currencyDraftRef.current;
    if (!draft || draft.key !== key) return;
    updateCurrencyDraft(null);
    const current = currencyHost.current;
    if (!mounted.current || !current.canEdit || !current.onUpdateCurrency) return;
    // Focusing and leaving without editing must never overwrite a host update.
    if (draft.text === String(draft.original)) return;
    const result = containerCurrencyEditResult(current.currency, draft);
    if (result.status === 'updated') { setCurrencyError(''); current.onUpdateCurrency(result.currency); }
    else if (result.status === 'conflict') setCurrencyError('A quantidade mudou no Host. Confira o saldo e tente novamente.');
    else if (result.status === 'invalid') setCurrencyError('Informe uma quantidade inteira não negativa ou um ajuste válido (+N, -N).');
    else setCurrencyError('');
  };
  const [dragOver, setDragOver] = useState(false);
  const { openMenu } = useTidyContextMenu();
  useTidyTheme({ id: container.id, documentName: 'Item', type: 'container' });

  const dropHandlers =
    canEdit && onDropItem
      ? createDropZoneHandlers({
          accept: ['item', 'compendium-item'],
          onDrop: (payload) => {
            onDropItem(payload);
          },
          onDragStateChange: setDragOver,
        })
      : {};

  const query = search.trim().toLowerCase();
  const filteredItems = container.items.filter(
    (item) => query === '' || item.name.toLowerCase().includes(query),
  );

  const cap = container.capacity;
  const capDisplay = cap ? capacityPresentation(cap) : undefined;
  const itemOpen = (id: string) => !!onOpenItem && (canOpenItem?.(id) ?? true);

  const sheetCtx = { sheetKind: 'container' as const, container, canEdit };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredContainerTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const builtInTabs = [
    { id: 'contents', title: `Conteúdo (${container.items.length})`, iconClass: 'fas fa-box-open' },
    { id: 'details', title: 'Detalhes', iconClass: 'fas fa-sliders' },
  ];
  const availableCustomTabs = customTabs.filter(tab => !builtInTabs.some(builtIn => builtIn.id === tab.id));
  const tabs = useConfiguredTabs([...builtInTabs, ...availableCustomTabs], { documentName: 'Item', type: 'container', id: container.id });
  const selectedTab = tabs.some(tab => tab.id === activeTab) ? activeTab : tabs[0]?.id ?? 'contents';

  return (
    <SheetWindow
      floating={floating}
      itemLayout
      sheetClass="container item"
      sheetId={container.id}
      title={container.name}
      subtitle="Recipiente"
      iconClass="fas fa-backpack"
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      onClose={onClose}
    >
      <aside className="sidebar theme-dark">
        <ItemArtwork image={container.image} name={container.name} icon="fas fa-backpack" />
        <div>
          <h4>Recipiente</h4>
          <ul className="pills stacked">
            {capDisplay && <li className="pill"><span><span className="color-text-lighter fw-normal">Capacidade: </span>{capDisplay.maximum} <span className="color-text-lighter fw-normal">{capDisplay.units}</span></span></li>}
            <li className="pill centered">{container.items.length} itens</li>
            {container.weightlessContents && <li className="pill centered">Conteúdo sem peso</li>}
          </ul>
        </div>
        <div>
          <h4 className="currency-header">Moedas</h4>
          <div className="currencies">
            {CURRENCIES.map(({ key, abbr, label }) => (
                      <label key={key} className="input-group" title={label}>
                        <GameIcon name="coin" className={`currency ${key}`} />
                        <input
                          type="text"
                          inputMode="text"
                          aria-label={label}
                          data-tidy-field={'currency.' + key}
                          className={`currency-item currency-${key}`}
                          value={currencyDraft?.key === key ? currencyDraft.text : container.currency[key]}
                          disabled={!canEdit || !onUpdateCurrency}
                          onFocus={e => {
                            if (!canEdit || !onUpdateCurrency) return;
                            setCurrencyError('');
                            updateCurrencyDraft({ key, text: String(container.currency[key]), original: container.currency[key] });
                            e.currentTarget.select();
                          }}
                          onChange={e => {
                            const text = e.target.value;
                            const previous = currencyDraftRef.current;
                            updateCurrencyDraft({ key, text, original: previous?.key === key ? previous.original : container.currency[key] });
                            setCurrencyError('');
                          }}
                          onKeyDown={e => {
                            if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); updateCurrencyDraft(null); setCurrencyError(''); e.currentTarget.blur(); }
                            if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
                          }}
                          onBlur={() => commitCurrency(key)}
                        />
                        <span className={`denomination ${key}`}>{abbr}</span>
                      </label>
                    ))}
          </div>
          {canEdit && onUpdateCurrency && <p className="hint font-default-small">Use +N ou -N para ajustar; =N para definir o saldo. Enter confirma, Esc cancela.</p>}
          {currencyError && <p role="alert" className="font-default-small">{currencyError}</p>}
        </div>
      </aside>

      <main className="item-content">
        <div className="item-name-wrapper flexrow">
          {onBack && <button type="button" className="button button-borderless button-icon-only" aria-label="Voltar ao recipiente anterior" onClick={onBack}><i className="fas fa-arrow-left" aria-hidden="true" /></button>}
          <h1 className="document-name" title={container.name}>{container.name}</h1>
        </div>
          <div className="item-header-summary">
            {cap && capDisplay ? (
            <TidyTooltip theme={theme} content={
              <ContainerCapacityTooltip value={cap.value} max={cap.max}
                units={capDisplay.units} capacityType={cap.type}
                itemCount={container.items.length} unknownItems={cap.unknownItems} coinWeight={cap.coinWeight} />
            }>
              <div className="item-capacity">
                <i className="fas fa-scale-unbalanced item-capacity-icon text-label-icon color-text-gold" aria-hidden="true" />
                <span className="item-capacity-counter">
                  <span className="capacity-value text-data font-data-medium">{capDisplay.current}</span>
                  <span className="separator">/</span>
                  <span className="capacity-max text-data font-data-medium">{capDisplay.maximum}</span>
                  <span className="capacity-units color-text-lighter">{capDisplay.units}</span>
                </span>
              </div>
            </TidyTooltip>
            ) : <span className="color-text-lighter">Capacidade não informada</span>}
          </div>
          <TidyTabs tabs={tabs} selectedTabId={selectedTab} onTabSelected={setActiveTab}
            cssClass="item-tabs" label="Seções do recipiente" tabContext={sheetCtx} />
        <hr className="golden-fade" />
        <div className="tidy-tab-contents">
            <TidyPersistentTab active={selectedTab === 'contents'} available={tabs.some(tab => tab.id === 'contents')}>
              <div {...tabPanelAttributes('contents', selectedTab === 'contents', 'tidy-tab contents')}>
                <div className="action-bar">
                  <div className="search-container flex1">
                    <i className="fas fa-search" />
                    <input
                      type="search"
                      className="search uninput"
                      placeholder="Filtrar conteúdo…"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                      }}
                    />
                  </div>
                </div>
                <div
                  className="tab-content"
                  {...dropHandlers}
                  style={
                    dragOver
                      ? { outline: '2px dashed var(--t5e-color-gold, #9f9275)', outlineOffset: '-4px' }
                      : undefined
                  }
                >
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Itens</h3>
                        <span className="table-header-count">{filteredItems.length}</span>
                      </div>
                      <div className="tidy-table-header-cell container-quantity-column">
                        Qtd
                      </div>
                      <div className="tidy-table-header-cell container-weight-column">
                        Peso
                      </div>
                      {canEdit && onRemoveItem && <div className="tidy-table-header-cell header-cell-actions container-actions-column" />}
                    </header>
                    <div className="item-table-body">
                      {filteredItems.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter font-default-medium">
                            {container.items.length === 0 ? 'O recipiente está vazio.' : 'Nenhum item corresponde à busca.'}
                          </span>
                        </div>
                      ) : (
                        filteredItems.map((item) => (
                          <div
                            key={item.id}
                            className={`tidy-table-row container-item-row${item.equipped ? ' equipped' : ''}`}
                            onContextMenu={(e) => {
                              openMenu(
                                e,
                                buildItemContextMenu({
                                  canEdit,
                                  onInspect: itemOpen(item.id) ? () => onOpenItem?.(item.id) : undefined,
                                  onDelete: onRemoveItem ? () => onRemoveItem(item.id) : undefined,
                                }),
                                theme,
                              );
                            }}
                          >
                            <div className="tidy-table-cell primary item-label container-name-cell">
                              {itemOpen(item.id) ? (
                                <button
                                  type="button"
                                  className="button-borderless cell-name font-label-medium color-text-default"
                                  onClick={() => {
                                    onOpenItem?.(item.id);
                                  }}
                                >
                                  {item.name}
                                </button>
                              ) : (
                                <span className="cell-name font-label-medium color-text-default">{item.name}</span>
                              )}
                              {item.kind && <span className="pill pill-small">{humanizeId(item.kind)}</span>}
                            </div>
                            <span className="tidy-table-cell container-quantity-column font-data-medium">
                              {item.quantity}
                            </span>
                            <span className="tidy-table-cell container-weight-column font-default-small color-text-lighter">
                              {item.weight !== undefined ? `${item.weight.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} lb` : '—'}
                            </span>
                            {canEdit && onRemoveItem && (
                              <div className="tidy-table-cell tidy-table-actions container-actions-column">
                              <button
                                type="button"
                                className="button button-borderless button-icon-only"
                                aria-label="Remover item"
                                onClick={() => {
                                  onRemoveItem(item.id);
                                }}
                              >
                                <i className="fas fa-trash color-text-lighter" />
                              </button>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                </div>
                {cap && <footer className="contents-footer"><ContainerCapacityBar capacity={cap} /></footer>}
              </div>
            </TidyPersistentTab>

            <TidyPersistentTab active={selectedTab === 'details'} available={tabs.some(tab => tab.id === 'details')}>
              <div {...tabPanelAttributes('details', selectedTab === 'details', 'tidy-tab details')}>
                <div className="tab-content">
                  <fieldset><legend>Detalhes do recipiente</legend>
                    <div className="form-group"><span>Conteúdo sem peso</span><div className="form-fields"><span className="font-data-medium">{container.weightlessContents === undefined ? '—' : container.weightlessContents ? 'Sim' : 'Não'}</span></div></div>
                  </fieldset>
                  <fieldset><legend>Capacidade</legend>
                    <div className="form-group"><span>Tipo</span><div className="form-fields"><span>{cap ? cap.type === 'weight' ? 'Peso' : 'Quantidade' : '—'}</span></div></div>
                    <div className="form-group split-group" role="group" aria-label="Capacidade máxima">
                      <span>Capacidade máxima</span><div className="form-fields">
                        <div className="form-group label-top"><span>Valor</span><div className="form-fields"><span className="font-data-medium">{capDisplay?.maximum ?? '—'}</span></div></div>
                        <div className="form-group label-top"><span>Unidade</span><div className="form-fields"><span>{capDisplay?.units ?? '—'}</span></div></div>
                      </div>
                    </div>
                    {capDisplay && <p className="hint">{capDisplay.usageLabel}{capDisplay.note ? '. ' + capDisplay.note : ''}</p>}
                  </fieldset>
                  <p className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                    {container.description && container.description.trim() !== ''
                      ? container.description
                      : 'Sem descrição.'}
                  </p>
                </div>
              </div>
            </TidyPersistentTab>

            {availableCustomTabs.filter(tab => tabs.some(entry => entry.id === tab.id)).map(tab => (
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
