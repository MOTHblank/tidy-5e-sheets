import { SheetPins } from '../components/SheetPins';
import { GameIcon } from '../components/GameIcon';
import { FavoriteAction, ItemsActionBar, TidyItemRow, TidyItemTable, matchesItem, sortItems, useItemTableControls, type ItemTableControls, type ItemColumn } from '../components/TidyItemTable';
import { useState } from 'react';
import { EncumbranceBar, formatWeight } from '../components/EncumbranceBar';
import { CompendiumBrowser } from '../components/CompendiumBrowser';
import { ContainerSummary } from '../components/ContainerSummary';
import type { InventoryLine } from '../host-api';
import type { TidyCharacterContext } from '../types';
import { resolveContainerCurrencyEdit, type ContainerCurrencyDraft } from '../sheets/container-currency';

const KIND_GROUPS: readonly { kind: NonNullable<InventoryLine['kind']> | 'other'; label: string; icon: string }[] = [
  { kind: 'weapon', label: 'Armas', icon: 'fas fa-gavel' },
  { kind: 'armor', label: 'Armaduras & Escudos', icon: 'fas fa-shield-halved' },
  { kind: 'magic_item', label: 'Itens Mágicos', icon: 'fas fa-wand-sparkles' },
  { kind: 'tool', label: 'Ferramentas', icon: 'fas fa-hammer' },
  { kind: 'gear', label: 'Equipamentos', icon: 'fas fa-backpack' },
  { kind: 'other', label: 'Outros itens', icon: 'fas fa-box' },
];

const CURRENCIES = [
  { key: 'pp', abbr: 'PL', label: 'Platina' },
  { key: 'gp', abbr: 'PO', label: 'Ouro' },
  { key: 'ep', abbr: 'PE', label: 'Electro' },
  { key: 'sp', abbr: 'PP', label: 'Prata' },
  { key: 'cp', abbr: 'PC', label: 'Cobre' },
] as const;

const canEquip = (line: InventoryLine): boolean =>
  line.kind === 'weapon' || line.kind === 'armor' || line.kind === 'magic_item';

export function InventoryTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { character, sheet, canEdit, actions, slots } = ctx;
  const controls = useItemTableControls();
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [filter, setFilter] = useState<'all' | 'equipped' | 'attuned'>('all');

  const savedCurrency = character.inventory.currency;
  const [currencyDraft, setCurrencyDraft] = useState<ContainerCurrencyDraft | null>(null);

  const sections = inventorySections(ctx, controls, sheet.inventory.filter(line => filter === 'all' || line[filter]));

  const attunedCount = sheet.attunement.used;
  const attunementMax = sheet.attunement.limit;


  return (
    <div className="tidy-tab inventory active" role="region" aria-label="Inventário" data-tab="inventory">
      <ItemsActionBar controls={controls} sectionKeys={sections.map(section => section.key)} placeholder="Filtrar inventário…">
        <div className="button-group" role="group" aria-label="Filtros de inventário">
          <button type="button" className={`button button-secondary button-toggle${filter === 'equipped' ? ' active' : ''}`} aria-pressed={filter === 'equipped'} onClick={() => setFilter(value => value === 'equipped' ? 'all' : 'equipped')}>Equipados</button>
          <button type="button" className={`button button-secondary button-toggle${filter === 'attuned' ? ' active' : ''}`} aria-pressed={filter === 'attuned'} onClick={() => setFilter(value => value === 'attuned' ? 'all' : 'attuned')}>Sintonizados</button>
        </div>
        {canEdit && <button type="button" className="button button-icon-only button-secondary" aria-label="Adicionar item do compêndio" aria-expanded={showAddDrawer} onClick={() => setShowAddDrawer(value => !value)}><i className="fas fa-book-atlas" /></button>}
      </ItemsActionBar>

      <div className="tab-content">
        <SheetPins ctx={ctx} tab="inventory" search={controls.search} />
        {/* Full projeto_rpg Compendium Add-Item Drawer */}
        {showAddDrawer && canEdit && (
          <div className="tidy5e-embedded-panel">
            {slots.inventoryDrawer ? slots.inventoryDrawer({ ctx }) : <CompendiumBrowser ctx={ctx} />}
          </div>
        )}

        {sheet.inventoryLoad && <EncumbranceBar load={sheet.inventoryLoad} />}
        {!(showAddDrawer && canEdit && slots.inventoryDrawer) && (slots.inventoryContainers ? slots.inventoryContainers({ ctx }) : <ContainerSummary ctx={ctx} />)}

        <div className="tidy-table-container">
          {sections.length ? <InventoryTables ctx={ctx} controls={controls} sections={sections} /> : <div className="empty-state-container">{sheet.inventory.length === 0 ? 'O inventário está vazio. Use Adicionar item para buscar no compêndio.' : 'Nenhum item corresponde à busca.'}</div>}
        </div>
      </div>

      {/* Pinned Inventory Footer: Attunement Tracker + Currency Bar */}
      <div className="sheet-footer flexrow inventory-footer footer-pinned">
        <div className="footer-content-left flexrow flexshrink">
          <div
            className={`attunement-tracker flexshrink pill pill-medium${attunedCount > 0 ? ' attuned' : ''}${attunedCount > attunementMax ? ' overattuned' : ''}`}
            title="Itens sintonizados"
          >
            <i className={`fa-sun ${attunedCount > 0 ? 'fas highlighted color-icon-theme-highlight' : 'far color-text-lighter'}`} />
            <span className="value font-data-medium">{attunedCount}</span>
            <span className="separator">/</span>
            <span className="max font-label-medium">{attunementMax}</span>
            <span className="font-label-medium color-text-lighter">Sinton.</span>
          </div>
        </div>

        <div className="currency-container flexrow flex1">
          {CURRENCIES.map(({ key, abbr, label }) => (
            <label key={key} className="input-group" title={label}>
              <GameIcon name="coin" className={`currency ${key}`} />
              <input
                type="text"
                inputMode="numeric"
                className={`currency-item uninput currency-${key}`}
                value={currencyDraft?.key === key ? currencyDraft.text : savedCurrency[key]}
                disabled={!canEdit}
                onChange={(e) => {
                  const text = e.target.value;
                  if (!/^\d*$/.test(text)) return;
                  setCurrencyDraft((prev) => ({ key, text, original: prev?.key === key ? prev.original : savedCurrency[key] }));
                }}
                onBlur={() => {
                  setCurrencyDraft(null);
                  if (!canEdit || currencyDraft?.key !== key) return;
                  const updated = resolveContainerCurrencyEdit(savedCurrency, currencyDraft);
                  if (updated) void actions.updateCurrency(updated);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.currentTarget.blur();
                  }
                }}
              />
              <span className={`denomination ${key}`} data-denom={key}>
                {abbr}
              </span>
            </label>
          ))}
        </div>

        {canEdit && (
          <div className="footer-content-right flexrow flexshrink">
            <button
              type="button"
              aria-label="Adicionar item"
              title="Adicionar item do compêndio"
              className="button button-icon-only button-primary item-create flexshrink"
              onClick={() => {
                setShowAddDrawer((v) => !v);
              }}
            >
              <i className="fas fa-plus" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

/** Native InventoryTable sections; keep host-specific item types and unknowns. */
export function inventorySections(ctx: TidyCharacterContext, controls: ItemTableControls, source: readonly InventoryLine[] = ctx.sheet.inventory) {
  const filtered = source.filter(line => matchesItem(controls.search, line.name));
  return KIND_GROUPS.map(({kind,label}) => ({
    key: 'inventory:' + kind, title: label,
    rows: sortItems(filtered.filter(line => kind === 'other' ? !KIND_GROUPS.some(group => group.kind !== 'other' && group.kind === line.kind) : line.kind === kind), controls.sort, line => line.name),
  })).filter(section => section.rows.length);
}

export function InventoryTables({ ctx, controls, sections }: { ctx: TidyCharacterContext; controls: ItemTableControls; sections: ReturnType<typeof inventorySections> }) {
  const { character, sheet, canEdit, actions, slots } = ctx;
  const canDrag = canEdit && slots.inventoryContainers !== undefined && ctx.view.state.combat === null && !character.form;
  const [inspectingId, setInspectingId] = useState<string | null>(null);
  const inspectedItem = sheet.inventory.find(line => line.instanceId === inspectingId);
  const [usingId, setUsingId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const columns: ItemColumn[] = [{ key: 'quantity', label: 'Qtd', widthRems: 5, priority: 2 }];
  if (sheet.inventoryLoad) columns.push({ key: 'weight', label: 'Peso (lb)', widthRems: 5, priority: 1 });
  return <>
    {sections.map(section => {
      // Reserve space for the actual maximum number of visible row actions.
      const actionWidth = Math.max(...section.rows.map(line => 1 + Number(slots.inventoryItemSheet !== undefined) + Number(canEdit) * (1 + Number(line.scroll?.spell != null) + Number(line.use !== undefined && slots.itemUseForm !== undefined) + Number(canEquip(line)) + Number(line.requiresAttunement)))) * 1.75;
      return <TidyItemTable key={section.key} sectionKey={section.key} title={section.title} rows={section.rows} columns={columns} actionWidthRems={actionWidth} controls={controls}
        renderRow={(line, visible) => {
          const favKey = 'item:' + line.instanceId;
          const draggable = canDrag && !line.equipped && !line.attuned && sheet.pactWeapon?.instanceId !== line.instanceId;
          const inspect = slots.inventoryItemSheet ? () => setInspectingId(line.instanceId) : undefined;
          const use = canEdit && line.scroll?.spell != null ? () => { void actions.readItem(line.instanceId); } :
            canEdit && line.use !== undefined && slots.itemUseForm ? () => setUsingId(value => value === line.instanceId ? null : line.instanceId) : undefined;
          const quantity = <>
                                {canEdit && (
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    aria-label="Diminuir quantidade"
                                    disabled={line.quantity <= 1}
                                    onClick={() => {
                                      void actions.setQuantity(line.instanceId, line.quantity - 1);
                                    }}
                                  >
                                    <i className="fas fa-minus" />
                                  </button>
                                )}
                                <span className="font-data-medium">× {line.quantity}</span>
                                {canEdit && (
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    aria-label="Aumentar quantidade"
                                    onClick={() => {
                                      void actions.setQuantity(line.instanceId, line.quantity + 1);
                                    }}
                                  >
                                    <i className="fas fa-plus" />
                                  </button>
                                )}
</>;
          const open = expanded.has(line.instanceId);
          const toggle = () => setExpanded(previous => {
            const next = new Set(previous);
            if (next.has(line.instanceId)) next.delete(line.instanceId); else next.add(line.instanceId);
            return next;
          });
          const name = line.name + (line.scroll?.spell != null ? ': ' + line.scroll.spell : '');
          const subtitle = [line.scroll?.problem, line.scroll?.checkDc === undefined ? undefined : 'teste CD ' + line.scroll.checkDc].filter(Boolean).join(' · ');
          return <TidyItemRow key={line.instanceId} id={line.instanceId} kind={line.kind ?? 'other'} name={name} icon={line.kind ?? 'other'}
            subtitle={subtitle} equipped={line.equipped} onUse={use} onOpen={inspect} onExpand={toggle} expanded={open}
            summary={<div className="flexrow"><span>Quantidade:</span>{quantity}{inspect && <button type="button" className="button button-borderless button-icon-only" aria-label="Abrir ficha do item" onClick={inspect}><i className="fas fa-edit" /></button>}{line.totalWeight !== undefined && <span>Peso: {formatWeight(line.totalWeight)} lb</span>}</div>}
            onDragStart={draggable && inspect ? event => {
              event.dataTransfer.effectAllowed = 'move';
              event.dataTransfer.setData('application/x-projeto-rpg-inventory', JSON.stringify({ characterId: character.id, instanceId: line.instanceId, sourceId: null, quantity: line.quantity, kind: 'item' }));
            } : undefined}
            state={line.requiresAttunement ? <i title={line.attuned ? 'Sintonizado' : 'Não sintonizado'} className={`item-state-indicator ${line.attuned ? 'fas fa-sun color-icon-theme-highlight highlighted' : 'far fa-sun color-text-lightest'}`} /> : line.equipped ? <i className="fa-solid fa-hand-fist equip-icon color-text-lightest item-state-indicator" title="Equipado" /> : undefined}
            columns={visible} actionWidthRems={actionWidth} cell={key => key === 'quantity' ? quantity : <span className="font-data-small" title={line.unitWeight === undefined ? 'Peso não informado' : `${formatWeight(line.unitWeight)} lb por unidade`}>{line.totalWeight === undefined ? '—' : formatWeight(line.totalWeight)}</span>}
            actions={<><FavoriteAction active={ctx.favorites.has(favKey)} toggle={() => ctx.toggleFavorite(favKey)} />
              {inspect && <button type="button" className="button button-borderless button-icon-only" aria-label="Abrir ficha do item" onClick={inspect}><i className="fas fa-edit" /></button>}
                                {canEdit && line.scroll?.spell != null && (
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    title="Ler pergaminho"
                                    aria-label="ler"
                                    onClick={() => {
                                      void actions.readItem(line.instanceId);
                                    }}
                                  >
                                    <i className="fas fa-scroll color-text-gold" />
                                  </button>
                                )}
                                {canEdit && line.use !== undefined && slots.itemUseForm !== undefined && (
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    title="Usar item"
                                    aria-label="usar"
                                    onClick={() => {
                                      setUsingId(usingId === line.instanceId ? null : line.instanceId);
                                    }}
                                  >
                                    <i className={`fas fa-bolt ${usingId === line.instanceId ? 'color-text-gold' : 'color-text-lightest'}`} />
                                  </button>
                                )}
                                {canEdit && canEquip(line) && (
                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={line.equipped}
                                    className="button button-borderless button-icon-only"
                                    title={line.equipped ? 'Desequipar' : 'Equipar'}
                                    aria-label="equipado"
                                    onClick={() => {
                                      void actions.toggleEquip(line.instanceId, !line.equipped);
                                    }}
                                  >
                                    <i className={`fas fa-shield-alt ${line.equipped ? 'color-text-gold' : 'color-text-lightest'}`} />
                                  </button>
                                )}
                                {canEdit && line.requiresAttunement && (
                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={line.attuned}
                                    className="button button-borderless button-icon-only"
                                    title={line.attuned ? 'Encerrar sintonia' : 'Sintonizar'}
                                    aria-label="sintonizado"
                                    onClick={() => {
                                      void actions.toggleAttune(line.instanceId, !line.attuned);
                                    }}
                                  >
                                    <i className={`fas fa-sun ${line.attuned ? 'color-text-gold' : 'color-text-lightest'}`} />
                                  </button>
                                )}
                                {canEdit && (
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    title="Remover item"
                                    aria-label="Remover item"
                                    onClick={() => {
                                      void actions.removeItem(line.instanceId);
                                    }}
                                  >
                                    <i className="fas fa-trash color-text-lighter" />
                                  </button>
                                )}
            </>}
            afterRow={<>
                            {/* Charges, Item Spells & Item Use controls when applicable */}
                            {canEdit &&
                              (((line.charges !== undefined || line.spells !== undefined) &&
                                slots.itemChargesControl !== undefined) ||
                                (line.use !== undefined &&
                                  usingId === line.instanceId &&
                                  slots.itemUseForm !== undefined)) && (
                                <div className="tidy5e-embedded-panel inventory-inline-controls flexrow">
                                  {(line.charges !== undefined || line.spells !== undefined) &&
                                    slots.itemChargesControl?.({ ctx, line })}
                                  {line.use !== undefined &&
                                    usingId === line.instanceId &&
                                    slots.itemUseForm?.({
                                      ctx,
                                      line,
                                      onDone: () => {
                                        setUsingId(null);
                                      },
                                    })}
                                </div>
                              )}
            </>} />;
        }} />;
    })}
      {inspectedItem && slots.inventoryItemSheet?.({ ctx, line: inspectedItem, onClose: () => setInspectingId(null) })}
  </>;
}
