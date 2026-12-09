import {
  CONDITION_LABEL,
  MAX_EXHAUSTION_LEVEL,
  TABLE_CONDITIONS,
  combatantOptions,
} from '../labels';
import { AdjustmentPanel } from '../components/AdjustmentPanel';
import type { TidyCharacterContext } from '../types';

export function EffectsTab({ ctx }: { ctx: TidyCharacterContext }) {
  const { character, view, canEdit, actions, slots } = ctx;
  const activeSet = new Set(character.conditions.active.map((a) => a.condition));
  const combatants = combatantOptions(view.state);

  return (
    <div className="tidy-tab active" data-tab="effects">
      <div className="tab-content">
        <div className="tidy-table-container">
          {/* Tidy 5e Quadrone Conditions Grid */}
          <section className="tidy-table" data-tidy-section-key="conditions">
            <header className="tidy-table-header-row theme-dark">
              <div className="tidy-table-header-cell header-label-cell primary">
                <h3>Condições</h3>
              </div>
            </header>

            <ul className="conditions-list">
              {TABLE_CONDITIONS.map((condition) => {
                const isActive = activeSet.has(condition);
                return (
                  <li
                    key={condition}
                    className={`condition${isActive ? ' active' : ''}`}
                    data-condition-id={condition}
                  >
                    <button
                      type="button"
                      className="unbutton flexrow"
                      style={{ width: '100%', gap: '0.45rem', padding: '0.35rem 0.5rem', alignItems: 'center' }}
                      disabled={!canEdit}
                      aria-pressed={isActive}
                      onClick={() => {
                        void actions.toggleCondition(condition, isActive);
                      }}
                    >
                      <i
                        className={`fas ${isActive ? 'fa-circle-check color-text-gold' : 'fa-circle color-text-lightest'}`}
                      />
                      <span className="font-label-medium">{CONDITION_LABEL[condition]}</span>
                    </button>
                  </li>
                );
              })}

              {/* Exhaustion tile */}
              <li className={`condition exhaustion${ctx.exhaustion > 0 ? ' active' : ''}`}>
                <div className="flexrow" style={{ width: '100%', gap: '0.35rem', padding: '0.35rem 0.5rem', alignItems: 'center' }}>
                  <i className={`fas fa-heart-pulse ${ctx.exhaustion > 0 ? 'color-text-gold' : 'color-text-lightest'}`} />
                  <span className="font-label-medium flex1">
                    {CONDITION_LABEL.exhaustion} ({ctx.exhaustion}/{MAX_EXHAUSTION_LEVEL})
                  </span>
                  {canEdit && (
                    <>
                      <button
                        type="button"
                        className="button button-borderless button-icon-only"
                        disabled={ctx.exhaustion <= 0}
                        aria-label="Diminuir exaustão"
                        onClick={() => {
                          void actions.setExhaustion(ctx.exhaustion - 1);
                        }}
                      >
                        <i className="fas fa-minus" />
                      </button>
                      <button
                        type="button"
                        className="button button-borderless button-icon-only"
                        disabled={ctx.exhaustion >= MAX_EXHAUSTION_LEVEL}
                        aria-label="Aumentar exaustão"
                        onClick={() => {
                          void actions.setExhaustion(ctx.exhaustion + 1);
                        }}
                      >
                        <i className="fas fa-plus" />
                      </button>
                    </>
                  )}
                </div>
              </li>
            </ul>
          </section>

          {/* Combat duration picker for conditions */}
          {canEdit && combatants.length > 0 && slots.conditionsControl && (
            <div className="tidy5e-embedded-panel">
              <h4 className="font-title-small color-text-gold" style={{ marginBottom: '0.35rem' }}>
                Condições com duração em combate
              </h4>
              {slots.conditionsControl({ ctx, combatants })}
            </div>
          )}

          {/* GM Adjustments (Active Effects equivalent in projeto_rpg) */}
          <div className="tidy5e-embedded-panel">
            {slots.adjustments ? slots.adjustments({ ctx }) : <AdjustmentPanel ctx={ctx} />}
          </div>
        </div>
      </div>
    </div>
  );
}
