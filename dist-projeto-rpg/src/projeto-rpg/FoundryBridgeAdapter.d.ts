import { type Ability, type Currency, type DeathSaves, type ImportedAsset, type ProjetoRpgHostBridge, type ProjetoRpgIntent, type Skill } from './host-api';
/**
 * Replacement for Tidy 5e's `FoundryAdapter` (`src/foundry/foundry-adapter.ts`).
 *
 * Preserves Tidy 5e's adapter ergonomics while routing 100% of mutations, rolls,
 * settings, and localization through `projeto_rpg`'s Host Intent API and local
 * browser storage instead of Foundry VTT globals (`game`, `foundry`, `Hooks`).
 *
 * Features that do not yet exist in `projeto_rpg`'s protocol are explicitly marked
 * with `TODO(projeto_rpg)` / `STUB`.
 */
export declare class FoundryBridgeAdapter {
    private bridge;
    private isGmFlag;
    private readonly pendingInventory;
    private localeMap;
    constructor(bridge?: ProjetoRpgHostBridge);
    setHostBridge(bridge: ProjetoRpgHostBridge): void;
    getHostBridge(): ProjetoRpgHostBridge;
    setUserIsGm(isGm: boolean): void;
    userIsGm(): boolean;
    deepClone<T>(obj: T): T;
    localize(key: string, params?: Record<string, string | number>): string;
    formatNumber(value: number, locale?: string): string;
    getTidySetting<T = unknown>(settingName: string, fallback?: T): T | undefined;
    setTidySetting(key: string, value: unknown): void;
    dispatch(intent: ProjetoRpgIntent): Promise<string | null>;
    renameCharacter(characterId: string, name: string): Promise<string | null>;
    setCharacterPortrait(characterId: string, portrait: string | null): Promise<string | null>;
    importAsset(): Promise<{
        ok: true;
        asset: ImportedAsset | null;
    } | {
        ok: false;
        error: string;
    }>;
    removeCharacter(characterId: string): Promise<string | null>;
    changeHitPoints(characterId: string, kind: 'damage' | 'healing' | 'temp', amount: number): Promise<string | null>;
    /**
     * STUB: `projeto_rpg`'s `hp.change` does not yet support temporary max HP overrides on characters.
     * TODO(projeto_rpg): Wire once `tempmax` or max-HP adjustment helper is added to protocol.
     */
    setTempMaxHpStub(_characterId: string, _tempMax: number): Promise<string | null>;
    setExhaustion(characterId: string, level: number): Promise<string | null>;
    toggleCondition(characterId: string, condition: string, currentlyActive: boolean): Promise<string | null>;
    setDeathSaves(characterId: string, deathSaves: DeathSaves): Promise<string | null>;
    startRest(characterId: string, kind: 'short' | 'long'): Promise<string | null>;
    spendHitDie(characterId: string, die: 6 | 8 | 10 | 12): Promise<string | null>;
    private dispatchInventory;
    updateInventoryItem(characterId: string, instanceId: string, change: {
        equipped?: boolean;
        attuned?: boolean;
        quantity?: number;
        pact?: boolean;
    }): Promise<string | null>;
    readInventoryItem(characterId: string, instanceId: string): Promise<string | null>;
    removeInventoryItem(characterId: string, instanceId: string, quantity?: number): Promise<string | null>;
    updateCurrency(characterId: string, currency: Currency): Promise<string | null>;
    rollSave(characterId: string, ability: Ability, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollSkill(characterId: string, skill: Skill, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollInitiative(characterId: string, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollDeathSave(characterId: string, visibility?: 'public' | 'gm'): Promise<string | null>;
    /**
     * TODO(projeto_rpg): Add `kind: 'ability'` to `SheetRollTarget` so raw ability checks
     * receive native advantage/disadvantage/exhaustion rules from the Host rules-engine.
     */
    rollAbilityCheck(characterName: string, abilityLabel: string, modifier: number, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollAttack(characterId: string, instanceId: string, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollDamage(characterId: string, instanceId: string, critical: boolean, visibility?: 'public' | 'gm'): Promise<string | null>;
    changeTokenHitPoints(tokenId: string, kind: 'damage' | 'healing' | 'temp', amount: number): Promise<string | null>;
    toggleTokenCondition(tokenId: string, condition: string, currentlyActive: boolean): Promise<string | null>;
    setTokenExhaustion(tokenId: string, level: number): Promise<string | null>;
    monsterUse(tokenId: string, featureId: string, change: 'spend' | 'restore'): Promise<string | null>;
    monsterCast(tokenId: string, spellId: string, actionId?: string): Promise<string | null>;
    monsterSetLair(tokenId: string, lair: boolean): Promise<string | null>;
    monsterRest(tokenId: string, kind: 'short' | 'long'): Promise<string | null>;
    startGroupRest(characterIds: readonly string[], kind: 'short' | 'long'): Promise<string | null>;
    /** STUB: ActiveEffect creation dialog is Foundry-only. Use projeto_rpg GM Adjustments instead. */
    addEffectStub(_effectType: string, _characterId: string): Promise<string | null>;
    setHeroicInspiration(characterId: string, value: boolean): Promise<string | null>;
    /** @deprecated Use `setHeroicInspiration(characterId, value)` instead. */
    toggleHeroicInspirationStub(characterId: string, currentValue?: boolean): Promise<string | null>;
    /** STUB: Compendium browser opens Foundry's CompendiumBrowser; projeto_rpg uses `window.vtt.searchItems`. */
    openCompendiumStub(_tabId: string): void;
}
