import { useSyncExternalStore } from 'react';
import type {
  TidySettingKey,
  TidySettingsState,
  TidySettingsStorage,
} from './types';

const SETTINGS_STORAGE_KEY = 'tidy5e:projeto-rpg:settings:v1';

export const DEFAULT_TIDY_SETTINGS: TidySettingsState = {
  colorScheme: 'theme-dark',
  useContextMenu: true,
  defaultCharacterSheetTabs: [
    'actions',
    'inventory',
    'spellbook',
    'features',
    'effects',
    'biography',
  ],
  defaultNpcSheetTabs: ['statblock', 'inventory', 'spellbook', 'effects', 'biography'],
  defaultGroupSheetTabs: ['members', 'inventory', 'bastions', 'description'],
  defaultEncounterSheetTabs: ['members', 'combat', 'inventory', 'description'],
  tabConfiguration: {},
  headerControlConfiguration: {},
  useGroupSheetMemberSecurity: false,
  defaultDeathSaveRoll: 'normal',
  actionListLimitActionsToCantrips: false,
  actionListIncludeMinuteLongSpellsAsActions: false,
  actionListIncludeSpellsWithActiveEffects: true,
  actionListIncludeConsumables: true,
  itemIdentificationPermission: 'gm',
  includeFlagsInSpellScrollCreation: true,
  applyThemeToEmbeddedDocuments: true,
  globalCustomSections: [],
  inlineActivitiesPosition: 'top',
  enableBankedInspiration: false,
  bankedInspirationGmOnly: false,
  swapAbilityScoreAndBonus: false,
  sectionExpansionState: {},
  characterSheetTabOrganization: 'default',
  characterSheetTabAutomaticallyIncludeUsableItems: true,
  referenceTooltipCondition: true,
  referenceTooltipCreatureType: true,
  referenceTooltipFavorite: true,
  referenceTooltipSkill: true,
  referenceTooltipTool: true,
  referenceTooltipMastery: true,
  referenceTooltipProperty: true,
  performanceMode: 2,
  debug: false,
  truesight: false,
};

type Listener = () => void;

/**
 * Reactive, Foundry-free 1-to-1 port of Tidy 5e's SettingsProvider (`settings.svelte.ts`).
 * Uses `useSyncExternalStore` for zero-overhead React subscriptions and supports
 * custom storage backends (defaults to `localStorage`).
 */
export class TidySettingsStore {
  private static _instance: TidySettingsStore | undefined;
  private storage: TidySettingsStorage | undefined;
  private state: TidySettingsState;
  private readonly listeners = new Set<Listener>();

  constructor(storage?: TidySettingsStorage) {
    this.storage = storage ?? (typeof globalThis.localStorage !== 'undefined' ? globalThis.localStorage : undefined);
    this.state = this.load();
  }

  static getInstance(): TidySettingsStore {
    TidySettingsStore._instance ??= new TidySettingsStore();
    return TidySettingsStore._instance;
  }

  setStorage(storage: TidySettingsStorage): void {
    this.storage = storage;
    this.state = this.load();
    this.notify();
  }

  getSnapshot = (): TidySettingsState => {
    return this.state;
  };

  get<K extends TidySettingKey>(key: K): TidySettingsState[K] {
    return this.state[key];
  }

  set<K extends TidySettingKey>(key: K, value: TidySettingsState[K]): void {
    if (Object.is(this.state[key], value)) return;
    this.state = { ...this.state, [key]: value };
    this.persist();
    this.notify();
  }

  update(patch: Partial<TidySettingsState>): void {
    this.state = { ...this.state, ...patch };
    this.persist();
    this.notify();
  }

  reset(): void {
    this.state = { ...DEFAULT_TIDY_SETTINGS };
    this.persist();
    this.notify();
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private load(): TidySettingsState {
    try {
      const raw = this.storage?.getItem(SETTINGS_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_TIDY_SETTINGS };
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed !== 'object' || parsed === null) {
        return { ...DEFAULT_TIDY_SETTINGS };
      }
      return {
        ...DEFAULT_TIDY_SETTINGS,
        ...(parsed as Partial<TidySettingsState>),
      };
    } catch {
      return { ...DEFAULT_TIDY_SETTINGS };
    }
  }

  private persist(): void {
    try {
      this.storage?.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}

export const tidySettingsStore = TidySettingsStore.getInstance();

export function useTidySettings(): TidySettingsState {
  return useSyncExternalStore(
    tidySettingsStore.subscribe,
    tidySettingsStore.getSnapshot,
    tidySettingsStore.getSnapshot,
  );
}

export function useTidySetting<K extends TidySettingKey>(
  key: K,
): [TidySettingsState[K], (value: TidySettingsState[K]) => void] {
  const all = useTidySettings();
  return [
    all[key],
    (value) => {
      tidySettingsStore.set(key, value);
    },
  ];
}
