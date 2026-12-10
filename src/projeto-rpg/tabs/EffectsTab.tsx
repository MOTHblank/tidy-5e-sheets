import { useTabPanelAttributes } from '../components/TidyPersistentTab';
import { GameIcon } from '../components/GameIcon';
import {
  CONDITION_LABEL,
  MAX_EXHAUSTION_LEVEL,
  TABLE_CONDITIONS,
  combatantOptions,
} from '../labels';
import { FavoriteAction } from '../components/TidyItemTable';
import { FieldToggle } from '../components/FieldToggle';
import { AdjustmentPanel } from '../components/AdjustmentPanel';
import type { TidyCharacterContext } from '../types';

export function EffectsTab({ ctx }: { ctx: TidyCharacterContext }) {
  const panel = useTabPanelAttributes('effects');
  const { character, view, canEdit, actions, slots } = ctx;
  const activeSet = new Set(character.conditions.active.map((a) => a.condition));
  const combatants = combatantOptions(view.state);

  return (
    <div {...panel}>
      <div className="tab-content">
        <div className="tidy-table-container">
          {/* GM Adjustments (Active Effects equivalent in projeto_rpg) */}
          <div className="tidy5e-embedded-panel">
            {slots.adjustments ? slots.adjustments({ ctx }) : <AdjustmentPanel ctx={ctx} />}
          </div>

          {/* ActorConditionsQuadrone.svelte */}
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
                    <div className="condition-toggle-label effect-toggle" data-tidy-sheet-part="condition-toggle">
                      <GameIcon name={condition} />
                      <span className="flex1 truncate">{CONDITION_LABEL[condition]}</span>
                      <FieldToggle checked={isActive} disabled={!canEdit} label={CONDITION_LABEL[condition]}
                        onChange={() => { void actions.toggleCondition(condition, isActive); }} />
                      <FavoriteAction active={ctx.favorites.has('condition:' + condition)} toggle={() => ctx.toggleFavorite('condition:' + condition)} />
                    </div>
                  </li>
                );
              })}

              {/* Exhaustion tile */}
              <li className={`condition exhaustion${ctx.exhaustion > 0 ? ' active' : ''}`} data-condition-id="exhaustion">
                <div className="condition-toggle-label effect-toggle" data-tidy-sheet-part="condition-toggle">
                  <GameIcon name="exhaustion" />
                  <span className="flex1 truncate">{CONDITION_LABEL.exhaustion}</span>
                  <article className={`tidy-inline-quantity-tracker${!canEdit ? ' disabled' : ''}`}>
                    <button type="button" className="unbutton command decrementer" disabled={!canEdit || ctx.exhaustion <= 0} aria-label="Diminuir exaustão"
                      onClick={() => { void actions.setExhaustion(ctx.exhaustion - 1); }}><i className="fa-solid fa-minus" /></button>
                    <span className="quantity-tracker-input-wrapper">
                      <input type="text" className="uninput quantity-tracker-input" aria-label="Exaustão" value={ctx.exhaustion} readOnly disabled={!canEdit} />
                    </span>
                    <button type="button" className="unbutton command incrementer" disabled={!canEdit || ctx.exhaustion >= MAX_EXHAUSTION_LEVEL} aria-label="Aumentar exaustão"
                      onClick={() => { void actions.setExhaustion(ctx.exhaustion + 1); }}><i className="fa-solid fa-plus" /></button>
                  </article>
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


        </div>
      </div>
    </div>
  );
}
