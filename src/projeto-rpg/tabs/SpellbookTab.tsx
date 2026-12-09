import { useState } from 'react';
import type { TidySpellPresentation } from '../host-api';
import { ABILITY_LABEL, nameOf, signed } from '../labels';
import type { TidyCharacterContext } from '../types';

interface SpellRow {
  id: string;
  name: string;
  source: string;
  metadata?: TidySpellPresentation;
  activeConcentration: boolean;
}

const SPELL_COLUMNS = [
  { key: 'components', label: 'Componentes' },
  { key: 'school', label: 'Escola' },
  { key: 'castingTime', label: 'Tempo' },
  { key: 'target', label: 'Alvo' },
  { key: 'range', label: 'Alcance' },
  { key: 'roll', label: 'Rolagem' },
] as const;

function SpellSection({ title, rows, collapsed, onToggle, granted = false, onInspect }: {
  title: string;
  rows: readonly SpellRow[];
  collapsed: boolean;
  onToggle: () => void;
  granted?: boolean;
  onInspect: (row: SpellRow) => void;
}) {
  if (!rows.length) return null;
  return (
    <section className={`tidy-table spell-section${granted ? ' granted-spells' : ''}`}>
      <header className="tidy-table-header-row toggleable theme-dark">
        <div className="tidy-table-header-cell header-label-cell primary">
          <button type="button" className={`button expand-button${collapsed ? '' : ' expanded'}`} aria-expanded={!collapsed} aria-label={title} onClick={onToggle}>
            <i className="fas fa-angle-right" />
          </button>
          <h3>{title}</h3><span className="table-header-count">{rows.length}</span>
        </div>
        {SPELL_COLUMNS.map(({ key, label }) => (
          <div key={key} className={`tidy-table-header-cell spell-column spell-column-${key}`}>{label}</div>
        ))}
      </header>
      {!collapsed && <div className="item-table-body">
        {rows.map((row, index) => (
          <div key={`${row.id}-${index}`} className="tidy-table-row spellbook-entry equipped">
            <div className="tidy-table-cell primary item-label">
              <button type="button" className="tidy-table-row-use-button spell-artwork" title={`Ver ${row.name}`} aria-label={`Ver ${row.name}`} onClick={() => onInspect(row)}>
                {row.metadata?.image ? <img className="item-image" src={row.metadata.image} alt="" /> : <i className="fas fa-wand-sparkles" aria-hidden="true" />}
              </button>
              <div className="item-name flexcol flex1">
                <button className="unbutton cell-name" type="button" title={row.name} onClick={() => onInspect(row)}>{row.name}</button>
                <span className="cell-context">{row.source}{row.activeConcentration ? ' · Concentração ativa' : ''}</span>
              </div>
            </div>
            {SPELL_COLUMNS.map(({ key, label }) => (
              <div key={key} className={`tidy-table-cell spell-column spell-column-${key}`} title={row.metadata?.[key] ?? `${label}: não informado`}>
                {row.metadata?.[key] ?? '—'}
              </div>
            ))}
          </div>
        ))}
      </div>}
    </section>
  );
}

export function SpellbookTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { sheet, sheetView, canEdit, setDetail, slots } = ctx;
  const { names } = sheetView;
  const [search, setSearch] = useState('');
  const [showSlotDrawer, setShowSlotDrawer] = useState(false);
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
  const [onlyConcentration, setOnlyConcentration] = useState(false);
  const query = search.trim().toLowerCase();

  const { classes, granted } = sheet.spellcasting;
  const hasAnyMagic = classes.length > 0 || granted.length > 0;
  const makeRow = (id: string, source: string): SpellRow => ({
    id, source, name: sheetView.spellDetails?.[id]?.name ?? nameOf(id, names),
    metadata: sheetView.spellDetails?.[id],
    activeConcentration: sheet.spellcasting.concentration.includes(id),
  });
  const matches = (row: SpellRow) =>
    (query === '' || row.name.toLowerCase().includes(query) || row.source.toLowerCase().includes(query)) &&
    (!onlyConcentration || row.activeConcentration || row.metadata?.concentration === true);
  const sections: { id: string; title: string; rows: SpellRow[]; granted?: boolean }[] = [];
  if (granted.length) sections.push({ id: 'granted', title: 'Magias Concedidas', granted: true,
    rows: granted.map((g) => makeRow(g.spellId, g.source.name)).filter(matches) });
  for (const sc of classes) {
    const source = nameOf(sc.classId, names);
    const cantrips = sc.cantrips.map((id) => makeRow(id, source)).filter(matches);
    if (cantrips.length) sections.push({ id: `${sc.classId}:cantrips`, title: `Truques — ${source}`, rows: cantrips });
    const byLevel = new Map<number | undefined, SpellRow[]>();
    for (const row of sc.spells.map((id) => makeRow(id, source)).filter(matches)) {
      const level = row.metadata?.level;
      const rows = byLevel.get(level) ?? [];
      rows.push(row);
      byLevel.set(level, rows);
    }
    for (const [level, rows] of [...byLevel].sort(([left], [right]) => (left ?? Infinity) - (right ?? Infinity))) {
      sections.push({ id: `${sc.classId}:${level ?? 'unknown'}`, title: level === undefined ? `Magias — ${source}` : level === 0 ? `Truques — ${source}` : `${level}º Círculo — ${source}`, rows });
    }
  }
  const visibleSections = sections.filter((section) => section.rows.length > 0);
  const allCollapsed = visibleSections.length > 0 && visibleSections.every(({ id }) => collapsed.has(id));
  const hasSlotControls = canEdit && hasAnyMagic && (
    slots.concentrationControl !== undefined ||
    slots.spellSlotsControl !== undefined ||
    slots.castSpellForm !== undefined
  );

  return (
    <div className="tidy-tab spellbook active" data-tab="spellbook">
      {/* Spellbook Action Bar */}
      <div className="action-bar flexrow spellbook-action-bar">
        <button type="button" className="button button-icon-only" title={allCollapsed ? 'Expandir todas' : 'Recolher todas'} aria-label={allCollapsed ? 'Expandir todas as seções' : 'Recolher todas as seções'}
          onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(visibleSections.map(({ id }) => id)))}>
          <i className={`fas fa-angles-${allCollapsed ? 'down' : 'up'}`} />
        </button>
        <div className="search-container flex1">
          <i className="fas fa-search" />
          <input
            type="search"
            className="search uninput"
            placeholder="Filtrar magias…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
        </div>
        <button type="button" className={`button button-toggle${onlyConcentration ? ' active' : ''}`} aria-pressed={onlyConcentration} title="Magias que requerem concentração ou estão em concentração ativa" onClick={() => setOnlyConcentration((value) => !value)}>Concentração</button>
        {hasSlotControls && (
          <button
            type="button"
            className={`button button-small ${showSlotDrawer ? 'button-primary' : 'button-secondary'}`}
            onClick={() => {
              setShowSlotDrawer((v) => !v);
            }}
          >
            <i className={`fas fa-${showSlotDrawer ? 'times' : 'wand-sparkles'}`} />{' '}
            {showSlotDrawer ? 'Fechar espaços' : 'Espaços & Conjurar'}
          </button>
        )}
      </div>

      <div className="tab-content">
        {!hasAnyMagic ? (
          <div className="empty-state-container" style={{ padding: '1.5rem' }}>
            <span className="color-text-lighter font-default-medium">
              Este personagem ainda não possui conjuração ou magias concedidas.
            </span>
          </div>
        ) : (
          <div className="tidy-table-container">
            {/* Collapsible Concentration, Spell Slots & Cast Form */}
            {showSlotDrawer && hasSlotControls && (
              <>
                {(slots.concentrationControl || slots.spellSlotsControl) && (
                  <div className="tidy5e-embedded-panel">
                    {slots.concentrationControl?.({ ctx })}
                    {slots.spellSlotsControl?.({ ctx })}
                  </div>
                )}
                {canEdit && slots.castSpellForm && (
                  <div className="tidy5e-embedded-panel">
                    {slots.castSpellForm({ ctx })}
                  </div>
                )}
              </>
            )}

            {visibleSections.map((section) => (
              <SpellSection key={section.id} title={section.title} rows={section.rows} granted={section.granted}
                collapsed={collapsed.has(section.id)}
                onToggle={() => setCollapsed((previous) => {
                  const next = new Set(previous);
                  if (next.has(section.id)) next.delete(section.id); else next.add(section.id);
                  return next;
                })}
                onInspect={(row) => setDetail({ title: row.name, text: row.metadata?.description ?? sheetView.details?.[row.id] ?? row.source })}
              />
            ))}
            {visibleSections.length === 0 && <p className="empty-state-container color-text-lighter">Nenhuma magia corresponde ao filtro.</p>}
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
