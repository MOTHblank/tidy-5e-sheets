import { useState, type ReactNode } from 'react';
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

const FILIGREE_PATHS = {
  corner: "M 3 21.7 C 5.383 14.227 9.646 7.066 18.1 3.2 L 12.2 3.2 L 3 12.8 Z M 6.9 15.7 C 5.088 19.235 3.776 23.004 3 26.9 L 2.999 30 L 0 30 L 0 11.5 L 11 0 L 25 0 L 25 3.1 L 22.4 3.1 C 16.737 4.586 11.822 8.112 8.6 13 L 8.6 30 L 6.9 30 Z",
  block: "M 0 0 L 10 0 L 10 3.1 L 0 3.1 L 0 0 Z",
  inline: "M 0 10 L 0 0 L 2.99 0 L 2.989 10 L 0 10 Z M 6.9 10 L 6.9 0 L 8.6 0 L 8.6 10 L 6.9 10 Z",
};

function SidebarCard({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`filigree-card ${className}`}>
    <div className="backdrop" />
    {['top left', 'top right', 'bottom left', 'bottom right'].map((side) => <svg key={side} className={`filigree corner ${side}`} viewBox="0 0 25 30" preserveAspectRatio="none" aria-hidden="true"><path d={FILIGREE_PATHS.corner} /></svg>)}
    {['top', 'bottom'].map((side) => <svg key={side} className={`filigree block ${side}`} viewBox="0 0 10 30" preserveAspectRatio="none" aria-hidden="true"><path d={FILIGREE_PATHS.block} /></svg>)}
    {['left', 'right'].map((side) => <svg key={side} className={`filigree inline ${side}`} viewBox="0 0 25 10" preserveAspectRatio="none" aria-hidden="true"><path d={FILIGREE_PATHS.inline} /></svg>)}
    {children}
  </div>;
}

function TraitPillList({
  icon,
  label,
  items,
}: {
  icon: string;
  label: string;
  items: readonly string[];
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
              <li key={item} className="pill pill-medium trait-pill">
                <span className="label font-label-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function TidySidebar({ ctx, expanded }: TidySidebarProps) {
  const [sidebarTab, setSidebarTab] = useState<TidySidebarTabId>('skills');
  const [onlyProficient, setOnlyProficient] = useState(false);
  const { openMenu } = useTidyContextMenu();

  const { sheet, sheetView, canEdit, actions, setDetail, theme } = ctx;
  const { names } = sheetView;
  const visibleSkills = onlyProficient
    ? ctx.skills.filter((s) => s.proficiency !== 'none')
    : ctx.skills;

  const visionLines = formatVisionSummary(sheet.vision);
  const { defenses, proficiencies } = sheet;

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
              <i className="fas fa-star" aria-hidden="true" />
              <span className="sidebar-favorites-label">Favoritos</span>
            </button>
          </div>
        </div>
      </div>

      <div className="sidebar-tab-contents flexcol">
        {(sidebarTab === 'skills' || sidebarTab === 'skills-and-traits') && (
          <>
            <SidebarCard className="skills card">
              <div className="use-ability-header flexrow">
                <button
                  type="button"
                  className="button button-borderless skill-expand-button flex1"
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
                        {skill.abilityAbbr}<i className="fas fa-angle-down" aria-hidden="true" />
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
            </SidebarCard>

            {proficiencies.tools.length > 0 && (
              <SidebarCard className="tools card">
                <div className="use-ability-header flexrow">
                  <h3 className="font-label-medium flexrow">
                    <i className="fas fa-hammer" /> Ferramentas
                  </h3>
                </div>
                <ul className="tool-list unlist use-ability-list">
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
                </ul>
              </SidebarCard>
            )}
          </>
        )}

        {(sidebarTab === 'traits' || sidebarTab === 'skills-and-traits') && (
          <div className="list traits">
            <TraitPillList icon="fas fa-eye" label="Visão" items={visionLines} />
            <TraitPillList
              icon="fas fa-binoculars"
              label="Sentidos"
              items={sheet.senses.map((s) => `${senseLabel(s.sense)} ${s.range} ft`)}
            />
            <TraitPillList
              icon="fas fa-shield-halved"
              label="Resistências"
              items={defenses.resistances.map((r) => damageLabel(r.damageType))}
            />
            <TraitPillList
              icon="fas fa-shield"
              label="Imunidades"
              items={[
                ...defenses.damageImmunities.map((r) => damageLabel(r.damageType)),
                ...defenses.conditionImmunities.map((c) => conditionLabel(c.condition)),
              ]}
            />
            <TraitPillList
              icon="fas fa-heart-crack"
              label="Vulnerabilidades"
              items={defenses.vulnerabilities.map((r) => damageLabel(r.damageType))}
            />
            <TraitPillList
              icon="fas fa-vest"
              label="Armaduras"
              items={proficiencies.armor.map((id) => nameOf(id, names))}
            />
            <TraitPillList
              icon="fas fa-gavel"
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
          </div>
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
