import { useState } from 'react';
import { ABILITY_LABEL, nameOf, signed } from '../labels';
import { spellbookSections, type SpellFilter, type SpellSort } from '../spellbook';
import type { TidyCharacterContext } from '../types';

export function SpellbookTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { sheet, sheetView, canEdit, setDetail, slots } = ctx;
  const { names } = sheetView;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<SpellFilter>('all');
  const [sort, setSort] = useState<SpellSort>('level');
  const [showSlotDrawer, setShowSlotDrawer] = useState(false);
  const [selectedSpellId, setSelectedSpellId] = useState<string | undefined>();
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const casting = sheet.spellcasting;
  const { classes, granted } = casting;
  const hasAnyMagic = classes.length > 0 || granted.length > 0 || !!casting.castable?.length;
  const hasSlotControls = canEdit && hasAnyMagic && (
    slots.concentrationControl !== undefined || slots.spellSlotsControl !== undefined || slots.castSpellForm !== undefined
  );
  const sections = spellbookSections(casting, names, search, filter, sort);
  const toggle = (key: string) => setExpanded(previous => {
    const next = new Set(previous);
    if (next.has(key)) next.delete(key); else next.add(key);
    return next;
  });

  return (
    <div className="tidy-tab spellbook active" data-tab="spellbook">
      <div className="action-bar flexrow" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
        <div className="search-container flex1">
          <i className="fas fa-search" />
          <input type="search" className="search uninput" aria-label="Buscar magias" placeholder="Filtrar magias…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select aria-label="Filtrar tipo de magia" value={filter} onChange={e => {
          const value = e.target.value;
          if (value === 'all' || value === 'ritual' || value === 'concentration') setFilter(value);
        }}>
          <option value="all">Todas</option>
          {casting.castable !== undefined && <option value="ritual">Ritual</option>}
          <option value="concentration">Concentração</option>
        </select>
        <select aria-label="Ordenar magias" value={sort} onChange={e => setSort(e.target.value === 'name' ? 'name' : 'level')}>
          <option value="level">Círculo</option><option value="name">Nome</option>
        </select>
        {hasSlotControls && (
          <button type="button" className={`button button-small ${showSlotDrawer ? 'button-primary' : 'button-secondary'}`}
            onClick={() => { setShowSlotDrawer(v => !v); setSelectedSpellId(undefined); }}>
            <i className={`fas fa-${showSlotDrawer ? 'times' : 'wand-sparkles'}`} />{' '}
            {showSlotDrawer ? 'Fechar espaços' : 'Espaços & Conjurar'}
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
              <section key={section.key} className="tidy-table">
                <header className="tidy-table-header-row theme-dark">
                  <div className="tidy-table-header-cell header-label-cell primary">
                    <h3>{section.title}</h3><span className="table-header-count">{section.rows.length}</span>
                  </div>
                </header>
                <div className="item-table-body">
                  {section.rows.map(spell => {
                    const key = section.key + ':' + spell.id;
                    const open = expanded.has(key);
                    const description = sheetView.details?.[spell.id];
                    return (
                      <div key={key} className="tidy-table-row-container">
                        <div className={`tidy-table-row expandable spellbook-entry${open ? ' expanded' : ''}`}>
                          <button type="button" className="tidy-table-cell primary item-label button-borderless"
                            aria-expanded={open} onClick={() => toggle(key)}>
                            <i className={`fas fa-chevron-${open ? 'down' : 'right'} color-text-lighter`} />{' '}
                            <span className="cell-name font-label-medium">{spell.name}</span>
                          </button>
                          <span className="tidy-table-cell spellbook-info-column font-default-small">
                            {spell.level === 0 ? 'Truque' : spell.level === undefined ? '—' : `${spell.level}º círculo`}
                          </span>
                          {spell.ritual && <span className="pill pill-small">Ritual</span>}
                          {spell.concentration && <span className="pill pill-small color-text-gold">Concentração</span>}
                          {canEdit && slots.castSpellForm && spell.castable && (
                            <button type="button" className="button button-small button-secondary"
                              disabled={casting.canCast === false}
                              aria-label={`Opções de conjuração: ${spell.name}`}
                              onClick={() => { setSelectedSpellId(spell.id); setShowSlotDrawer(true); }}>
                              <i className="fas fa-wand-sparkles" /> Conjurar
                            </button>
                          )}
                        </div>
                        {open && <div className="inline-content-view font-default-longform color-text-lighter" style={{ whiteSpace: 'pre-wrap' }}>
                          {description ?? 'Descrição não disponibilizada pelo Host.'}
                        </div>}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Spellbook Footer: Spellcasting Class Summary Cards */}
      {classes.length > 0 && (
        <div className={`sheet-footer spellbook-footer flexrow${classes.length > 1 ? ' multiclass' : ''}`}>
          <div className="sheet-footer-left spellcasting-cards flexrow" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
            {classes.map((sc) => (
              <div key={sc.classId} className="spellcasting-class-card flexrow" style={{ gap: '0.75rem', padding: '0.35rem 0.65rem' }}>
                <span className="name font-title-small color-text-gold">{nameOf(sc.classId, names)}</span>
                <span className="font-label-medium color-text-lighter">
                  {ABILITY_LABEL[sc.ability].short.toUpperCase()}
                </span>
                <button
                  type="button"
                  className="unbutton font-data-medium color-text-default"
                  title="Ver conta do ataque mágico"
                  onClick={() => {
                    setDetail({
                      title: `Ataque mágico (${nameOf(sc.classId, names)})`,
                      stat: sc.attack,
                      signedTotal: true,
                    });
                  }}
                >
                  Atq {signed(sc.attack.total)}
                </button>
                <button
                  type="button"
                  className="unbutton font-data-medium color-text-default"
                  title="Ver conta da CD de magia"
                  onClick={() => {
                    setDetail({
                      title: `CD de magia (${nameOf(sc.classId, names)})`,
                      stat: sc.saveDc,
                      signedTotal: false,
                    });
                  }}
                >
                  CD {sc.saveDc.total}
                </button>
                <span className="font-default-small color-text-lighter">
                  {sc.preparedSpells} prep.
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
