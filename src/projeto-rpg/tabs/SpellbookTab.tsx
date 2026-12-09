import { GameIcon } from '../components/GameIcon';
import { useState } from 'react';
import { ABILITY_LABEL, nameOf, signed } from '../labels';
import { spellbookSections, type SpellFilter, type SpellSort } from '../spellbook';
import type { TidyCharacterContext } from '../types';
const SPELL_COLUMNS = [
  { key: 'components', label: 'Componentes' },
  { key: 'school', label: 'Escola' },
  { key: 'castingTime', label: 'Tempo' },
  { key: 'target', label: 'Alvo' },
  { key: 'range', label: 'Alcance' },
  { key: 'roll', label: 'Rolagem' },
] as const;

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
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<SpellFilter>('all');
  const [sort, setSort] = useState<SpellSort>('level');
  const [showSlotDrawer, setShowSlotDrawer] = useState(false);
  const [collapseCastingCards, setCollapseCastingCards] = useState(false);
  const [selectedSpellId, setSelectedSpellId] = useState<string | undefined>();
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set());
  const casting = sheet.spellcasting;
  const { classes, granted } = casting;
  const hasAnyMagic = classes.length > 0 || granted.length > 0 || !!casting.castable?.length;
  const hasSlotControls = canEdit && hasAnyMagic && (
    slots.concentrationControl !== undefined || slots.spellSlotsControl !== undefined || slots.castSpellForm !== undefined
  );
  const sections = spellbookSections(casting, names, search, filter, sort, sheetView.spellDetails).flatMap(section => {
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
  });
  const hasPreparation = classes.some(sc => sc.preparedSpellIds !== undefined);
  const allCollapsed = sections.length > 0 && sections.every(section => collapsed.has(section.key));
  const toggleSection = (key: string) => setCollapsed(previous => {
    const next = new Set(previous);
    if (next.has(key)) next.delete(key); else next.add(key);
    return next;
  });
  const toggle = (key: string) => setExpanded(previous => {
    const next = new Set(previous);
    if (next.has(key)) next.delete(key); else next.add(key);
    return next;
  });

  return (
    <div className="tidy-tab spellbook active" data-tab="spellbook">
      <div className="action-bar flexrow spellbook-action-bar">
        <button type="button" className="button button-icon-only" aria-label={allCollapsed ? 'Expandir todas as seções' : 'Recolher todas as seções'} onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(sections.map(section => section.key)))}>
          <i className={`fas fa-angles-${allCollapsed ? 'down' : 'up'}`} />
        </button>
        <div className="search-container flex1">
          <i className="fas fa-search" />
          <input type="search" className="search uninput" aria-label="Buscar magias" placeholder="Filtrar magias…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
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
        <button type="button" className="button button-secondary button-icon-only spellbook-sort"
          title={sort === 'level' ? 'Ordenação: círculo. Clique para ordenar por nome.' : 'Ordenação: nome. Clique para ordenar por círculo.'}
          aria-label={sort === 'level' ? 'Ordenar magias por nome' : 'Ordenar magias por círculo'}
          onClick={() => setSort(value => value === 'level' ? 'name' : 'level')}>
          <i className={`fas ${sort === 'level' ? 'fa-arrow-down-1-9' : 'fa-arrow-down-a-z'}`} aria-hidden="true" />
        </button>
        {hasSlotControls && (
          <button type="button" className={`button button-secondary button-toggle spellbook-casting-toggle${showSlotDrawer ? ' active' : ''}`}
            aria-expanded={showSlotDrawer}
            onClick={() => { setShowSlotDrawer(v => !v); setSelectedSpellId(undefined); }}>
            <i className={`fas fa-${showSlotDrawer ? 'times' : 'wand-sparkles'}`} />{' '}
            <span>{showSlotDrawer ? 'Fechar espaços' : 'Espaços & Conjurar'}</span>
          </button>
        )}
      </div>
      <div className="tab-content">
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
            {sections.map(section => (
              <section key={section.key} className={`tidy-table spell-section${section.key.startsWith('grant:') ? ' granted-spells' : ''}`}>
                <header className="tidy-table-header-row toggleable theme-dark">
                  <div className="tidy-table-header-cell header-label-cell primary">
                    <button type="button" className={`button expand-button${collapsed.has(section.key) ? '' : ' expanded'}`} aria-expanded={!collapsed.has(section.key)} aria-label={section.title} onClick={() => toggleSection(section.key)}><i className="fas fa-angle-right" /></button>
                    <h3>{section.title}</h3><span className="table-header-count">{section.rows.length}</span>
                  </div>
                  {SPELL_COLUMNS.map(({ key, label }) => <div key={key} className={`tidy-table-header-cell spell-column spell-column-${key}`} title={label} aria-label={label}>{key === 'school' ? <i className="fas fa-book-open" aria-hidden="true" /> : label}</div>)}
                  {canEdit && slots.castSpellForm && <div className="tidy-table-header-cell spell-cast-column" />}
                </header>
                {!collapsed.has(section.key) && <div className="item-table-body">
                  {section.rows.map(spell => {
                    const key = section.key + ':' + spell.id;
                    const open = expanded.has(key);
                    const description = sheetView.details?.[spell.id];
                    const metadata = sheetView.spellDetails?.[spell.id];
                    const context = [section.key.startsWith('grant:') ? section.key.slice(6) : section.title, spell.ritual ? 'Ritual' : '', spell.concentration ? 'Concentração' : '', spell.prepared === true ? 'Preparada' : spell.prepared === false ? 'Não preparada' : ''].filter(Boolean).join(' · ');
                    return (
                      <div key={key} className="tidy-table-row-container">
                        <div className={`tidy-table-row expandable spellbook-entry${open ? ' expanded' : ''}`} data-tidy-item-type="spell">
                          <div className="tidy-table-cell primary item-label">
                            <button type="button" className="tidy-table-row-use-button spell-artwork" aria-label={`Ver ${spell.name}`} aria-expanded={open} onClick={() => toggle(key)}>
                              {metadata?.image ? <img className="item-image" src={metadata.image} alt="" /> : <i className="fas fa-wand-sparkles" aria-hidden="true" />}
                            </button>
                            <div className="item-name flexcol flex1">
                              <button type="button" className="unbutton cell-name font-label-medium" aria-expanded={open} title={spell.name} onClick={() => toggle(key)}>{spell.name}</button>
                              <span className="cell-context">{context}</span>
                            </div>
                          </div>
                          {SPELL_COLUMNS.map(({ key, label }) => <div key={key} className={`tidy-table-cell spell-column spell-column-${key}`} title={metadata?.[key] ?? `${label}: não informado`}><SpellCellValue column={key} value={metadata?.[key] ?? '—'} concentration={spell.concentration} ritual={spell.ritual} /></div>)}
                          {canEdit && slots.castSpellForm && (
                            <div className="tidy-table-cell spell-cast-column">
                              {spell.castable && <button type="button" className="button button-borderless button-icon-only"
                                disabled={casting.canCast === false}
                                title={`Opções de conjuração: ${spell.name}`}
                                aria-label={`Opções de conjuração: ${spell.name}`}
                                onClick={() => { setSelectedSpellId(spell.id); setShowSlotDrawer(true); }}>
                                <i className="fas fa-wand-sparkles" />
                              </button>}
                            </div>
                          )}
                        </div>
                        {open && <div className="inline-content-view font-default-longform color-text-lighter" style={{ whiteSpace: 'pre-wrap' }}>
                          {description ?? 'Descrição não disponibilizada pelo Host.'}
                        </div>}
                      </div>
                    );
                  })}
                </div>}
              </section>
            ))}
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
