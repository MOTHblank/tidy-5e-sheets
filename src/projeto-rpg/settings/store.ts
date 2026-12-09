import { createContext, createElement, useContext, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { scopedStorageKey, type PersistenceScope } from '../persistence-scope';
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

  private readonly storageKey: string;
  readonly scope: PersistenceScope | undefined;

  constructor(storage?: TidySettingsStorage, scope?: PersistenceScope) {
    this.scope = scope ? { ...scope } : undefined;
    this.storageKey = scope ? scopedStorageKey(SETTINGS_STORAGE_KEY, scope) : SETTINGS_STORAGE_KEY;
    try {
      this.storage = storage ?? globalThis.localStorage;
    } catch {
      this.storage = storage;
    }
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
      const raw = this.storage?.getItem(this.storageKey);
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
      this.storage?.setItem(this.storageKey, JSON.stringify(this.state));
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

const SettingsContext = createContext(tidySettingsStore);
const scopedStores = new Map<string, TidySettingsStore>();

export function TidySettingsScope({ scope, children }: { scope: PersistenceScope; children: ReactNode }) {
  const { campaignId, playerId } = scope;
  const store = useMemo(() => {
    const key = scopedStorageKey(SETTINGS_STORAGE_KEY, { campaignId, playerId });
    let existing = scopedStores.get(key);
    if (!existing) {
      existing = new TidySettingsStore(undefined, { campaignId, playerId });
      scopedStores.set(key, existing);
    }
    return existing;
  }, [campaignId, playerId]);
  return createElement(SettingsContext.Provider, { value: store }, children);
}

export function useTidySettingsStore(): TidySettingsStore {
  return useContext(SettingsContext);
}

export function useTidySettings(): TidySettingsState {
  const store = useTidySettingsStore();
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
}

export function useTidySetting<K extends TidySettingKey>(
  key: K,
): [TidySettingsState[K], (value: TidySettingsState[K]) => void] {
  const store = useTidySettingsStore();
  const all = useTidySettings();
  return [
    all[key],
    (value) => {
      store.set(key, value);
    },
  ];
}
