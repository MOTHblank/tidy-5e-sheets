import { type Ability, type BiographyEdit, type JournalDraft, type InventoryLocation, type Currency, type DeathSaves, type ImportedAsset, type ProjetoRpgHostBridge, type ProjetoRpgIntent, type Skill } from './host-api';
import { type CompendiumItem, type CompendiumSelection } from './compendium';
import type { IpcResult } from './host-api';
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
    /** Existing host character.update contract; the host validates score method, ownership and allocation. */
    updateBaseScores(characterId: string, baseScores: {
        method: 'manual' | 'point_buy';
        scores: Record<Ability, number>;
    }): Promise<string | null>;
    updateBiography(characterId: string, edits: readonly BiographyEdit[]): Promise<string | null>;
    updateNpcBiography(tokenId: string, edits: readonly BiographyEdit[]): Promise<string | null>;
    updateNpcJournal(tokenId: string, expectedRevision: number, text: string): Promise<string | null>;
    createJournalEntry(characterId: string, entry: JournalDraft): Promise<string | null>;
    updateJournalEntry(characterId: string, entryId: string, expectedRevision: number, entry: JournalDraft): Promise<string | null>;
    removeJournalEntry(characterId: string, entryId: string, expectedRevision: number): Promise<string | null>;
    /** Host-owned faction management; the Host validates revisions and permissions. */
    mutateBastion(intent: Extract<ProjetoRpgIntent, {
        kind: 'bastion.template.create' | 'bastion.template.update' | 'bastion.template.remove' | 'bastion.build.template' | 'bastion.create' | 'bastion.update' | 'bastion.remove' | 'bastion.build' | 'bastion.facility.update' | 'bastion.facility.remove' | 'bastion.order' | 'bastion.turn';
    }>): Promise<string | null>;
    mutateFaction(intent: Extract<ProjetoRpgIntent, {
        kind: 'faction.create' | 'faction.update' | 'faction.remove' | 'faction.relation';
    }>): Promise<string | null>;
    /** Host-owned vessel management. */
    mutateVehicle(intent: Extract<ProjetoRpgIntent, {
        kind: 'vehicle.create' | 'vehicle.update' | 'vehicle.remove' | 'vehicle.hp' | 'vehicle.transfer' | 'vehicle.coins';
    }>): Promise<string | null>;
    /** Host-owned party management. The Host enforces permissions and revisions. */
    mutateGroup(intent: Extract<ProjetoRpgIntent, {
        kind: 'group.create' | 'group.update' | 'group.remove' | 'group.transfer' | 'group.coins' | 'group.rest';
    }>): Promise<string | null>;
    openContainer(characterId: string, instanceId: string): Promise<string | null>;
    closeContainer(characterId: string, containerId: string): Promise<string | null>;
    moveContainer(characterId: string, containerId: string, destinationId: InventoryLocation): Promise<string | null>;
    transferContainerItem(data: Extract<ProjetoRpgIntent, {
        kind: 'container.transfer';
    }>['data']): Promise<string | null>;
    transferContainerCoins(data: Extract<ProjetoRpgIntent, {
        kind: 'container.coins';
    }>['data']): Promise<string | null>;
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
    /** Apply a removable flat bonus to the derived maximum; never overwrite the base sheet. */
    addMaxHpAdjustment(characterId: string, delta: number): Promise<string | null>;
    /** @deprecated Use addMaxHpAdjustment with an explicit signed modifier. */
    setTempMaxHpStub(characterId: string, tempMax: number): Promise<string | null>;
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
    /** Native character ability check. The Host derives the modifier and rolls the dice. */
    rollCharacterAbility(characterId: string, ability: Ability, visibility?: 'public' | 'gm'): Promise<string | null>;
    /** @deprecated For generic dice rolls only; use rollCharacterAbility for character checks. */
    rollAbilityCheck(characterName: string, abilityLabel: string, modifier: number, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollAttack(characterId: string, instanceId: string, visibility?: 'public' | 'gm'): Promise<string | null>;
    rollDamage(characterId: string, instanceId: string, critical: boolean, visibility?: 'public' | 'gm'): Promise<string | null>;
    changeTokenHitPoints(tokenId: string, kind: 'damage' | 'healing' | 'temp' | 'max', amount: number): Promise<string | null>;
    toggleTokenCondition(tokenId: string, condition: string, currentlyActive: boolean): Promise<string | null>;
    setTokenExhaustion(tokenId: string, level: number): Promise<string | null>;
    monsterUse(tokenId: string, featureId: string, change: 'spend' | 'restore'): Promise<string | null>;
    monsterCast(tokenId: string, spellId: string, actionId?: string, extraSpellIds?: readonly string[]): Promise<string | null>;
    monsterSetLair(tokenId: string, lair: boolean): Promise<string | null>;
    monsterRest(tokenId: string, kind: 'short' | 'long'): Promise<string | null>;
    startGroupRest(characterIds: readonly string[], kind: 'short' | 'long'): Promise<string | null>;
    addAdjustment(characterId: string, name: string, effects: readonly unknown[]): Promise<string | null>;
    removeAdjustment(characterId: string, adjustmentId: string): Promise<string | null>;
    /** @deprecated Pass explicit host effect objects to addAdjustment. */
    addEffectStub(effectType: string, characterId: string): Promise<string | null>;
    searchCompendiumItems(query: string): Promise<IpcResult<readonly CompendiumItem[]>>;
    addCompendiumItem(characterId: string, item: CompendiumItem, selection: CompendiumSelection): Promise<string | null>;
    setHeroicInspiration(characterId: string, value: boolean): Promise<string | null>;
    /** @deprecated Use `setHeroicInspiration(characterId, value)` instead. */
    toggleHeroicInspirationStub(characterId: string, currentValue?: boolean): Promise<string | null>;
    /** @deprecated Render CompendiumBrowser or use searchCompendiumItems; Foundry tab IDs are not host navigation targets. */
    openCompendiumStub(tabId: string): void;
}
