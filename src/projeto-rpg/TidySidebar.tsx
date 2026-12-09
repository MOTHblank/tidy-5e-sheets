import { GameIcon } from './components/GameIcon';
import { useState } from 'react';
import { FiligreeCard } from './components/FiligreeCard';
import { useTidyContextMenu } from './context-menu/FloatingContextMenu';
import { buildFavoriteContextMenu, buildSkillRollContextMenu } from './context-menu/builders';
import {
  conditionLabel,
  damageLabel,
  formatVisionSummary,
  nameOf,
  senseLabel,
  signed,
} from './labels';
import type { TidyCharacterContext, TidySidebarTabId } from './types';

interface TidySidebarProps {
  ctx: TidyCharacterContext;
  expanded: boolean;
}

function proficiencyIcon(level: 'none' | 'half' | 'proficient' | 'expertise'): {
  icon: string;
  label: string;
  value: number;
} {
  switch (level) {
    case 'expertise':
      return { icon: 'fas fa-angles-up', label: 'Especialização', value: 2 };
    case 'proficient':
      return { icon: 'fas fa-circle', label: 'Proficiente', value: 1 };
    case 'half':
      return { icon: 'fas fa-circle-half-stroke', label: 'Meia proficiência', value: 0.5 };
    default:
      return { icon: 'far fa-circle', label: 'Sem proficiência', value: 0 };
  }
}

function TraitPillList({
  icon,
  label,
  items,
  pillClass = '',
}: {
  icon: string;
  label: string;
  items: readonly string[];
  pillClass?: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className="list-entry">
      <div className="list-label flexrow">
        <h4 className="font-weight-label">
          <i className={icon} /> {label}
        </h4>
      </div>
      <div className="list-content">
        <div className="list-values">
          <ul className="pills">
            {items.map((item) => (
              <li key={item} className={`pill pill-medium trait-pill${pillClass ? ' ' + pillClass : ''}`}>
                <span className="label font-label-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** SkillsCard and ToolsCard use filigree on Attributes, but not in sidebar tabs. */
export function CharacterSkillsCards({ ctx, showFiligree = false }: { ctx: TidyCharacterContext; showFiligree?: boolean }) {
  const [onlyProficient, setOnlyProficient] = useState(false);
  const { openMenu } = useTidyContextMenu();
  const { sheet, sheetView, canEdit, actions, setDetail, theme } = ctx;
  const { names } = sheetView;
  const { proficiencies } = sheet;
  const visibleSkills = onlyProficient ? ctx.skills.filter(s => s.proficiency !== 'none') : ctx.skills;
  const skillsContent = <>
    <div className="use-ability-header flexrow">
                <button
                  type="button"
                  className="button button-borderless skill-expand-button"
                  aria-expanded={!onlyProficient}
                  title={onlyProficient ? 'Mostrar todas as perícias' : 'Mostrar só perícias proficientes'}
                  onClick={() => {
                    setOnlyProficient((v) => !v);
                  }}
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
                  const prof = proficiencyIcon(skill.proficiency);
                  return (
                    <li key={skill.key} className="skill-list-item aux-config" data-key={skill.key}>
                      <span
                        className="proficiency"
                        data-proficiency={prof.value}
                        title={prof.label}
                        aria-label={prof.label}
                      >
                        <i className={prof.icon} />
                      </span>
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
                      <span className="passive color-text-lighter" title={`Passiva: ${skill.passive}`}>
                        {skill.passive}
                      </span>
                    </li>
                  );
                })}
              </ul>
  </>;
  const toolsContent = <>
    <div className="use-ability-header flexrow">
                  <div className="button button-borderless skill-expand-button view-only">
                    <i className="fa-solid fa-hammer" />
                    <h3 className="font-label-medium"><span>Ferramentas</span></h3>
                    <span className="modifier-label color-text-lightest font-default-medium">Mod.</span>
                  </div>
                </div>
                {proficiencies.tools.length > 0 ? <ul className="tool-list unlist use-ability-list">
                  {proficiencies.tools.map((tool) => (
                    <li key={tool.id} className="skill-list-item">
                      <span
                        className="proficiency"
                        data-proficiency={tool.level === 'expertise' ? 2 : 1}
                        title={tool.level === 'expertise' ? 'Especialização' : 'Proficiente'}
                      >
                        <i className={tool.level === 'expertise' ? 'fas fa-angles-up' : 'fas fa-circle'} />
                      </span>
                      <span className="flex1 font-default-medium">{nameOf(tool.id, names)}</span>
                    </li>
                  ))}
                </ul> : <div className="tools-empty">Nenhuma ferramenta proficiente.</div>}
  </>;
  return <>
    {showFiligree ? <FiligreeCard className="skills card">{skillsContent}</FiligreeCard> : <div className="skills card">{skillsContent}</div>}
    {showFiligree ? <FiligreeCard className="tools card">{toolsContent}</FiligreeCard> : <div className="tools card">{toolsContent}</div>}
  </>;
}

export function CharacterTraitPills({ ctx, includeIdentity = false }: { ctx: TidyCharacterContext; includeIdentity?: boolean }) {
  const { sheet, sheetView } = ctx;
  const { names } = sheetView;
  const { defenses, proficiencies } = sheet;
  const visionLines = formatVisionSummary(sheet.vision);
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
            <TraitPillList icon="fas fa-ruler-combined" label="Tamanho" items={sheet.size ? [sheet.size] : []} />
            <TraitPillList icon="fas fa-rabbit-running" label="Deslocamentos" items={ctx.speeds.map(speed => `${speed.label}: ${speed.value} ${speed.units}`)} />
            <TraitPillList icon="fas fa-eye" label="Visão" items={visionLines} />
            <TraitPillList
              icon="fas fa-eye"
              label="Sentidos"
              items={sheet.senses.map((s) => `${senseLabel(s.sense)} ${s.range} ft`)}
            />
            <TraitPillList
              icon="fas fa-shield-halved"
              label="Resistências"
              pillClass="positive"
              items={defenses.resistances.map((r) => damageLabel(r.damageType))}
            />
            <TraitPillList
              icon="fas fa-shield"
              label="Imunidades a dano"
              pillClass="positive"
              items={defenses.damageImmunities.map((r) => damageLabel(r.damageType))}
            />
            <TraitPillList icon="fas fa-shield-virus" label="Imunidades a condições" pillClass="positive"
              items={defenses.conditionImmunities.map((c) => conditionLabel(c.condition))}
            />
            <TraitPillList
              icon="fas fa-heart-crack"
              label="Vulnerabilidades"
              pillClass="negative"
              items={defenses.vulnerabilities.map((r) => damageLabel(r.damageType))}
            />
            <TraitPillList
              icon="fas fa-shield-quartered"
              label="Armaduras"
              items={proficiencies.armor.map((id) => nameOf(id, names))}
            />
            <TraitPillList
              icon="fas fa-swords"
              label="Armas"
              items={proficiencies.weapons.map((id) => nameOf(id, names))}
            />
            <TraitPillList
              icon="fas fa-award"
              label="Maestrias"
              items={sheet.weaponMasteries.map((id) => nameOf(id, names))}
            />
            <TraitPillList
              icon="fas fa-comments"
              label="Idiomas"
              items={proficiencies.languages.map((id) => nameOf(id, names))}
            />
            <TraitPillList
              icon="fas fa-star"
              label="Talentos"
              items={sheet.feats.map((f) => f.source.name)}
            />
          </div>;
}

export function TidySidebar({ ctx, expanded }: TidySidebarProps) {
  const [sidebarTab, setSidebarTab] = useState<TidySidebarTabId>('skills');
  const { openMenu } = useTidyContextMenu();

  const { sheet, setDetail, theme } = ctx;

  const favoriteAttacks = sheet.attacks.filter((a) => ctx.favorites.has(`attack:${a.instanceId}`));
  const favoriteItems = sheet.inventory.filter((i) => ctx.favorites.has(`item:${i.instanceId}`));
  const favoriteFeatures = sheet.features.filter((f) => ctx.favorites.has(`feature:${f.source.id}:${f.feature.id}`));

  return (
    <div className={`sidebar flexcol${expanded ? ' expanded' : ''}`} data-tidy-sheet-part="sidebar-container" inert={!expanded}>
      <div className="sidebar-header" data-tidy-sheet-part="sidebar-header">
        <div className="flexrow">
          <div className="sidebar-tab-strip button-group wrap flexrow flex1" role="tablist" aria-label="Barra lateral">
            <button
              type="button"
              role="tab"
              aria-selected={sidebarTab === 'skills'}
              className={`button button-secondary button-toggle${sidebarTab === 'skills' ? ' active' : ''}`}
              onClick={() => {
                setSidebarTab('skills');
              }}
            >
              Perícias
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sidebarTab === 'traits'}
              className={`button button-secondary button-toggle${sidebarTab === 'traits' ? ' active' : ''}`}
              onClick={() => {
                setSidebarTab('traits');
              }}
            >
              Traços
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sidebarTab === 'skills-and-traits'}
              className={`button button-secondary button-toggle${sidebarTab === 'skills-and-traits' ? ' active' : ''}`}
              title="Perícias & Traços combinados"
              onClick={() => {
                setSidebarTab('skills-and-traits');
              }}
            >
              Tudo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sidebarTab === 'favorites'}
              aria-label="Favoritos"
              title="Favoritos"
              className={`button button-secondary button-toggle${sidebarTab === 'favorites' ? ' active' : ''}`}
              onClick={() => {
                setSidebarTab('favorites');
              }}
            >
              Favoritos
            </button>
          </div>
        </div>
      </div>

      <div className="sidebar-tab-contents flexcol">
        {(sidebarTab === 'skills' || sidebarTab === 'skills-and-traits') && (
          <>
            <CharacterSkillsCards ctx={ctx} />
          </>
        )}

        {(sidebarTab === 'traits' || sidebarTab === 'skills-and-traits') && (
          <CharacterTraitPills ctx={ctx} />
        )}

        {sidebarTab === 'favorites' && (
          <div className="list favorites" style={{ padding: '0.25rem 0.5rem' }}>
            {favoriteAttacks.length === 0 && favoriteItems.length === 0 && favoriteFeatures.length === 0 ? (
              <p className="color-text-lighter font-default-small" style={{ padding: '0.5rem' }}>
                Clique na estrela em ataques, itens ou características para fixá-los aqui.
                {/* TODO(projeto_rpg): Persist favorites on Host once character flags exist in protocol. */}
              </p>
            ) : (
              <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {favoriteAttacks.map((a) => (
                  <li key={`fav-atk-${a.instanceId}`} className="flexrow" style={{ gap: '0.35rem' }}>
                    <button
                      type="button"
                      className="button button-secondary flex1"
                      style={{ justifyContent: 'space-between' }}
                      disabled={!ctx.roller}
                      onClick={() => {
                        ctx.roller?.attack(a);
                      }}
                      onContextMenu={(e) => {
                        openMenu(
                          e,
                          buildFavoriteContextMenu({
                            onUse: ctx.roller ? () => ctx.roller?.attack(a) : undefined,
                            onRemoveFavorite: () => {
                              ctx.toggleFavorite(`attack:${a.instanceId}`);
                            },
                          }),
                          theme,
                        );
                      }}
                    >
                      <span>
                        <i className="fas fa-sword" /> {a.name}
                      </span>
                      <strong>{signed(a.attack.total)}</strong>
                    </button>
                  </li>
                ))}
                {favoriteItems.map((item) => (
                  <li key={`fav-item-${item.instanceId}`} className="flexrow" style={{ gap: '0.35rem' }}>
                    <span className="pill pill-medium flex1">
                      <i className="fas fa-box-open" /> {item.name} ×{item.quantity}
                    </span>
                  </li>
                ))}
                {favoriteFeatures.map((f, idx) => (
                  <li key={`fav-feat-${f.source.id}-${f.feature.id}-${idx}`} className="flexrow" style={{ gap: '0.35rem' }}>
                    <button
                      type="button"
                      className="button button-secondary flex1"
                      style={{ justifyContent: 'flex-start' }}
                      onClick={() => {
                        setDetail({ title: f.feature.name, text: f.feature.description });
                      }}
                    >
                      <i className="fas fa-star" /> {f.feature.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
