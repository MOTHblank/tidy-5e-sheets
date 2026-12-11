import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import type { TidyCharacterContext } from '../types';
import { liveSheetPins } from './SheetPins';
import { GameIcon } from './GameIcon';
import { FieldToggle } from './FieldToggle';
import { conditionPresentation, canChangeCondition } from '../features/condition-presentation';
import { SpellSlotTracker } from './SpellSlotTracker';
import { spellSlotPools, spellSlotIntent, type SpellSlotPool } from '../spell-slots';
import { CONDITION_LABEL, TABLE_CONDITIONS, nameOf } from '../labels';
import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildFavoriteContextMenu, buildItemContextMenu } from '../context-menu/builders';
import { characterSkillMenu } from '../context-menu/character-skill-menu';
import type { ContextMenuItem } from '../context-menu/FloatingContextMenu';
import { inventoryActivityRoute } from '../features/inventory-activity';
import { canEquip, favoriteCharges, favoriteWeaponAttack } from '../features/favorite-item-context';
import { InlineSpellCasting } from './InlineSpellCasting';
import { useTidySetting } from '../settings/store';
import { FavoriteAction } from './TidyItemTable';
import { spellDescription } from '../spellbook';
import { FAVORITE_SORT_MIME, favoriteDropPosition } from '../features/favorite-order';

interface FavoriteRow {
  id: string;
  type: string;
  name: string;
  icon: string;
  image?: string;
  subtitle?: string;
  use?: () => void;
  inspect?: () => void;
  primary?: ReactNode;
  secondary?: ReactNode;
  disabledEffect?: boolean;
  after?: ReactNode;
  menu?: ContextMenuItem[];
}

function FavoriteRollButton({ row }: { row: FavoriteRow }) {
  const action = row.use ?? row.inspect;
  const classes = 'button button-borderless favorite-button' + (row.type === 'effect' ? ' favorite-effect' : '');
  const contents = <>
    <span className={row.type === 'effect' ? 'effect-use-icon' : 'tidy-table-row-use-button item-use-button'}>
      {row.image ? <img src={row.image} alt="" className="item-image" /> : <GameIcon name={row.icon} className="item-image" />}
      {action && row.type !== 'effect' && <span className="roll-prompt"><i className={row.use ? 'fa fa-dice-d20' : 'fas fa-book-open'} aria-hidden="true" /></span>}
    </span>
    <span className="item-name-container">
      <span className="item-name stacked">
        <span className="title">{row.name}</span>
        <span className={`subtitle flexrow color-text-lighter font-default-small${row.subtitle ? '' : ' hidden'}`}>{row.subtitle}</span>
      </span>
    </span>
  </>;
  return action ? <button type="button" className={classes} onClick={action}
    aria-label={(row.use ? 'Usar ' : 'Ver ') + row.name} title={[row.name, row.subtitle].filter(Boolean).join(' · ')}>{contents}</button>
    : <div className={classes + ' view-only'} title={[row.name, row.subtitle].filter(Boolean).join(' · ')}>{contents}</div>;
}

function Modifier({ total }: { total: number }) {
  return <span className="modifier"><span className="sign font-label-medium color-text-lighter">{total < 0 ? '-' : '+'}</span>
    <span className="value font-data-medium color-text-default">{Math.abs(total)}</span></span>;
}

/** Native SidebarTabFavorites/FavoriteRollButton layout. Resolve persisted
 * identifiers against the current authorized sheet, never cached rules data. */
export function CharacterFavorites({ ctx, visible }: { ctx: TidyCharacterContext; visible: boolean }) {
  const { sheet, sheetView, character, canEdit, slots, actions } = ctx;
  const { openMenu, closeMenu } = useTidyContextMenu();
  const [menusEnabled] = useTidySetting('useContextMenu');
  useEffect(() => {
    if (!visible) return;
    return closeMenu;
  }, [visible, closeMenu]);
  const [opened, setOpened] = useState<string | null>(null);
  const [inspecting, setInspecting] = useState<string | null>(null);
  const [busy, setBusy] = useState<ReadonlySet<string>>(new Set());
  const pending = useRef(new Set<string>());
  const dragging = useRef<string | null>(null);
  useEffect(() => { if (!visible) dragging.current = null; return () => { dragging.current = null; }; }, [visible]);
  // Close host forms and portals when the sidebar or its tab is hidden.
  if (!visible && (opened !== null || inspecting !== null)) {
    setOpened(null);
    setInspecting(null);
  }
  const toggleOpen = (id: string) => setOpened(previous => previous === id ? null : id);
  const changeSlot = async (pool: SpellSlotPool, change: 'spend' | 'restore') => {
    const intent = spellSlotIntent(character.id, pool, change, canEdit);
    if (!visible || !intent || pending.current.has(pool.key)) return;
    pending.current.add(pool.key);
    setBusy(previous => new Set([...previous, pool.key]));
    try {
      const error = await ctx.adapter.dispatch(intent);
      if (error) ctx.setErrorBanner(error);
    } catch (error) {
      ctx.setErrorBanner(error instanceof Error ? error.message : String(error));
    } finally {
      pending.current.delete(pool.key);
      setBusy(previous => { const next = new Set(previous); next.delete(pool.key); return next; });
    }
  };
  const rows = new Map<string, FavoriteRow>();
  for (const pin of liveSheetPins(ctx, 'actions', '')) {
    const id = pin.id.slice(pin.kind.length + 1);
    const row: FavoriteRow = { id: pin.id, type: pin.kind, name: pin.name, icon: pin.icon, subtitle: pin.subtitle, image: pin.image };
    if (pin.kind === 'attack') {
      const attack = sheet.attacks.find(entry => entry.instanceId === id);
      if (!attack) continue;
      row.type = 'activity';
      row.subtitle = 'Ataque';
      row.use = canEdit && ctx.roller ? () => ctx.roller?.attack(attack) : undefined;
      row.inspect = () => ctx.setDetail({ title: attack.name, stat: attack.attack, signedTotal: true });
      row.primary = <Modifier total={attack.attack.total} />;
      row.secondary = <span className="range">{attack.range ? attack.range.normal + '/' + attack.range.long : attack.reach}<span className="units">ft</span></span>;
    } else if (pin.kind === 'item') {
      const line = sheet.inventory.find(entry => entry.instanceId === id);
      if (!line) continue;
      row.type = line.kind === 'armor' ? 'equipment' : line.kind ?? 'generic';
      const charge = favoriteCharges(line.charges);
      const attack = favoriteWeaponAttack(line, sheet.attacks);
      row.primary = charge ? <span className="inline-uses"><span className="uses-value font-label-medium color-text-default">{charge.available}</span><span className="separator">/</span><span className="uses-max font-default-medium color-text-default">{charge.max}</span></span>
        : attack ? <Modifier total={attack.attack.total} />
        : <><span className="sign font-default-medium color-text-lightest">×</span><span className="value font-data-medium">{line.quantity}</span></>;
      if (attack) row.secondary = <span className="range">{attack.range ? attack.range.normal + '/' + attack.range.long : attack.reach}<span className="units">ft</span></span>;
      row.inspect = slots.inventoryItemSheet ? () => setInspecting(id) : undefined;
      const use = canEdit && line.use != null && slots.itemUseForm;
      const charges = canEdit && (line.charges != null || line.spells != null) && slots.itemChargesControl;
      const route = inventoryActivityRoute(line, { canEdit: canEdit && visible, useForm: !!slots.itemUseForm, chargesForm: !!slots.itemChargesControl, itemSheet: !!slots.inventoryItemSheet });
      row.use = route === 'scroll' ? () => { void actions.readItem(id); } : route === 'sheet' ? row.inspect :
        route === 'inline' ? () => toggleOpen(pin.id) : canEdit && attack && ctx.roller ? () => ctx.roller?.attack(attack) : undefined;
      row.menu = buildItemContextMenu({ canEdit: canEdit && visible, equipped: line.equipped, attuned: line.attuned,
        requiresAttunement: line.requiresAttunement, isFavorite: true,
        onUse: row.use, onInspect: row.inspect,
        onToggleEquip: canEquip(line) ? () => { if (canEdit && visible) void actions.toggleEquip(id, !line.equipped); } : undefined,
        onToggleAttune: line.requiresAttunement ? () => { if (canEdit && visible) void actions.toggleAttune(id, !line.attuned); } : undefined,
        onToggleFavorite: () => ctx.toggleFavorite(pin.id),
      });
      if (visible && opened === pin.id && (use || charges)) row.after = <div className="tidy5e-embedded-panel">
        <button type="button" className="button button-borderless button-icon-only" aria-label="Fechar uso de item" onClick={() => setOpened(null)}><i className="fas fa-times" /></button>
        {charges && slots.itemChargesControl?.({ ctx, line })}
        {use && slots.itemUseForm?.({ ctx, line, onDone: () => setOpened(null) })}
      </div>;
    } else if (pin.kind === 'feature') {
      const feature = sheet.features.find(entry => 'feature:' + entry.source.id + ':' + entry.feature.id === pin.id);
      if (!feature) continue;
      row.inspect = () => ctx.setDetail({ title: feature.feature.name, text: feature.feature.description });
    } else {
      const castable = sheet.spellcasting.castable?.some(spell => spell.spellId === id);
      const canCast = canEdit && castable && sheet.spellcasting.canCast !== false && !!slots.castSpellForm;
      row.use = canCast ? () => toggleOpen(pin.id) : undefined;
      row.inspect = () => ctx.setDetail({ title: pin.name, text: spellDescription(sheetView.details, id) ?? 'Descrição não disponibilizada pelo Host.' });
      if (visible && opened === pin.id && canCast) row.after = <InlineSpellCasting spellName={pin.name} onClose={() => setOpened(null)}>
        {slots.castSpellForm?.({ ctx, spellId: id })}
      </InlineSpellCasting>;
    }
    rows.set(row.id, row);
  }
  for (const skill of ctx.skills) {
    const id = 'skill:' + skill.key;
    const inspect = () => ctx.setDetail({ title: skill.label, stat: skill.stat, signedTotal: true });
    rows.set(id, { id, type: 'skill', name: skill.label, icon: 'feature', subtitle: skill.abilityAbbr,
      use: canEdit ? () => actions.rollSkill(skill.key) : undefined,
      inspect,
      menu: characterSkillMenu({ skill: skill.key, label: skill.label, canRoll: canEdit && visible,
        roll: actions.rollSkill, rollWithMode: ctx.roller?.rollWithMode, inspect, isFavorite: true,
        toggleFavorite: () => ctx.toggleFavorite(id) }),
      primary: <Modifier total={skill.stat.total} />, secondary: <span className="passive">({skill.passive})</span> });
  }
  for (const tool of sheet.proficiencies.tools) {
    const id = 'tool:' + tool.id;
    rows.set(id, { id, type: 'tool', name: nameOf(tool.id, sheetView.names), icon: 'tool',
      subtitle: tool.level === 'expertise' ? 'Especialização' : 'Proficiente' });
  }
  for (const condition of TABLE_CONDITIONS) {
    const id = 'condition:' + condition;
    const state = conditionPresentation(condition, character.conditions, sheet.defenses.conditionImmunities, ctx.view.state.tokens);
    const active = state.active;
    const canToggle = canChangeCondition(state, { canEdit: canEdit && visible, isGm: ctx.isGm }, active ? 'remove' : 'add');
    rows.set(id, { id, type: 'effect', name: CONDITION_LABEL[condition], icon: condition,
      subtitle: ['Condição', state.subtitle].filter(Boolean).join(' · '), disabledEffect: !active,
      primary: <FieldToggle checked={active} disabled={!canToggle} label={CONDITION_LABEL[condition]}
        onChange={() => { if (canToggle) void actions.toggleCondition(condition, active); }} /> });
  }
  // Resolve favorites against the current host projection, not stored effect data.
  const effectEntries = slots.actorEffectFavorites?.({ ctx }) ?? [];
  for (const effect of effectEntries) {
    if (!effect.id || effectEntries.filter(row => row.id === effect.id).length !== 1) continue;
    const id = 'effect:' + effect.id;
    const subtitle = [effect.source, effect.duration].filter(Boolean).join(' · ');
    rows.set(id, { id, type: 'effect', name: effect.name, icon: 'spell',
      subtitle, inspect: () => ctx.setDetail({ title: effect.name, text: [subtitle, effect.description].filter(Boolean).join('\n') || 'Efeito ativo gerenciado pelo Host.' }) });
  }
  for (const pool of spellSlotPools(sheet.spellcasting, character.spellSlotsSpent)) {
    const id = 'slot:' + pool.key;
    rows.set(id, { id, type: 'slot', name: pool.slot === 'pact' ? 'Magia de Pacto' : pool.level + 'º círculo',
      icon: 'spell', subtitle: pool.slot === 'pact' ? pool.level + 'º círculo' : 'Espaços compartilhados',
      primary: <SpellSlotTracker pool={pool} canEdit={canEdit && visible} busy={busy.has(pool.key)}
        onChange={change => { void changeSlot(pool, change); }} /> });
  }
  const favorites = [...ctx.favorites].flatMap(id => { const row = rows.get(id); return row ? [row] : []; });
  const canSort = visible && !!ctx.moveFavorite && favorites.length > 1;
  const latestMenu=useRef({ctx,visible,menusEnabled,rows,favorites});
  latestMenu.current={ctx,visible,menusEnabled,rows,favorites};
  const commands=(row:FavoriteRow,context:TidyCharacterContext)=>row.menu ?? buildFavoriteContextMenu({onUse:row.use,onInspect:row.inspect,onRemoveFavorite:()=>context.toggleFavorite(row.id)});
  const invoke=(id:string,expected:ContextMenuItem)=>{
    const now=latestMenu.current;
    const row=now.rows.get(id);
    if(!now.visible||!now.menusEnabled||!row||!now.ctx.favorites.has(id))return;
    const action=commands(row,now.ctx).find(command=>command.id===expected.id && command.label===expected.label && command.visible!==false && !command.disabled);
    action?.onSelect();
  };
  const move = (id: string, targetId: string, position: 'before' | 'after') => {
    const now=latestMenu.current;
    if (!now.visible || !now.rows.has(id) || !now.rows.has(targetId) || !now.ctx.favorites.has(id) || !now.ctx.favorites.has(targetId)) return;
    now.ctx.moveFavorite?.(id, targetId, position);
  };
  const inspectLine = visible && inspecting !== null && ctx.favorites.has('item:' + inspecting)
    ? sheet.inventory.find(line => line.instanceId === inspecting) : undefined;
  return <>
    <div className="favorites list">
      {favorites.length === 0 && <div className="empty-state-container empty-state-description">Fixe itens, ataques, magias, perícias, ferramentas, condições, efeitos ou espaços de magia nos favoritos.</div>}
      {favorites.map((row, index) => {
        const previous = favorites[index - 1];
        const next = favorites[index + 1];
        const orderMenu: ContextMenuItem[] = canSort ? [
          ...(previous ? [{ id: 'favorite-up', label: 'Mover para cima', icon: 'fas fa-arrow-up', group: 'organize', onSelect: () => move(row.id, previous.id, 'before') }] : []),
          ...(next ? [{ id: 'favorite-down', label: 'Mover para baixo', icon: 'fas fa-arrow-down', group: 'organize', onSelect: () => move(row.id, next.id, 'after') }] : []),
        ] : [];
        const menu = (event: Parameters<typeof openMenu>[0]) => {
          if (!visible || !menusEnabled) return;
          openMenu(event,[...commands(row,ctx).map(action=>({...action,onSelect:()=>invoke(row.id,action)})),...orderMenu],ctx.theme);
        };
        return <Fragment key={row.id}>
          <div className={`list-entry favorite${row.disabledEffect ? ' effect-disabled' : ''}`}
            data-favorite-id={row.id} data-favorite-type={row.type} data-tidy-sheet-part="favorite-entry"
            draggable={canSort} data-tidy-draggable={canSort ? '' : undefined}
            tabIndex={canSort ? 0 : undefined} aria-label={canSort ? row.name + ' — Alt+seta para reordenar' : undefined}
            aria-keyshortcuts={canSort ? 'Alt+ArrowUp Alt+ArrowDown' : undefined}
            onKeyDown={event => {
              if (menusEnabled && (event.key==='ContextMenu'||(event.shiftKey&&event.key==='F10')) && event.target instanceof HTMLElement) {
                const rect=event.target.getBoundingClientRect();menu({clientX:rect.left,clientY:rect.bottom,preventDefault:()=>event.preventDefault(),stopPropagation:()=>event.stopPropagation()});return;
              }
              if (!canSort || event.target !== event.currentTarget || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              if (event.key === 'ArrowUp' && previous) { event.preventDefault(); event.stopPropagation(); move(row.id, previous.id, 'before'); }
              if (event.key === 'ArrowDown' && next) { event.preventDefault(); event.stopPropagation(); move(row.id, next.id, 'after'); }
            }}
            onDragStart={event => {
              if (!canSort) { event.preventDefault(); return; }
              dragging.current = row.id;
              event.stopPropagation();
              event.dataTransfer.effectAllowed = 'move';
              event.dataTransfer.setData(FAVORITE_SORT_MIME, row.id);
            }}
            onDragEnd={() => { dragging.current = null; }}
            onDragOver={event => {
              if (!canSort || !dragging.current || dragging.current === row.id || !Array.from(event.dataTransfer.types).includes(FAVORITE_SORT_MIME)) return;
              event.preventDefault(); event.stopPropagation(); event.dataTransfer.dropEffect = 'move';
            }}
            onDrop={event => {
              if (!canSort || !dragging.current || !Array.from(event.dataTransfer.types).includes(FAVORITE_SORT_MIME)) return;
              const source = event.dataTransfer.getData(FAVORITE_SORT_MIME);
              if (source !== dragging.current) return;
              event.preventDefault(); event.stopPropagation(); dragging.current = null;
              const rect = event.currentTarget.getBoundingClientRect();
              move(source, row.id, favoriteDropPosition(event.clientY, rect.top, rect.height));
            }}
            onContextMenu={menu}>
            <FavoriteRollButton row={row} />
            {(row.primary || row.secondary) && <div className="favorite-context stacked">
              {row.primary && <span className="primary">{row.primary}</span>}
              {row.secondary && <span className="secondary font-default-medium">{row.secondary}</span>}
            </div>}
            {menusEnabled ? <button type="button" className="button button-borderless button-icon-only" title="Opções" aria-haspopup="menu" aria-label={'Opções de ' + row.name}
              onClick={menu}><i className="fas fa-ellipsis-vertical" aria-hidden="true" /></button> : <FavoriteAction active toggle={() => ctx.toggleFavorite(row.id)} /> }
          </div>
          {row.after}
        </Fragment>;
      })}
    </div>
    {favorites.length > 0 && canSort && <div className="empty-state-container empty-state-description">Arraste os favoritos para reordenar ou use Alt + ↑/↓.</div>}
    {inspectLine && slots.inventoryItemSheet?.({ ctx, line: inspectLine, onClose: () => setInspecting(null) })}
  </>;
}
