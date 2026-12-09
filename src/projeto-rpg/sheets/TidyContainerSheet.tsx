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
      <header className="sheet-header flexcol theme-dark">
        <div className="sheet-header-content flexrow" style={{ padding: '0.5rem 1rem', gap: '0.75rem' }}>
          <div className="flexcol flex1" style={{ gap: '0.35rem' }}>
            <h1 className="actor-name" style={{ margin: 0 }}>
              <span>{container.name}</span>
            </h1>
            {cap && (
              <TidyTooltip
                theme={theme}
                content={
                  <ContainerCapacityTooltip
                    value={cap.value}
                    max={cap.max}
                    units={cap.units ?? (cap.type === 'weight' ? 'lb' : 'itens')}
                    itemCount={container.items.length}
                  />
                }
              >
                <div
                  className="meter progress"
                  style={{ '--bar-percentage': `${capPct}%`, minWidth: '14rem', maxWidth: '18rem' } as CSSProperties}
                >
                  <span className="label font-data-small">
                    {cap.value} / {cap.max} {cap.units ?? (cap.type === 'weight' ? 'lb' : 'itens')}
                  </span>
                </div>
              </TidyTooltip>
            )}
          </div>
        </div>

        <div className="tabs-row">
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
        </div>
      </header>

      <div className="sheet-body">
        <div className="main-content">
          <div className="tidy-tab-contents">
            {activeTab === 'contents' && (
              <div className="tidy-tab active" data-tab="contents">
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
                      <div className="tidy-table-header-cell" style={{ width: '4rem', justifyContent: 'center' }}>
                        Qtd
                      </div>
                      <div className="tidy-table-header-cell" style={{ width: '4.5rem', justifyContent: 'center' }}>
                        Peso
                      </div>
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
                            className="tidy-table-row flexrow"
                            style={{ padding: '0.35rem 0.6rem', gap: '0.4rem' }}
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
                            <div className="flexrow flex1" style={{ gap: '0.4rem', minWidth: 0 }}>
                              {onOpenItem ? (
                                <button
                                  type="button"
                                  className="unbutton font-label-medium color-text-default"
                                  onClick={() => {
                                    onOpenItem(item.id);
                                  }}
                                >
                                  {item.name}
                                </button>
                              ) : (
                                <span className="font-label-medium color-text-default">{item.name}</span>
                              )}
                              {item.kind && <span className="pill pill-small">{humanizeId(item.kind)}</span>}
                            </div>
                            <span className="font-data-medium" style={{ width: '4rem', textAlign: 'center' }}>
                              {item.quantity}
                            </span>
                            <span className="font-default-small color-text-lighter" style={{ width: '4.5rem', textAlign: 'center' }}>
                              {item.weight !== undefined ? `${item.weight} lb` : '—'}
                            </span>
                            {canEdit && onRemoveItem && (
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
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                </div>

                {/* Currency Footer */}
                <div className="sheet-footer flexrow inventory-footer footer-pinned">
                  <div className="currency-container flexrow flex1">
                    {CURRENCIES.map(({ key, abbr, label }) => (
                      <label key={key} className="input-group" title={label}>
                        <i className={`currency ${key}`} aria-label={label} />
                        <input
                          type="text"
                          inputMode="numeric"
                          className={`currency-item uninput currency-${key}`}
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
              </div>
            )}

            {activeTab === 'details' && (
              <div className="tidy-tab active" data-tab="details">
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
        </div>
      </div>
    </SheetWindow>
  );
}
