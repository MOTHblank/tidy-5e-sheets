import { applyCustomSections } from '../features/custom-item-sections';
import { SectionAssignmentAction } from '../components/SectionAssignmentAction';
import { RowActionsColumn } from '../components/RowActionsColumn';
import { resolveRowActions, getRowActionWidthRems, SPELL_ROW_ACTIONS } from '../features/row-actions';
import { SheetPins } from '../components/SheetPins';
import { GameIcon } from '../components/GameIcon';
import { FavoriteAction, ItemsActionBar, TidyItemRow, TidyItemTable, matchesItem, useItemTableControls, type ItemTableControls, type ItemColumn } from '../components/TidyItemTable';
import { useState } from 'react';
import { ABILITY_LABEL, nameOf, signed } from '../labels';
import { spellbookSections, type SpellFilter, type SpellSort, type SpellbookSection } from '../spellbook';
import type { TidyCharacterContext } from '../types';
const SPELL_COLUMNS = [
  { key: 'components', label: 'Componentes', widthRems: 5.625, priority: 2 },
  { key: 'school', label: <i className="fas fa-cauldron" title="Escola" aria-label="Escola" />, widthRems: 2.5, priority: 4 },
  { key: 'castingTime', label: 'Tempo', widthRems: 4, priority: 5 },
  { key: 'target', label: 'Alvo', widthRems: 5, priority: 1 },
  { key: 'range', label: 'Alcance', widthRems: 5, priority: 3 },
  { key: 'roll', label: 'Rolagem', widthRems: 3.125, priority: 6 },
] as const satisfies readonly ItemColumn[];

const SCHOOL_ICONS = ['abjuration', 'conjuration', 'divination', 'enchantment', 'evocation', 'illusion', 'necromancy', 'transmutation'] as const;
type SchoolIcon = typeof SCHOOL_ICONS[number];
const SCHOOL_ALIASES: Readonly<Record<string, SchoolIcon>> = { abj: 'abjuration', con: 'conjuration', div: 'divination', enc: 'enchantment', evo: 'evocation', ill: 'illusion', nec: 'necromancy', trs: 'transmutation' };
function schoolIcon(value: string): SchoolIcon | undefined {
  const key = value.trim().toLowerCase();
  return SCHOOL_ICONS.find(school => school === key) ?? (Object.hasOwn(SCHOOL_ALIASES, key) ? SCHOOL_ALIASES[key] : undefined);
}

function SpellCellValue({ column, value, concentration, ritual }: {
  column: typeof SPELL_COLUMNS[number]['key'];
  value: string;
  concentration: boolean;
  ritual: boolean;
}) {
  if (column === 'school') {
    const icon = schoolIcon(value);
    return icon ? <span className="spell-school-icon" role="img" aria-label={value}><GameIcon name={icon} /></span> : value;
  }
  if (column === 'components') {
    // Preserve unknown or free-form host strings. Only split canonical V/S/M.
    const canonical = /^[VSM]+$/i.test(value);
    return (
      <span className="spell-components" aria-label={[value, concentration ? 'Concentração' : '', ritual ? 'Ritual' : ''].filter(Boolean).join(' · ')}>
        {canonical ? value.toUpperCase().split('').map((component, index) => <span key={index} className="spell-component">{component}</span>) : <span>{value}</span>}
        {concentration && <span className="spell-component spell-component-special" title="Concentração">C</span>}
        {ritual && <span className="spell-component spell-component-special" title="Ritual">R</span>}
      </span>
    );
  }
  return value;
}

export function SpellbookTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { sheet, sheetView, canEdit, setDetail, slots } = ctx;
  const { names } = sheetView;
  const controls = useItemTableControls(ctx.character.id, 'spellbook');
  const [filter, setFilter] = useState<SpellFilter>('all');
  const sort: SpellSort = controls.sort === 'name' ? 'name' : 'level';
  const [showSlotDrawer, setShowSlotDrawer] = useState(false);
  const [collapseCastingCards, setCollapseCastingCards] = useState(false);
  const [selectedSpellId, setSelectedSpellId] = useState<string | undefined>();
  const casting = sheet.spellcasting;
  const { classes, granted } = casting;
  const hasAnyMagic = classes.length > 0 || granted.length > 0 || !!casting.castable?.length;
  const hasSlotControls = canEdit && hasAnyMagic && (
    slots.concentrationControl !== undefined || slots.spellSlotsControl !== undefined || slots.castSpellForm !== undefined
  );
  const sections = characterSpellSections(ctx, controls, filter, sort);
  const hasPreparation = classes.some(sc => sc.preparedSpellIds !== undefined);

  return (
    <div className="tidy-tab spellbook active" data-tab="spellbook">
      <ItemsActionBar controls={controls} sectionKeys={sections.map(section => section.key)} configSections={characterSpellSections(ctx, {...controls,search:''}, 'all', sort).map(section => ({key:section.key,label:section.title}))} placeholder="Filtrar magias…">
        <div className="button-group flexrow spellbook-filters" role="group" aria-label="Filtrar tipo de magia">
          <button type="button" className={`button button-secondary button-toggle${filter === 'all' ? ' active' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Todas</button>
          {casting.castable !== undefined && (
            <button type="button" className={`button button-secondary button-toggle${filter === 'ritual' ? ' active' : ''}`} aria-pressed={filter === 'ritual'} onClick={() => setFilter('ritual')}>Ritual</button>
          )}
          <button type="button" className={`button button-secondary button-toggle${filter === 'concentration' ? ' active' : ''}`} aria-pressed={filter === 'concentration'} onClick={() => setFilter('concentration')}>Concentração</button>
          {hasPreparation && <>
            <button type="button" className={`button button-secondary button-toggle${filter === 'prepared' ? ' active' : ''}`} aria-pressed={filter === 'prepared'} onClick={() => setFilter('prepared')}>Preparadas</button>
            <button type="button" className={`button button-secondary button-toggle${filter === 'unprepared' ? ' active' : ''}`} aria-pressed={filter === 'unprepared'} onClick={() => setFilter('unprepared')}>Não preparadas</button>
          </>}
        </div>
        {hasSlotControls && (
          <button type="button" className={`button button-secondary button-toggle spellbook-casting-toggle${showSlotDrawer ? ' active' : ''}`}
            aria-expanded={showSlotDrawer}
            onClick={() => { setShowSlotDrawer(v => !v); setSelectedSpellId(undefined); }}>
            <i className={`fas fa-${showSlotDrawer ? 'times' : 'wand-sparkles'}`} />{' '}
            <span>{showSlotDrawer ? 'Fechar espaços' : 'Espaços & Conjurar'}</span>
          </button>
        )}
      </ItemsActionBar>
      <div className="tab-content">
        <SheetPins ctx={ctx} tab="spellbook" search={controls.search} onCast={spellId => { setSelectedSpellId(spellId); setShowSlotDrawer(true); }} />
        {showSlotDrawer && hasSlotControls && (
          <>
            {(slots.concentrationControl || slots.spellSlotsControl) && (
              <div className="tidy5e-embedded-panel">
                {slots.concentrationControl?.({ ctx })}
                {slots.spellSlotsControl?.({ ctx })}
              </div>
            )}
            {slots.castSpellForm && (
              <div key={selectedSpellId ?? 'all'} className="tidy5e-embedded-panel">
                {slots.castSpellForm({ ctx, ...(selectedSpellId === undefined ? {} : { spellId: selectedSpellId }) })}
              </div>
            )}
          </>
        )}
        {sections.length === 0 ? (
          <div className="empty-state-container" style={{ padding: '1.5rem' }}>
            <span className="color-text-lighter font-default-medium">
              {hasAnyMagic ? 'Nenhuma magia encontrada.' : 'Este personagem ainda não possui conjuração ou magias concedidas.'}
            </span>
          </div>
        ) : (
          <div className="tidy-table-container">
            <SpellTables ctx={ctx} controls={controls} sections={sections} onCast={spellId => { setSelectedSpellId(spellId); setShowSlotDrawer(true); }} />
          </div>
        )}

        {/* Port of ActorSpellbookFooter.svelte / SpellcastingClassSummaryCard.svelte.
            Native container queries select the expanded or compact card. */}
        {classes.length > 0 && (
          <div className={`sheet-footer spellbook-footer flexrow${classes.length > 1 ? ' multiclass' : ''}`}>
            <div className={`sheet-footer-left spellcasting-cards flexcol${collapseCastingCards ? ' collapse-spellcasting-cards compact' : ''}`}>
              {classes.map(sc => {
                const ability = ctx.abilities.find(entry => entry.key === sc.ability);
                const abilityName = ability?.label ?? ABILITY_LABEL[sc.ability].short.toUpperCase();
                const prepared = sc.preparedSpellIds?.length;
                return [false, true].map(compact => (
                  <div key={`${sc.classId}:${compact}`} className={`spellcasting-class-card${compact ? ' compact' : ''} flexrow${classes.length > 1 ? ' multiclass' : ''}`} data-ability={sc.ability}>
                    <div className="header flexshrink">
                      <button type="button" className="unbutton name font-title-small" aria-expanded={!collapseCastingCards}
                        onClick={() => setCollapseCastingCards(value => !value)}>{nameOf(sc.classId, names)}</button>
                    </div>
                    <div className="info pills flex1">
                      {!compact && <div className="spellcasting-ability pill pill-medium hide-collapsed">{abilityName}</div>}
                      <div className={compact ? '' : 'pill pill-medium'} title={abilityName}>
                        <span className="label font-label-medium color-text-lighter">{compact ? ABILITY_LABEL[sc.ability].short.toUpperCase() : 'Atributo'}</span>
                        {ability && <span className="value"><span className="sign font-label-medium color-text-lightest">{ability.mod.sign}</span><span className="font-data-medium">{ability.mod.value}</span></span>}
                      </div>
                      {compact && <div className="divider-dot hide-tiny" />}
                      <button type="button" className={compact ? 'unbutton hide-tiny' : 'pill pill-medium interactive'}
                        title="Ver conta do ataque mágico" onClick={() => setDetail({ title: `Ataque mágico (${nameOf(sc.classId, names)})`, stat: sc.attack, signedTotal: true })}>
                        <span className="label font-label-medium color-text-lighter">Ataque</span><span className="value font-data-medium">{signed(sc.attack.total)}</span>
                      </button>
                      {compact && <div className="divider-dot" />}
                      <button type="button" className={compact ? 'unbutton' : 'pill pill-medium interactive'}
                        title="Ver conta da CD de magia" onClick={() => setDetail({ title: `CD de magia (${nameOf(sc.classId, names)})`, stat: sc.saveDc, signedTotal: false })}>
                        <span className="label font-label-medium color-text-lighter">CD</span><span className="value font-data-medium">{sc.saveDc.total}</span>
                      </button>
                      <div className={`pill pill-medium hide-collapsed${compact ? ' prepared hide-tiny' : ''}`}>
                        {compact ? <i className="fa-solid fa-book" aria-label="Preparadas" /> : <span className="label font-label-medium color-text-lighter">Preparadas</span>}
                        <span className="value preparations">
                          {prepared !== undefined && <><span className="count font-data-medium">{prepared}</span><span className="separator font-default-medium color-text-gold">/</span></>}
                          <span className="max font-label-medium color-text-lighter">{sc.preparedSpells}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ));
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function characterSpellSections(ctx: TidyCharacterContext, controls: ItemTableControls, filter: SpellFilter = 'all', sort: SpellSort = controls.sort === 'name' ? 'name' : 'level'): SpellbookSection[] {
  const grouped = spellbookSections(ctx.sheet.spellcasting, ctx.sheetView.names, '', filter, sort, ctx.sheetView.spellDetails).flatMap(section => {
    if (!section.key.startsWith('class:') || sort !== 'level') return [section];
    const groups = new Map<number | undefined, typeof section.rows>();
    for (const row of section.rows) {
      const rows = groups.get(row.level) ?? [];
      rows.push(row);
      groups.set(row.level, rows);
    }
    return [...groups].map(([level, rows]) => ({
      key: section.key + ':' + (level ?? 'unknown'),
      title: level === 0 ? 'Truques — ' + section.title : level === undefined ? 'Magias — ' + section.title : level + 'º Círculo — ' + section.title,
      rows,
    }));
  }).map(section => ({ ...section, key: 'spell:' + section.key, rows: section.rows.map(row=>({...row,sourceLabel:section.title,sourceKey:section.key})) }));
  return applyCustomSections(grouped,'spell',controls.customSections.assignments,row=>'spell:'+row.id).map(section=>({...section,rows:section.rows.filter(row=>matchesItem(controls.search,row.name,row.sourceLabel,section.title)).sort((a,b)=> (sort==='level'? (a.level??Infinity)-(b.level??Infinity):0)||a.name.localeCompare(b.name,'pt-BR'))})).filter(section=>section.rows.length);

}
export function SpellTables({ ctx, controls, sections, onCast }: { ctx: TidyCharacterContext; controls: ItemTableControls; sections: SpellbookSection[]; onCast: (spellId: string) => void }) {
  const { sheetView, canEdit, slots } = ctx;
  const casting = ctx.sheet.spellcasting;
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const rowKeys = (spell: SpellbookSection['rows'][number]) => controls.actionKeys('spell', resolveRowActions(SPELL_ROW_ACTIONS, Boolean(spell.castable && canEdit && slots.castSpellForm)));
  return <>{controls.orderSections(sections).map(section => { const actionWidth = getRowActionWidthRems(section.rows, rowKeys); return <TidyItemTable key={section.key} sectionKey={section.key} title={section.title} rows={section.rows}
    className={`spell-section${section.key.startsWith('spell:grant:') ? ' granted-spells' : ''}`} columns={SPELL_COLUMNS} controls={controls} actionWidthRems={actionWidth}
    renderRow={(spell, visible) => {
      const key = JSON.stringify([section.key,spell.sourceKey,spell.id]);
      const open = expanded.has(key);
      const metadata = sheetView.spellDetails?.[spell.id];
      const description = sheetView.details?.[spell.id];
      const context = [spell.sourceLabel ?? section.title, spell.ritual ? 'Ritual' : '', spell.concentration ? 'Concentração' : '', spell.prepared === true ? 'Preparada' : spell.prepared === false ? 'Não preparada' : ''].filter(Boolean).join(' · ');
      const toggle = () => setExpanded(previous => { const next = new Set(previous); if (next.has(key)) next.delete(key); else next.add(key); return next; });
      const cast = canEdit && slots.castSpellForm && spell.castable && casting.canCast !== false ? () => onCast(spell.id) : undefined;
      return <TidyItemRow key={key} id={spell.id} kind="spell" className="spellbook-entry" name={spell.name} icon="spell" image={metadata?.image ?? undefined}
        subtitle={context} expanded={open} onExpand={toggle} onUse={cast} columns={visible} actionWidthRems={actionWidth}
        cell={column => {
          const key = SPELL_COLUMNS.find(item => item.key === column)?.key;
          if (!key) return null;
          return <SpellCellValue column={key} value={metadata?.[key] ?? '—'} concentration={spell.concentration} ritual={spell.ritual} />;
        }}
        summary={description ?? 'Descrição não disponibilizada pelo Host.'}
        actions={<RowActionsColumn keys={rowKeys(spell)} renderers={{
          section: () => <SectionAssignmentAction controls={controls} id={'spell:'+spell.id} name={spell.name} />,
          favorite: () => <FavoriteAction active={ctx.favorites.has('spell:' + spell.id)} toggle={() => ctx.toggleFavorite('spell:' + spell.id)} />,
          cast: () => <button type="button" className="button button-borderless button-icon-only" disabled={!cast} aria-label={`Opções de conjuração: ${spell.name}`} onClick={cast}><i className="fas fa-wand-sparkles" /></button>,
        }} />} />;
    }} />; })}</>;
}
