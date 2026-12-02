import ApiConstants from '../api/ApiConstants';
import { CONSTANTS } from '../constants';
import { FoundryBridgeAdapter } from './FoundryBridgeAdapter';
import {
  type CharacterSheetView,
  type IpcResult,
  type ProjetoRpgHostBridge,
  type ProjetoRpgIntent,
  createWindowVttBridge,
} from './host-api';

export interface ProjetoRpgTabDefinition {
  id: string;
  title: string;
  iconClass?: string;
  enabled?: (context: unknown) => boolean;
  /** Optional custom render callback (React node or HTML string) for host extensions. */
  render?: (context: unknown) => unknown;
}

export interface ProjetoRpgContentDefinition {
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
export class ProjetoRpgTidyApi {
  private static _instance: ProjetoRpgTidyApi | undefined;

  readonly constants = ApiConstants;
  readonly adapter: FoundryBridgeAdapter;

  readonly config: ProjetoRpgSheetConfig = {
    defaultTheme: 'theme-dark',
    defaultPortraitShape: 'round',
    showExhaustionBar: true,
    showDeathSavesToggle: true,
    defaultSheets: {
      character: true,
      npc: false,
      item: false,
    },
  };

  private readonly characterTabs: ProjetoRpgTabDefinition[] = [];
  private readonly npcTabs: ProjetoRpgTabDefinition[] = [];
  private readonly itemTabs: ProjetoRpgTabDefinition[] = [];
  private readonly characterContent: ProjetoRpgContentDefinition[] = [];
  private readonly headerControls: ProjetoRpgHeaderControl[] = [];
  private readonly readyListeners = new Set<ReadyListener>();
  private initialized = false;

  private constructor(bridge: ProjetoRpgHostBridge = createWindowVttBridge()) {
    this.adapter = new FoundryBridgeAdapter(bridge);
  }

  /** Returns the singleton `ProjetoRpgTidyApi` instance (analogous to `Tidy5eSheetsApi._getApi()`). */
  static getInstance(): ProjetoRpgTidyApi {
    ProjetoRpgTidyApi._instance ??= new ProjetoRpgTidyApi();
    return ProjetoRpgTidyApi._instance;
  }

  /** Replaces the underlying `projeto_rpg` IPC host bridge (useful for tests or custom hosts). */
  setHostBridge(bridge: ProjetoRpgHostBridge): void {
    this.adapter.setHostBridge(bridge);
  }

  getHostBridge(): ProjetoRpgHostBridge {
    return this.adapter.getHostBridge();
  }

  /** Marks the API ready and notifies subscribers (replaces `Hooks.callAll('tidy5e-sheet.ready', api)`). */
  markReady(): void {
    this.initialized = true;
    for (const listener of this.readyListeners) {
      listener(this);
    }
  }

  /** Subscribes to API readiness (replaces `Hooks.once('tidy5e-sheet.ready', fn)`). */
  onReady(listener: ReadyListener): () => void {
    if (this.initialized) {
      listener(this);
      return () => {};
    }
    this.readyListeners.add(listener);
    return () => {
      this.readyListeners.delete(listener);
    };
  }

  // --- Core Tidy5eSheetsApi surface ---

  getSheetPartSelector(sheetPart: string): string {
    return `[${CONSTANTS.SHEET_PART_ATTRIBUTE}="${sheetPart}"]`;
  }

  isTidy5eCharacterSheet(app: unknown): boolean {
    return (
      typeof app === 'object' &&
      app !== null &&
      'sheetKind' in app &&
      (app as { sheetKind?: string }).sheetKind === 'character'
    );
  }

  isTidy5eNpcSheet(app: unknown): boolean {
    return (
      typeof app === 'object' &&
      app !== null &&
      'sheetKind' in app &&
      (app as { sheetKind?: string }).sheetKind === 'npc'
    );
  }

  isTidy5eItemSheet(app: unknown): boolean {
    return (
      typeof app === 'object' &&
      app !== null &&
      'sheetKind' in app &&
      (app as { sheetKind?: string }).sheetKind === 'item'
    );
  }

  registerCharacterTab(tab: ProjetoRpgTabDefinition): void {
    if (!this.characterTabs.some((t) => t.id === tab.id)) {
      this.characterTabs.push(tab);
    }
  }

  getRegisteredCharacterTabs(): readonly ProjetoRpgTabDefinition[] {
    return this.characterTabs;
  }

  registerCharacterContent(content: ProjetoRpgContentDefinition): void {
    if (!this.characterContent.some((c) => c.id === content.id)) {
      this.characterContent.push(content);
    }
  }

  getRegisteredCharacterContent(): readonly ProjetoRpgContentDefinition[] {
    return this.characterContent;
  }

  /** TODO(projeto_rpg): Wire NPC Quadrone sheet registration when MonsterBlock is adapted. */
  registerNpcTab(tab: ProjetoRpgTabDefinition): void {
    if (!this.npcTabs.some((t) => t.id === tab.id)) {
      this.npcTabs.push(tab);
    }
  }

  getRegisteredNpcTabs(): readonly ProjetoRpgTabDefinition[] {
    return this.npcTabs;
  }

  /** TODO(projeto_rpg): Wire Item Quadrone sheet registration when item detail sheets are added. */
  registerItemTab(tab: ProjetoRpgTabDefinition): void {
    if (!this.itemTabs.some((t) => t.id === tab.id)) {
      this.itemTabs.push(tab);
    }
  }

  getRegisteredItemTabs(): readonly ProjetoRpgTabDefinition[] {
    return this.itemTabs;
  }

  registerHeaderControl(control: ProjetoRpgHeaderControl): void {
    if (!this.headerControls.some((c) => c.id === control.id)) {
      this.headerControls.push(control);
    }
  }

  getRegisteredHeaderControls(): readonly ProjetoRpgHeaderControl[] {
    return this.headerControls;
  }

  /**
   * Toggles whether a sheet type uses the Tidy 5e Quadrone sheet by default.
   * Replaces Foundry's `DocumentSheetConfig.updateDefaultSheets`.
   */
  useDefaultSheet(sheetType: 'character' | 'npc' | 'item', enabled = true): void {
    this.config.defaultSheets[sheetType] = enabled;
  }

  // --- projeto_rpg Host IPC Shortcuts ---

  loadCharacterSheet(characterId: string): Promise<IpcResult<CharacterSheetView>> {
    return this.adapter.getHostBridge().characterSheet(characterId);
  }

  dispatchIntent(intent: ProjetoRpgIntent): Promise<string | null> {
    return this.adapter.dispatch(intent);
  }

  // --- Foundry-only Tidy5eSheetsApi methods (explicit STUBs) ---

  /**
   * STUB: Handlebars tabs are Foundry VTT-specific.
   * Use `registerCharacterTab` with a React/DOM render callback instead.
   */
  registerHandlebarsTabStub(_tabId: string): void {
    // TODO(projeto_rpg): Intentionally unsupported (no Handlebars runtime in projeto_rpg).
  }

  /**
   * STUB: Group / Encounter / Vehicle / Container sheets are not yet implemented in projeto_rpg.
   */
  registerGroupTabStub(_tab: ProjetoRpgTabDefinition): void {
    // TODO(projeto_rpg): Implement if party/group sheets are added to projeto_rpg.
  }
}

export const tidy5eProjetoRpgApi = ProjetoRpgTidyApi.getInstance();
