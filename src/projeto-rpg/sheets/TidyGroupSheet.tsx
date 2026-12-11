import { type CSSProperties, type ReactNode, useRef, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildGroupMemberContextMenu } from '../context-menu/builders';
import type { TidyGroupMember, TidyGroupSheetData } from '../host-api';
import { useResizeWidth } from '../components/QuadronePrimitives';
import { visibleItemColumns, type ItemColumn } from '../components/TidyItemTable';
import { groupMemberKind, groupMemberSections, groupMemberColumns, groupMemberActionKeys, groupMemberActionWidth } from './group-member-layout';
import { useTidyTheme } from '../theme/engine';
import { GroupMemberHpTooltip } from '../tooltips/QuadroneTooltips';
import { TidyTooltip } from '../tooltips/TooltipPortal';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { SecondaryActorPortrait } from './SecondaryActorPortrait';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { TidyTabs } from '../components/TidyTabs';
import { useActorTabs } from '../components/useActorTabs';
import { TidyPersistentTab, tabPanelAttributes } from '../components/TidyPersistentTab';
import { useTidySettings, useTidySettingsStore } from '../settings/store';
import { RowActionsColumn } from '../components/RowActionsColumn';
import { GroupStatisticsSidebar } from './GroupStatisticsSidebar';

export interface TidyGroupSheetProps {
  group: TidyGroupSheetData;
  isGm?: boolean;
  onOpenMember?: (memberId: string) => void;
  onRemoveMember?: (memberId: string) => void;
  onGroupRest?: (kind: 'short' | 'long') => Promise<string | null>;
  restDisabled?: boolean;
  supportsBastions?: boolean;
  memberPanel?: ReactNode;
  inventoryPanel?: ReactNode;
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}


/**
 * React port of `Tidy5eGroupSheetQuadrone` (`GroupSheet.svelte`).
 * Supports party-wide Short/Long Rest via `api.adapter.startGroupRest(...)`.
 */
export function TidyGroupSheet(props: TidyGroupSheetProps) {
  const { scope } = useTidySettingsStore();
  const key = JSON.stringify([scope?.campaignId, scope?.playerId, props.group.id, props.isGm ?? false]);
  return <TidyContextMenuProvider key={key}><GroupSheetInstance {...props} /></TidyContextMenuProvider>;
}

function GroupSheetInstance({
  group,
  isGm = false,
  onOpenMember,
  onRemoveMember,
  onGroupRest,
  restDisabled = false,
  supportsBastions = true,
  memberPanel,
  inventoryPanel,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyGroupSheetProps) {
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [restPending, setRestPending] = useState(false);
  const [emphasizedMemberId, setEmphasizedMemberId] = useState<string>();
  const restLock = useRef(false);
  useTidyTheme({ id: group.id, documentName: 'Actor', type: 'group' });

  const characterIds = group.members.filter((m) => groupMemberKind(m) === 'character').map((m) => m.id);
  const sheetCtx = { sheetKind: 'group' as const, group, isGm };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredGroupTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const tabSelection = useActorTabs([
    { id: 'members', title: `Membros (${group.members.length})`, iconClass: 'fas fa-users' },
    { id: 'inventory', title: 'Inventário', iconClass: 'fas fa-box-open' },
    { id: 'bastions', title: 'Bastiões', iconClass: 'fas fa-chess-rook', available: supportsBastions },
    { id: 'description', title: 'Descrição', iconClass: 'fas fa-book-open' },
  ], customTabs, 'members', { documentName: 'Actor', type: 'group', id: group.id });

  const triggerPartyRest = async (kind: 'short' | 'long'): Promise<void> => {
    if (!isGm || characterIds.length === 0 || restDisabled || restLock.current) return;
    if (!window.confirm(kind === 'short' ? 'Iniciar descanso curto do grupo?' : 'Iniciar descanso longo do grupo?')) return;
    restLock.current = true;
    setRestPending(true);
    setErrorBanner(null);
    try {
      setErrorBanner(await (onGroupRest ? onGroupRest(kind) : api.adapter.startGroupRest(characterIds, kind)));
    } catch (error) {
      setErrorBanner(error instanceof Error ? error.message : String(error));
    } finally { restLock.current = false; setRestPending(false); }
  };

  return (
    <SheetWindow
      floating={floating}
      sheetClass="actor group"
      sheetId={group.id}
      title={group.name}
      subtitle={`${group.members.length} membro${group.members.length === 1 ? '' : 's'}`}
      iconClass="fas fa-users"
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      errorBanner={errorBanner}
      onDismissError={() => {
        setErrorBanner(null);
      }}
      onClose={onClose}
    >
      <header className="sheet-header flexcol theme-dark">
        <div className="sheet-header-content flexrow" style={{ padding: '0.5rem 1rem', gap: '0.75rem' }}>
          <div className="actor-details-container flexcol flex1">
            <div className="actor-details-name-row">
              <h1 className="actor-name flex1">
                <span>{group.name}</span>
              </h1>
              {isGm && characterIds.length > 0 && (
                <div className="sheet-header-actions flexrow">
                  <button
                    type="button"
                    className="button button-icon-only button-gold"
                    title="Descanso curto para todo o grupo"
                    aria-label="Descanso curto do grupo"
                    disabled={restDisabled || restPending}
                    onClick={() => {
                      void triggerPartyRest('short');
                    }}
                  >
                    <i className="fas fa-utensils" />
                  </button>
                  <button
                    type="button"
                    className="button button-icon-only button-gold"
                    title="Descanso longo para todo o grupo"
                    aria-label="Descanso longo do grupo"
                    disabled={restDisabled || restPending}
                    onClick={() => {
                      void triggerPartyRest('long');
                    }}
                  >
                    <i className="fas fa-campground" />
                  </button>
                </div>
              )}
            </div>
            <div className="actor-subtitle flexrow" style={{ gap: '0.5rem' }}>
              <span className="font-label-medium color-text-gold">Grupo / Equipe</span>
              {group.travelPace && (
                <>
                  <div className="divider-dot" />
                  <span className="font-default-small color-text-lighter">
                    Ritmo: {group.travelPace}
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="actor-vitals-container secondary-actor-portrait">
            <SecondaryActorPortrait image={group.image} name={group.name} icon="fas fa-users" />
          </div>
        </div>

        <div className="tabs-row">
          <TidyTabs tabs={tabSelection.tabs} selectedTabId={tabSelection.selectedTabId}
              extraTabs={tabSelection.extraTabs} onTabSelected={tabSelection.selectTab}
              onExtraTab={tabSelection.onExtraTab} cssClass="actor-tabs"
              label="Seções do grupo" tabContext={sheetCtx} />
        </div>
      </header>

      <div className="sheet-body">
        <div className="main-content">
          <div className={tabSelection.contentsClass} style={tabSelection.contentsStyle}>
            <TidyPersistentTab active={tabSelection.isTabActive('members')} available={tabSelection.isTabAvailable('members')}>
              <div {...tabPanelAttributes('members', tabSelection.isTabActive('members'), 'tidy-tab members')}>
                <GroupStatisticsSidebar members={group.members} emphasizedId={tabSelection.isTabActive('members') ? emphasizedMemberId : undefined} theme={theme} />
                <div className="tab-right-column">
                  <GroupMemberTables members={group.members} theme={theme} isGm={isGm}
                    onOpenMember={onOpenMember} onRemoveMember={onRemoveMember} onEmphasize={setEmphasizedMemberId} />
                  <div className="tab-content">
                    {memberPanel && <div className="tidy5e-embedded-panel">{memberPanel}</div>}
                  </div>
                </div>
              </div>
            </TidyPersistentTab>

            <TidyPersistentTab active={tabSelection.isTabActive('inventory')} available={tabSelection.isTabAvailable('inventory')}>
              <div {...tabPanelAttributes('inventory', tabSelection.isTabActive('inventory'), 'tidy-tab inventory')}>
                <div className="tab-content">
                  <section className="tidy-table">
                    <header className="tidy-table-header-row theme-dark">
                      <div className="tidy-table-header-cell header-label-cell primary">
                        <h3>Inventário Compartilhado</h3>
                        <span className="table-header-count">{group.inventory.length}</span>
                      </div>
                    </header>
                    <div className="item-table-body">
                      {group.inventory.length === 0 ? (
                        <div className="empty-state-container" style={{ padding: '1rem' }}>
                          <span className="color-text-lighter">Nenhum item no estoque do grupo.</span>
                        </div>
                      ) : (
                        group.inventory.map((item) => (
                          <div key={item.id} className={`tidy-table-row secondary-inventory-row${item.equipped ? ' equipped' : ''}`}>
                            <span className="tidy-table-cell primary item-label font-label-medium"><span className="cell-name">{item.name}</span></span>
                            <span className="tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter">×{item.quantity}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                  {inventoryPanel && <div className="tidy5e-embedded-panel">{inventoryPanel}</div>}
                </div>
                <div className="sheet-footer flexrow inventory-footer footer-pinned" style={{ padding: '0.4rem 1rem', gap: '0.75rem' }}>
                  <span className="font-label-medium color-text-gold">Tesouro:</span>
                  <span className="font-data-small">{group.currency.pp} PL</span>
                  <span className="font-data-small">{group.currency.gp} PO</span>
                  <span className="font-data-small">{group.currency.ep} PE</span>
                  <span className="font-data-small">{group.currency.sp} PP</span>
                  <span className="font-data-small">{group.currency.cp} PC</span>
                </div>
              </div>
            </TidyPersistentTab>

            <TidyPersistentTab active={tabSelection.isTabActive('bastions')} available={tabSelection.isTabAvailable('bastions')}>
              <div {...tabPanelAttributes('bastions', tabSelection.isTabActive('bastions'), 'tidy-tab bastions')}>
                <div className="tab-content">
                  {!group.bastions || group.bastions.length === 0 ? (
                    <p className="color-text-lighter font-default-medium">
                      Nenhum bastião registrado para este grupo.
                    </p>
                  ) : (
                    <section className="tidy-table">
                      <header className="tidy-table-header-row theme-dark">
                        <div className="tidy-table-header-cell header-label-cell primary">
                          <h3>Bastiões</h3>
                        </div>
                      </header>
                      <div className="item-table-body">
                        {group.bastions.map((b) => (
                          <div key={b.id} className="tidy-table-row flexcol" style={{ padding: '0.45rem 0.65rem' }}>
                            <div className="flexrow" style={{ justifyContent: 'space-between' }}>
                              {onOpenMember && b.ownerId ? <button type="button" className="unbutton font-label-medium" onClick={() => onOpenMember(b.ownerId!)}>{b.name}</button> : <strong className="font-label-medium">{b.name}</strong>}
                              {b.ownerName && (
                                <span className="font-default-small color-text-lighter">{b.ownerName}</span>
                              )}
                            </div>
                            {b.summary && (
                              <span className="font-default-small color-text-lighter">{b.summary}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </TidyPersistentTab>

            <TidyPersistentTab active={tabSelection.isTabActive('description')} available={tabSelection.isTabAvailable('description')}>
              <div {...tabPanelAttributes('description', tabSelection.isTabActive('description'), 'tidy-tab description')}>
                <div className="tab-content">
                  <p className="font-default-longform color-text-default" style={{ whiteSpace: 'pre-wrap' }}>
                    {group.description && group.description.trim() !== ''
                      ? group.description
                      : 'Sem descrição do grupo.'}
                  </p>
                </div>
              </div>
            </TidyPersistentTab>

            {tabSelection.customTabs.map(tab => (


              <TidyPersistentTab key={tab.id} active={tabSelection.isTabActive(tab.id)}>


                <div {...tabPanelAttributes(tab.id, tabSelection.isTabActive(tab.id))} aria-label={tab.title}>


                  <div className="tab-content">


                    <SafeExtension id={tab.id} render={tab.render} context={sheetCtx} />


                  </div>


                </div>


              </TidyPersistentTab>


            ))}
          </div>
        </div>
      </div>
    </SheetWindow>
  );
}

function GroupMemberTables({ members, theme, isGm, onOpenMember, onRemoveMember, onEmphasize }: {
  members: readonly TidyGroupMember[];
  theme: TidyTheme;
  isGm: boolean;
  onOpenMember?: (id: string) => void;
  onRemoveMember?: (id: string) => void;
  onEmphasize: (id: string | undefined) => void;
}) {
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set());
  const { openMenu } = useTidyContextMenu();
  const { useContextMenu: menuEnabled } = useTidySettings();
  const actionOptions = { isGm, canRemove: !!onRemoveMember, canOpen: !!onOpenMember, menuEnabled };
  const sections = groupMemberSections(members, search);
  const ref = useRef<HTMLDivElement>(null);
  const width = useResizeWidth(ref);
  const rootFont = typeof document === 'undefined' ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const searching = search.trim() !== '';
  const allCollapsed = sections.length > 0 && sections.every(section => collapsed.has(section.key));
  const toggle = (key: string) => {
    onEmphasize(undefined);
    setCollapsed(previous => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };
  return <>
    <section className="action-bar" data-tidy-sheet-part="action-bar">
      <button type="button" className={`button button-secondary button-icon-only expand-button button-toggle ${allCollapsed ? 'collapsed' : 'expanded'}`}
        aria-label={allCollapsed ? 'Expandir todas as seções' : 'Recolher todas as seções'} disabled={searching || sections.length === 0}
        onClick={() => { onEmphasize(undefined); setCollapsed(allCollapsed ? new Set() : new Set(sections.map(section => section.key))); }}>
        <i className="expand-button-indicator fas fa-angles-down fa-fw" aria-hidden="true" />
      </button>
      <search className="clearable-input">
        <span className="icon-and-input"><i className="fa-fw fa-solid fa-magnifying-glass" aria-hidden="true" />
          <input type="text" aria-label="Buscar membros" placeholder="Buscar membros…" value={search} onChange={e => { onEmphasize(undefined); setSearch(e.target.value); }} />
        </span>
        {search && <button type="button" className="unbutton clear-input" aria-label="Limpar busca" onClick={() => { onEmphasize(undefined); setSearch(''); }}><i className="fas fa-xmark fa-fw" aria-hidden="true" /></button>}
      </search>
    </section>
    <div className="tab-content" ref={ref}>
      {sections.map(section => {
        const sectionMembers = members.filter(m => groupMemberKind(m) === section.key);
        const actionWidth = groupMemberActionWidth(sectionMembers, actionOptions);
        const columns = visibleItemColumns(groupMemberColumns(section.key, sectionMembers), width, rootFont, actionWidth);
        const actionStyle = { '--tidy-table-column-width': `${actionWidth}rem` } as CSSProperties;
        const open = searching || !collapsed.has(section.key);
        return <section key={section.key} className="tidy-table" data-tidy-section-key={section.key}>
          <header className="tidy-table-header-row toggleable theme-dark">
            <div className="tidy-table-header-cell header-label-cell primary">
              <button type="button" className={`button button-borderless button-icon-only expand-button${open ? ' expanded' : ''}`}
                aria-label={open ? 'Recolher seção' : 'Expandir seção'} aria-expanded={open} disabled={searching} onClick={() => toggle(section.key)}>
                <i className="fas fa-angle-right" aria-hidden="true" />
              </button>
              <h3>{section.label}<span className="table-header-count">{section.members.length}</span></h3>
            </div>
            {columns.map(column => <div key={column.key} className="tidy-table-header-cell" data-tidy-column-key={column.key} style={memberColumnWidth(column)}>
              {column.key === 'hp' ? <TidyTooltip theme={theme} content={<GroupMemberHpTooltip
                members={section.members.filter(m => m.canObserve !== false && m.hpKnown !== false).map(m => ({ id: m.id, name: m.name, ...m.hp }))} />}>
                <span>{column.label}</span></TidyTooltip> : column.label}
            </div>)}
            {actionWidth > 0 && <div className="tidy-table-header-cell header-cell-actions" data-tidy-column-key="row-actions" style={actionStyle} />}
          </header>
          {open && <div className="item-table-body">
            {section.members.map(m => {
              const menu = buildGroupMemberContextMenu({
                canEdit: isGm && m.canObserve !== false,
                onOpenSheet: onOpenMember ? () => onOpenMember(m.id) : undefined,
                onRemoveMember: onRemoveMember ? () => onRemoveMember(m.id) : undefined,
              });
              const actionKeys = groupMemberActionKeys(m, actionOptions);
              return <div key={m.id} className="tidy-table-row group-member" data-member-id={m.id}
                data-context-menu="group-member" onContextMenu={e => openMenu(e, menu, theme)}
                onMouseEnter={() => onEmphasize(m.id)}
                onMouseLeave={e => { if (!e.currentTarget.contains(document.activeElement)) onEmphasize(undefined); }}
                onFocus={() => onEmphasize(m.id)}
                onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) onEmphasize(undefined); }}>
              <div className="tidy-table-cell actor-image-container">
                {onOpenMember ? <button type="button" className="unbutton" aria-label={`Abrir ficha: ${m.name}`} onClick={() => onOpenMember(m.id)}>
                  <SecondaryActorPortrait image={m.image} name={m.name} icon="fas fa-user" />
                </button> : <SecondaryActorPortrait image={m.image} name={m.name} icon="fas fa-user" />}
              </div>
              <div className="tidy-table-cell text-cell primary item-label flexcol">
                <div className="actor-name">
                  <h4 className="font-label-medium">
                    {onOpenMember ? <button type="button" className="unbutton" onClick={() => onOpenMember(m.id)}>{m.name}</button> : m.name}
                  </h4>
                  {m.canObserve !== false && m.subtitle && <span className="font-label-medium color-text-gold-emphasis">{m.subtitle}</span>}
                </div>
              </div>
              {m.canObserve !== false && columns.map(column => <div key={column.key} className="tidy-table-cell" data-tidy-column-key={column.key} style={memberColumnWidth(column)}>
                <GroupMemberCell member={m} column={column.key} />
              </div>)}
              {m.canObserve !== false && actionWidth > 0 && <div className="tidy-table-cell tidy-table-actions" data-tidy-column-key="row-actions" style={actionStyle}>
                <RowActionsColumn keys={actionKeys} renderers={{
                  remove: () => <button type="button" className="button button-borderless button-icon-only" title="Remover do grupo"
                    aria-label={`Remover ${m.name} do grupo`} onClick={() => { if (window.confirm(`Remover ${m.name} do grupo?`)) onRemoveMember?.(m.id); }}>
                    <i className="fa-solid fa-trash fa-fw" aria-hidden="true" />
                  </button>,
                  menu: () => <button type="button" className="button button-borderless button-icon-only" aria-haspopup="menu"
                    aria-label={`Ações de ${m.name}`} title="Ações" onClick={e => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      openMenu({ clientX: rect.left, clientY: rect.bottom, preventDefault: () => e.preventDefault(), stopPropagation: () => e.stopPropagation() }, menu, theme);
                    }}><i className="fa-solid fa-ellipsis-vertical fa-fw" aria-hidden="true" /></button>,
                }} />
              </div>}
            </div>;
            })}
          </div>}
        </section>;
      })}
      {sections.length === 0 && <div className="empty-state-container empty-state-description">
        {members.length ? 'Nenhum membro encontrado.' : 'Nenhum membro no grupo.'}
      </div>}
    </div>
  </>;
}

function memberColumnWidth(column: ItemColumn): CSSProperties {
  return { '--tidy-table-column-width': `${column.widthRems}rem` } as CSSProperties;
}

function GroupMemberCell({ member: m, column }: { member: TidyGroupMember; column: string }) {
  const percent = (value: number, max: number) => max > 0 ? Math.max(0, Math.min(100, Math.round(value / max * 100))) : 0;
  const meterStyle = (pct: number) => ({ '--bar-percentage': `${Math.max(0, Math.min(100, pct))}%` } as CSSProperties);
  const unknown = <span className="color-text-disabled">—</span>;
  switch (column) {
    case 'hp': {
      if (m.hpKnown === false) return unknown;
      const pct = percent(m.hp.value, m.hp.max);
      return <div className="hit-points-container" role="meter" aria-label="Pontos de vida" aria-valuemin={0} aria-valuemax={m.hp.max} aria-valuenow={m.hp.value}>
                                    <div className={`meter meter-small progress hit-points${pct === 0 ? ' empty' : ''}`}
                                      style={{ '--bar-percentage': `${pct}%`, ...(m.hp.temp && m.hp.max > 0 ? {
                                        '--bar-adjusted': `${Math.min(100 - pct, m.hp.temp / m.hp.max * 100)}%`,
                                        '--bar-adjusted-background': 'var(--t5e-color-hp-temp)',
                                        '--bar-adjusted-content': "''",
                                      } : {}) } as CSSProperties} />
                                    <div className="flexrow hit-points font-data-small">
                                      <span className="value">{m.hp.value}</span><span className="separator">/</span><span className="max">{m.hp.max}</span>
                                      {m.hp.temp ? <span className="color-text-gold">+{m.hp.temp}</span> : null}
                                    </div>
                                  </div>;
    }
    case 'hd': return m.hitDice ? <>
      <div className="meter meter-small progress hit-die" style={meterStyle(percent(m.hitDice.value, m.hitDice.max))} />
      <div className="flexrow hit-die"><span className="font-label-medium color-text-default">{m.hitDice.value}</span><span className="separator">/</span><span>{m.hitDice.max}</span></div>
    </> : unknown;
    case 'ac': return m.ac === undefined ? unknown : <span className="value font-label-medium">{m.ac}</span>;
    case 'speed': return m.speed === undefined ? unknown : <span className="font-label-medium color-text-default walk-speed"><span className="value">{m.speed.value}</span>{m.speed.units && <span className="units font-default-medium color-text-lighter">{m.speed.units}</span>}</span>;
    case 'xp': return m.xp === undefined ? unknown : <>
      {groupMemberKind(m) === 'character' && m.xpPercent !== undefined && <div className="meter meter-small progress xp" style={meterStyle(m.xpPercent)} />}
      <span className="value font-label-medium">{m.xp.toLocaleString('pt-BR')}</span>
    </>;
    case 'inspiration': {
      if (m.inspiration === undefined) return unknown;
      const banked = typeof m.inspiration === 'object' ? m.inspiration : undefined;
      if (banked && banked.max <= 0) return unknown;
      const inspired = banked ? banked.value > 0 : m.inspiration === true;
      const variant = banked ? 'stacked' : 'single';
      const label = banked ? `Inspiração: ${banked.value}/${banked.max}` : inspired ? 'Com inspiração' : 'Sem inspiração';
      return <div className={`inspiration-badge theme-dark ${variant}`} data-tidy-sheet-part="inspiration-tracker-container" title={label}>
        <button type="button" className={`inspiration button button-borderless button-icon-only ${variant}${inspired ? ' inspired' : ''}`}
          data-tidy-sheet-part={banked ? 'banked-inspiration-value' : 'inspiration-tracker-toggle'} aria-label={label} disabled>
          {banked && <span className="inspiration-level theme-dark"><span className="level font-data-large color-text-inverse">{banked.value}</span></span>}
        </button>
      </div>;
    }
    case 'dt': return m.damageThreshold === undefined ? unknown : <span className="value font-data-large color-text-default">{m.damageThreshold}</span>;
    case 'crew': return m.crew ? <>
      <div className="meter meter-small progress capacity" style={meterStyle(percent(m.crew.value, m.crew.max))} />
      <div className="flexrow truncate crew-capacity" title={`${m.crew.value} / ${m.crew.max}`}>
        <span className="font-label-medium color-text-default">{m.crew.value}</span>
        <span className="font-body-medium color-text-lightest separator">/</span>
        <span className="font-default-medium color-text-default">{m.crew.max}</span>
      </div>
    </> : unknown;
    case 'passives': return <span className="font-default-small color-text-lighter">P:{m.passivePerception ?? '—'} · I:{m.passiveInvestigation ?? '—'} · N:{m.passiveInsight ?? '—'}</span>;
    default: return unknown;
  }
}
