import { npcGearRows, type NpcGearSort } from './npc-gear';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { type ProjetoRpgTidyApi, tidy5eProjetoRpgApi } from '../ProjetoRpgTidyApi';
import { splitModifier } from '../adapter';
import { useCharacterAbilityLayout } from '../components/character-ability-layout';
import { TidyActorPortrait } from '../components/TidyActorPortrait';
import { resolveNpcHitPoints, parseNpcHpAmount } from './npc-hit-points';
import { scopedStorageKey, type PersistenceScope } from '../persistence-scope';
import { TidySettingsScope, useTidySettingsStore } from '../settings/store';
import { TidyContextMenuProvider, useTidyContextMenu } from '../context-menu/FloatingContextMenu';
import { buildSkillRollContextMenu } from '../context-menu/builders';
import type {
  CreatureAction,
  CreatureTrait,
  MonsterBlockView,
  MonsterUseLimit,
  SessionToken,
} from '../host-api';
import {
  ABILITIES,
  ABILITY_LABEL,
  CONDITION_LABEL,
  MAX_EXHAUSTION_LEVEL,
  SKILL_LABEL,
  TABLE_CONDITIONS,
  humanizeId,
  signed,
  sizeLabel,
} from '../labels';
import { useTidyTheme } from '../theme/engine';
import type { TidyTheme } from '../types';
import { SheetWindow } from './SheetWindow';
import { extensionEnabled, SafeExtension } from '../components/ExtensionBoundary';
import { TidyTabs } from '../components/TidyTabs';
import { useActorTabs } from '../components/useActorTabs';
import { ActorSidebarToggle, useActorSidebarPreference } from '../components/ActorSidebarToggle';
import { TidyPersistentTab, tabPanelAttributes } from '../components/TidyPersistentTab';
import { NpcJournalEditor } from '../components/NpcJournalEditor';

export interface TidyNpcSheetProps {
  /** Linked map token (optional for compendium-only previews). */
  token?: SessionToken;
  /** Campaign and viewer identity for local journal and settings persistence. */
  persistenceScope?: PersistenceScope;
  /** Pre-loaded `MonsterBlockView` (if omitted, loads via `api.loadMonsterBlock(token.monsterId)`). */
  block?: MonsterBlockView | null;
  isGm?: boolean;
  canControlToken?: boolean;
  /** Host-owned persistent inventory; statblock gear remains a separate reference. */
  inventoryPanel?: ReactNode;
  /** Current token defenses, derived by the host from visible state; never used to mutate the statblock. */
  effectiveDefenses?: {
    baseAc: number;
    ac: number;
    resistances: readonly string[];
    immunities: readonly string[];
    conditionImmunities: readonly string[];
    vulnerabilities: readonly string[];
    reminders: readonly string[];
  };
  effectiveDefensesStatus?: 'loading' | 'unavailable';
  floating?: boolean;
  onClose: () => void;
  api?: ProjetoRpgTidyApi;
}


const ACTION_GROUPS = [
  { activation: 'action', title: 'Ações', icon: 'fas fa-dice-d20' },
  { activation: 'bonus_action', title: 'Ações Bônus', icon: 'fas fa-bolt' },
  { activation: 'reaction', title: 'Reações', icon: 'fas fa-shield-halved' },
  { activation: 'legendary', title: 'Ações Lendárias', icon: 'fas fa-crown' },
] as const;

const PER_LABEL: Record<string, string> = {
  day: 'por dia',
  short_rest: 'por descanso curto/longo',
  long_rest: 'por descanso longo',
  turn: 'por turno',
  round: 'por rodada',
};

function formatCr(cr: number): string {
  if (cr === 0.125) return '1/8';
  if (cr === 0.25) return '1/4';
  if (cr === 0.5) return '1/2';
  return String(cr);
}

function abilityMod(score: number): number {
  return Math.floor((score - 10) / 2);
}

function formatUses(limit: MonsterUseLimit, spent: number, lair: boolean): { text: string; available: number } {
  if ('recharge' in limit) {
    const available = spent > 0 ? 0 : 1;
    const range = limit.recharge === 6 ? '6' : `${limit.recharge}–6`;
    return { text: `Recarga ${range}${available === 0 ? ' · gasta' : ''}`, available };
  }
  const max = lair && limit.lairCount !== undefined ? limit.lairCount : limit.count;
  const available = Math.max(0, max - spent);
  return { text: `${available}/${max} ${PER_LABEL[limit.per] ?? limit.per}`, available };
}

/**
 * React port of `Tidy5eNpcSheetQuadrone` (`NpcSheet.svelte`), aligned with
 * `projeto_rpg`'s `MonsterBlockView`, `CreatureData`, and `monster.*` intents.
 */
export function TidyNpcSheet(props: TidyNpcSheetProps) {
  return props.persistenceScope
    ? <TidySettingsScope scope={props.persistenceScope}><ScopedNpcSheet {...props} /></TidySettingsScope>
    : <ScopedNpcSheet {...props} />;
}

function ScopedNpcSheet(props: TidyNpcSheetProps) {
  const { scope } = useTidySettingsStore();
  const identity = JSON.stringify([scope?.campaignId, scope?.playerId, props.token?.id, props.token?.monsterId, props.block?.creature.id, props.isGm ?? false, props.canControlToken ?? props.isGm ?? false]);
  return <TidyContextMenuProvider key={identity}><NpcSheetInstance {...props} /></TidyContextMenuProvider>;
}

function NpcSheetInstance({
  token,
  block: providedBlock,
  isGm = false,
  canControlToken = isGm,
  inventoryPanel,
  effectiveDefenses,
  effectiveDefensesStatus,
  floating = false,
  onClose,
  api = tidy5eProjetoRpgApi,
}: TidyNpcSheetProps) {
  const [loaded, setLoaded] = useState<{ api: ProjetoRpgTidyApi; monsterId: string; block: MonsterBlockView | null } | null>(null);
  const { scope } = useTidySettingsStore();
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [theme, setTheme] = useState<TidyTheme>(api.config.defaultTheme);
  const [search, setSearch] = useState('');
  const [gearSearch, setGearSearch] = useState('');
  const [gearSort, setGearSort] = useState<NpcGearSort>('name');
  const headerRef = useRef<HTMLElement>(null);
  const [hpInput, setHpInput] = useState<string | null>(null);
  const [hpEdit, setHpEdit] = useState<{ kind: 'max' | 'temp'; text: string } | null>(null);
  const { openMenu } = useTidyContextMenu();
  const sheetId = token?.id ?? providedBlock?.creature.id ?? 'npc';
  const themeSettings = useTidyTheme({ id: sheetId, documentName: 'Actor', type: 'npc' });
  const journalKey = scope
    ? scopedStorageKey('vtt:tidy5e:npc-journal', scope, sheetId)
    : `vtt:tidy5e:npc-journal:${sheetId}`;
  const [journalDraft, setJournalDraft] = useState<string>(() => {
    try {
      return globalThis.localStorage?.getItem(journalKey) ?? '';
    } catch {
      return '';
    }
  });

  const monsterId = token?.monsterId ?? null;
  const current = loaded?.api === api && loaded.monsterId === monsterId ? loaded : null;
  const loadedBlock = providedBlock !== undefined ? providedBlock : current?.block ?? null;
  const loading = providedBlock === undefined && monsterId !== null && current === null;

  useEffect(() => {
    if (providedBlock !== undefined || !monsterId) return;
    let alive = true;
    const finish = (block: MonsterBlockView | null, error: string | null) => {
      if (!alive) return;
      setLoaded({ api, monsterId, block });
      setErrorBanner(error);
    };
    void api.loadMonsterBlock(monsterId).then(
      (res) => res.ok
        ? finish(res.value, res.value === null ? 'Este monstro não está no compêndio.' : null)
        : finish(null, res.error.message),
      (error: unknown) => finish(null, error instanceof Error ? error.message : String(error)),
    );
    return () => { alive = false; };
  }, [api, monsterId, providedBlock]);

  const creature = loadedBlock?.creature ?? null;
  const gearRows = npcGearRows(creature?.gear ?? [], gearSearch, gearSort);
  const abilityLayout = useCharacterAbilityLayout(headerRef, ABILITIES.length, creature !== null);
  const spells = loadedBlock?.spells ?? [];
  const defenses = effectiveDefenses ? { ...loadedBlock?.defenses, ...effectiveDefenses } : loadedBlock?.defenses;
  const armorClass = effectiveDefenses?.ac ?? creature?.ac;
  const tokenId = token?.id;
  const uses = token?.uses ?? { spent: {}, lair: false };
  const conditions = token?.conditions ?? { active: [], exhaustion: 0 };
  const activeConditionSet = new Set(conditions.active.map((c) => c.condition));

  const { max: hpMax, current: hpCurrent, temp: hpTemp } = resolveNpcHitPoints(token?.hp, creature?.hp.average ?? 0);
  const hpPct = hpMax > 0 ? Math.max(0, Math.min(100, Math.round((hpCurrent / hpMax) * 100))) : 0;

  const canEdit = canControlToken && tokenId !== undefined;
  const canEditHp = canEdit && token?.hp != null;
  const portraitSrc = token?.image ? `vtt-asset://${token.image}` : null;
  const title = token?.name ?? creature?.name ?? 'PdM / Monstro';

  const sheetCtx = { sheetKind: 'npc' as const, token, block: loadedBlock, isGm };
  const headerControls = api
    .getRegisteredHeaderControls()
    .filter((c) => extensionEnabled(c.id, c.visible, sheetCtx));
  const customTabs = api
    .getRegisteredNpcTabs()
    .filter((t) => extensionEnabled(t.id, t.enabled, sheetCtx));
  const tabSelection = useActorTabs([
    { id: 'statblock', title: 'Estatísticas', iconClass: 'fas fa-scroll' },
    { id: 'inventory', title: 'Equipamento', iconClass: 'fas fa-box-open' },
    { id: 'spellbook', title: 'Magias', iconClass: 'fas fa-wand-sparkles' },
    { id: 'effects', title: 'Efeitos', iconClass: 'fas fa-bolt' },
    { id: 'biography', title: 'Notas', iconClass: 'fas fa-book-open' },
    { id: 'journal', title: 'Diário', iconClass: 'fas fa-feather' },
  ], customTabs, 'statblock');
  const sidebar = useActorSidebarPreference('npc', tabSelection.selectedTabId);

  const runAction = (promise: Promise<string | null>): void => {
    void promise.then((err) => {
      setErrorBanner(err);
    }, (error: unknown) => setErrorBanner(error instanceof Error ? error.message : String(error)));
  };

  const commitHp = (): void => {
    const raw = hpInput?.trim() ?? '';
    setHpInput(null);
    if (!canEditHp || !tokenId || raw === '') return;
    const parsed = /^[+-]?\d+$/.test(raw) ? Number(raw) : NaN;
    const delta = /^[+-]/.test(raw) ? parsed : parsed - hpCurrent;
    if (!Number.isSafeInteger(parsed) || !Number.isSafeInteger(delta)) {
      setErrorBanner('Informe um número inteiro válido de pontos de vida.');
      return;
    }
    if (delta === 0) return;
    runAction(
      api.adapter.changeTokenHitPoints(
        tokenId,
        delta < 0 ? 'damage' : 'healing',
        Math.abs(delta),
      ),
    );
  };

  const editTokenHp = (kind: 'max' | 'temp'): void => {
    if (!canEditHp) return;
    setHpEdit({ kind, text: String(kind === 'max' ? hpMax : hpTemp) });
  };

  const commitTokenHp = (): void => {
    if (!canEditHp || !tokenId || !hpEdit) return;
    const amount = parseNpcHpAmount(hpEdit.text, hpEdit.kind);
    if (amount === null) {
      setErrorBanner('Informe um número inteiro válido de pontos de vida.');
      return;
    }
    setHpEdit(null);
    if (amount !== (hpEdit.kind === 'max' ? hpMax : hpTemp)) {
      runAction(api.adapter.changeTokenHitPoints(tokenId, hpEdit.kind, amount));
    }
  };

  const query = search.trim().toLowerCase();
  const matchesQuery = (name: string, desc?: string): boolean =>
    query === '' ||
    name.toLowerCase().includes(query) ||
    (desc?.toLowerCase().includes(query) ?? false);

  const renderFeatureRow = (feature: CreatureTrait | CreatureAction) => {
    const spent = uses.spent[feature.id] ?? 0;
    const limitInfo = feature.limit ? formatUses(feature.limit, spent, uses.lair) : null;
    const isLegendary = 'activation' in feature && feature.activation === 'legendary';

    return (
      <div
        key={feature.id}
        className="tidy-table-row flexcol"
        style={{ padding: '0.45rem 0.65rem', gap: '0.25rem' }}
      >
        <div className="flexrow" style={{ gap: '0.5rem', width: '100%' }}>
          <strong className="font-label-medium color-text-default flex1">{feature.name}</strong>
          {limitInfo && (
            <span className="pill pill-small color-text-gold">{limitInfo.text}</span>
          )}
          {canEdit && (limitInfo || isLegendary) && (
            <div className="flexrow" style={{ gap: '0.25rem' }}>
              <button
                type="button"
                className="button button-secondary button-small"
                disabled={limitInfo !== null && limitInfo.available === 0}
                onClick={() => {
                  runAction(api.adapter.monsterUse(tokenId, feature.id, 'spend'));
                }}
              >
                Usar
              </button>
              {spent > 0 && (
                <button
                  type="button"
                  className="button button-borderless button-small"
                  onClick={() => {
                    runAction(api.adapter.monsterUse(tokenId, feature.id, 'restore'));
                  }}
                >
                  Recuperar
                </button>
              )}
            </div>
          )}
        </div>
        {feature.description && (
          <p className="font-default-longform color-text-lighter" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
            {feature.description}
          </p>
        )}
      </div>
    );
  };

  const speedParts: string[] = [];
  if (creature) {
    speedParts.push(`${creature.speed.walk} ft`);
    if (creature.speed.fly) speedParts.push(`Voo ${creature.speed.fly} ft${creature.speed.hover ? ' (pairar)' : ''}`);
    if (creature.speed.swim) speedParts.push(`Natação ${creature.speed.swim} ft`);
    if (creature.speed.climb) speedParts.push(`Escalada ${creature.speed.climb} ft`);
    if (creature.speed.burrow) speedParts.push(`Escavação ${creature.speed.burrow} ft`);
  }

  return (
    <SheetWindow
      sheetClass="actor npc"
      sheetId={sheetId}
      floating={floating}
      title={title}
      subtitle={creature ? `ND ${formatCr(creature.cr)} · ${creature.xp} XP` : undefined}
      iconClass="fas fa-skull"
      theme={theme}
      onToggleTheme={() => {
        setTheme((t) => (t === 'theme-dark' ? 'theme-light' : 'theme-dark'));
      }}
      headerControls={headerControls}
      controlContext={sheetCtx}
      errorBanner={errorBanner}
      onDismissError={() => {
        setErrorBanner(null);
      }}
      onClose={onClose}
    >
      {loading && (
        <div style={{ padding: '1.5rem' }}>
          <p className="color-text-lighter">Carregando bloco de criatura…</p>
        </div>
      )}

      {!loading && !creature && (
        <div style={{ padding: '1.5rem' }}>
          <p className="color-text-lighter">Nenhum dado de criatura disponível.</p>
        </div>
      )}

      {creature && (
        <>
          <header ref={headerRef} className="sheet-header flexcol theme-dark">
            <div className="sheet-header-content flexrow">
              <div className="actor-details-container flexcol">
                <div className="actor-context-row flexrow">
                  <div className="flexcol flex1">
                    <div className="actor-details-name-row">
                      <h1 className="actor-name flex1">
                        <span>{title}</span>
                      </h1>
                      {isGm && tokenId !== undefined && (
                        <div className="sheet-header-actions flexrow">
                          <button
                            type="button"
                            className={`button button-small ${uses.lair ? 'button-primary' : 'button-secondary'}`}
                            title="Alternar modo no covil (ajusta usos lendários)"
                            onClick={() => {
                              runAction(api.adapter.monsterSetLair(tokenId, !uses.lair));
                            }}
                          >
                            <i className="fas fa-dungeon" /> Covil
                          </button>
                          <button
                            type="button"
                            className="button button-icon-only button-gold"
                            title="Descanso curto do monstro"
                            aria-label="Descanso curto"
                            onClick={() => {
                              runAction(api.adapter.monsterRest(tokenId, 'short'));
                            }}
                          >
                            <i className="fas fa-utensils" />
                          </button>
                          <button
                            type="button"
                            className="button button-icon-only button-gold"
                            title="Descanso longo do monstro"
                            aria-label="Descanso longo"
                            onClick={() => {
                              runAction(api.adapter.monsterRest(tokenId, 'long'));
                            }}
                          >
                            <i className="fas fa-campground" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="actor-details-subtitle-row">
                      <div className="actor-subtitle flexrow">
                        <span className="font-label-medium color-text-gold">
                          {creature.size.map(sizeLabel).join(' / ')} · {humanizeId(creature.type)}
                          {creature.tags && creature.tags.length > 0 ? ` (${creature.tags.join(', ')})` : ''}
                        </span>
                        {creature.alignment && (
                          <>
                            <div className="divider-dot" />
                            <span className="font-label-medium color-text-lighter">{creature.alignment}</span>
                          </>
                        )}
                        <div className="divider-dot" />
                        <span className="font-default-medium color-text-default">{speedParts.join(', ')}</span>
                        <div className="divider-dot" />
                        <span className="font-label-medium color-text-lighter">
                          Perc. Passiva {creature.passivePerception}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="level-container challenge-rating flex0 flexrow" title={`Nível de Desafio — ${creature.xp} XP`}>
                    <span className="label font-label-medium color-text-gold-emphasis">ND</span>
                    <span className="value font-data-xlarge color-text-default">{formatCr(creature.cr)}</span>
                  </div>
                </div>

                {/* AC + 6 Abilities + Initiative */}
                <div className={`abilities-container${abilityLayout ? ` ${abilityLayout}` : ''}`}>
                  <div className="abilities-container-inner">
                    <div className="ac-container flexcol">
                      <div className="shield" title={effectiveDefenses ? `CA efetiva: ${effectiveDefenses.ac} · CA do bloco: ${effectiveDefenses.baseAc}` : "Classe de Armadura do bloco"}>
                        <span className="ac-value color-text-default">{armorClass}</span>
                        <span className="ac-label font-label-medium color-text-gold">{effectiveDefenses ? "CA efetiva" : "CA"}</span>
                      </div>
                      <div className="ability-labels flexcol">
                        <span className="label font-label-medium color-text-gold">Valor</span>
                        <span className="divider" />
                        <span className="label font-label-medium color-text-gold">Salv.</span>
                      </div>
                    </div>

                    {ABILITIES.map((ab) => {
                      const score = creature.abilities[ab];
                      const mod = abilityMod(score);
                      const saveBonus = creature.saves?.[ab] ?? mod;
                      const modParts = splitModifier(mod);
                      const saveParts = splitModifier(saveBonus);
                      const hasSaveProf = creature.saves?.[ab] !== undefined;

                      return (
                        <div
                          key={ab}
                          className={`ability ${ab}${hasSaveProf ? ' has-proficiency' : ''}`}
                        >
                          <div className={`ability-bonus-container${hasSaveProf ? ' proficient' : ''}`}>
                            <button
                              type="button"
                              className="button-borderless ability-roll-button"
                              title={`Rolar teste de ${ABILITY_LABEL[ab].long}`}
                              onClick={() => {
                                runAction(
                                  api.adapter.rollAbilityCheck(title, ABILITY_LABEL[ab].long, mod),
                                );
                              }}
                            >
                              <span className="ability-abbr color-text-gold">
                                {ABILITY_LABEL[ab].short}
                              </span>
                              <span className="ability-label-container">
                                <span className="modifier font-label-xlarge color-text-lightest">
                                  {modParts.sign}
                                </span>
                                <span className="value bonus font-data-xlarge color-text-default">
                                  {modParts.value}
                                </span>
                              </span>
                            </button>
                          </div>
                          <div className="ability-score-container">
                            <span className="ability-score font-title-small color-text-default">
                              {score}
                            </span>
                          </div>
                          <div className="ability-save-container">
                            <button
                              type="button"
                              className="button-borderless ability-save flexrow saving-throw"
                              title={`Rolar salvaguarda de ${ABILITY_LABEL[ab].long}`}
                              onClick={() => {
                                runAction(
                                  api.adapter.rollAbilityCheck(
                                    title,
                                    `Salvaguarda de ${ABILITY_LABEL[ab].long}`,
                                    saveBonus,
                                  ),
                                );
                              }}
                            >
                              <span className="modifier font-label-medium color-text-lightest">
                                {saveParts.sign}
                              </span>
                              <span className="value save font-data-medium color-text-default">
                                {saveParts.value}
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    <div className="ability initiative flexcol">
                      <div className={`initiative-score-container${Math.abs(creature.initiative) >= 10 ? ' double-digit' : ''}`}>
                        <button
                          type="button"
                          className="ability-roll-button button-borderless"
                          title="Rolar Iniciativa"
                          onClick={() => {
                            runAction(
                              api.adapter.rollAbilityCheck(title, 'Iniciativa', creature.initiative),
                            );
                          }}
                        >
                          <span className="ability-abbr color-text-gold">INI</span>
                          <span className="ability-label-container initiative-bonus">
                            <span className="modifier color-text-lightest">
                              {creature.initiative < 0 ? '-' : '+'}
                            </span>
                            <span className="bonus color-text-default">
                              {Math.abs(creature.initiative)}
                            </span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Portrait + HP Bar */}
              <div className="actor-vitals-container">
                <TidyActorPortrait src={portraitSrc} name={title}
                  shape={themeSettings.portraitShape ?? api.config.defaultPortraitShape}
                  placeholderIcon="fas fa-dragon" />

                <div className="actor-vitals theme-dark">
                  <div className="hp-row flexrow">
                    <div
                      className={`meter progress hit-points${hpPct === 0 ? ' empty' : ''}`}
                      style={{ '--bar-percentage': `${hpPct}%` } as CSSProperties}
                    >
                      {hpInput === null ? (
                        <button
                          type="button"
                          className="label pointer"
                          disabled={!canEditHp}
                          title={`PV (${creature.hp.formula})${canEditHp ? ' — clique para alterar (-N, +N ou valor)' : ''}`}
                          onClick={() => {
                            setHpInput(String(hpCurrent));
                          }}
                        >
                          <div className="value">{hpCurrent}</div>
                          <div className="separator">/</div>
                          <div className="max">{hpMax}</div>
                        </button>
                      ) : (
                        <input
                          type="text"
                          className="hp-input"
                          autoFocus
                          value={hpInput}
                          onChange={(e) => {
                            setHpInput(e.target.value);
                          }}
                          onBlur={commitHp}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitHp();
                            else if (e.key === 'Escape') { e.preventDefault(); setHpInput(null); }
                          }}
                        />
                      )}
                    </div>
                    {canEditHp ? (
                      <>
                        <button type="button" className="button button-small button-secondary" title="Alterar PV máximos deste token" aria-label="Alterar PV máximos" onClick={() => { editTokenHp('max'); }}>
                          Max
                        </button>
                        <button type="button" className="button button-small button-secondary temp-hp" title="Alterar PV temporários deste token" aria-label="Alterar PV temporários" onClick={() => { editTokenHp('temp'); }}>
                          Temp {hpTemp}
                        </button>
                      </>
                    ) : hpTemp > 0 ? (
                      <span className="temp-hp font-data-medium color-text-gold">+{hpTemp}</span>
                    ) : null}
                  </div>
                  {canEditHp && hpEdit && (
                    <div className="hp-overlay-bar flexrow">
                      <label>
                        {hpEdit.kind === 'max' ? 'PV máximos' : 'PV temporários'}
                        <input
                          type="text"
                          inputMode="numeric"
                          autoFocus
                          className="hp-temp-input"
                          value={hpEdit.text}
                          onChange={(e) => { setHpEdit({ ...hpEdit, text: e.target.value }); }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') { e.preventDefault(); commitTokenHp(); }
                            else if (e.key === 'Escape') { e.preventDefault(); setHpEdit(null); }
                          }}
                        />
                      </label>
                      <button type="button" className="button button-small" onClick={commitTokenHp}>Aplicar</button>
                      <button type="button" className="button button-small" onClick={() => { setHpEdit(null); }}>Cancelar</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs Row */}
            <div className="tabs-row">
              <ActorSidebarToggle expanded={sidebar.expanded} onToggle={sidebar.toggle} />
              <TidyTabs tabs={tabSelection.tabs} selectedTabId={tabSelection.selectedTabId}
              extraTabs={tabSelection.extraTabs} onTabSelected={tabSelection.selectTab}
              onExtraTab={tabSelection.onExtraTab} cssClass="actor-tabs"
              label="Seções do monstro" tabContext={sheetCtx} />
            </div>
          </header>

          <div className="sheet-body">
            <div className="main-content">
              {/* NPC Sidebar: Skills, Defenses, Languages */}
              <div className={`sidebar flexcol${sidebar.expanded ? ' expanded' : ''}`} inert={!sidebar.expanded} data-tidy-sheet-part="sidebar-container">
                <div className="sidebar-tab-contents flexcol">
                  {creature.skills && Object.keys(creature.skills).length > 0 && (
                    <div className="skills card">
                      <div className="use-ability-header flexrow">
                        <h3 className="font-label-medium flexrow">
                          <i className="fas fa-briefcase" /> Perícias
                        </h3>
                        <span className="modifier-label color-text-lightest font-default-medium">Mod.</span>
                      </div>
                      <ul className="skill-list unlist use-ability-list">
                        {Object.entries(creature.skills).map(([skillKey, bonus]) => {
                          if (bonus === undefined) return null;
                          const label =
                            (SKILL_LABEL as Record<string, string>)[skillKey] ?? humanizeId(skillKey);
                          return (
                            <li key={skillKey} className="skill-list-item">
                              <button
                                type="button"
                                className="button button-borderless use-ability-roll-button"
                                onClick={() => {
                                  runAction(api.adapter.rollAbilityCheck(title, label, bonus));
                                }}
                                onContextMenu={(e) => {
                                  openMenu(
                                    e,
                                    buildSkillRollContextMenu({
                                      label,
                                      canRoll: true,
                                      onRollNormal: () => {
                                        runAction(api.adapter.rollAbilityCheck(title, label, bonus));
                                      },
                                    }),
                                    theme,
                                  );
                                }}
                              >
                                {label}
                              </button>
                              <span className="modifier font-data-medium">{signed(bonus)}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {defenses?.senses && defenses.senses.length > 0 && (
                    <div className="list-entry">
                      <h4 className="font-weight-label">Sentidos</h4>
                      <ul className="pills">
                        {defenses.senses.map((value, index) => <li key={index} className="pill pill-medium trait-pill"><span className="label font-label-medium">{value}</span></li>)}
                      </ul>
                    </div>
                  )}

                  {effectiveDefensesStatus && <p className="font-default-small color-text-lighter" role="status">{effectiveDefensesStatus === 'loading' ? 'Atualizando defesas do token…' : 'Defesas efetivas indisponíveis; valores do bloco.'}</p>}
                  {effectiveDefenses && <div className="list-entry">
                    <h4 className="font-weight-label">Defesas efetivas</h4>
                    <p className="font-default-small color-text-lighter">CA do bloco: {effectiveDefenses.baseAc} · CA efetiva: {effectiveDefenses.ac}. Modificadores situacionais dependem do ataque.</p>
                    {effectiveDefenses.reminders.length > 0 && <ul>{effectiveDefenses.reminders.map((note, index) => <li key={index}>{note}</li>)}</ul>}
                  </div>}
                  {defenses?.vulnerabilities && defenses.vulnerabilities.length > 0 && (
                    <div className="list-entry">
                      <h4 className="font-weight-label">Vulnerabilidades</h4>
                      <ul className="pills">
                        {defenses.vulnerabilities.map((value, index) => <li key={index} className="pill pill-medium trait-pill"><span className="label font-label-medium">{value}</span></li>)}
                      </ul>
                    </div>
                  )}
                  {defenses?.resistances && defenses.resistances.length > 0 && (
                    <div className="list-entry">
                      <h4 className="font-weight-label">Resistências</h4>
                      <ul className="pills">
                        {defenses.resistances.map((value, index) => <li key={index} className="pill pill-medium trait-pill"><span className="label font-label-medium">{value}</span></li>)}
                      </ul>
                    </div>
                  )}

                  {defenses?.immunities && defenses.immunities.length > 0 && (
                    <div className="list-entry">
                      <h4 className="font-weight-label">Imunidades a Dano</h4>
                      <ul className="pills">
                        {defenses.immunities.map((value, index) => <li key={index} className="pill pill-medium trait-pill"><span className="label font-label-medium">{value}</span></li>)}
                      </ul>
                    </div>
                  )}

                  {defenses?.conditionImmunities && defenses.conditionImmunities.length > 0 && (
                    <div className="list-entry">
                      <h4 className="font-weight-label">Imunidades a Condições</h4>
                      <ul className="pills">
                        {defenses.conditionImmunities.map((value, index) => <li key={index} className="pill pill-medium trait-pill"><span className="label font-label-medium">{value}</span></li>)}
                      </ul>
                    </div>
                  )}

                  {creature.languages && (
                    <div className="list-entry">
                      <h4 className="font-weight-label color-text-gold">Idiomas</h4>
                      <p className="font-default-small color-text-lighter" style={{ margin: '0.2rem 0 0' }}>
                        {creature.languages}
                        {creature.telepathy ? ` · Telepatia ${creature.telepathy} ft` : ''}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Main Tab Contents */}
              <div className={tabSelection.contentsClass} style={tabSelection.contentsStyle}>
                <TidyPersistentTab active={tabSelection.isTabActive('statblock')} available={tabSelection.isTabAvailable('statblock')}>
                  <div {...tabPanelAttributes('statblock', tabSelection.isTabActive('statblock'), 'tidy-tab statblock')}>
                    <div className="action-bar">
                      <div className="search-container flex1">
                        <i className="fas fa-search" />
                        <input
                          type="search"
                          className="search uninput"
                          placeholder="Filtrar traços e ações…"
                          value={search}
                          onChange={(e) => {
                            setSearch(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                    <div className="tab-content">
                      <div className="tidy-table-container">
                        {creature.traits && creature.traits.length > 0 && (
                          <section className="tidy-table">
                            <header className="tidy-table-header-row theme-dark">
                              <div className="tidy-table-header-cell header-label-cell primary">
                                <h3>Traços</h3>
                                <span className="table-header-count">{creature.traits.length}</span>
                              </div>
                            </header>
                            <div className="item-table-body">
                              {creature.traits
                                .filter((t) => matchesQuery(t.name, t.description))
                                .map(renderFeatureRow)}
                            </div>
                          </section>
                        )}

                        {ACTION_GROUPS.map(({ activation, title: groupTitle, icon }) => {
                          const groupActions = (creature.actions ?? []).filter(
                            (a) =>
                              (a.activation ?? 'action') === activation &&
                              matchesQuery(a.name, a.description),
                          );
                          if (groupActions.length === 0) return null;
                          return (
                            <section key={activation} className="tidy-table">
                              <header className="tidy-table-header-row theme-dark">
                                <div className="tidy-table-header-cell header-label-cell primary flexrow" style={{ gap: '0.4rem' }}>
                                  <i className={icon} />
                                  <h3>{groupTitle}</h3>
                                  <span className="table-header-count">{groupActions.length}</span>
                                </div>
                              </header>
                              <div className="item-table-body">
                                {groupActions.map(renderFeatureRow)}
                              </div>
                            </section>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </TidyPersistentTab>

                <TidyPersistentTab active={tabSelection.isTabActive('inventory')} available={tabSelection.isTabAvailable('inventory')}>
                  <div {...tabPanelAttributes('inventory', tabSelection.isTabActive('inventory'), 'tidy-tab')}>
                    <div className="action-bar flexrow" style={{ gap: '0.5rem' }}>
                      <div className="search-container flex1">
                        <i className="fas fa-search" />
                        <input type="search" className="search uninput" aria-label="Buscar equipamento" placeholder="Filtrar equipamento…" value={gearSearch} onChange={e => setGearSearch(e.target.value)} />
                      </div>
                      <select aria-label="Ordenar equipamento" value={gearSort} onChange={e => setGearSort(e.target.value === 'quantity' ? 'quantity' : 'name')}>
                        <option value="name">Nome</option><option value="quantity">Quantidade</option>
                      </select>
                    </div>
                    <div className="tab-content">
                      {inventoryPanel != null && <div className="tidy5e-embedded-panel">{inventoryPanel}</div>}
                      <section className="tidy-table">
                        <header className="tidy-table-header-row theme-dark">
                          <div className="tidy-table-header-cell header-label-cell primary">
                            <h3>{inventoryPanel != null ? 'Equipamento do bloco (referência)' : 'Equipamento'}</h3>
                            <span className="table-header-count">{gearRows.length}/{creature.gear?.length ?? 0}</span>
                          </div>
                        </header>
                        <div className="item-table-body">
                          {gearRows.length === 0 ? (
                            <div className="empty-state-container" style={{ padding: '1rem' }}>
                              <span className="color-text-lighter font-default-medium">
                                {creature.gear?.length ? 'Nenhum equipamento encontrado.' : 'Nenhum equipamento listado no bloco.'}
                              </span>
                            </div>
                          ) : (
                            gearRows.map(({ item, index }) => (
                              <div key={`${item.name}-${index}`} className="tidy-table-row flexrow" style={{ padding: '0.4rem 0.65rem' }}>
                                <span className="font-label-medium color-text-default flex1">{item.name}</span>
                                <span className="font-data-medium color-text-lighter">×{item.quantity ?? 1}</span>
                              </div>
                            ))
                          )}
                        </div>
                      </section>
                    </div>
                  </div>
                </TidyPersistentTab>

                <TidyPersistentTab active={tabSelection.isTabActive('spellbook')} available={tabSelection.isTabAvailable('spellbook')}>
                  <div {...tabPanelAttributes('spellbook', tabSelection.isTabActive('spellbook'), 'tidy-tab')}>
                    <div className="tab-content">
                      <section className="tidy-table">
                        <header className="tidy-table-header-row theme-dark">
                          <div className="tidy-table-header-cell header-label-cell primary">
                            <h3>Magias</h3>
                            <span className="table-header-count">{spells.length}</span>
                          </div>
                        </header>
                        <div className="item-table-body">
                          {spells.length === 0 ? (
                            <div className="empty-state-container" style={{ padding: '1rem' }}>
                              <span className="color-text-lighter font-default-medium">
                                Esta criatura não possui magias listadas.
                              </span>
                            </div>
                          ) : (
                            spells.map((s) => (
                              <div
                                key={`${s.action?.id ?? ''}:${s.spellId}`}
                                className="tidy-table-row flexrow"
                                style={{ padding: '0.4rem 0.65rem', gap: '0.5rem' }}
                              >
                                <div className="flexcol flex1">
                                  <span className="font-label-medium color-text-default">{s.name}</span>
                                  <span className="font-default-small color-text-lighter">
                                    {s.level === 0 ? 'Truque' : `${s.level}º círculo`}
                                    {s.concentration ? ' · Concentração' : ''}
                                    {s.note ? ` · ${s.note}` : ''}
                                  </span>
                                </div>
                                {canEdit && (
                                  <button
                                    type="button"
                                    className="button button-primary button-small"
                                    onClick={() => {
                                      runAction(api.adapter.monsterCast(tokenId, s.spellId, s.action?.id));
                                    }}
                                  >
                                    Conjurar
                                  </button>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      </section>
                    </div>
                  </div>
                </TidyPersistentTab>

                <TidyPersistentTab active={tabSelection.isTabActive('effects')} available={tabSelection.isTabAvailable('effects')}>
                  <div {...tabPanelAttributes('effects', tabSelection.isTabActive('effects'), 'tidy-tab')}>
                    <div className="tab-content">
                      <section className="tidy-table">
                        <header className="tidy-table-header-row theme-dark">
                          <div className="tidy-table-header-cell header-label-cell primary">
                            <h3>Condições</h3>
                          </div>
                        </header>
                        <ul className="conditions-list">
                          {TABLE_CONDITIONS.map((cond) => {
                            const isActive = activeConditionSet.has(cond);
                            return (
                              <li key={cond} className={`condition${isActive ? ' active' : ''}`}>
                                <button
                                  type="button"
                                  className="unbutton flexrow"
                                  style={{ width: '100%', gap: '0.45rem', padding: '0.35rem 0.5rem' }}
                                  disabled={!canEdit}
                                  aria-pressed={isActive}
                                  onClick={() => {
                                    if (tokenId) {
                                      runAction(api.adapter.toggleTokenCondition(tokenId, cond, isActive));
                                    }
                                  }}
                                >
                                  <i className={`fas ${isActive ? 'fa-circle-check color-text-gold' : 'fa-circle color-text-lightest'}`} />
                                  <span className="font-label-medium">{CONDITION_LABEL[cond]}</span>
                                </button>
                              </li>
                            );
                          })}
                          <li className={`condition exhaustion${conditions.exhaustion > 0 ? ' active' : ''}`}>
                            <div className="flexrow" style={{ width: '100%', gap: '0.35rem', padding: '0.35rem 0.5rem' }}>
                              <i className="fas fa-heart-pulse color-text-gold" />
                              <span className="font-label-medium flex1">
                                Exaustão ({conditions.exhaustion}/{MAX_EXHAUSTION_LEVEL})
                              </span>
                              {canEdit && (
                                <>
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    disabled={conditions.exhaustion <= 0}
                                    onClick={() => {
                                      runAction(api.adapter.setTokenExhaustion(tokenId, conditions.exhaustion - 1));
                                    }}
                                  >
                                    <i className="fas fa-minus" />
                                  </button>
                                  <button
                                    type="button"
                                    className="button button-borderless button-icon-only"
                                    disabled={conditions.exhaustion >= MAX_EXHAUSTION_LEVEL}
                                    onClick={() => {
                                      runAction(api.adapter.setTokenExhaustion(tokenId, conditions.exhaustion + 1));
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
                    </div>
                  </div>
                </TidyPersistentTab>

                <TidyPersistentTab active={tabSelection.isTabActive('biography')} available={tabSelection.isTabAvailable('biography')}>
                  <div {...tabPanelAttributes('biography', tabSelection.isTabActive('biography'), 'tidy-tab')}>
                    <div className="tab-content">
                      {creature.notes && creature.notes.length > 0 ? (
                        <div className="tidy5e-embedded-panel">
                          <h4 className="font-title-small color-text-gold">Notas do Bloco</h4>
                          <ul className="unlist" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            {creature.notes.map((note, idx) => (
                              <li key={idx} className="font-default-longform color-text-default">
                                {note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="color-text-lighter font-default-medium">
                          Nenhuma nota adicional para esta criatura.
                        </p>
                      )}
                    </div>
                  </div>
                </TidyPersistentTab>

                <TidyPersistentTab active={tabSelection.isTabActive('journal')} available={tabSelection.isTabAvailable('journal')}>
                  <div {...tabPanelAttributes('journal', tabSelection.isTabActive('journal'), 'tidy-tab')}>
                    <div className="tab-content">
                      {tokenId && token?.npcJournal !== undefined ? <NpcJournalEditor tokenId={tokenId} journal={token.npcJournal} canEdit={canEdit} legacy={journalDraft} storageKey={journalKey + ':draft'} save={(revision, text) => api.adapter.updateNpcJournal(tokenId, revision, text)} /> : <textarea
                        rows={14}
                        disabled={!isGm}
                        placeholder="Anotações do mestre sobre este PdM / Monstro…"
                        value={journalDraft}
                        onChange={(e) => {
                          const next = e.target.value;
                          setJournalDraft(next);
                          try {
                            globalThis.localStorage?.setItem(journalKey, next);
                          } catch {
                            // Ignore quota errors
                          }
                        }}
                        style={{
                          width: '100%',
                          resize: 'vertical',
                          background: 'rgba(0,0,0,0.2)',
                          color: 'var(--t5e-color-text-default)',
                          border: '1px solid rgba(159, 146, 117, 0.35)',
                          borderRadius: '4px',
                          padding: '0.55rem',
                          fontFamily: 'var(--t5e-font-family-longform)',
                        }}
                      />}
                    </div>
                  </div>
                </TidyPersistentTab>

                {tabSelection.customTabs.map(tab => (


                  <TidyPersistentTab key={tab.id} active={tabSelection.isTabActive(tab.id)}>


                    <div {...tabPanelAttributes(tab.id, tabSelection.isTabActive(tab.id))} aria-label={tab.title}>


                      <div className="tab-content">


                        <SafeExtension id={tab.id} render={tab.render} context={sheetCtx} />


                      </div>


                    </div>


                  </TidyPersistentTab>


                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </SheetWindow>
  );
}
