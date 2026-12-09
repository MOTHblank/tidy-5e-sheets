import { Fragment, type CSSProperties, useEffect, useRef, useState } from 'react';
import type { ProjetoRpgTabDefinition } from './ProjetoRpgTidyApi';
import { MAX_EXHAUSTION_LEVEL } from './labels';
import { useTidySetting } from './settings/store';
import { useCharacterAbilityLayout } from './components/character-ability-layout';
import type { PortraitShape, TidyCharacterContext, TidyTabId } from './types';

interface TidyHeaderProps {
  ctx: TidyCharacterContext;
  activeTab: TidyTabId;
  onSelectTab: (tab: TidyTabId) => void;
  customTabs?: readonly ProjetoRpgTabDefinition[];
  sidebarExpanded: boolean;
  onToggleSidebar: () => void;
  onOpenScoreEditor: () => void;
}

const TABS: readonly { id: TidyTabId; label: string; icon: string }[] = [
  { id: 'actions', label: 'Ações', icon: 'fas fa-dice-d20' },
  { id: 'attributes', label: 'Atributos', icon: 'fas fa-sliders' },
  { id: 'inventory', label: 'Inventário', icon: 'fas fa-box-open' },
  { id: 'spellbook', label: 'Magias', icon: 'fas fa-wand-sparkles' },
  { id: 'features', label: 'Características', icon: 'fas fa-star' },
  { id: 'effects', label: 'Efeitos', icon: 'fas fa-bolt' },
  { id: 'biography', label: 'Biografia', icon: 'fas fa-book-open' },
  { id: 'journal', label: 'Diário', icon: 'fas fa-feather' },
  { id: 'bastion', label: 'Bastião', icon: 'fas fa-chess-rook' },
];

const PORTRAIT_SHAPES: readonly { shape: PortraitShape; label: string; icon: string }[] = [
  { shape: 'round', label: 'Redondo', icon: 'fa-circle-user' },
  { shape: 'square', label: 'Quadrado', icon: 'fa-square-user' },
  { shape: 'transparent', label: 'Transparente', icon: 'fa-user' },
  { shape: 'token', label: 'Token', icon: 'fa-circle' },
];

export function TidyHeader({
  ctx,
  activeTab,
  onSelectTab,
  customTabs = [],
  sidebarExpanded,
  onToggleSidebar,
  onOpenScoreEditor,
}: TidyHeaderProps) {
  const { character, sheet, canEdit, unlocked, actions, setDetail } = ctx;
  const [swapAbilityScoreAndBonus] = useTidySetting('swapAbilityScoreAndBonus');
  const headerRef = useRef<HTMLElement>(null);
  const abilityLayout = useCharacterAbilityLayout(headerRef, ctx.abilities.length);
  const tabs = [...TABS.map(tab => ({ id: tab.id, title: tab.label, iconClass: tab.icon })), ...customTabs];
  const selectedTab = tabs.some(tab => tab.id === activeTab) ? activeTab : (tabs[0]?.id ?? 'actions');
  useEffect(() => {
    if (selectedTab !== activeTab) onSelectTab(selectedTab);
  }, [selectedTab, activeTab, onSelectTab]);

  // Name inline editing (when unlocked)
  const [nameDraft, setNameDraft] = useState(character.name);
  const [seenName, setSeenName] = useState(character.name);
  if (seenName !== character.name) {
    setSeenName(character.name);
    setNameDraft(character.name);
  }

  // HP direct/delta input
  const [hpInputFocused, setHpInputFocused] = useState(false);
  const [hpDraft, setHpDraft] = useState(String(ctx.hp.value));
  const hpInputRef = useRef<HTMLInputElement | null>(null);

  // Temp HP / Temp Max overlay bar
  const [hpOverlayOpen, setHpOverlayOpen] = useState(false);
  const [tempDraft, setTempDraft] = useState(String(ctx.hp.temp));
  const [tempMaxDraft, setTempMaxDraft] = useState(String(ctx.hp.max));
  const tempInputRef = useRef<HTMLInputElement | null>(null);
  const maxInputRef = useRef<HTMLInputElement | null>(null);
  const [hpOverlayTarget, setHpOverlayTarget] = useState<'temp' | 'max'>('temp');

  // Exhaustion bar toggle
  const [exhaustionBarFocused, setExhaustionBarFocused] = useState(false);

  const openHpInput = (): void => {
    setHpDraft(String(ctx.hp.value));
    setHpInputFocused(true);
  };

  const openHpOverlay = (target: 'temp' | 'max' = 'temp'): void => {
    setHpOverlayTarget(target === 'max' && ctx.isGm ? 'max' : 'temp');
    setTempDraft(String(ctx.hp.temp));
    setTempMaxDraft(String(ctx.hp.max));
    setHpOverlayOpen(true);
  };

  useEffect(() => {
    if (hpInputFocused) {
      hpInputRef.current?.focus();
      hpInputRef.current?.select();
    }
  }, [hpInputFocused]);

  useEffect(() => {
    if (hpOverlayOpen) {
      const input = hpOverlayTarget === 'max' ? maxInputRef.current : tempInputRef.current;
      input?.focus();
      input?.select();
    }
  }, [hpOverlayOpen, hpOverlayTarget]);

  const commitHp = (): void => {
    setHpInputFocused(false);
    if (hpDraft.trim() !== String(ctx.hp.value)) {
      void actions.applyHpValue(hpDraft);
    }
  };

  const commitTempHp = (): void => {
    if (tempDraft.trim() !== String(ctx.hp.temp)) {
      void actions.applyTempHp(tempDraft);
    }
    setHpOverlayOpen(false);
  };

  const actorIsDead =
    character.deathSaves.dead ||
    (ctx.hp.value === 0 && ctx.hp.max > 0 && character.deathSaves.failures >= 3 && character.deathSaves.successes < 3);

  const hasHeldInspiration = character.inspiration !== null;
  const hasHeroicInspiration = character.heroicInspiration === true;

  return (
    <header ref={headerRef} className="sheet-header flexcol">
      <div className="sheet-header-content flexrow">
        <div className="actor-details-container flexcol">
          {/* Context Row: Name + Rest buttons + Subtitle + Inspiration + Level/PB */}
          <div className="actor-context-row flexrow">
            <div className="flexcol flex1">
              <div className="actor-details-name-row" data-tidy-sheet-part="name-header-row">
                {unlocked && canEdit ? (
                  <input
                    type="text"
                    className="actor-name flex1 h1"
                    data-tidy-sheet-part="actor-name"
                    aria-label="Nome do personagem"
                    maxLength={100}
                    value={nameDraft}
                    onChange={(e) => {
                      setNameDraft(e.target.value);
                    }}
                    onBlur={() => {
                      void actions.rename(nameDraft);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.currentTarget.blur();
                      } else if (e.key === 'Escape') {
                        setNameDraft(character.name);
                        e.currentTarget.blur();
                      }
                    }}
                  />
                ) : (
                  <h1 className="actor-name flex1" data-tidy-sheet-part="actor-name" title={character.name}>
                    <a
                      className="cursor highlight-on-hover"
                      role="button"
                      tabIndex={0}
                      aria-label="Copiar nome do personagem"
                      onClick={() => {
                        void (async () => {
                          try { await navigator.clipboard.writeText(character.name); }
                          catch { ctx.setErrorBanner('Não foi possível copiar o nome.'); }
                        })();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.currentTarget.click();
                        }
                      }}
                    >
                      {character.name}
                    </a>
                  </h1>
                )}

                {canEdit && (
                  <div className="sheet-header-actions flexrow" data-tidy-sheet-part="sheet-header-actions-container">
                    <button
                      type="button"
                      className="button button-icon-only button-gold"
                      title={ctx.isGm ? 'Iniciar descanso curto' : 'Descanso curto (somente o mestre inicia descansos na mesa)'}
                      aria-label="Descanso curto"
                      disabled={!ctx.isGm || ctx.view.state.combat !== null}
                      onClick={() => {
                        void actions.startRest('short');
                      }}
                    >
                      <i className="fas fa-utensils" />
                    </button>
                    <button
                      type="button"
                      className="button button-icon-only button-gold"
                      title={ctx.isGm ? 'Iniciar descanso longo' : 'Descanso longo (somente o mestre inicia descansos na mesa)'}
                      aria-label="Descanso longo"
                      disabled={!ctx.isGm || ctx.view.state.combat !== null}
                      onClick={() => {
                        void actions.startRest('long');
                      }}
                    >
                      <i className="fas fa-campground" />
                    </button>
                  </div>
                )}
              </div>

              {/* Character Subtitle Row */}
              <div className="actor-details-subtitle-row" data-tidy-sheet-part="actor-details-row">
                <div className="actor-subtitle flexrow" data-tidy-sheet-part="subtitle-row">
                  {ctx.speeds.map((sp) => (
                    <Fragment key={sp.key}>
                      <span className="speed main-speed">
                        <button
                          type="button"
                          className="unbutton"
                          title="Ver origem do deslocamento"
                          onClick={() => {
                            if (sp.stat) setDetail({ title: sp.label, stat: sp.stat, signedTotal: false });
                          }}
                        >
                          <span className="color-text-gold font-label-medium">{sp.label}</span>{' '}
                          <span className="color-text-default font-data-medium">{sp.value}</span>{' '}
                          <span className="color-text-lighter font-label-medium">{sp.units}</span>
                        </button>
                      </span>
                      <div className="divider-dot" />
                    </Fragment>
                  ))}

                  {ctx.senses.map((sense) => (
                    <Fragment key={sense.key}>
                      <span className="sense main-sense hide-under-600">
                        <span className="color-text-gold font-label-medium">{sense.label}</span>{' '}
                        <span className="color-text-default font-data-medium">{sense.value}</span>{' '}
                        <span className="color-text-lighter font-label-medium">{sense.units}</span>
                      </span>
                      <div className="divider-dot hide-under-600" />
                    </Fragment>
                  ))}

                  {ctx.sizeLabel && (
                    <>
                      <span className="size">
                        <span className="font-label-medium color-text-gold">{ctx.sizeLabel}</span>
                      </span>
                      <div className="divider-dot" />
                    </>
                  )}

                  {ctx.speciesName && (
                    <>
                      <span className="species hide-under-600">
                        <span className="font-label-medium color-text-gold">{ctx.speciesName}</span>
                      </span>
                      <div className="divider-dot hide-under-600" />
                    </>
                  )}

                  {ctx.bioStub.alignment && (
                    <>
                      <span className="alignment hide-under-700">
                        <span className="font-label-medium color-text-gold">{ctx.bioStub.alignment}</span>
                      </span>
                      <div className="divider-dot hide-under-700" />
                    </>
                  )}

                  {ctx.classes.map((entry, i) => (
                    <Fragment key={entry.classId}>
                      <span className="class">
                        <span className="color-text-gold font-label-medium">{entry.name}</span>{' '}
                        <span className="color-text-default font-data-medium">{entry.levels}</span>
                        {entry.spellcasting && (
                          <>
                            <span className="color-text-lighter font-label-medium dc">
                              {entry.spellcasting.ability} CD
                            </span>{' '}
                            <span className="color-text-default font-data-medium">{entry.spellcasting.dc}</span>
                          </>
                        )}
                      </span>
                      {i < ctx.classes.length - 1 && <div className="divider-dot" />}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Inspiration + Level / Proficiency Bonus */}
            <div className="level-container flex0 flexrow">
              <div
                className={`inspiration-badge theme-dark ${hasHeldInspiration ? 'stacked' : 'single'}`}
                data-tidy-sheet-part="inspiration-tracker-container"
              >
                <button
                  type="button"
                  className={`inspiration button button-borderless button-icon-only ${hasHeldInspiration ? 'stacked' : 'single'}${hasHeroicInspiration || hasHeldInspiration ? ' inspired' : ''}`}
                  aria-label="Inspiração Heroica"
                  aria-pressed={hasHeroicInspiration}
                  disabled={!canEdit && !hasHeldInspiration}
                  title={
                    hasHeroicInspiration
                      ? 'Inspiração Heroica ativa — clique para gastar/desativar'
                      : character.inspiration
                        ? `${character.inspiration.name} (${character.inspiration.dice}) — clique para ativar Inspiração Heroica`
                        : 'Inspiração Heroica — clique para ativar'
                  }
                  onClick={() => {
                    if (canEdit) {
                      void actions.setHeroicInspiration(!hasHeroicInspiration);
                    } else if (character.inspiration) {
                      setDetail({
                        title: character.inspiration.name,
                        text: `Dado guardado: ${character.inspiration.dice} (concedido por ${character.inspiration.giverName}).`,
                      });
                    }
                  }}
                >
                  {hasHeldInspiration && (
                    <span className="inspiration-level theme-dark">
                      <span className="level font-data-small color-text-inverse">{character.inspiration?.dice}</span>
                    </span>
                  )}
                </button>
              </div>

              <div className="level-block">
                <span className="level bonus font-data-xlarge color-text-default" title="Nível do personagem">
                  {sheet.level}
                </span>
                <div className="proficiency-bonus flexrow" title="Bônus de Proficiência">
                  <span className="label font-label-medium color-text-gold">BP</span>
                  <span className="modifier font-label-medium color-text-lightest">{ctx.proficiencyBonus.sign}</span>
                  <span className="value font-data-medium color-text-default">{ctx.proficiencyBonus.value}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Abilities Row: AC Shield + 6 Ability Badges + Initiative & Concentration */}
          <div className={`abilities-container${abilityLayout ? ` ${abilityLayout}` : ''}${ctx.abilities.length > 6 ? ' abilities-overflow' : ''}`}>
            <div className="abilities-container-inner">
            <div className="ac-container flexcol aux-config">
              <div
                className="shield pointer"
                role="button"
                tabIndex={0}
                title="Classe de Armadura — clique para ver a conta"
                onClick={() => {
                  setDetail({ title: 'Classe de Armadura', stat: sheet.ac, signedTotal: false });
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDetail({ title: 'Classe de Armadura', stat: sheet.ac, signedTotal: false });
                  }
                }}
              >
                <span className="ac-value color-text-default">{sheet.ac.total}</span>
                <span className="ac-label font-label-medium color-text-gold">CA</span>
              </div>
              <div className="ability-labels flexcol">
                <span className="label font-label-medium color-text-gold">{swapAbilityScoreAndBonus ? 'Mod.' : 'Valor'}</span>
                <span className="divider" />
                <span className="label font-label-medium color-text-gold">Salv.</span>
              </div>
            </div>

            {ctx.abilities.map((ability) => (
              <div
                key={ability.key}
                className={`ability aux-config ${ability.key}${ability.saveProficient ? ' has-proficiency' : ''}`}
                data-tidy-sheet-part="ability-container"
              >
                <div
                  className={`ability-bonus-container${ability.saveProficient ? ' proficient' : ''}`}
                  data-tidy-sheet-part="ability-mod-container"
                >
                  {swapAbilityScoreAndBonus ? (
                    <button
                      type="button"
                      className="button-borderless ability-roll-button modifier-swapped"
                      data-tidy-sheet-part="ability-score"
                      title={unlocked && canEdit ? `Editar atributos (${ability.label})` : `${ability.label}: ${ability.score} — clique para ver a conta`}
                      onClick={() => {
                        if (unlocked && canEdit) onOpenScoreEditor();
                        else setDetail({ title: ability.label, stat: ability.stat, signedTotal: false });
                      }}
                    >
                      <span className="ability-abbr color-text-gold">{ability.abbr}</span>
                      <span className="ability-label-container">
                        <span className="value bonus font-data-xlarge color-text-default" data-tidy-sheet-part="ability-value">{ability.score}</span>
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="button-borderless ability-roll-button"
                      data-tidy-sheet-part="ability-roller"
                      title={`Rolar teste de ${ability.label} (clique direito para ver a conta)`}
                      disabled={!canEdit}
                      onClick={() => {
                        actions.rollAbility(ability.key);
                      }}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setDetail({ title: ability.label, stat: ability.stat, signedTotal: false });
                      }}
                    >
                      <span className="ability-abbr color-text-gold">{ability.abbr}</span>
                      <span className="ability-label-container">
                        <span className="modifier font-label-xlarge color-text-lightest" data-tidy-sheet-part="ability-mod">
                          {ability.mod.sign}
                        </span>
                        <span className="value bonus font-data-xlarge color-text-default" data-tidy-sheet-part="ability-value">
                          {ability.mod.value}
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                <div className={`ability-score-container${swapAbilityScoreAndBonus ? ' modifier-swapped' : ''}`}>
                  {swapAbilityScoreAndBonus ? (
                    <button
                      type="button"
                      className="button-borderless ability-score modifier-swapped"
                      data-tidy-sheet-part="ability-roller"
                      title={`Rolar teste de ${ability.label} (clique direito para ver a conta)`}
                      disabled={!canEdit}
                      onClick={() => actions.rollAbility(ability.key)}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setDetail({ title: ability.label, stat: ability.stat, signedTotal: false });
                      }}
                    >
                      <span className="modifier font-default-large color-text-lightest" data-tidy-sheet-part="ability-mod">{ability.mod.sign}</span>
                      <span className="font-label-large color-text-default" data-tidy-sheet-part="ability-value">{ability.mod.value}</span>
                      {ability.saveProficient && (
                        <span className={`ability-proficiency-indicator${unlocked ? ' config-button-visible' : ''}`} />
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="ability-score unbutton"
                      title={unlocked ? `Editar atributos (${ability.label}: ${ability.score})` : `${ability.label}: ${ability.score} — clique para ver a conta`}
                      data-tidy-sheet-part="ability-score"
                      onClick={() => {
                        if (unlocked && canEdit) {
                          onOpenScoreEditor();
                        } else {
                          setDetail({ title: ability.label, stat: ability.stat, signedTotal: false });
                        }
                      }}
                    >
                      <span className="font-title-small color-text-default">{ability.score}</span>
                      {ability.saveProficient && (
                        <span className={`ability-proficiency-indicator${unlocked ? ' config-button-visible' : ''}`} />
                      )}
                    </button>
                  )}
                  {canEdit && (
                    <button
                      type="button"
                      aria-label={`Editar atributos (${ability.label})`}
                      title="Abrir editor de atributos base"
                      className={`button button-borderless button-icon-only button-config aux-config-target${unlocked ? '' : ' hidden'}`}
                      onClick={onOpenScoreEditor}
                    >
                      <i className="fas fa-cog" />
                    </button>
                  )}
                </div>

                <div className="ability-save-container">
                  <button
                    type="button"
                    aria-label={`Rolar salvaguarda de ${ability.label}`}
                    title={`Rolar salvaguarda de ${ability.label} (clique direito para ver a conta)`}
                    className="button-borderless ability-save flexrow saving-throw"
                    data-tidy-sheet-part="ability-save-roller"
                    disabled={!canEdit}
                    onClick={() => {
                      actions.rollSave(ability.key);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setDetail({ title: `Salvaguarda de ${ability.label}`, stat: ability.saveStat, signedTotal: true });
                    }}
                  >
                    <span className="modifier font-label-medium color-text-lightest">{ability.save.sign}</span>
                    <span className="value save font-data-medium color-text-default">{ability.save.value}</span>
                    <span className="icon">
                      <i className="fas fa-shield-heart" />
                    </span>
                  </button>
                </div>
              </div>
            ))}

            {/* Initiative & Concentration Column */}
            <div className="ability initiative flexcol aux-config">
              <div className={`initiative-score-container${Number(ctx.initiative.value) >= 10 ? ' double-digit' : ''}`} title="Iniciativa — clique para rolar, clique direito para ver a conta">
                <button
                  type="button"
                  className="ability-roll-button button-borderless"
                  disabled={!canEdit}
                  onClick={() => {
                    actions.rollInitiative();
                  }}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setDetail({ title: 'Iniciativa', stat: sheet.initiative, signedTotal: true });
                  }}
                >
                  <span className="ability-abbr color-text-gold">INI</span>
                  <span className="ability-label-container initiative-bonus">
                    <span className="modifier color-text-lightest">{ctx.initiative.sign}</span>
                    <span className="bonus color-text-default">{ctx.initiative.value}</span>
                  </span>
                </button>
              </div>

              <div className="concentration flexcol aux-config">
                <div className="flexrow concentration-bonus">
                  {ctx.isConcentrating ? (
                    <i
                      className="active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse color-text-gold-emphasis"
                      title={`Concentrando em ${character.concentration?.name ?? 'magia'}`}
                    />
                  ) : (
                    <i className="fas fa-head-side-brain color-text-gold" />
                  )}
                  <span className="modifier font-label-medium color-text-lightest">{ctx.concentrationSave.sign}</span>
                  <span className="value font-data-medium color-text-default">{ctx.concentrationSave.value}</span>
                </div>
                <button
                  type="button"
                  className="unbutton concentration-roll-button"
                  disabled={!canEdit}
                  title="Rolar salvaguarda de Concentração (CON)"
                  onClick={() => {
                    actions.rollConcentration();
                  }}
                >
                  <span className="label font-label-medium color-text-gold">Concentração</span>
                </button>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Right side: Portrait + Death Saves Overlay + HP / Hit Dice / Exhaustion Vitals */}
        <div className="actor-vitals-container" data-tidy-sheet-part="actor-vitals-container">
          <div
            className={`actor-image ${ctx.portraitShape}${ctx.showDeathSaves ? ' death-saves-open' : ''}${actorIsDead ? ' dead' : ''}${canEdit && unlocked ? ' portrait-editable' : ''}`}
            style={{ position: 'relative' }}
            role={canEdit && unlocked ? 'button' : undefined}
            tabIndex={canEdit && unlocked ? 0 : undefined}
            aria-label={canEdit && unlocked ? 'Escolher retrato do personagem' : undefined}
            title={canEdit && unlocked ? 'Clique para escolher retrato / token' : 'Retrato do personagem'}
            onClick={() => {
              if (canEdit && unlocked) void actions.choosePortrait();
            }}
            onKeyDown={(e) => {
              if (canEdit && unlocked && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                void actions.choosePortrait();
              }
            }}
          >
            {ctx.portraitSrc ? (
              <img
                src={ctx.portraitSrc}
                alt={character.name}
                className={`${canEdit && unlocked ? 'pointer' : ''}${actorIsDead ? ' dead' : ''}`}
              />
            ) : (
              <div className="portrait-placeholder">
                <i className="fas fa-user-shield" />
              </div>
            )}
            {canEdit && unlocked && !ctx.showDeathSaves && (
              <div className="portrait-edit-overlay" aria-hidden="true">
                <i className="fas fa-camera" />
              </div>
            )}
            {actorIsDead && <div className="dead-overlay" />}
          </div>

          {ctx.showDeathSaves && (
            <div className="death-saves-overlay">
              <div className="failures flexcol" data-tidy-sheet-part="death-save-failures">
                {[0, 1, 2].map((i) => {
                  const filled = character.deathSaves.failures >= i + 1;
                  return (
                    <button
                      key={`fail-${i}`}
                      type="button"
                      aria-label="Falha na salvaguarda contra a morte"
                      title="Falha na salvaguarda contra a morte"
                      className={`button button-borderless button-icon-only${filled ? ' checked' : ''}`}
                      aria-pressed={filled}
                      disabled={!ctx.isGm}
                      onClick={() => {
                        const next = filled ? Math.max(0, character.deathSaves.failures - 1) : Math.min(3, character.deathSaves.failures + 1);
                        void actions.setDeathSaves(character.deathSaves.successes, next);
                      }}
                    >
                      <i className="fas fa-skull" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label="Rolar salvaguarda contra a morte"
                title="Rolar salvaguarda contra a morte (clique direito para zerar, se mestre)"
                className="death-save-roll-button button button-borderless button-icon-only"
                data-tidy-sheet-part="death-save-roller"
                disabled={!canEdit}
                onClick={() => {
                  actions.rollDeathSave();
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  if (ctx.isGm) void actions.resetDeathSaves();
                }}
              >
                <i className="fas fa-dice-d20" />
              </button>

              <div className="successes flexcol" data-tidy-sheet-part="death-save-successes">
                {[0, 1, 2].map((i) => {
                  const filled = character.deathSaves.successes >= i + 1;
                  return (
                    <button
                      key={`succ-${i}`}
                      type="button"
                      aria-label="Sucesso na salvaguarda contra a morte"
                      title="Sucesso na salvaguarda contra a morte"
                      className={`button button-borderless button-icon-only${filled ? ' checked' : ''}`}
                      aria-pressed={filled}
                      disabled={!ctx.isGm}
                      onClick={() => {
                        const next = filled ? Math.max(0, character.deathSaves.successes - 1) : Math.min(3, character.deathSaves.successes + 1);
                        void actions.setDeathSaves(next, character.deathSaves.failures);
                      }}
                    >
                      <i className="fas fa-heart" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {unlocked && canEdit && (
            <div className="portrait-shape-config">
              <button
                type="button"
                className="button button-borderless button-icon-only button-config"
                title="Formato do retrato"
                aria-label="Formato do retrato"
              >
                <i className="fas fa-gear" />
              </button>
              <div className="portrait-shape-options" role="group">
                {PORTRAIT_SHAPES.map(({ shape, label, icon }) => (
                  <button
                    key={shape}
                    type="button"
                    className={`button button-borderless button-icon-only button-config${shape === ctx.portraitShape ? ' active' : ''}`}
                    aria-pressed={shape === ctx.portraitShape}
                    aria-label={label}
                    title={label}
                    onClick={() => {
                      ctx.setPortraitShape(shape);
                    }}
                  >
                    <i className={`fas ${icon}`} />
                  </button>
                ))}
                {ctx.portraitSrc && (
                  <button
                    type="button"
                    className="button button-borderless button-icon-only button-config"
                    aria-label="Remover retrato"
                    title="Remover retrato"
                    onClick={() => {
                      void actions.removePortrait();
                    }}
                  >
                    <i className="fas fa-trash" />
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="actor-vitals theme-dark">
            {/* HP Bar Row */}
            <div className="hp-row flexrow aux-config">
              <div
                className={`meter progress hit-points${ctx.hp.pct === 0 ? ' empty' : ''}`}
                style={{ '--bar-percentage': `${ctx.hp.pct}%` } as CSSProperties}
              >
                {!hpInputFocused ? (
                  <button
                    type="button"
                    className="label pointer"
                    disabled={!canEdit}
                    title="Clique para alterar PV (ex.: -5, +10 ou valor exato). Clique direito para PV temporários."
                    onClick={openHpInput}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      if (canEdit) openHpOverlay('max');
                    }}
                  >
                    <div className="value" aria-label="PV atuais">
                      {ctx.hp.value}
                    </div>
                    <div className="separator">/</div>
                    <div className="max" aria-label="PV máximos">
                      {ctx.hp.max}
                    </div>
                  </button>
                ) : (
                  <input
                    ref={hpInputRef}
                    type="text"
                    className="hp-input"
                    aria-label="Alterar pontos de vida (aceita +N, -N ou valor)"
                    value={hpDraft}
                    onChange={(e) => {
                      setHpDraft(e.target.value);
                    }}
                    onBlur={commitHp}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        commitHp();
                      } else if (e.key === 'Escape') {
                        e.preventDefault();
                        setHpDraft(String(ctx.hp.value));
                        setHpInputFocused(false);
                      }
                    }}
                  />
                )}
              </div>

              {!unlocked && (
                ctx.hp.temp > 0 ? (
                  <button
                    type="button"
                    className="temp-hp label pointer"
                    title="PV temporários — clique para editar"
                    disabled={!canEdit}
                    onClick={() => openHpOverlay()}
                    onContextMenu={(event) => { event.preventDefault(); if (canEdit) openHpOverlay('max'); }}
                  >
                    <span className="modifier font-label-large color-text-lighter">+</span>
                    <span className="value font-data-large color-text-default">{ctx.hp.temp}</span>
                  </button>
                ) : canEdit ? (
                  <button
                    type="button"
                    aria-label="PV temporários"
                    title="Definir PV temporários"
                    className="button button-borderless button-icon-only temp-hp"
                    onClick={() => openHpOverlay()}
                    onContextMenu={(event) => { event.preventDefault(); openHpOverlay('max'); }}
                  >
                    <i className="fas fa-hand-holding-heart" />
                  </button>
                ) : null
              )}

              {unlocked && canEdit && (
                <button
                  type="button"
                  className="button button-borderless button-icon-only button-config aux-config-target editMode"
                  aria-label="Configurar pontos de vida"
                  title="Configurar pontos de vida"
                  onClick={() => openHpOverlay('max')}
                >
                  <i className="fas fa-cog" />
                </button>
              )}
              {hpOverlayOpen && canEdit && (
                <div className="hp-overlay-bar flexrow" role="group" aria-label="Configurar pontos de vida">
                  {ctx.isGm && canEdit && (
                    <>
                      <span className="font-label-medium color-text-gold">Max</span>
                      <input
                        type="text"
                        ref={maxInputRef}
                        inputMode="numeric"
                        className="hp-temp-input"
                        aria-label="PV máximos"
                        title="Cria um ajuste removível na aba Efeitos; não altera a ficha base."
                        value={tempMaxDraft}
                        onChange={(e) => { setTempMaxDraft(e.target.value); }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            void actions.applyMaxHp(tempMaxDraft).then((error) => { if (!error) setHpOverlayOpen(false); });
                          } else if (e.key === 'Escape') {
                            e.preventDefault();
                            setHpOverlayOpen(false);
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="button-borderless button-icon-only"
                        aria-label="Aplicar ajuste de PV máximos"
                        title="Aplicar ajuste de PV máximos"
                        onClick={() => { void actions.applyMaxHp(tempMaxDraft).then((error) => { if (!error) setHpOverlayOpen(false); }); }}
                      ><i className="fas fa-check" /></button>
                    </>
                  )}
                  <span className="font-label-medium color-text-gold">Temp</span>
                  <input
                    ref={tempInputRef}
                    type="text"
                    className="hp-temp-input"
                    aria-label="PV temporários"
                    value={tempDraft}
                    onChange={(e) => {
                      setTempDraft(e.target.value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        commitTempHp();
                      } else if (e.key === 'Escape') {
                        setHpOverlayOpen(false);
                      }
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Aplicar PV temporários"
                    title="Aplicar"
                    className="button-borderless button-icon-only"
                    onClick={commitTempHp}
                  >
                    <i className="fas fa-check" />
                  </button>
                  <button
                    type="button"
                    aria-label="Fechar"
                    className="button-borderless button-icon-only"
                    onClick={() => {
                      setHpOverlayOpen(false);
                    }}
                  >
                    <i className="fas fa-times" />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Vitals Row: Hit Dice + Exhaustion + Death Saves Toggle */}
            <div className="actor-vitals-row">
              {exhaustionBarFocused && canEdit && ctx.api.config.showExhaustionBar ? (
                <div className="exhaustion-bar flexrow">
                  {Array.from({ length: MAX_EXHAUSTION_LEVEL + 1 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Exaustão nível ${i}`}
                      aria-pressed={i === ctx.exhaustion}
                      title={`Exaustão nível ${i}`}
                      className={`button button-borderless button-icon-only button-config${i === ctx.exhaustion ? ' active' : ''}`}
                      onClick={() => {
                        void actions.setExhaustion(i);
                        setExhaustionBarFocused(false);
                      }}
                    >
                      {i}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label="Fechar barra de exaustão"
                    className="button button-borderless button-icon-only button-config"
                    onClick={() => {
                      setExhaustionBarFocused(false);
                    }}
                  >
                    <i className="fas fa-times" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="hd-row-container aux-config">
                    <button
                      type="button"
                      className="unbutton hd-row aux-config-target"
                      title="Dados de Vida — clique para ver a conta de PV máximos"
                      onClick={() => {
                        setDetail({ title: 'Pontos de Vida máximos', stat: sheet.hpMax, signedTotal: false });
                      }}
                    >
                      <div
                        className={`meter progress hit-die view-only${ctx.hd.pct === 0 ? ' empty' : ''}`}
                        style={{ '--bar-percentage': `${ctx.hd.pct}%` } as CSSProperties}
                      >
                        <span className="label">
                          <div className="value" title="Dados de Vida disponíveis">{ctx.hd.current}</div>
                          <div className="separator color-text-gold">/</div>
                          <div className="max" title="Dados de Vida máximos">{ctx.hd.max}</div>
                          <div className="hd-label" title="Dados de Vida">DV</div>
                        </span>
                      </div>
                    </button>
                  </div>

                  {ctx.api.config.showExhaustionBar && (canEdit || ctx.exhaustion > 0) && (
                    <div className={`exhaustion${ctx.exhaustion > 0 ? ' exhausted' : ''}`}>
                      <button
                        type="button"
                        className="button button-borderless button-icon-only"
                        aria-label="Exaustão"
                        title={`Exaustão: nível ${ctx.exhaustion}`}
                        disabled={!canEdit}
                        onClick={() => {
                          setExhaustionBarFocused(true);
                        }}
                      >
                        <i className="fas fa-heart-pulse" />
                        <span className="value">{ctx.exhaustion}</span>
                      </button>
                    </div>
                  )}

                  {ctx.api.config.showDeathSavesToggle && (canEdit || unlocked) && (
                    <div className={`death-saves aux-config${ctx.showDeathSaves ? ' dying' : ''}`}>
                      <button
                        type="button"
                        className={unlocked ? 'button button-borderless button-icon-only button-config aux-config-target' : `button button-borderless button-icon-only button-death-saves${character.deathSaves.failures >= 3 ? ' dead' : ''}`}
                        disabled={!canEdit}
                        aria-pressed={ctx.showDeathSaves}
                        aria-label={ctx.showDeathSaves ? 'Ocultar salvaguardas contra a morte' : 'Mostrar salvaguardas contra a morte'}
                        title="Alternar salvaguardas contra a morte no retrato (clique direito para zerar, se mestre)"
                        onClick={() => {
                          ctx.setShowDeathSaves(!ctx.showDeathSaves);
                        }}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          if (canEdit && ctx.isGm) void actions.resetDeathSaves();
                        }}
                      >
                        <i className={unlocked ? 'fas fa-cog' : 'fas fa-skull'} />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="tabs-row">
        <button
          type="button"
          className="sidebar-toggle button button-borderless"
          title={sidebarExpanded ? 'Recolher barra lateral' : 'Expandir barra lateral'}
          aria-label={sidebarExpanded ? 'Recolher barra lateral' : 'Expandir barra lateral'}
          aria-expanded={sidebarExpanded}
          onClick={onToggleSidebar}
        >
          {sidebarExpanded ? (
            <>
              <i className="fa-solid fa-caret-left" />
              <i className="fa-solid fa-sidebar-flip" />
            </>
          ) : (
            <>
              <i className="fa-solid fa-sidebar" />
              <i className="fa-solid fa-caret-right" />
            </>
          )}
        </button>

        <div className="tidy-tabs actor-tabs" role="tablist" aria-label="Seções da ficha">
          {tabs.map((tab, index) => {
            const active = selectedTab === tab.id;
            const classes = [
              'tab-option', 'item',
              active && 'active',
              index === 0 && 'first-tab',
              index === tabs.length - 1 && 'no-border-on-last-tab',
              tab.iconClass && 'icon-start',
            ].filter(Boolean).join(' ');
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className={classes}
                data-tab={tab.id}
                data-tab-id={tab.id}
                title={tab.title}
                onClick={() => onSelectTab(tab.id)}
                onKeyDown={(e) => {
                  const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1
                    : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
                  if (!delta) return;
                  e.preventDefault();
                  const nextIndex = (index + delta + tabs.length) % tabs.length;
                  const nextTab = tabs[nextIndex];
                  if (!nextTab) return;
                  onSelectTab(nextTab.id);
                  e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus();
                }}
              >
                {tab.iconClass && <i className={`tab-icon ${tab.iconClass}`} aria-hidden="true" />}
                <span className="tab-title">{tab.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
