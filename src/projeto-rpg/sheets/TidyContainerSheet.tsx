import { GameIcon } from '../components/GameIcon';
import { type CSSProperties, type ReactNode, useState } from 'react';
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
import { resolveContainerCurrencyEdit, type ContainerCurrencyDraft } from './container-currency';

export interface TidyContainerSheetProps {
  container: TidyContainerSheetData;
  canEdit?: boolean;
  onRemoveItem?: (itemId: string) => void;
  onOpenItem?: (itemId: string) => void;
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
  const capPct =
    cap && cap.max > 0 ? Math.max(0, Math.min(100, Math.round((cap.value / cap.max) * 100))) : 0;

  const sheetCtx = { sheetKind: 'container' as const, container, canEdit };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredContainerTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const activeCustomTab = customTabs.find((t) => t.id === activeTab);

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
                          inputMode="numeric"
                          className={`currency-item currency-${key}`}
                          value={currencyDraft?.key === key ? currencyDraft.text : container.currency[key]}
                          disabled={!canEdit || !onUpdateCurrency}
                          onChange={(e) => {
                            const text = e.target.value;
                            if (!/^\d*$/.test(text)) return;
                            setCurrencyDraft((prev) => ({ key, text, original: prev?.key === key ? prev.original : container.currency[key] }));
                          }}
                          onBlur={() => {
                            setCurrencyDraft(null);
                            if (!canEdit || !onUpdateCurrency || currencyDraft?.key !== key) return;
                            const updated = resolveContainerCurrencyEdit(container.currency, currencyDraft);
                            if (updated) onUpdateCurrency(updated);
                          }}
                        />
                        <span className={`denomination ${key}`}>{abbr}</span>
                      </label>
                    ))}
          </div>
        </div>
      </aside>

      <main className="item-content">
        <div className="item-name-wrapper flexrow">
          <h1 className="document-name" title={container.name}>{container.name}</h1>
        </div>
        {cap && (
          <div className="item-header-summary">
            <TidyTooltip theme={theme} content={
              <ContainerCapacityTooltip value={cap.value} max={cap.max}
                units={cap.units ?? (cap.type === 'weight' ? 'lb' : 'itens')}
                itemCount={container.items.length} />
            }>
              <div className="item-capacity">
                <i className="fas fa-scale-unbalanced color-text-gold" />
                <span className="item-capacity-counter">
                  <span className="font-data-medium">{cap.value}</span>
                  <span className="separator">/</span>
                  <span className="font-data-medium">{cap.max}</span>
                  <span className="capacity-units color-text-lighter">{cap.units ?? (cap.type === 'weight' ? 'lb' : 'itens')}</span>
                </span>
              </div>
            </TidyTooltip>
          </div>
        )}
          <nav className="tidy-tabs item-tabs" role="tablist" aria-label="Seções do recipiente">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'contents'}
              className={`tab-option item${activeTab === 'contents' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('contents');
              }}
            >
              <i className="fas fa-box-open" />
              <span className="tab-title">Conteúdo ({container.items.length})</span>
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
            {activeTab === 'contents' && (
              <div className="tidy-tab contents active" data-tab="contents">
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
                            O recipiente está vazio.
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
                                  onInspect: onOpenItem ? () => onOpenItem(item.id) : undefined,
                                  onDelete: onRemoveItem ? () => onRemoveItem(item.id) : undefined,
                                }),
                                theme,
                              );
                            }}
                          >
                            <div className="tidy-table-cell primary item-label container-name-cell">
                              {onOpenItem ? (
                                <button
                                  type="button"
                                  className="button-borderless cell-name font-label-medium color-text-default"
                                  onClick={() => {
                                    onOpenItem(item.id);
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
                              {item.weight !== undefined ? `${item.weight} lb` : '—'}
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
                {cap && (
                  <div className="contents-footer">
                    <div className={`meter progress capacity${capPct === 0 ? ' empty' : ''}${cap.value > cap.max ? ' exceeded' : ''}`}
                      style={{ '--bar-percentage': `${capPct}%` } as CSSProperties}>
                      <span className="label">{cap.value} / {cap.max} {cap.units ?? (cap.type === 'weight' ? 'lb' : 'itens')}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'details' && (
              <div className="tidy-tab details active" data-tab="details">
                <div
                  className="tab-content"
                  {...dropHandlers}
                  style={
                    dragOver
                      ? { outline: '2px dashed var(--t5e-color-gold, #9f9275)', outlineOffset: '-4px' }
                      : undefined
                  }
                >
                  <div className="tidy5e-embedded-panel flexcol" style={{ gap: '0.4rem' }}>
                    <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                      <span className="font-label-medium color-text-gold">Conteúdo sem peso</span>
                      <span className="font-data-medium">{container.weightlessContents ? 'Sim' : 'Não'}</span>
                    </div>
                    {cap && (
                      <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                        <span className="font-label-medium color-text-gold">Capacidade máxima</span>
                        <span className="font-data-medium">
                          {cap.max} {cap.units ?? (cap.type === 'weight' ? 'lb' : 'itens')}
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                    {container.description && container.description.trim() !== ''
                      ? container.description
                      : 'Sem descrição.'}
                  </p>
                </div>
              </div>
            )}

            {activeCustomTab && (
              <div className="tidy-tab active" data-tab={activeCustomTab.id}>
                <div
                  className="tab-content"
                  {...dropHandlers}
                  style={
                    dragOver
                      ? { outline: '2px dashed var(--t5e-color-gold, #9f9275)', outlineOffset: '-4px' }
                      : undefined
                  }
                >
                  <SafeExtension id={activeCustomTab.id} render={activeCustomTab.render} context={sheetCtx} />
                </div>
              </div>
            )}
        </div>
      </main>
    </SheetWindow>
  );
}
