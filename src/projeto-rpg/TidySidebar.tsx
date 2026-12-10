import { GameIcon } from './components/GameIcon';
import { useTidySetting, useTidySettingsStore } from './settings/store';
import { FiligreeCard } from './components/FiligreeCard';
import { useTidyContextMenu } from './context-menu/FloatingContextMenu';
import { buildSkillRollContextMenu } from './context-menu/builders';
import {
  conditionLabel,
  damageLabel,
  formatVisionSummary,
  nameOf,
  sizeLabel,
} from './labels';
import type { TidyCharacterContext } from './types';
import { CharacterSidebarConfiguration, useCharacterSidebarTabs } from './components/CharacterSidebarTabs';
import { TidyTabs } from './components/TidyTabs';
import { CharacterFavorites } from './components/CharacterFavorites';
import { FavoriteAction } from './components/TidyItemTable';
import { ProficiencyIndicator, proficiencyValue } from './components/ProficiencyIndicator';
import { SkillConfiguration } from './components/SkillConfiguration';
import { ActorTraitListEntry, type TraitPill } from './components/ActorTraitListEntry';
import { TidyPersistentTab, tabPanelAttributes } from './components/TidyPersistentTab';

interface TidySidebarProps {
  ctx: TidyCharacterContext;
  expanded: boolean;
}

/** SkillsCard and ToolsCard use filigree on Attributes, but not in sidebar tabs. */
export function CharacterSkillsCards({ ctx, showFiligree = false, visible = true }: { ctx: TidyCharacterContext; showFiligree?: boolean; visible?: boolean }) {
  const [skillsExpanded] = useTidySetting('characterSkillsExpanded');
  const [menusEnabled] = useTidySetting('useContextMenu');
  const store = useTidySettingsStore();
  const characterId = ctx.character.id;
  const readExpanded = (state: Record<string, boolean>) =>
    Object.hasOwn(state, characterId) ? state[characterId] !== false : true;
  const onlyProficient = !readExpanded(skillsExpanded);
  const toggleSkills = () => {
    const current = store.get('characterSkillsExpanded');
    store.set('characterSkillsExpanded', { ...current, [characterId]: !readExpanded(current) });
  };
  const { openMenu } = useTidyContextMenu();
  const { sheet, sheetView, canEdit, actions, setDetail, theme } = ctx;
  const { names } = sheetView;
  const { proficiencies } = sheet;
  const configurable = ctx.canEdit && ctx.unlocked && !!ctx.selectTab && (!!ctx.slots.buildPanel || (ctx.isGm && !!ctx.slots.adjustments));
  const visibleSkills = onlyProficient ? ctx.skills.filter(s => s.proficiency !== 'none') : ctx.skills;
  const skillsContent = <>
    <div className="use-ability-header flexrow">
                <button
                  type="button"
                  className="button button-borderless skill-expand-button"
                  aria-expanded={!onlyProficient}
                  title={onlyProficient ? 'Mostrar todas as perícias' : 'Mostrar só perícias proficientes'}
                  onClick={toggleSkills}
                >
                  <i className="fa-solid fa-briefcase" />
                  <h3 className="font-label-medium">
                    Perícias
                    <i className={`fa-solid fa-angle-right${onlyProficient ? '' : ' expanded'}`} />
                  </h3>
                  <span className="modifier-label color-text-lightest font-default-medium">Mod / Pass.</span>
                </button>
              </div>

              <ul className="skill-list unlist use-ability-list" data-tidy-sheet-part="skills-list">
                {visibleSkills.map((skill) => {
                  return (
                    <li key={skill.key} className="skill-list-item aux-config" data-key={skill.key}
                      data-tidy-sheet-part="skill-container" data-tooltip-direction={showFiligree ? undefined : "RIGHT"}>
                      <ProficiencyIndicator value={proficiencyValue(skill.proficiency)} name={skill.label} />
                      <button
                        type="button"
                        className="button button-borderless skill-ability font-label-medium color-text-gold-emphasis"
                        aria-label={`Opções de ${skill.label}`}
                        title={`Opções de ${skill.label}`}
                        onClick={(e) => openMenu(
                          e,
                          buildSkillRollContextMenu({
                            label: skill.label,
                            canRoll: canEdit,
                            isFavorite: ctx.favorites.has('skill:' + skill.key),
                            onToggleFavorite: () => ctx.toggleFavorite('skill:' + skill.key),
                            onRollNormal: () => actions.rollSkill(skill.key),
                            onInspect: () => setDetail({ title: skill.label, stat: skill.stat, signedTotal: true }),
                          }),
                          theme,
                        )}
                      >
                        {skill.abilityAbbr}
                      </button>
                      <button
                        type="button"
                        className="button button-borderless use-ability-roll-button"
                        data-tidy-sheet-part="skill-roller" data-action="roll" data-type="skill" data-key={skill.key} data-has-roll-modes=""
                        disabled={!canEdit}
                        aria-label={`Rolar ${skill.label}`}
                        title={`Rolar ${skill.label} (clique direito para ver a conta)`}
                        onClick={() => {
                          actions.rollSkill(skill.key);
                        }}
                        onContextMenu={(e) => {
                          openMenu(
                            e,
                            buildSkillRollContextMenu({
                              label: skill.label,
                              canRoll: canEdit,
                            isFavorite: ctx.favorites.has('skill:' + skill.key),
                            onToggleFavorite: () => ctx.toggleFavorite('skill:' + skill.key),
                              onRollNormal: () => {
                                actions.rollSkill(skill.key);
                              },
                              onInspect: () => {
                                setDetail({ title: skill.label, stat: skill.stat, signedTotal: true });
                              },
                            }),
                            theme,
                          );
                        }}
                      >
                        {skill.label}
                      </button>
                      <button
                        type="button"
                        className="modifier button button-borderless"
                        title="Ver a conta"
                        onClick={() => {
                          setDetail({ title: skill.label, stat: skill.stat, signedTotal: true });
                        }}
                      >
                        <span className="color-text-lightest font-label-medium">{skill.modifier.sign}</span>
                        <span className="font-data-medium">{skill.modifier.value}</span>
                      </button>
                      {configurable ? <SkillConfiguration ctx={ctx} skill={skill} visible={visible} /> : (
                        <span className="passive color-text-lighter" title={`Passiva: ${skill.passive}`}>{skill.passive}</span>
                      )}
                      {!menusEnabled && <FavoriteAction active={ctx.favorites.has('skill:' + skill.key)} toggle={() => ctx.toggleFavorite('skill:' + skill.key)} />}
                    </li>
                  );
                })}
              </ul>
  </>;
  const toolsContent = <>
    <div className="use-ability-header flexrow">
                  <div className="button button-borderless skill-expand-button view-only">
                    <i className={`fa-solid fa-hammer${showFiligree ? '' : ' color-icon-diminished'}`} />
                    <h3 className="font-label-medium"><span>Ferramentas</span></h3>
                    <span className="modifier-label color-text-lightest font-default-medium">Mod.</span>
                  </div>
                  <SkillConfiguration ctx={ctx} visible={visible} />
                </div>
                {proficiencies.tools.length > 0 ? <ul className="tool-list unlist use-ability-list">
                  {proficiencies.tools.map((tool) => (
                    <li key={tool.id} className="aux-config" data-key={tool.id} data-tooltip-direction={showFiligree ? undefined : "RIGHT"}>
                      <ProficiencyIndicator value={proficiencyValue(tool.level)} name={nameOf(tool.id, names)} />
                      <span className="use-ability-roll-button" title="O host não disponibiliza rolagem de ferramenta">{nameOf(tool.id, names)}</span>
                      <span className="modifier color-text-lighter" title="Modificador de ferramenta não disponibilizado pelo host">—</span>
                      <FavoriteAction active={ctx.favorites.has('tool:' + tool.id)} toggle={() => ctx.toggleFavorite('tool:' + tool.id)} />
                    </li>
                  ))}
                </ul> : <div className="tools-empty">Nenhuma ferramenta proficiente.</div>}
  </>;
  return <>
    {showFiligree ? <FiligreeCard className="skills card">{skillsContent}</FiligreeCard> : <div className="skills card">{skillsContent}</div>}
    {showFiligree ? <FiligreeCard className="tools card">{toolsContent}</FiligreeCard> : <div className="tools card">{toolsContent}</div>}
  </>;
}

export function CharacterTraitPills({ ctx, includeIdentity = false, visible = true }: { ctx: TidyCharacterContext; includeIdentity?: boolean; visible?: boolean }) {
  const { sheet, sheetView } = ctx;
  const { names } = sheetView;
  const { defenses, proficiencies } = sheet;
  const visionLines = formatVisionSummary(sheet.vision);
  const common = { ctx, visible, configButtonLocation: includeIdentity ? 'end' as const : 'label' as const };
  const labels = (values: readonly string[]): TraitPill[] => values.map(label => ({ label }));
  const sourceTitle = (sources?: readonly { name: string }[]) => sources?.map(source => source.name).join(' · ') || undefined;
  const defenseEntries = (values: readonly { damageType: string; sources?: readonly { name: string }[] }[]): TraitPill[] =>
    values.map(entry => ({ label: damageLabel(entry.damageType), key: entry.damageType, title: sourceTitle(entry.sources) }));
  return <div className="list traits">
            {includeIdentity && <>
              {sheet.classes.map((entry, index) => (
                <div key={entry.classId} className="list-entry">
                  <div className="list-label">{index === 0 && <h4 className="font-weight-label">Classe</h4>}</div>
                  <div className="list-content">
                    <div className="class-item">
                      <div className="flexrow">
                        <div className="list-values trait-class trait-item">
                          <span className="item-image-link"><GameIcon name="class" className="item-image flex0" /></span>
                          <span className="trait-name font-label-medium">{nameOf(entry.classId, names)}</span>
                          <div className="divider-dot" />
                          <span className="trait-class-level color-text-lighter font-label-medium">Nível</span>
                          <span className="font-data-medium color-text-default">{entry.level}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {sheet.speciesId && <div className="list-entry">
                <div className="list-label"><h4 className="font-weight-label">Espécie</h4></div>
                <div className="list-content"><div className="list-values trait-item"><span className="item-image-link"><GameIcon name="species" className="item-image flex0" /></span><span className="font-weight-label trait-name">{nameOf(sheet.speciesId, names)}</span></div></div>
              </div>}
              {sheet.backgroundId && <div className="list-entry">
                <div className="list-label"><h4 className="font-weight-label">Antecedente</h4></div>
                <div className="list-content"><div className="list-values trait-item"><span className="item-image-link"><GameIcon name="background" className="item-image flex0" /></span><span className="font-weight-label">{nameOf(sheet.backgroundId, names)}</span></div></div>
              </div>}
            </>}
            <ActorTraitListEntry {...common} icon="fas fa-ruler-combined" label="Tamanho" config="size"
              entries={sheet.size ? [{ label: sizeLabel(sheet.size) }] : []} />
            <ActorTraitListEntry {...common} icon="fas fa-rabbit-running" label="Deslocamentos" config="movement" preferAdjustments
              entries={ctx.speeds.map(speed => ({
                key: speed.key, label: speed.label, value: speed.value, units: speed.units,
                onClick: speed.stat ? () => ctx.setDetail({ title: speed.label, stat: speed.stat!, signedTotal: false }) : undefined,
              }))} />
            <ActorTraitListEntry {...common} icon="fas fa-eye" label="Sentidos" config="senses" preferAdjustments
              entries={ctx.senses.map(sense => ({ key: sense.key, label: sense.label, value: sense.value, units: sense.units }))} />
            <ActorTraitListEntry {...common} icon="fas fa-shield-halved" label="Resistências" trait="dr" pillClass="positive" preferAdjustments
              entries={defenseEntries(defenses.resistances)} />
            <ActorTraitListEntry {...common} icon="fas fa-shield" label="Imunidades a dano" trait="di" pillClass="positive" preferAdjustments
              entries={defenseEntries(defenses.damageImmunities)} />
            <ActorTraitListEntry {...common} icon="fas fa-shield-virus" label="Imunidades a condições" trait="ci" pillClass="positive" preferAdjustments
              entries={defenses.conditionImmunities.map(entry => ({ key: entry.condition, label: conditionLabel(entry.condition), title: sourceTitle(entry.sources) }))} />
            <ActorTraitListEntry {...common} icon="fas fa-heart-crack" label="Vulnerabilidades" trait="dv" pillClass="negative" preferAdjustments
              entries={defenseEntries(defenses.vulnerabilities)} />
            {defenses.damageReductions !== undefined && <ActorTraitListEntry {...common}
              icon="fas fa-heart-circle-plus" label="Modificação de dano" trait="dm" preferAdjustments
              entries={defenses.damageReductions.map(entry => ({
                label: damageLabel(entry.damageType), sign: '−', value: entry.amount, title: entry.source?.name,
              }))} />}
            <ActorTraitListEntry {...common} icon="fas fa-shield-quartered" label="Armaduras" trait="armor"
              entries={labels(proficiencies.armor.map(id => nameOf(id, names)))} />
            <ActorTraitListEntry {...common} icon="fas fa-swords" label="Armas" trait="weapon"
              entries={labels(proficiencies.weapons.map(id => nameOf(id, names)))} />
            <ActorTraitListEntry {...common} icon="fas fa-comments" label="Idiomas" trait="languages"
              entries={labels(proficiencies.languages.map(id => nameOf(id, names)))} />
            {/* Standalone host-only traits: preserve the original data after native groups. */}
            <ActorTraitListEntry {...common} icon="fas fa-eye" label="Visão" entries={labels(visionLines)} />
            <ActorTraitListEntry {...common} icon="fas fa-award" label="Maestrias" entries={labels(sheet.weaponMasteries.map(id => nameOf(id, names)))} />
            <ActorTraitListEntry {...common} icon="fas fa-star" label="Talentos" entries={labels(sheet.feats.map(f => f.source.name))} />
          </div>;
}

export function TidySidebar({ ctx, expanded }: TidySidebarProps) {
  const { tabs, ids, selectedTabId, select, configure } = useCharacterSidebarTabs(ctx.character.id);
  return (
    <div className={`sidebar flexcol${expanded ? ' expanded' : ''}`} data-tidy-sheet-part="sidebar-container" inert={!expanded}>
      <div className="sidebar-header" data-tidy-sheet-part="sidebar-header">
        <div className="flexrow">
          <TidyTabs tabs={tabs} selectedTabId={selectedTabId} onTabSelected={select}
            cssClass="sidebar-tab-strip button-group wrap" tabCssClass="button button-secondary button-toggle"
            showIcons={tabs.length < 3} label="Barra lateral" tabContext={ctx} />
          {ctx.canEdit && ctx.unlocked && <CharacterSidebarConfiguration ids={ids} onSave={configure} />}
        </div>
      </div>

      {tabs.map(tab => (
        <TidyPersistentTab key={tab.id} active={selectedTabId === tab.id}>
          <div {...tabPanelAttributes(tab.id, selectedTabId === tab.id, `tidy-tab ${tab.id} sidebar-tab-contents flexcol`)} aria-label={tab.title}>
            {(tab.id === 'skills' || tab.id === 'skills-and-traits') && <CharacterSkillsCards ctx={ctx} visible={expanded && selectedTabId === tab.id} />}
            {(tab.id === 'traits' || tab.id === 'skills-and-traits') && <CharacterTraitPills ctx={ctx} visible={expanded && selectedTabId === tab.id} />}
            {tab.id === 'favorites' && <CharacterFavorites ctx={ctx} visible={expanded && selectedTabId === tab.id} />}
          </div>
        </TidyPersistentTab>
      ))}
    </div>
  );
}
