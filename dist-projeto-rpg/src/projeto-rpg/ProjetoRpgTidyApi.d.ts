import type { ProjetoRpgOnExtensionVisible } from './extensions/extension-lifetime';
import type { ProjetoRpgSectionCommand, RegisteredSectionCommand } from './extensions/section-commands';
import type { ProjetoRpgRowCommand, RegisteredRowCommand } from './extensions/row-commands';
import { FoundryBridgeAdapter } from './FoundryBridgeAdapter';
import { type CharacterSheetView, type IpcResult, type MonsterBlockView, type ProjetoRpgHostBridge, type ProjetoRpgIntent } from './host-api';
interface ExtensionViewLifetime {
    /** Start a visibility-scoped effect. Return a cleanup or use the abort signal. */
    onVisible?: ProjetoRpgOnExtensionVisible;
    /** Assigned by the API to each registration. */
    readonly lifetimeKey?: number;
}
export interface ProjetoRpgTabDefinition extends ExtensionViewLifetime {
    id: string;
    title: string;
    iconClass?: string;
    /** Optional count of visible entries; zero or unavailable counts are omitted. */
    itemCount?: (context: unknown) => number;
    enabled?: (context: unknown) => boolean;
    /** Optional custom render callback (React node or HTML string) for host extensions. */
    render?: (context: unknown) => unknown;
}
export interface ProjetoRpgContentDefinition extends ExtensionViewLifetime {
    id: string;
    injectParams: {
        selector: string;
        position?: 'beforebegin' | 'afterbegin' | 'beforeend' | 'afterend';
    };
    enabled?: (context: unknown) => boolean;
    render?: (context: unknown) => unknown;
}
export interface ProjetoRpgHeaderControl {
    id: string;
    label: string;
    icon: string;
    visible?: (context: unknown) => boolean;
    onClick: (context: unknown) => void;
}
export interface ProjetoRpgSheetConfig {
    defaultTheme: 'theme-dark' | 'theme-light';
    defaultPortraitShape: 'round' | 'square' | 'transparent' | 'token';
    showExhaustionBar: boolean;
    showDeathSavesToggle: boolean;
    /** Default sheet override flags keyed by sheet type (`character`, `npc`, `item`). */
    defaultSheets: Record<string, boolean>;
}
type ReadyListener = (api: ProjetoRpgTidyApi) => void;
/**
 * `projeto_rpg` adaptation of `Tidy5eSheetsApi`
 * (https://kgar.github.io/foundry-vtt-tidy-5e-sheets/classes/Tidy5eSheetsApi.html).
 *
 * Replaces Foundry VTT globals (`Hooks`, `game.modules`, `DocumentSheetConfig`,
 * Handlebars/jQuery content injection) with a standalone TypeScript API wired to
 * `projeto_rpg`'s `window.vtt` IPC bridge (`ProjetoRpgHostBridge`).
 *
 * Methods that depend on Foundry-only concepts (e.g., Handlebars templates, Foundry
 * Compendium packs, Foundry ActiveEffect sheets) are explicitly marked `TODO`/`STUB`.
 */
export declare class ProjetoRpgTidyApi {
    private static _instance;
    readonly constants: {
        TAB_ID_CHARACTER_ATTRIBUTES: "attributes";
        TAB_ID_CHARACTER_INVENTORY: "inventory";
        TAB_ID_CHARACTER_SPELLBOOK: "spellbook";
        TAB_ID_CHARACTER_FEATURES: "features";
        TAB_ID_CHARACTER_EFFECTS: "effects";
        TAB_ID_CHARACTER_BIOGRAPHY: "biography";
        TAB_ID_CHARACTER_JOURNAL: "journal";
        TAB_ID_GROUP_MEMBERS: "members";
        TAB_ID_GROUP_INVENTORY: "inventory";
        TAB_ID_GROUP_DESCRIPTION: "description";
        TAB_ID_GROUP_EFFECTS: "effects";
        TAB_ID_NPC_ABILITIES: "attributes";
        TAB_ID_NPC_SPELLBOOK: "spellbook";
        TAB_ID_NPC_EFFECTS: "effects";
        TAB_ID_NPC_BIOGRAPHY: "biography";
        TAB_ID_NPC_JOURNAL: "journal";
        TAB_ID_VEHICLE_ATTRIBUTES: "attributes";
        TAB_ID_VEHICLE_CARGO_AND_CREW: "cargo";
        TAB_ID_VEHICLE_EFFECTS: "effects";
        TAB_ID_VEHICLE_DESCRIPTION: "biography";
        TAB_ID_ACTOR_ACTIONS: "actions";
        SHEET_PART_ATTRIBUTE: "data-tidy-sheet-part";
        SHEET_PARTS: {
            readonly ABILITY_CONTAINER: "abilities-container";
            readonly ABILITIES_LIST: "abilities-list";
            readonly ABILITY_CONFIGURATION_CONTROL: "ability-configuration-control";
            readonly ABILITY_ROLLER: "ability-roller";
            readonly ABILITY_SAVE_PROFICIENCY_TOGGLE: "ability-save-proficiency-toggle";
            readonly ABILITY_SCORE: "ability-score";
            readonly ABILITY_SAVE_ROLLER: "ability-save-roller";
            readonly ABILITY_SCORE_CONTAINER: "ability-score-container";
            readonly ABILITY_TEST_ROLLER: "ability-test-roller";
            readonly ACTION_BAR: "action-bar";
            readonly ACTIVITY_TABLE_ROW: "activity-table-row";
            readonly ACTOR_PORTRAIT_CONTAINER: "actor-portrait-container";
            readonly ACTOR_PORTRAIT_HEALTH_OVERLAY: "actor-portrait-health-overlay";
            readonly ACTOR_PORTRAIT_IMAGE: "actor-portrait-image";
            readonly ACTOR_TRAIT: "actor-trait";
            readonly ACTOR_TRAIT_DETAILS: "actor-trait-details";
            readonly ADVANCEMENT_TABLE_ROW: "advancement-table-row";
            readonly CONDITION_TOGGLE: "condition-toggle";
            readonly DAMAGE_PART_CONTAINER: "damage-part-container";
            readonly DAMAGE_PART_DELETE_COMMAND: "damage-part-delete-command";
            readonly DAMAGE_PART_FORMULA: "damage-part-formula";
            readonly DAMAGE_PART_TYPE: "damage-part-type";
            readonly DEATH_SAVE_FAILURES: "death-save-failures";
            readonly DEATH_SAVE_ROLLER: "death-save-roller";
            readonly DEATH_SAVE_SUCCESSES: "death-save-successes";
            readonly EFFECT_TABLE_ROW: "effect-table-row";
            readonly EXPANSION_TOGGLE: "table-expansion-toggle";
            readonly GROUP_MEMBER_PORTRAIT: "group-member-portrait";
            readonly INLINE_CONTAINER_TOGGLE: "inline-container-toggle";
            readonly ITEM_CREATE_COMMAND: "item-create-command";
            readonly ITEM_IMAGE: "item-image";
            readonly ITEM_IMAGE_CONTAINER: "item-image-container";
            readonly ITEM_NAME: "item-name";
            readonly ITEM_TABLE: "item-table";
            readonly ITEM_TABLE_HEADER_ROW: "item-table-header-row";
            readonly ITEM_TABLE_ROW: "item-table-row";
            readonly ITEM_USE_COMMAND: "item-use-command";
            readonly ITEM_PROPERTY_LIST: "item-property-list";
            readonly ITEM_SHEET_PROPERTIES: "item-sheet-properties";
            readonly ITEM_SUMMARY: "item-summary";
            readonly ITEMS_CONTAINER: "items-container";
            readonly MELEE_SPELL_ATTACK_MOD: "melee-spell-attack-mod";
            readonly NAME_CONTAINER: "name-container";
            readonly NAME_HEADER_ROW: "name-header-row";
            readonly NPC_ABILITIES_CONTAINER: "npc-abilities-list";
            readonly RANGED_SPELL_ATTACK_MOD: "ranged-spell-attack-mod";
            readonly RESOURCE: "resource";
            readonly SEARCH_CLEAR: "search-clear";
            readonly SEARCH_CONTAINER: "search-container";
            readonly SEARCH_INPUT: "search-input";
            readonly SHEET_LOCK_TOGGLE: "sheet-lock-toggle";
            readonly SKILL_CONFIGURATION_CONTROL: "skill-configuration-control";
            readonly SKILL_CONTAINER: "skill-container";
            readonly SKILL_PROFICIENCY_TOGGLE: "skill-proficiency-toggle";
            readonly SKILL_ROLLER: "skill-roller";
            readonly SKILLS_LIST: "skills-list";
            readonly SKILLS_SHOW_PROFICIENT_TOGGLE: "skills-show-proficiency-toggle";
            readonly SPELL_ATTACK_MOD: "spell-attack-mod";
            readonly SPELL_DC: "spell-dc";
            readonly TABLE_CELL: "table-cell";
            readonly TABLE_HEADER_CELL: "table-header-cell";
            readonly TABLE_HEADER_ROW: "table-header-row";
            readonly TABLE_ROW: "table-row";
            readonly TOOL_CONFIGURATION_CONTROL: "tool-configuration-control";
            readonly TOOL_CONTAINER: "tool-container";
            readonly TOOL_PROFICIENCY_TOGGLE: "tool-proficiency-toggle";
            readonly TOOL_ROLLER: "tool-roller";
            readonly TOOLS_LIST: "tools-list";
            readonly UTILITY_TOOLBAR: "utility-toolbar";
            readonly UTILITY_TOOLBAR_COMMAND: "utility-toolbar-command";
        };
    };
    readonly adapter: FoundryBridgeAdapter;
    readonly theme: import(".").TidyThemeEngine;
    readonly settings: import(".").TidySettingsStore;
    readonly config: ProjetoRpgSheetConfig;
    private readonly characterTabs;
    private readonly npcTabs;
    private readonly itemTabs;
    private readonly containerTabs;
    private readonly groupTabs;
    private readonly encounterTabs;
    private readonly vehicleTabs;
    private readonly factionTabs;
    private readonly characterContent;
    private readonly headerControls;
    private readonly sectionCommands;
    private readonly rowCommands;
    private readonly readyListeners;
    private readonly extensionListeners;
    private extensionRevision;
    private initialized;
    private constructor();
    /** Returns the singleton `ProjetoRpgTidyApi` instance (analogous to `Tidy5eSheetsApi._getApi()`). */
    static getInstance(): ProjetoRpgTidyApi;
    /** Create an independent API instance for a separate host or test. */
    static create(bridge?: ProjetoRpgHostBridge): ProjetoRpgTidyApi;
    /** Replaces the underlying `projeto_rpg` IPC host bridge (useful for tests or custom hosts). */
    setHostBridge(bridge: ProjetoRpgHostBridge): void;
    getHostBridge(): ProjetoRpgHostBridge;
    /** Marks the API ready and notifies subscribers (replaces `Hooks.callAll('tidy5e-sheet.ready', api)`). */
    markReady(): void;
    /** Subscribes to API readiness (replaces `Hooks.once('tidy5e-sheet.ready', fn)`). */
    onReady(listener: ReadyListener): () => void;
    getSheetPartSelector(sheetPart: string): string;
    isTidy5eCharacterSheet(app: unknown): boolean;
    isTidy5eNpcSheet(app: unknown): boolean;
    isTidy5eItemSheet(app: unknown): boolean;
    isTidy5eContainerSheet(app: unknown): boolean;
    isTidy5eGroupSheet(app: unknown): boolean;
    isTidy5eEncounterSheet(app: unknown): boolean;
    isTidy5eVehicleSheet(app: unknown): boolean;
    isTidy5eFactionSheet(app: unknown): boolean;
    /** Subscribe to live extension registration and disposal for this API instance. */
    readonly subscribeExtensions: (listener: () => void) => (() => void);
    readonly getExtensionRevision: () => number;
    private notifyExtensionChange;
    private registerExtension;
    registerCharacterTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredCharacterTabs(): readonly ProjetoRpgTabDefinition[];
    registerCharacterContent(content: ProjetoRpgContentDefinition): () => void;
    getRegisteredCharacterContent(): readonly ProjetoRpgContentDefinition[];
    registerNpcTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredNpcTabs(): readonly ProjetoRpgTabDefinition[];
    registerItemTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredItemTabs(): readonly ProjetoRpgTabDefinition[];
    registerContainerTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredContainerTabs(): readonly ProjetoRpgTabDefinition[];
    registerGroupTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredGroupTabs(): readonly ProjetoRpgTabDefinition[];
    registerEncounterTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredEncounterTabs(): readonly ProjetoRpgTabDefinition[];
    registerVehicleTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredVehicleTabs(): readonly ProjetoRpgTabDefinition[];
    registerFactionTab(tab: ProjetoRpgTabDefinition): () => void;
    getRegisteredFactionTabs(): readonly ProjetoRpgTabDefinition[];
    registerHeaderControl(control: ProjetoRpgHeaderControl): () => void;
    getRegisteredHeaderControls(): readonly ProjetoRpgHeaderControl[];
    /** Append a trusted section menu command without replacing native labels or actions. */
    registerSectionCommand(command: ProjetoRpgSectionCommand): () => void;
    getRegisteredSectionCommands(): readonly RegisteredSectionCommand[];
    /** Append a trusted inventory/spell command to the menu or action column. */
    registerRowCommand(command: ProjetoRpgRowCommand): () => void;
    getRegisteredRowCommands(): readonly RegisteredRowCommand[];
    /**
     * Toggles whether a sheet type uses the Tidy 5e Quadrone sheet by default.
     * Replaces Foundry's `DocumentSheetConfig.updateDefaultSheets`.
     */
    useDefaultSheet(sheetType: 'character' | 'npc' | 'item' | 'container' | 'group' | 'encounter' | 'vehicle' | 'faction', enabled?: boolean): void;
    loadCharacterSheet(characterId: string): Promise<IpcResult<CharacterSheetView>>;
    loadMonsterBlock(monsterId: string): Promise<IpcResult<MonsterBlockView | null>>;
    dispatchIntent(intent: ProjetoRpgIntent): Promise<string | null>;
    /**
     * STUB: Handlebars tabs are Foundry VTT-specific.
     * Use `registerCharacterTab` (or `registerNpcTab`, `registerItemTab`, etc.) with a React render callback.
     */
    /** @deprecated Register a React tab instead. */
    registerHandlebarsTabStub(tabId: string): void;
    /** @deprecated Use `registerGroupTab` instead. */
    registerGroupTabStub(tab: ProjetoRpgTabDefinition): void;
}
export declare const tidy5eProjetoRpgApi: ProjetoRpgTidyApi;
/** Keep mounted sheets and settings in sync with registrations on their own API. */
export declare function useTidyExtensions(api: ProjetoRpgTidyApi): void;
export {};
