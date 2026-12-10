import type { MouseEvent } from 'react';
import type { TidyAbilityEntry, TidyCharacterContext } from '../types';
import { FiligreeCard } from './FiligreeCard';
import { ProficiencyIndicator } from './ProficiencyIndicator';
import { SkillConfiguration } from './SkillConfiguration';
import { useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildSkillRollContextMenu } from '../context-menu/builders';
import { useTidySetting } from '../settings/store';

function SavingThrowRow({ ctx, ability, order }: { ctx: TidyCharacterContext; ability: TidyAbilityEntry; order: number }) {
  const { openMenu } = useTidyContextMenu();
  const [menusEnabled] = useTidySetting('useContextMenu');
  const label = 'Salvaguarda de ' + ability.label;
  const inspect = () => ctx.setDetail({ title: label, stat: ability.saveStat, signedTotal: true });
  const roll = () => { if (ctx.canEdit) ctx.actions.rollSave(ability.key); };
  const rollMode = ctx.canEdit ? ctx.roller?.rollWithMode : undefined;
  const menu = (event: MouseEvent) => {
    if (!menusEnabled || !ctx.canEdit) { event.preventDefault(); inspect(); return; }
    openMenu(event, buildSkillRollContextMenu({
      label, canRoll: ctx.canEdit, onRollNormal: roll, onInspect: inspect,
      onRollAdvantage: rollMode ? () => rollMode({ kind: 'save', ability: ability.key }, 'advantage') : undefined,
      onRollDisadvantage: rollMode ? () => rollMode({ kind: 'save', ability: ability.key }, 'disadvantage') : undefined,
    }), ctx.theme);
  };
  return <li style={{ order }} className="aux-config">
    <ProficiencyIndicator value={ability.saveProficient ? 1 : 0} name={ability.label} />
    <button type="button" className="button button-borderless use-ability-roll-button"
      data-tidy-sheet-part="ability-save-roller" data-has-roll-modes=""
      data-action="roll" data-type="save" data-ability={ability.key} disabled={!ctx.canEdit}
      onClick={roll} onContextMenu={menu} aria-label={label}>{ability.label}</button>
    <button type="button" className="modifier button button-borderless" title="Ver a conta" aria-label={'Ver modificadores de ' + label}
      onClick={inspect} onContextMenu={menu}>
      <span className="font-label-medium color-text-lightest">{ability.save.sign}</span>
      <span className="font-data-medium">{ability.save.value}</span>
    </button>
    <SkillConfiguration ctx={ctx} ability={ability} />
  </li>;
}

function ConcentrationRow({ ctx }: { ctx: TidyCharacterContext }) {
  const con = ctx.abilities.find(ability => ability.key === 'con');
  const { openMenu } = useTidyContextMenu();
  const [menusEnabled] = useTidySetting('useContextMenu');
  const explanation = 'Rolagem manual de Constituição; o Host resolve testes de concentração ao sofrer dano.';
  const inspect = () => { if (con) ctx.setDetail({ title: 'Salvaguarda de Constituição (base)', stat: con.saveStat, signedTotal: true }); };
  const roll = () => { if (ctx.canEdit) ctx.actions.rollConcentration(); };
  const rollMode = ctx.canEdit ? ctx.roller?.rollWithMode : undefined;
  const menu = (event: MouseEvent) => {
    if (!menusEnabled || !ctx.canEdit) { event.preventDefault(); inspect(); return; }
    openMenu(event, buildSkillRollContextMenu({
      label: 'Constituição (manual)', canRoll: ctx.canEdit, onRollNormal: roll, onInspect: inspect,
      onRollAdvantage: rollMode ? () => rollMode({ kind: 'save', ability: 'con' }, 'advantage') : undefined,
      onRollDisadvantage: rollMode ? () => rollMode({ kind: 'save', ability: 'con' }, 'disadvantage') : undefined,
    }), ctx.theme);
  };
  return <li style={{ order: 50 }} className="aux-config">
    {ctx.isConcentrating
      ? <i className="active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse"
          aria-label="Concentração ativa" title={ctx.character.concentration?.name} style={{ fontSize: 'var(--icon-size)' }} />
      : <i className="fas fa-head-side-brain color-text-gold" aria-hidden="true" />}
    <button type="button" className="button button-borderless use-ability-roll-button"
      data-tidy-sheet-part="ability-save-roller" data-has-roll-modes="" disabled={!ctx.canEdit}
      title={explanation} aria-label={'Concentração. ' + explanation} onClick={roll} onContextMenu={menu}>
      Concentração{ctx.isConcentrating ? ' (Ativa)' : ''}
    </button>
    <button type="button" className="modifier button button-borderless" disabled={!con}
      title="Modificador base de Constituição" onClick={inspect} onContextMenu={menu}>
      <span className="font-label-medium color-text-lightest">{ctx.concentrationSave.sign}</span>
      <span className="font-data-medium">{ctx.concentrationSave.value}</span>
    </button>
    {ctx.canEdit && ctx.unlocked && ctx.selectTab && ctx.slots.concentrationControl &&
      <button type="button" className="button button-borderless button-icon-only aux-config-target"
        data-action="showConfiguration" data-config="ability" data-ability="concentration"
        title="Abrir controle de concentração em Magias" aria-label="Abrir controle de concentração em Magias"
        onClick={() => ctx.selectTab?.('spellbook')}><i className="fa-solid fa-cog" aria-hidden="true" /></button>}
  </li>;
}

/** Direct adaptation of upstream character-parts/SavingThrowsCard.svelte. */
export function SavingThrowsCard({ ctx }: { ctx: TidyCharacterContext }) {
  const middle = Math.floor(ctx.abilities.length / 2);
  const { spellcasting } = ctx.sheet;
  const showConcentration = ctx.isConcentrating || spellcasting.classes.length > 0 ||
    spellcasting.granted.length > 0 || spellcasting.concentration.length > 0 || !!spellcasting.castable?.length;
  return <FiligreeCard className="saving-throws card">
    <div className="card-header use-ability-header flexrow">
      <i className="fa-solid fa-shield-heart color-icon-diminished" aria-hidden="true" />
      <h3 className="font-label-medium">Salvaguardas</h3>
      <span className="modifier-label color-text-lightest font-default-medium flexshrink">Mod.</span>
    </div>
    <ul className="saving-throws-ability-column unlist use-ability-list">
      {ctx.abilities.slice(0, middle).map((ability, index) => <SavingThrowRow key={ability.key} ctx={ctx} ability={ability} order={2 * index + 1} />)}
      {ctx.abilities.slice(middle).map((ability, index) => <SavingThrowRow key={ability.key} ctx={ctx} ability={ability} order={2 * index + 2} />)}
      {showConcentration && <ConcentrationRow ctx={ctx} />}
    </ul>
  </FiligreeCard>;
}
