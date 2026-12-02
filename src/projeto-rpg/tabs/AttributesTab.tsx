import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildFavoriteContextMenu } from '../context-menu/builders';
import { PinCard, PillList } from '../components/QuadronePrimitives';
import { useSheetPins } from '../features/sections-and-columns';
import { conditionLabel, damageLabel, nameOf, senseLabel, signed } from '../labels';
import type { TidyCharacterContext } from '../types';

/**
 * 1-to-1 React port of `CharacterAttributesTab.svelte` — dedicated overview of
 * Abilities, Saves, Speeds, Senses, Defenses, Proficiencies, Weapon Masteries, and Pinned Cards.
 */
export function AttributesTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { character, sheet, sheetView, canEdit, actions, setDetail, theme } = ctx;
  const { names } = sheetView;
  const { openMenu } = useTidyContextMenu();
  const { pins, togglePin } = useSheetPins(character.id);

  return (
    <div className="tidy-tab active" data-tab="attributes">
      <div className="tab-content">
        <div className="tidy-table-container">
          {/* Pinned Cards Section */}
          {pins.length > 0 && (
            <section className="tidy-table" data-tidy-section-key="pins">
              <header className="tidy-table-header-row theme-dark">
                <div className="tidy-table-header-cell header-label-cell primary">
                  <h3>
                    <i className="fas fa-thumbtack" /> Fixados na Ficha
                  </h3>
                  <span className="table-header-count">{pins.length}</span>
                </div>
              </header>
              <div
                className="item-table-body"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(12rem, 1fr))',
                  gap: '0.45rem',
                  padding: '0.5rem',
                }}
              >
                {pins.map((pin) => (
                  <PinCard
                    key={pin.id}
                    title={pin.label}
                    subtitle={pin.subtitle}
                    badge={pin.badge}
                    onUnpin={() => {
                      togglePin(pin);
                    }}
                    onContextMenu={(e) => {
                      openMenu(
                        e,
                        buildFavoriteContextMenu({
                          onRemoveFavorite: () => {
                            togglePin(pin);
                          },
                        }),
                        theme,
                      );
                    }}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Saving Throws & Ability Checks Summary */}
          <section className="tidy-table" data-tidy-section-key="abilities-summary">
            <header className="tidy-table-header-row theme-dark">
              <div className="tidy-table-header-cell header-label-cell primary">
                <h3>Atributos &amp; Salvaguardas</h3>
              </div>
              <div className="tidy-table-header-cell" style={{ width: '4.5rem', justifyContent: 'center' }}>
                Valor
              </div>
              <div className="tidy-table-header-cell" style={{ width: '5rem', justifyContent: 'center' }}>
                Teste
              </div>
              <div className="tidy-table-header-cell" style={{ width: '5.5rem', justifyContent: 'center' }}>
                Salvaguarda
              </div>
            </header>
            <div className="item-table-body">
              {ctx.abilities.map((ab) => (
                <div key={ab.key} className="tidy-table-row flexrow" style={{ padding: '0.35rem 0.65rem', gap: '0.5rem' }}>
                  <div className="flexrow flex1" style={{ gap: '0.45rem' }}>
                    <span className="font-label-medium color-text-gold" style={{ width: '2.2rem' }}>
                      {ab.abbr}
                    </span>
                    <span className="font-label-medium color-text-default">{ab.label}</span>
                    {ab.saveProficient && (
                      <span className="pill pill-small color-text-gold">Proficiente</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="unbutton font-data-medium"
                    style={{ width: '4.5rem', textAlign: 'center' }}
                    onClick={() => {
                      setDetail({ title: ab.label, stat: ab.stat, signedTotal: false });
                    }}
                  >
                    {ab.score}
                  </button>
                  <button
                    type="button"
                    className="button button-secondary button-small"
                    style={{ width: '5rem', justifyContent: 'center' }}
                    disabled={!canEdit}
                    onClick={() => {
                      actions.rollAbility(ab.key);
                    }}
                  >
                    {ab.mod.sign}
                    {ab.mod.value}
                  </button>
                  <button
                    type="button"
                    className="button button-secondary button-small"
                    style={{ width: '5.5rem', justifyContent: 'center' }}
                    disabled={!canEdit}
                    onClick={() => {
                      actions.rollSave(ab.key);
                    }}
                  >
                    {ab.save.sign}
                    {ab.save.value}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Defenses & Movement */}
          <section className="tidy-table" data-tidy-section-key="defenses-movement">
            <header className="tidy-table-header-row theme-dark">
              <div className="tidy-table-header-cell header-label-cell primary">
                <h3>Deslocamentos, Sentidos &amp; Defesas</h3>
              </div>
            </header>
            <div className="item-table-body" style={{ padding: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div>
                <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                  Deslocamentos
                </h4>
                <PillList items={ctx.speeds.map((s) => `${s.label}: ${s.value} ${s.units}`)} />
              </div>

              {sheet.senses.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Sentidos
                  </h4>
                  <PillList items={sheet.senses.map((s) => `${senseLabel(s.sense)} ${s.range} ft`)} />
                </div>
              )}

              {sheet.defenses.resistances.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Resistências
                  </h4>
                  <PillList items={sheet.defenses.resistances.map((r) => damageLabel(r.damageType))} />
                </div>
              )}

              {(sheet.defenses.damageImmunities.length > 0 ||
                sheet.defenses.conditionImmunities.length > 0) && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Imunidades
                  </h4>
                  <PillList
                    items={[
                      ...sheet.defenses.damageImmunities.map((r) => damageLabel(r.damageType)),
                      ...sheet.defenses.conditionImmunities.map((c) => conditionLabel(c.condition)),
                    ]}
                  />
                </div>
              )}

              {sheet.defenses.vulnerabilities.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Vulnerabilidades
                  </h4>
                  <PillList items={sheet.defenses.vulnerabilities.map((v) => damageLabel(v.damageType))} />
                </div>
              )}
            </div>
          </section>

          {/* Proficiencies & Weapon Masteries */}
          <section className="tidy-table" data-tidy-section-key="proficiencies">
            <header className="tidy-table-header-row theme-dark">
              <div className="tidy-table-header-cell header-label-cell primary">
                <h3>Proficiências &amp; Maestrias</h3>
              </div>
            </header>
            <div className="item-table-body" style={{ padding: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="flexrow" style={{ gap: '0.5rem' }}>
                <span className="font-label-medium color-text-gold">Bônus de Proficiência:</span>
                <strong className="font-data-medium">{signed(sheet.proficiencyBonus)}</strong>
              </div>
              {sheet.proficiencies.armor.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Armaduras
                  </h4>
                  <PillList items={sheet.proficiencies.armor.map((id) => nameOf(id, names))} />
                </div>
              )}
              {sheet.proficiencies.weapons.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Armas
                  </h4>
                  <PillList items={sheet.proficiencies.weapons.map((id) => nameOf(id, names))} />
                </div>
              )}
              {sheet.weaponMasteries.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Maestrias de Armas
                  </h4>
                  <PillList items={sheet.weaponMasteries.map((id) => nameOf(id, names))} />
                </div>
              )}
              {sheet.proficiencies.languages.length > 0 && (
                <div>
                  <h4 className="font-weight-label color-text-gold" style={{ marginBottom: '0.25rem' }}>
                    Idiomas
                  </h4>
                  <PillList items={sheet.proficiencies.languages.map((id) => nameOf(id, names))} />
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
