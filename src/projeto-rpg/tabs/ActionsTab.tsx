import { useState } from 'react';
import { currentHitPoints, damageLabel, humanizeId, signed } from '../labels';
import type { TidyCharacterContext } from '../types';

export function ActionsTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { character, sheet, view, canEdit, roller, setDetail, slots } = ctx;
  const [search, setSearch] = useState('');
  const [attacksOpen, setAttacksOpen] = useState(true);

  const query = search.trim().toLowerCase();
  const filteredAttacks = sheet.attacks.filter(
    (a) => query === '' || a.name.toLowerCase().includes(query),
  );

  const inCombat =
    view.state.combat?.combatants.some(
      (c) => view.state.tokens[c.tokenId]?.characterId === character.id,
    ) ?? false;

  const targets = Object.values(view.state.tokens)
    .filter((t) => t.mapId === view.state.activeMapId && t.characterId !== character.id)
    .map((t) => ({ id: t.id, name: t.name }));

  const currentHp = currentHitPoints(sheet.hpMax.total, character.hp);
  const attackAction = sheet.attackAction ?? { attacks: 1, pactAttacks: 1 };
  const hasResourceSlots =
    slots.hitDiceControl !== undefined ||
    slots.resourcesControl !== undefined ||
    slots.heldInspiration !== undefined;

  return (
    <div className="tidy-tab active" data-tab="actions">
      {/* Action Bar */}
      <div className="action-bar">
        <div className="search-container flex1">
          <i className="fas fa-search" />
          <input
            type="search"
            className="search uninput"
            placeholder="Filtrar ataques e ações…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
          {search !== '' && (
            <button
              type="button"
              className="button button-borderless button-icon-only"
              aria-label="Limpar busca"
              onClick={() => {
                setSearch('');
              }}
            >
              <i className="fas fa-times" />
            </button>
          )}
        </div>
      </div>

      {/* Roll Modifiers Toolbar (Advantage / Disadvantage / Target / Riders / Mastery) */}
      {canEdit && slots.rollToolbar && (
        <div className="tidy5e-roll-toolbar-bar tidy5e-embedded-panel">
          {slots.rollToolbar({ ctx, targets })}
        </div>
      )}

      <div className="tab-content">
        <div className="tidy-table-container">
          {/* Attacks Table */}
          <section className="tidy-table" aria-label="Ataques" data-tidy-section-key="attacks">
            <header className="tidy-table-header-row theme-dark">
              <button
                type="button"
                className="tidy-table-header-cell header-label-cell primary unbutton flexrow"
                style={{ gap: '0.4rem', flex: '1 1 0%' }}
                onClick={() => {
                  setAttacksOpen((o) => !o);
                }}
              >
                <i className={`fas fa-chevron-${attacksOpen ? 'down' : 'right'} font-default-small`} />
                <h3>Ataques</h3>
                <span className="table-header-count">{filteredAttacks.length}</span>
                {(attackAction.attacks > 1 || attackAction.pactAttacks > 1) && (
                  <span className="font-default-small color-text-lighter" style={{ marginLeft: '0.5rem' }}>
                    ({attackAction.attacks} ataque{attackAction.attacks > 1 ? 's' : ''} por ação Attack)
                  </span>
                )}
              </button>
              <div className="tidy-table-header-cell" style={{ width: '3.75rem', flexShrink: 0, justifyContent: 'center' }}>
                Acerto
              </div>
              <div className="tidy-table-header-cell" style={{ width: '7.5rem', flexShrink: 0, justifyContent: 'center' }}>
                Dano
              </div>
              <div className="tidy-table-header-cell" style={{ width: '3.75rem', flexShrink: 0, justifyContent: 'center' }}>
                Alcance
              </div>
              <div className="tidy-table-header-cell" style={{ width: '10.75rem', flexShrink: 0, justifyContent: 'flex-end' }}>
                Ações
              </div>
            </header>

            {attacksOpen && (
              <div className="item-table-body">
                {filteredAttacks.length === 0 ? (
                  <div className="empty-state-container" style={{ padding: '0.75rem' }}>
                    <span className="color-text-lighter font-default-medium">
                      Nenhum ataque disponível. Equipe uma arma no Inventário.
                    </span>
                  </div>
                ) : (
                  filteredAttacks.map((a) => {
                    const bonus = a.damage.bonus.total;
                    const damageText = `${a.damage.dice}${bonus !== 0 ? signed(bonus) : ''} ${damageLabel(a.damage.type).toLowerCase()}`;
                    const reach = a.range ? `${a.range.normal}/${a.range.long} ft` : `${a.reach} ft`;
                    const favKey = `attack:${a.instanceId}`;
                    const isFav = ctx.favorites.has(favKey);

                    return (
                      <div key={a.instanceId} role="row" className="tidy-table-row flexrow" style={{ padding: '0.35rem 0.5rem', gap: '0.4rem' }}>
                        <div className="tidy-table-cell primary flex1 flexrow" style={{ gap: '0.45rem', minWidth: 0 }}>
                          <button
                            type="button"
                            className="button button-borderless button-icon-only"
                            title={isFav ? 'Remover dos favoritos' : 'Fixar nos favoritos'}
                            onClick={() => {
                              ctx.toggleFavorite(favKey);
                            }}
                          >
                            <i className={`${isFav ? 'fas color-text-gold' : 'far color-text-lightest'} fa-star`} />
                          </button>
                          <div className="flexcol" style={{ minWidth: 0 }}>
                            <span className="font-label-medium color-text-default" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {a.name}
                            </span>
                            <span className="font-default-small color-text-lighter">
                              {!a.proficient && 'Sem proficiência · '}
                              {a.pact && 'Arma do pacto · '}
                              {a.mastery?.available ? `Maestria: ${humanizeId(a.mastery.property)}` : ''}
                              {a.versatileDice ? ` · Versátil (${a.versatileDice})` : ''}
                            </span>
                          </div>
                        </div>

                        <div className="tidy-table-cell" style={{ width: '3.75rem', flexShrink: 0, justifyContent: 'center' }}>
                          <button
                            type="button"
                            className="button button-secondary button-small"
                            title="Ver conta do ataque"
                            onClick={() => {
                              setDetail({ title: `Ataque: ${a.name}`, stat: a.attack, signedTotal: true });
                            }}
                          >
                            {signed(a.attack.total)}
                          </button>
                        </div>

                        <div className="tidy-table-cell" style={{ width: '7.5rem', flexShrink: 0, justifyContent: 'center', textAlign: 'center' }}>
                          <button
                            type="button"
                            className="unbutton font-default-small color-text-default"
                            title="Ver conta do bônus de dano"
                            onClick={() => {
                              setDetail({ title: `Dano: ${a.name}`, stat: a.damage.bonus, signedTotal: true });
                            }}
                          >
                            {damageText}
                            {a.extraDamage.length > 0 && (
                              <span className="color-text-lighter">
                                {' '}
                                {a.extraDamage.map((x) => `+${x.dice} ${damageLabel(x.type).toLowerCase()}`).join(' ')}
                              </span>
                            )}
                          </button>
                        </div>

                        <div className="tidy-table-cell font-default-small color-text-lighter" style={{ width: '3.75rem', flexShrink: 0, justifyContent: 'center' }}>
                          {reach}
                        </div>

                        <div className="tidy-table-cell flexrow" style={{ width: '10.75rem', flexShrink: 0, justifyContent: 'flex-end', gap: '0.25rem' }}>
                          {roller && (
                            <>
                              <button
                                type="button"
                                className="button button-primary button-small"
                                aria-label="atacar"
                                title="Rolar ataque"
                                onClick={() => {
                                  roller.attack(a);
                                }}
                              >
                                <i className="fas fa-dice-d20" />
                              </button>
                              <button
                                type="button"
                                className="button button-secondary button-small"
                                title="Rolar dano"
                                onClick={() => {
                                  roller.damage(a.instanceId, false);
                                }}
                              >
                                Dano
                              </button>
                              <button
                                type="button"
                                className="button button-secondary button-small"
                                title="Rolar dano crítico"
                                onClick={() => {
                                  roller.damage(a.instanceId, true);
                                }}
                              >
                                Crit
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </section>

          {/* Death Saves Panel (when at 0 HP or active) */}
          {slots.deathSavesPanel?.({ ctx, currentHp, inCombat })}

          {/* Resources, Feature Uses, Hit Dice, Held Inspiration */}
          {hasResourceSlots && (
            <div className="tidy5e-embedded-panel">
              <h4 className="font-title-small color-text-gold" style={{ marginBottom: '0.4rem' }}>
                Recursos &amp; Dados de Vida
              </h4>
              {slots.hitDiceControl && (
                <div style={{ marginBottom: '0.5rem' }}>
                  {slots.hitDiceControl({ ctx })}
                </div>
              )}
              {slots.resourcesControl?.({ ctx })}
              {slots.heldInspiration?.({ ctx })}
            </div>
          )}

          {canEdit && slots.featureUses && (
            <div className="tidy5e-embedded-panel">
              {slots.featureUses({ ctx })}
            </div>
          )}

          {canEdit && view.state.activeMapId !== null && slots.saveEffectForm && (
            <div className="tidy5e-embedded-panel">
              {slots.saveEffectForm({ ctx, targets })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
