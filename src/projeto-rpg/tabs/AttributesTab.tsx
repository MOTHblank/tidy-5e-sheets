import { useTabPanelAttributes } from '../components/TidyPersistentTab';
import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildFavoriteContextMenu } from '../context-menu/builders';
import { PinCard } from '../components/QuadronePrimitives';
import { useSheetPins } from '../features/sections-and-columns';
import { FiligreeCard } from '../components/FiligreeCard';
import { GoldHeaderUnderline } from '../components/GoldHeaderUnderline';
import { CharacterSkillsCards, CharacterTraitPills } from '../TidySidebar';
import type { TidyCharacterContext } from '../types';

/** CharacterAttributesTab.svelte / SavingThrowsCard.svelte, upstream f4e01c7daae07fd1c2fd3b0f3bcf578914a75835. */
export function AttributesTab({ ctx }: { ctx: TidyCharacterContext }) {
  const panel = useTabPanelAttributes('attributes');
  const { character, sheet, canEdit, actions, setDetail, theme } = ctx;
  const { openMenu } = useTidyContextMenu();
  const { pins, togglePin } = useSheetPins(character.id);
  const middle = Math.ceil(ctx.abilities.length / 2);
  const abilities = ctx.abilities.slice(0, middle).flatMap((ability, index) => {
    const right = ctx.abilities[middle + index];
    return right ? [ability, right] : [ability];
  });

  return (
    <div {...panel}>
      <div className="tab-content">
        {/* Host-only pins remain available; not part of the native Attributes grid. */}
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
        <div className="columns">
          <div className="attributes-column">
            <CharacterSkillsCards ctx={ctx} showFiligree />
          </div>
          <div className="attributes-column">
            <FiligreeCard className="saving-throws card">
              <div className="card-header use-ability-header flexrow">
                <i className="fa-solid fa-shield-heart color-icon-diminished" />
                <h3 className="font-label-medium">Salvaguardas</h3>
                <span className="modifier-label color-text-lightest font-default-medium flexshrink">Mod.</span>
              </div>
              <ul className="saving-throws-ability-column unlist use-ability-list">
                {abilities.map(ability => (
                  <li key={ability.key} className="aux-config">
                    <span className="proficiency" data-proficiency={ability.saveProficient ? 1 : 0}
                      title={ability.saveProficient ? 'Proficiente' : 'Sem proficiência'}>
                      <i className={ability.saveProficient ? 'fas fa-circle' : 'far fa-circle'} />
                    </span>
                    <button type="button" className="button button-borderless use-ability-roll-button" disabled={!canEdit}
                      data-tidy-sheet-part="ability-save-roller" onClick={() => actions.rollSave(ability.key)}>{ability.label}</button>
                    <button type="button" className="modifier button button-borderless"
                      title="Ver a conta" onClick={() => setDetail({ title: ability.label, stat: ability.saveStat, signedTotal: true })}>
                      <span className="font-label-medium color-text-lightest">{ability.save.sign}</span>
                      <span className="font-data-medium">{ability.save.value}</span>
                    </button>
                  </li>
                ))}
                {(sheet.spellcasting.classes.length > 0 || sheet.spellcasting.granted.length > 0) && (
                  <li className="aux-config">
                    <i className={ctx.isConcentrating ? 'active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse' : 'fas fa-head-side-brain color-text-gold'} aria-hidden="true" />
                    <button type="button" className="button button-borderless use-ability-roll-button" disabled={!canEdit}
                      onClick={() => actions.rollConcentration()}>Concentração{ctx.isConcentrating ? ' (Ativa)' : ''}</button>
                    <span className="modifier">
                      <span className="font-label-medium color-text-lightest">{ctx.concentrationSave.sign}</span>
                      <span className="font-data-medium">{ctx.concentrationSave.value}</span>
                    </span>
                  </li>
                )}
              </ul>
            </FiligreeCard>
            <section className="character-traits">
              <div className="flexrow space-between character-traits-header">
                <div className="character-traits-title">
                  <h3 className="font-title-small">Traços do Personagem</h3>
                  <GoldHeaderUnderline />
                </div>
              </div>
              <CharacterTraitPills ctx={ctx} includeIdentity />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
