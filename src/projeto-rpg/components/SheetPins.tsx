import { spellDescription } from '../spellbook';
import { inventoryActivityRoute } from '../features/inventory-activity';
import { favoriteCharges } from '../features/favorite-item-context';
import { useTabPanelActive } from './TidyPersistentTab';
import { useState } from 'react';
import { GameIcon } from './GameIcon';
import { matchesItem } from './TidyItemTable';
import { signed } from '../labels';
import { spellbookSections } from '../spellbook';
import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildFavoriteContextMenu } from '../context-menu/builders';
import type { TidyCharacterContext } from '../types';

export type PinTab = 'actions' | 'inventory' | 'features' | 'spellbook';
export interface LiveSheetPin {
  id: string;
  kind: 'attack' | 'item' | 'feature' | 'spell';
  name: string;
  icon: string;
  subtitle?: string;
  image?: string;
  value?: number | string;
}
export function liveSheetPins(ctx: Pick<TidyCharacterContext, 'sheet' | 'sheetView' | 'favorites'>, tab: PinTab, search: string): LiveSheetPin[] {
  const { sheet, sheetView, favorites } = ctx;
  const candidates: LiveSheetPin[] = [];
  if (tab === 'actions') for (const attack of sheet.attacks) {
    candidates.push({ id: 'attack:' + attack.instanceId, kind: 'attack', name: attack.name, icon: 'weapon', value: signed(attack.attack.total) });
  }
  if (tab === 'actions' || tab === 'inventory') for (const line of sheet.inventory) {
    const charges = favoriteCharges(line.charges);
    candidates.push({ id: 'item:' + line.instanceId, kind: 'item', name: line.name, icon: line.kind ?? 'other', value: charges ? charges.available + '/' + charges.max : line.quantity });
  }
  if (tab === 'actions' || tab === 'features') for (const entry of sheet.features) {
    candidates.push({ id: 'feature:' + entry.source.id + ':' + entry.feature.id, kind: 'feature', name: entry.feature.name, icon: 'feature', subtitle: entry.source.name });
  }
  if (tab === 'actions' || tab === 'spellbook') {
    for (const section of spellbookSections(sheet.spellcasting, sheetView.names, '', 'all', 'name', sheetView.spellDetails)) {
      for (const spell of section.rows) {
        candidates.push({ id: 'spell:' + spell.id, kind: 'spell', name: spell.name, icon: 'spell', subtitle: section.title, image: sheetView.spellDetails?.[spell.id]?.image ?? undefined });
      }
    }
  }
  const byId = new Map<string, LiveSheetPin>();
  for (const candidate of candidates) if (!byId.has(candidate.id)) byId.set(candidate.id, candidate);
  // Retain the stored order, discard stale identifiers, and filter live names.
  return [...favorites].flatMap(id => {
    const pin = byId.get(id);
    return pin && matchesItem(search, pin.name, pin.subtitle ?? '') ? [pin] : [];
  });
}

/** SheetPinItem.svelte / SheetPinActivity.svelte (f4e01c7): native pin
 * hierarchy, using the existing scoped favorite IDs as the host adapter.
 * No fabricated aliases, activities, or resource counters. */
export function SheetPins({ ctx, tab, search, onCast }: {
  ctx: TidyCharacterContext; tab: PinTab; search: string; onCast?: (spellId: string) => void;
}) {
  const [inspectId, setInspectId] = useState<string | null>(null);
  const [useId, setUseId] = useState<string | null>(null);
  const { openMenu } = useTidyContextMenu();
  const pins = liveSheetPins(ctx, tab, search);
  const { sheet, slots, canEdit, actions } = ctx;
  const panelActive = useTabPanelActive();
  const live = (id: string) => panelActive && pins.some(pin => pin.id === 'item:' + id);
  if (inspectId !== null && !live(inspectId)) setInspectId(null);
  if (useId !== null && (!canEdit || !live(useId))) setUseId(null);
  const inspectLine = inspectId !== null && live(inspectId) ? sheet.inventory.find(line => line.instanceId === inspectId) : undefined;
  const useLine = useId !== null && live(useId) ? sheet.inventory.find(line => line.instanceId === useId) : undefined;
  function command(pin: LiveSheetPin): { use?: () => void; inspect?: () => void;  } {
    const id = pin.id.slice(pin.kind.length + 1);
    if (pin.kind === 'attack') {
      const attack = sheet.attacks.find(entry => entry.instanceId === id);
      if (attack) return { use: canEdit && ctx.roller ? () => ctx.roller?.attack(attack) : undefined,
        inspect: () => ctx.setDetail({ title: attack.name, stat: attack.attack, signedTotal: true }) };
    }
    if (pin.kind === 'item') {
      const line = sheet.inventory.find(entry => entry.instanceId === id);
      if (line) {
        const inspect = slots.inventoryItemSheet ? () => setInspectId(id) : undefined;
        const route = inventoryActivityRoute(line, { canEdit: canEdit && panelActive, useForm: !!slots.itemUseForm, chargesForm: !!slots.itemChargesControl, itemSheet: !!slots.inventoryItemSheet });
        return { inspect, use: route === 'scroll' ? () => { void actions.readItem(id); } : route === 'sheet' ? inspect :
          route === 'inline' ? () => setUseId(previous => previous === id ? null : id) : undefined };
      }
    }
    if (pin.kind === 'feature') {
      const entry = sheet.features.find(feature => 'feature:' + feature.source.id + ':' + feature.feature.id === pin.id);
      if (entry) return { inspect: () => ctx.setDetail({ title: entry.feature.name, text: entry.feature.description }) };
    }
    if (pin.kind === 'spell') {
      const castable = sheet.spellcasting.castable?.some(spell => spell.spellId === id);
      return { use: canEdit && castable && sheet.spellcasting.canCast !== false && slots.castSpellForm && onCast ? () => onCast(id) : undefined,
        inspect: () => ctx.setDetail({ title: pin.name, text: spellDescription(ctx.sheetView.details, id) ?? 'Descrição não disponibilizada pelo Host.' }) };
    }
    return {};
  }
  return <>
    {pins.length > 0 && <div className="sheet-pins" data-tidy-sheet-part="sheet-pins">
      {pins.map(pin => {
        const { use, inspect } = command(pin);
        const unpin = () => ctx.toggleFavorite(pin.id);
        const primary = use ?? inspect;
        const menu = (event: Parameters<typeof openMenu>[0]) => openMenu(event, buildFavoriteContextMenu({ onUse: primary, onRemoveFavorite: unpin }), ctx.theme);
        return <div key={pin.id} className={`sheet-pin${pin.kind === 'attack' ? ' attribute-pin' : ''}`} data-pin-id={pin.id} onContextMenu={menu}>
          <div className="pin-document-image">
            <button type="button" className="tidy-table-row-use-button" disabled={!primary} aria-label={use ? 'Usar ' + pin.name : 'Ver ' + pin.name} onClick={primary}>
              {pin.image ? <img className="item-image" src={pin.image} alt="" /> : <GameIcon name={pin.icon} className="item-image" />}
              <span className="roll-prompt"><i className={use ? 'fas fa-dice-d20' : 'fas fa-book-open'} aria-hidden="true" /></span>
            </button>
          </div>
          <div className="pin-details">
            <div className="pin-name-container flexrow" title={pin.name}>
              <button type="button" className="button button-borderless font-label-medium pin-name truncate flex1" disabled={!inspect} onClick={inspect}>{pin.name}</button>
            </div>
            {pin.value !== undefined ? <div className="pin-counter"><span className="font-data-medium">{pin.value}</span></div> :
              pin.subtitle && <div className="pin-context"><span className="subtitle font-default-medium color-text-lighter truncate">{pin.subtitle}</span></div>}
          </div>
          {ctx.unlocked && <button type="button" className="button button-icon-only button-borderless" aria-label={'Opções de ' + pin.name} onClick={menu}><i className="fas fa-ellipsis-vertical" /></button>}
        </div>;
      })}
    </div>}
    {canEdit && panelActive && useLine && <div className="tidy5e-embedded-panel">
      <button type="button" className="button button-borderless button-icon-only" aria-label="Fechar uso de item" onClick={() => setUseId(null)}><i className="fas fa-times" /></button>
      {(useLine.charges != null || useLine.spells != null) && slots.itemChargesControl?.({ ctx, line: useLine })}
      {useLine.use != null && slots.itemUseForm?.({ ctx, line: useLine, onDone: () => setUseId(null) })}
    </div>}
    {inspectLine && slots.inventoryItemSheet?.({ ctx, line: inspectLine, onClose: () => setInspectId(null) })}
  </>;
}
