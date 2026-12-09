import { Component as e, createContext as t, createElement as n, useCallback as r, useContext as i, useEffect as a, useId as o, useLayoutEffect as s, useMemo as c, useRef as l, useState as u, useSyncExternalStore as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import { createPortal as h } from "react-dom";
// src/projeto-rpg/sheets/window-escape.ts
var g = [];
function _(e) {
	let t = g.indexOf(e);
	t >= 0 && g.splice(t, 1), g.push(e);
}
function v(e, t, n) {
	if (t) return t;
	if (n) return [...e].reverse().find((e) => !e.floating);
}
function y(e) {
	if (e.key !== "Escape" || e.defaultPrevented || e.repeat || e.isComposing) return;
	let t = g.filter((e) => e.root.isConnected), n = e.target, r = n instanceof Element ? n : null, i = r?.closest("[data-tidy-window]"), a = v(t, t.find((e) => e.root === i), !r || r === document.body || r === document.documentElement);
	a && (e.preventDefault(), a.close());
}
function b(e, t, n) {
	let r = l(n);
	a(() => {
		r.current = n;
	}, [n]), a(() => {
		let n = e.current;
		if (!n) return;
		let i = {
			root: n,
			floating: t,
			close: () => r.current()
		}, a = (e) => {
			e.target instanceof Element && e.target.closest("[data-tidy-window]") === n && _(i);
		};
		return g.length === 0 && window.addEventListener("keydown", y), g.push(i), n.addEventListener("pointerdown", a), n.addEventListener("focusin", a), () => {
			n.removeEventListener("pointerdown", a), n.removeEventListener("focusin", a);
			let e = g.indexOf(i);
			e >= 0 && g.splice(e, 1), g.length === 0 && window.removeEventListener("keydown", y);
		};
	}, [e, t]);
}
// src/projeto-rpg/components/ExtensionBoundary.tsx
function x(e, t, n) {
	try {
		return !t || t(n);
	} catch (t) {
		return console.error("Tidy extension predicate failed:", e, t), !1;
	}
}
function S(e, t, n, r) {
	let i = (t) => {
		console.error("Tidy extension action failed:", e, t), r?.(t instanceof Error ? t.message : String(t));
	};
	try {
		Promise.resolve(t(n)).catch(i);
	} catch (e) {
		i(e);
	}
}
var C = class extends e {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e) {
		console.error("Tidy extension rendering failed:", this.props.id, e);
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ p("p", {
			role: "alert",
			className: "color-text-lighter",
			children: "Não foi possível carregar esta extensão."
		}) : this.props.children;
	}
};
function w({ render: e, context: t }) {
	return /* @__PURE__ */ p(f, { children: e?.(t) ?? null });
}
function T({ id: e, render: t, context: n }) {
	return /* @__PURE__ */ p(C, {
		id: e,
		children: /* @__PURE__ */ p(w, {
			render: t,
			context: n
		})
	}, e);
}
// src/constants.ts
var E = "tidy5e-sheet", D = {
	MODULE_ID: E,
	DND5E_SYSTEM_ID: "dnd5e",
	SYSTEM_FLAG_ADVANCEMENT_ORIGIN: "advancementOrigin",
	SYSTEM_FLAG_PATH_ADVANCEMENT_ORIGIN: "flags.dnd5e.advancementOrigin",
	SYSTEM_FLAG_SHOW_TOKEN_PORTRAIT: "showTokenPortrait",
	SYSTEM_SETTING_BASTION_CONFIGURATION: "bastionConfiguration",
	SYSTEM_SETTING_CURRENCY_WEIGHT: "currencyWeight",
	SYSTEM_SETTING_LEVELING_MODE: "levelingMode",
	SYSTEM_SETTING_LEVELING_MODE_NO_XP: "noxp",
	SYSTEM_SETTING_LEVELING_MODE_XP: "xp",
	SYSTEM_SETTING_LEVELING_MODE_XP_BOONS: "xpBoons",
	SYSTEM_SETTING_DEFAULT_SKILLS: "defaultSkills",
	COLUMN_KEY_ROW_ACTIONS: "actions",
	COLUMN_SPEC_SECTION_KEY_DEFAULT: "tidy5eDefault",
	COLUMN_SPEC_TAB_KEY_DEFAULT: "tidy5eDefault",
	COLUMN_SPEC_TYPE_KEY_DEFAULT: "tidy5eDefault",
	SECTION_KEY_ASSIGNED: "assigned",
	SECTION_KEY_UNASSIGNED: "unassigned",
	SECTION_KEY_PASSENGERS: "passengers",
	DOCUMENT_NAME_ACTOR: "Actor",
	DOCUMENT_NAME_ACTIVE_EFFECT: "ActiveEffect",
	DOCUMENT_NAME_ACTIVITY: "Activity",
	DOCUMENT_NAME_ADVANCEMENT: "Advancement",
	DOCUMENT_NAME_FOLDER: "Folder",
	DOCUMENT_NAME_ITEM: "Item",
	VISIBILITY_LEVEL_GM: 2 ** 53 - 1,
	ACTIVITY_TYPE_CAST: "cast",
	ACTIVITY_TYPE_SAVE: "save",
	ADVANCEMENT_CLASS_RESTRICTION_PRIMARY: "primary",
	ADVANCEMENT_CLASS_RESTRICTION_SECONDARY: "secondary",
	ADVANCEMENT_CONFIGURATION_FULL: "full",
	ADVANCEMENT_CONFIGURATION_PARTIAL: "partial",
	ADVANCEMENT_LEVEL_UNCONFIGURED: "unconfigured",
	ADVANCEMENT_LEVEL_ZERO: "0",
	ATTUNEMENT_OPTIONAL: "optional",
	ATTUNEMENT_REQUIRED: "required",
	COLUMN_PRIMARY_MIN_WIDTH_REMS: 12.5,
	SECTION_TYPE_ACTIVITY: "activity",
	SECTION_TYPE_CARGO: "cargo",
	SECTION_TYPE_CUSTOM: "custom",
	SECTION_TYPE_EFFECT: "effect",
	SECTION_TYPE_FACILITY: "facility",
	SECTION_TYPE_FEATURE: "feature",
	SECTION_TYPE_INVENTORY: "inventory",
	SECTION_TYPE_CREW: "crew",
	SECTION_TYPE_PASSENGERS: "passengers",
	SECTION_TYPE_DRAFT_ANIMALS: "draft",
	SECTION_TYPE_SPELLBOOK: "spellbook",
	FILTER_ACTIVATION_COST_ACTION: "activationCostAction",
	FILTER_ACTIVATION_COST_BONUS: "activationCostBonus",
	FILTER_ACTIVATION_COST_REACTION: "activationCostReaction",
	FILTER_ACTIVATION_COST_LEGENDARY: "activationCostLegendary",
	FILTER_ACTIVATION_COST_MYTHIC: "activationCostMythic",
	FILTER_ACTIVATION_COST_LAIR: "activationCostLair",
	FILTER_ACTIVATION_COST_CREW: "activationCostCrew",
	FILTER_ACTIVATION_COST_SPECIAL: "activationCostSpecial",
	FILTER_ACTIVATION_COST_OTHER: "activationCostOther",
	FILTER_MAGICAL: "magical",
	FILTER_RITUAL: "ritual",
	FILTER_CONCENTRATION: "concentration",
	FILTER_VERBAL: "verbal",
	FILTER_SOMATIC: "somatic",
	FILTER_MATERIAL: "material",
	FILTER_PREPARED: "prepared",
	FILTER_CAN_CAST_SPELL: "canCastSpell",
	FILTER_CAN_USE: "canUse",
	FILTER_EQUIPPED: "equipped",
	FLAG_TYPE_TIDY_JOURNAL: "Tidy5eJournal",
	HABITAT_TYPE_ANY: "any",
	EFFECT_TYPE_BASE: "base",
	EFFECT_TYPE_ENCHANTMENT: "enchantment",
	ITEM_CAPACITY_TYPE_ITEMS: "items",
	ITEM_CAPACITY_TYPE_WEIGHT: "weight",
	ITEM_SORT_GROUP_KEY_ALPHABETICAL: "a",
	ITEM_SORT_GROUP_KEY_MANUAL: "m",
	ITEM_SORT_GROUP_KEY_PRIORITY: "priority",
	ITEM_SORT_GROUP_KEY_EQUIPPED: "equipped",
	ITEM_SORT_GROUP_KEY_PREPARED: "prepared",
	ITEM_SORT_METHOD_KEY_ALPHABETICAL_ASCENDING: "a",
	ITEM_SORT_METHOD_KEY_ALPHABETICAL_DESCENDING: "d",
	ITEM_SORT_METHOD_KEY_EQUIPPED: "equipped",
	ITEM_SORT_METHOD_KEY_MANUAL: "m",
	ITEM_SORT_METHOD_KEY_PREPARED: "prepared",
	ITEM_SORT_METHOD_KEY_PRIORITY: "priority",
	ITEM_TYPE_BACKGROUND: "background",
	ITEM_TYPE_CLASS: "class",
	ITEM_TYPE_CONSUMABLE: "consumable",
	ITEM_TYPE_CONTAINER: "container",
	ITEM_TYPE_EQUIPMENT: "equipment",
	ITEM_TYPE_FACILITY: "facility",
	ITEM_TYPE_FEAT: "feat",
	ITEM_TYPE_LOOT: "loot",
	ITEM_TYPE_RACE: "race",
	ITEM_TYPE_RENOWN: "renown",
	ITEM_TYPE_SPELL: "spell",
	ITEM_TYPE_SUBCLASS: "subclass",
	ITEM_TYPE_TOOL: "tool",
	ITEM_TYPE_WEAPON: "weapon",
	ITEM_SUBTYPE_SIEGE_WEAPON: "siege",
	ITEM_SUBTYPE_VEHICLE_EQUIPMENT: "vehicle",
	ITEM_SYSTEM_TYPE_AMMO: "ammo",
	ITEM_PROPERTY_UNIDENTIFIED_CONTENTS: "unidentifiedContents",
	MESSAGE_BUS_COLLAPSE_ALL: "collapse-all",
	MESSAGE_BUS_EXPAND_ALL: "expand-all",
	MOUSE_BUTTON_MAIN: 0,
	MOUSE_BUTTON_AUXILIARY: 1,
	MOUSE_BUTTON_SECONDARY: 2,
	CONTEXT_MENU_TYPE_ACTIVITIES: "activities",
	CONTEXT_MENU_TYPE_ACTOR_JOURNAL: "actor-journal",
	CONTEXT_MENU_TYPE_DESCRIPTIONS: "descriptions",
	CONTEXT_MENU_TYPE_EFFECTS: "effects",
	CONTEXT_MENU_TYPE_ENCOUNTER_MEMBER: "encounter-member",
	CONTEXT_MENU_TYPE_ENCOUNTER_PLACEHOLDER: "encounter-placeholder",
	CONTEXT_MENU_TYPE_FACILITY_OCCUPANTS: "facility-occupants",
	CONTEXT_MENU_TYPE_GROUP_BASTION_FACILITY: "group-bastion-facility",
	CONTEXT_MENU_TYPE_GROUP_BASTION_MEMBER: "group-bastion-member",
	CONTEXT_MENU_TYPE_GROUP_MEMBER: "group-member",
	CONTEXT_MENU_TYPE_GROUP_SKILL_ROLL: "group-skill-roll",
	CONTEXT_MENU_TYPE_VEHICLE_MEMBER: "vehicle-member",
	CONTEXT_MENU_TYPE_KEYED_FAVORITE: "keyed-favorite",
	CONTEXT_MENU_TYPE_ITEMS: "items",
	CONTEXT_MENU_TYPE_ITEM_ADVANCEMENT: "item-advancement",
	CONTEXT_MENU_TYPE_SECTION: "section",
	CONTEXT_MENU_TYPE_SKILL_ROLL: "skill-roll",
	CONTEXT_MENU_TYPE_WORLD_THEME: "world-theme-setting",
	CHARACTER_FEAT_SECTION_BACKGROUND: "background",
	CHARACTER_FEAT_SECTION_CLASSES: "classes",
	CHARACTER_FEAT_SECTION_ACTIVE: "active",
	CHARACTER_FEAT_SECTION_PASSIVE: "passive",
	CHARACTER_FEAT_SECTION_RACE: "race",
	FACILITY_TYPE_BASIC: "basic",
	FACILITY_TYPE_SPECIAL: "special",
	FEAT_TYPE_VEHICLE: "vehicle",
	GROUP_TYPE_GROUP: "",
	GROUP_TYPE_ENCOUNTER: "encounter",
	GROUP_TYPE_PARTY: "party",
	MOVEMENT_FLY: "fly",
	MOVEMENT_WALK: "walk",
	NPC_ABILITY_SECTION_WEAPONS: "weapons",
	NPC_ABILITY_SECTION_ACTIONS: "actions",
	NPC_ABILITY_SECTION_PASSIVE: "passive",
	NPC_ABILITY_SECTION_EQUIPMENT: "equipment",
	NPC_ABILITY_SECTION_CLASSES: "classes",
	PERMISSION_LIMITED: "LIMITED",
	PERMISSION_OBSERVER: "OBSERVER",
	PROFICIENCY_NOT_PROFICIENT: 0,
	PROFICIENCY_HALF_PROFICIENT: .5,
	PROFICIENCY_PROFICIENT: 1,
	PROFICIENCY_EXPERTISE: 2,
	RENDER_CONTEXT_UPDATE_USER: "updateUser",
	ROLL_REQUEST_ABILITY_KEY: `${E}.ability`,
	ROLL_REQUEST_SAVE_KEY: `${E}.save`,
	SECTION_ORGANIZATION_ACTION: "action",
	SECTION_ORGANIZATION_ORIGIN: "origin",
	TAB_OPTION_CLASS: "tab-option",
	TAB_ACTOR_ACTIONS: "actions",
	TAB_ACTOR_BIOGRAPHY: "biography",
	TAB_ACTOR_COMBAT: "combat",
	TAB_ACTOR_INVENTORY: "inventory",
	TAB_ACTOR_SPECIAL_TRAITS: "special-traits",
	TAB_ACTOR_SPELLBOOK: "spellbook",
	TAB_CHARACTER_ATTRIBUTES: "attributes",
	TAB_CHARACTER_BASTION: "bastion",
	TAB_CHARACTER_FAVORITES: "favorites",
	TAB_CHARACTER_FEATURES: "features",
	TAB_CHARACTER_JOURNAL: "journal",
	TAB_CHARACTER_SIDEBAR_SKILLS: "sidebar-skills",
	TAB_CHARACTER_SIDEBAR_FAVORITES: "sidebar-favorites",
	TAB_CONTAINER_CONTENTS: "contents",
	TAB_CONTAINER_SECTION_CONTENTS: "contents",
	TAB_DESCRIPTION: "description",
	TAB_GROUP_BASTIONS: "bastions",
	TAB_FAVORITES: "favorites",
	TAB_MEMBERS: "members",
	TAB_EFFECTS: "effects",
	TAB_ITEM_ACTIVITIES: "activities",
	TAB_ITEM_ADVANCEMENT: "advancement",
	TAB_ITEM_DETAILS: "details",
	TAB_NPC_ABILITIES: "attributes",
	TAB_NPC_JOURNAL: "journal",
	TAB_SIDEBAR_SKILLS_AND_TRAITS: "sidebar-skills-and-traits",
	TAB_STATBLOCK: "statblock",
	TAB_SIDEBAR_TRAITS: "sidebar-traits",
	TAB_USER_SETTINGS_ACTIONS_LIST: "user-settings-actions-list",
	TAB_USER_SETTINGS_ACTIVITIES: "user-settings-activities",
	TAB_USER_SETTINGS_NPCS: "user-settings-npcs",
	TAB_USER_SETTINGS_PLAYERS: "user-settings-players",
	TAB_USER_SETTINGS_VEHICLES: "user-settings-vehicles",
	TAB_VEHICLE_ATTRIBUTES: "attributes",
	TAB_VEHICLE_CARGO_LEGACY: "cargo",
	TAB_VEHICLE_DESCRIPTION_LEGACY: "biography",
	TAB_VEHICLE_CREW_AND_PASSENGERS: "crew-and-passengers",
	TAB_WORLD_SETTINGS_CHARACTER: "world-settings-character",
	TAB_WORLD_SETTINGS_CUSTOM_SECTIONS: "world-settings-custom-sections",
	TAB_WORLD_SETTINGS_EXHAUSTION: "world-settings-exhaustion",
	TAB_WORLD_SETTINGS_ICONS: "world-settings-icons",
	TAB_WORLD_SETTINGS_ITEM: "world-settings-item",
	TAB_WORLD_SETTINGS_MISC: "world-settings-misc",
	TAB_WORLD_SETTINGS_NPC: "world-settings-npc",
	TAB_WORLD_SETTINGS_SHEETLOCK: "world-settings-sheet-lock",
	TAB_WORLD_SETTINGS_VEHICLE: "world-settings-vehicle",
	WORLD_TAB_CONFIG_KEY_CHARACTER_SIDEBAR: "character-sidebar",
	THEME_BUNDLE_EXTENSION_WITH_DOT: ".tidy5e-theme-bundle",
	THEME_EXTENSION_WITH_DOT: ".tidy5e-theme",
	THEME_ID_DEFAULT_LIGHT: "light",
	THEME_ID_DEFAULT_DARK: "dark",
	THEME_ID_DEFAULT: "default",
	VIEW_MODE_DEFAULT: "default",
	VIEW_MODE_INVERSE: "inverse",
	SHEET_MODE_PLAY: 1,
	SHEET_MODE_EDIT: 2,
	SHEET_TYPE_CHARACTER: "character",
	SHEET_TYPE_NPC: "npc",
	SHEET_TYPE_VEHICLE: "vehicle",
	SHEET_TYPE_CONTAINER: "container",
	SHEET_TYPE_ITEM: "item",
	SHEET_TYPE_ENCOUNTER: "encounter",
	SHEET_TYPE_FACTION: "faction",
	SHEET_TYPE_GROUP: "group",
	SHEET_LAYOUT_ALL: "all",
	SHEET_LAYOUT_QUADRONE: "quadrone",
	CIRCULAR_PORTRAIT_OPTION_ALL: "all",
	CIRCULAR_PORTRAIT_OPTION_CHARACTER: "pc",
	CIRCULAR_PORTRAIT_OPTION_NPCVEHICLE: "npc-vehicle",
	CIRCULAR_PORTRAIT_OPTION_NONE: "none",
	PARTITION_MODULE_DEFAULT: "tidy5eDefault",
	SPELLCASTING_PROGRESSION_NONE: "none",
	SPELL_CAST_ACTIVITY_GROUPING_PREFERENCE: "castActivitySpellGrouping",
	SPELL_CAST_ACTIVITY_GROUPING_ADDITIONAL: "additional-spells",
	SPELL_CAST_ACTIVITY_GROUPING_PER_ITEM: "section-per-item",
	SPELL_PROPERTY_RITUAL: "ritual",
	SPELL_PREPARATION_METHOD_ATWILL: "atwill",
	SPELL_PREPARATION_METHOD_INNATE: "innate",
	SPELL_PREPARATION_METHOD_PACT: "pact",
	SPELL_PREPARATION_METHOD_RITUAL: "ritual",
	SPELL_PREPARATION_METHOD_SPELL: "spell",
	SPELL_SLOT_TRACKER_MODE_PREFERENCE: "spellSlotTrackerMode",
	SPELL_SLOT_TRACKER_MODE_PIPS: "pips",
	SPELL_SLOT_TRACKER_MODE_VALUE_MAX: "value-max",
	SHOW_LEGENDARIES_ON_NPC_STATBLOCK_PREFERENCE: "showLegendariesOnNpcStatblock",
	INCLUDE_SPELLBOOK_IN_NPC_STATBLOCK_PREFERENCE: "includeSpellbookInNpcStatblockTab",
	CLASS_ACTOR_SHEET_5E: "ActorSheet5e",
	HTML_DYNAMIC_RENDERING_ATTRIBUTE: "data-tidy-render-scheme=\"handlebars\"",
	HTML_DYNAMIC_RENDERING_ATTRIBUTE_SELECTOR: "[data-tidy-render-scheme=\"handlebars\"]",
	SHEET_PART_ATTRIBUTE: "data-tidy-sheet-part",
	SHEET_PARTS: {
		ABILITY_CONTAINER: "abilities-container",
		ABILITIES_LIST: "abilities-list",
		ABILITY_CONFIGURATION_CONTROL: "ability-configuration-control",
		ABILITY_ROLLER: "ability-roller",
		ABILITY_SAVE_PROFICIENCY_TOGGLE: "ability-save-proficiency-toggle",
		ABILITY_SCORE: "ability-score",
		ABILITY_SAVE_ROLLER: "ability-save-roller",
		ABILITY_SCORE_CONTAINER: "ability-score-container",
		ABILITY_TEST_ROLLER: "ability-test-roller",
		ACTION_BAR: "action-bar",
		ACTIVITY_TABLE_ROW: "activity-table-row",
		ACTOR_PORTRAIT_CONTAINER: "actor-portrait-container",
		ACTOR_PORTRAIT_HEALTH_OVERLAY: "actor-portrait-health-overlay",
		ACTOR_PORTRAIT_IMAGE: "actor-portrait-image",
		ACTOR_TRAIT: "actor-trait",
		ACTOR_TRAIT_DETAILS: "actor-trait-details",
		ADVANCEMENT_TABLE_ROW: "advancement-table-row",
		CONDITION_TOGGLE: "condition-toggle",
		DAMAGE_PART_CONTAINER: "damage-part-container",
		DAMAGE_PART_DELETE_COMMAND: "damage-part-delete-command",
		DAMAGE_PART_FORMULA: "damage-part-formula",
		DAMAGE_PART_TYPE: "damage-part-type",
		DEATH_SAVE_FAILURES: "death-save-failures",
		DEATH_SAVE_ROLLER: "death-save-roller",
		DEATH_SAVE_SUCCESSES: "death-save-successes",
		EFFECT_TABLE_ROW: "effect-table-row",
		EXPANSION_TOGGLE: "table-expansion-toggle",
		GROUP_MEMBER_PORTRAIT: "group-member-portrait",
		INLINE_CONTAINER_TOGGLE: "inline-container-toggle",
		ITEM_CREATE_COMMAND: "item-create-command",
		ITEM_IMAGE: "item-image",
		ITEM_IMAGE_CONTAINER: "item-image-container",
		ITEM_NAME: "item-name",
		ITEM_TABLE: "item-table",
		ITEM_TABLE_HEADER_ROW: "item-table-header-row",
		ITEM_TABLE_ROW: "item-table-row",
		ITEM_USE_COMMAND: "item-use-command",
		ITEM_PROPERTY_LIST: "item-property-list",
		ITEM_SHEET_PROPERTIES: "item-sheet-properties",
		ITEM_SUMMARY: "item-summary",
		ITEMS_CONTAINER: "items-container",
		MELEE_SPELL_ATTACK_MOD: "melee-spell-attack-mod",
		NAME_CONTAINER: "name-container",
		NAME_HEADER_ROW: "name-header-row",
		NPC_ABILITIES_CONTAINER: "npc-abilities-list",
		RANGED_SPELL_ATTACK_MOD: "ranged-spell-attack-mod",
		RESOURCE: "resource",
		SEARCH_CLEAR: "search-clear",
		SEARCH_CONTAINER: "search-container",
		SEARCH_INPUT: "search-input",
		SHEET_LOCK_TOGGLE: "sheet-lock-toggle",
		SKILL_CONFIGURATION_CONTROL: "skill-configuration-control",
		SKILL_CONTAINER: "skill-container",
		SKILL_PROFICIENCY_TOGGLE: "skill-proficiency-toggle",
		SKILL_ROLLER: "skill-roller",
		SKILLS_LIST: "skills-list",
		SKILLS_SHOW_PROFICIENT_TOGGLE: "skills-show-proficiency-toggle",
		SPELL_ATTACK_MOD: "spell-attack-mod",
		SPELL_DC: "spell-dc",
		TABLE_CELL: "table-cell",
		TABLE_HEADER_CELL: "table-header-cell",
		TABLE_HEADER_ROW: "table-header-row",
		TABLE_ROW: "table-row",
		TOOL_CONFIGURATION_CONTROL: "tool-configuration-control",
		TOOL_CONTAINER: "tool-container",
		TOOL_PROFICIENCY_TOGGLE: "tool-proficiency-toggle",
		TOOL_ROLLER: "tool-roller",
		TOOLS_LIST: "tools-list",
		UTILITY_TOOLBAR: "utility-toolbar",
		UTILITY_TOOLBAR_COMMAND: "utility-toolbar-command"
	},
	ACTIVATION_COST_ACTION: "action",
	ACTIVATION_COST_BONUS: "bonus",
	ACTIVATION_COST_CREW: "crew",
	ACTIVATION_COST_LAIR: "lair",
	ACTIVATION_COST_LEGENDARY: "legendary",
	ACTIVATION_COST_MYTHIC: "mythic",
	ACTIVATION_COST_NONE: "none",
	ACTIVATION_COST_REACTION: "reaction",
	ACTIVATION_COST_SPECIAL: "special",
	INLINE_ACTIVITIES_POSITION_TOP: "top",
	INLINE_ACTIVITIES_POSITION_BOTTOM: "bottom",
	LIMITED_USES_PER_CHARGES: "charges",
	LIMITED_USES_PER_DAWN: "dawn",
	LIMITED_USES_PER_DAY: "day",
	LIMITED_USES_PER_DUSK: "dusk",
	LIMITED_USES_PER_LONG_REST: "lr",
	LIMITED_USES_PER_SHORT_REST: "sr",
	LOCATION_SECTION: "tidy-table-section",
	SHEET_SETTINGS_OPTION_NONE: "none",
	SHEET_SETTINGS_OPTION_GM_ONLY: "gm-only",
	SHEET_SETTINGS_OPTION_GM_AND_OWNERS: "gm-and-owners",
	TEXT_EDITOR_ACTIVATION_ELEMENT_SELECTOR: ".editor-content[data-field]",
	SKILL_KEY_PERCEPTION: "prc",
	STATUS_ANTIMAGIC: "antimagic",
	TREASURE_ANY: "any",
	SVELTE_CONTEXT: {
		ACCORDION_CONTEXT: "accordionContext",
		APP_ID: "appId",
		APPLY: "apply",
		BUTTON_MENU_CONTEXT: "buttonMenuContext",
		CONFIRM: "confirm",
		CONTEXT: "context",
		EMPHASIZED_MEMBER_REF: "emphasizedMember",
		EXPANDED_ITEM_DATA: "expandedItemData",
		EXPANDED_ITEMS: "expandedItems",
		FUNCTIONS: "functions",
		HOVERED_FACILITY_OCCUPANT: "hoveredFacilityOccupant",
		HP_TOOLTIP: "hpTooltip",
		INLINE_EFFECTS_READONLY: "inlineEffectsReadonly",
		INLINE_TOGGLE_SERVICE: "inlineToggleService",
		ITEM_FILTER_SERVICE: "itemFilterService",
		ITEM_TABLE_TOGGLES: "itemTableToggles",
		LOCATION: "location",
		MEMBER_IDS_TO_SHOW: "memberIdsToShow",
		MESSAGE_BUS: "messageBus",
		OCCUPANT_SUMMARY_TOOLTIP: "occupantSummaryTooltip",
		ON_FILTER_CLEAR_ALL: "onFilterClearAll",
		ON_FILTER: "onFilter",
		ON_ITEM_TABLE_TOGGLE: "onItemTableToggle",
		ON_ITEM_TOGGLED: "onItemToggled",
		ON_SEARCH: "onSearch",
		ON_TAB_SELECTED: "onTabSelected",
		POSITION_REF: "positionRef",
		SEARCH_FILTERS: "searchFilters",
		SEARCH_RESULTS_STATE: "searchResultsState",
		SECTION_EXPANSION_TRACKER: "sectionExpansionTracker",
		SECTION_EXPANSION_TOGGLE_PROVIDER: "expansionTrackerSectionToggleProvider",
		STATS: "stats",
		TAB_CONTENT_ELEMENT_REF: "tabContentElementRef",
		TAB_ID: "tabId",
		TIDY_TABLE_TOGGLE_SUMMARY: "tidyTableToggleSummary",
		USE_DEFAULT: "useDefault",
		VALIDATE: "validate"
	},
	WIKI_LINK: "https://github.com/kgar/foundry-vtt-tidy-5e-sheets/wiki",
	WIKI_LINK_CHANGE_ALL_SHEETS_GUIDE: "https://github.com/kgar/foundry-vtt-tidy-5e-sheets/wiki/01.-Getting-Started#set-the-default-for-all-sheets",
	WIKI_LINK_CHANGE_SHEET_GUIDE: "https://github.com/kgar/foundry-vtt-tidy-5e-sheets/wiki/01.-Getting-Started#change-an-existing-sheet-to-tidy"
}, ee = {
	TAB_ID_CHARACTER_ATTRIBUTES: D.TAB_CHARACTER_ATTRIBUTES,
	TAB_ID_CHARACTER_INVENTORY: D.TAB_ACTOR_INVENTORY,
	TAB_ID_CHARACTER_SPELLBOOK: D.TAB_ACTOR_SPELLBOOK,
	TAB_ID_CHARACTER_FEATURES: D.TAB_CHARACTER_FEATURES,
	TAB_ID_CHARACTER_EFFECTS: D.TAB_EFFECTS,
	TAB_ID_CHARACTER_BIOGRAPHY: D.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_CHARACTER_JOURNAL: D.TAB_CHARACTER_JOURNAL,
	TAB_ID_GROUP_MEMBERS: D.TAB_MEMBERS,
	TAB_ID_GROUP_INVENTORY: D.TAB_ACTOR_INVENTORY,
	TAB_ID_GROUP_DESCRIPTION: D.TAB_DESCRIPTION,
	TAB_ID_GROUP_EFFECTS: D.TAB_EFFECTS,
	TAB_ID_NPC_ABILITIES: D.TAB_NPC_ABILITIES,
	TAB_ID_NPC_SPELLBOOK: D.TAB_ACTOR_SPELLBOOK,
	TAB_ID_NPC_EFFECTS: D.TAB_EFFECTS,
	TAB_ID_NPC_BIOGRAPHY: D.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_NPC_JOURNAL: D.TAB_NPC_JOURNAL,
	TAB_ID_VEHICLE_ATTRIBUTES: D.TAB_VEHICLE_ATTRIBUTES,
	TAB_ID_VEHICLE_CARGO_AND_CREW: D.TAB_VEHICLE_CARGO_LEGACY,
	TAB_ID_VEHICLE_EFFECTS: D.TAB_EFFECTS,
	TAB_ID_VEHICLE_DESCRIPTION: D.TAB_VEHICLE_DESCRIPTION_LEGACY,
	TAB_ID_ACTOR_ACTIONS: D.TAB_ACTOR_ACTIONS,
	SHEET_PART_ATTRIBUTE: D.SHEET_PART_ATTRIBUTE,
	SHEET_PARTS: D.SHEET_PARTS
}, O = {
	"TIDY5E.ACTOR": {
		Ability: { Action: {
			EditScore: "Editar Valor",
			Roll: "Rolar Teste de {ability}"
		} },
		Attunement: {
			Title: "Itens Sintonizados",
			Warning: { Maximum: "Sintonização: Não é possível se sintonizar com mais de {number} itens." }
		},
		Characteristics: { Title: "Características" },
		Favorites: {
			Action: {
				Add: "Adicionar aos Favoritos",
				Remove: "Remover dos Favoritos"
			},
			Empty: "Clique com o botão direito e adicione aos Favoritos, ou arraste qualquer coisa da sua ficha para cá para acesso rápido."
		},
		HitDice: {
			Action: { ApplyAverage: "Clique Direito: Aplicar Média" },
			Current: { Label: "Dados de Vida Atual" },
			Max: { Label: "Dados de Vida Máximos" }
		},
		Inspiration: { Source: { Tooltip: "Origem de Inspiração" } },
		Proficiency: { Abbreviation: "Prof" },
		Skill: { Aggregate: {
			High: "Alta",
			Low: "Baixa"
		} },
		Tool: { Empty: "Sem proficiência em ferramentas." }
	},
	"TIDY5E.BASTION": { Group: {
		Action: {
			CancelOrder: "Cancelar Ordem",
			CompleteOrder: "Concluir Ordem",
			RollEvent: "Evento de Bastião"
		},
		ChooseFacility: { Title: "Escolha uma Instalação" },
		Confirm: {
			CompleteOrder: "Concluir esta ordem agora? Os dias restantes serão ignorados e as recompensas serão concedidas.",
			TakeTurn: "Avançar um turno de bastião para os personagens deste grupo?"
		},
		Empty: "Não há membros do grupo com bastiões. Adicione personagens de jogador para acompanhar seus bastiões aqui.",
		Facilities: { Empty: "Este personagem ainda não construiu nenhuma instalação." },
		MaintainOrder: {
			Chat: "Emitiu a Ordem Zelar para seu bastião, {bastionName}.",
			Dialog: {
				Hint: "As Ordens de Bastião avançarão para todos os personagens selecionados. Desmarque os personagens que não estão aptos a emitir ordens. Seus bastiões receberão uma Ordem Zelar, e quaisquer ordens de instalações em andamento não avançarão.",
				Title: "Personagens Aptos a Emitir Ordens de Bastião"
			},
			Label: "Ordem Zelar"
		},
		Orders: { Empty: "Nenhum membro do grupo possui uma ordem em andamento." }
	} },
	"TIDY5E.CHARACTER": {
		Empty: "<h3>Primeiros Passos</h3><p>Comece adicionando uma classe e seus primeiros itens na aba <i class='fa-solid fa-wreath-laurel'></i> <strong>Personagem</strong>. Em seguida, use o menu do item ou clique com o botão direito e escolha <strong>Adicionar à Aba Ficha</strong> para adicioná-los aqui.</p><h3>Personalize sua Ficha</h3><p>Escolha entre os temas de ficha Estilizado ou Básico, altere a cor de destaque da sua ficha ou a imagem do cabeçalho abrindo o menu <i class='fa-solid fa-ellipsis-vertical'></i> <strong>Mais Opções</strong> da ficha usando a opção <a class='tidy-link-theme' data-action='themeSettings'><i class='fa-solid fa-swatchbook'></i> <strong>Configurações de Tema Tidy</strong></a>.</p><h3>Barra Lateral</h3><p>Salve qualquer coisa na <i class='fa-solid fa-sidebar'></i> <strong>Barra Lateral</strong> para usar depois. Use o menu <i class='fa-solid fa-ellipsis-vertical'></i> <strong>Mais Opções</strong> ou clique com o botão direito em qualquer coisa e selecione <i class='fa-solid fa-star'></i> <strong>Adicionar aos Favoritos</strong> para adicioná-la à barra lateral.</p><h3>Configurações</h3><p>Atualize as configurações de cada aba e personalize seções usando o botão <i class='fa-solid fa-gear'></i> <strong>Configuração</strong> em cada aba.</p>",
		Sidebar: {
			SkillsAndTraits: "Perícias & Traços",
			Title: "Configurar Barra Lateral"
		},
		Traits: {
			DifficultTerrain: { IgnoreAll: "Ignorar Todos Terrenos Difíceis" },
			Title: "Traços de Personagem"
		}
	},
	"TIDY5E.COMMON": {
		Action: {
			AddCustomNamed: "Adicionar {name} Personalizado",
			AddFromCompendium: "Adicionar {name} do Compêndio",
			AddNamed: "Adicionar {name}",
			Hide: "Ocultar",
			RemoveNamed: "Remover {name}",
			Reset: "Redefinir",
			SaveChanges: "Salvar Alterações",
			Show: "Exibir",
			UndoChanges: "Desfazer Alterações",
			UseDefault: "Usar Padrão",
			UseGlobalDefaults: "Usar Padrões Globais",
			CopyToClipboard: "Copiar para Área de Transferência",
			Decrease: "Diminuir",
			DecreaseNamed: "Diminuir {name}",
			Increase: "Aumentar",
			IncreaseNamed: "Aumentar {name}",
			ViewDescription: "Visualizar {description}",
			CopyWithoutFormatting: "Copiar Sem Formatação"
		},
		BrokenLink: "Link Quebrado",
		GMOnly: {
			Message: "Apenas Mestre: {message}",
			Title: "Apenas Mestre"
		},
		Listbox: { Action: {
			MoveDown: "Mover para baixo (Alt + tecla de seta para baixo)",
			MoveUp: "Mover para cima (Alt + tecla de seta para cima)"
		} },
		Search: { Label: "Procurar" },
		Unidentified: { Placeholder: "?" },
		UseDefaultDialog: {
			Text: "Tem certeza que quer usar o padrão?",
			Title: "Confirmar: Usar Padrão"
		},
		Warning: { ActiveEffectOverride: "Este valor está sendo modificado por um Efeito Ativo e não pode ser editado." },
		CopiedData: "Dados copiados de {prop}",
		CopiedWithoutFormatting: "Texto copiado sem formatação"
	},
	"TIDY5E.CONTAINER": {
		Action: {
			HidePanel: "Esconder Painel de Recipiente",
			ShowPanel: "Mostrar Painel de Recipiente",
			TransferCurrencyToParent: "Transfere todas as moedas para o ator principal"
		},
		Capacity: { HoldsUnits: "{holdsElementStart}Comporta{holdsElementEnd} {numberElementStart}{number}{numberElementEnd} {unitsElementStart}{units}{unitsElementEnd}" },
		Empty: "Este recipiente está vazio."
	},
	"TIDY5E.CONTEXTMENU": { Action: {
		AddToSheetTab: "Adicionar à Aba Ficha",
		AssignTo: "Atribuir a {entityName}",
		Attune: "Sintonizar",
		Delete: "Apagar",
		Edit: "Editar",
		Equip: "Equipar",
		PickColor: "Escolher Cor",
		Pin: "Fixar no topo",
		PinToTab: "Fixar na Aba {tabName}",
		Prepare: "Preparar",
		RemoveAsInspirationSource: "Remover como Origem de Inspiração",
		RemoveFromSheetTab: "Remover da Aba Ficha",
		SetAsInspirationSource: "Definir como Origem de Inspiração",
		ShowLimitedUses: "Mostrar Usos Limitados",
		ShowQuantity: "Mostrar Quantidade",
		Unassign: "Não-Atribuído",
		Unattune: "Quebrar Sintonização",
		Unequip: "Desequipar",
		Unpin: "Desfixar do topo",
		Unprepare: "Despreparar",
		View: "Visualizar",
		ViewSourceItem: "Ver Item de Origem"
	} },
	"TIDY5E.ENCOUNTER": {
		Combat: {
			Action: {
				Exclude: "Excluir das atividades de combate",
				Include: "Incluir em atividades de combate"
			},
			Visibility: {
				Hidden: "Oculto dos jogadores quando adicionado ao rastreador",
				Visible: "Visível para os jogadores quando adicionado ao rastreador"
			}
		},
		Combatants: {
			Title: "Lutadores",
			Warning: { NoEncounterSelected: "Deve ter um encontro selecionado para adicionar ao rastreador de encontros" }
		},
		Difficulty: {
			Label: "Dificuldade",
			Target: "Dificuldade Alvo"
		},
		Initiative: { Action: {
			AddCount: "Adicionar Contagem de Iniciativa {count}",
			Preroll: "Pré-rolar Iniciativa"
		} },
		Placeholder: {
			Action: {
				Add: "Criar Reserva para Combate",
				AddAll: "Adicionar Todos como Reservas",
				AddToTracker: "Adicionar ao Encontro Atual como Reserva",
				Delete: "Excluir Reserva",
				AddAtInitiative: "Criar Reserva na Iniciativa"
			},
			Field: {
				Name: "Nome da Reserva",
				Notes: "Notas"
			},
			Title: "Reserva",
			TitlePlural: "Reservas"
		},
		Placement: { WorldDefault: "Padrão do Mundo ({value})" }
	},
	"TIDY5E.FACILITY": {
		Action: { RemoveOccupant: "Removido de {facilityName}" },
		Creatures: { Label: "Criaturas" },
		Progress: {
			Label: "Progresso (Dias)",
			OrderAndCraft: "{orderName} - {craftingItemName}"
		},
		RosterMember: { Label: "{actorName} - {facilityName}" }
	},
	"TIDY5E.FILTER": {
		Action: { ClearAll: "Limpar Tudo" },
		CanCast: {
			IncludeRituals: "Incluir Rituais em \"Pode Conjurar\"",
			Label: "Pode Conjurar"
		},
		CanUse: { Label: "Pode Usar" },
		Category: {
			Miscellaneous: "Diversos",
			Other: "Outro"
		},
		Title: "Filtros"
	},
	"TIDY5E.GROUP": {
		Members: { Empty: "Este grupo está vazio. Solte um ator da barra lateral para adicionar um membro." },
		PrimaryParty: { Label: "Grupo Primário" }
	},
	"TIDY5E.INTEGRATION": { Drakkenheim: { Contamination: {
		Action: {
			Clear: "Limpar Contaminação",
			RollDeepHazeSave: "Rolar Salvaguarda Contra Deep Haze",
			RollMutation: "Role para Mutação",
			RollSave: "Rolar Salvaguarda de Contaminação"
		},
		Chat: { RolledMutation: "{name} rolou para uma mutação com um nível de contaminação de {level}." },
		Empty: "Sem contaminação ou sintomas."
	} } },
	"TIDY5E.ITEM": {
		Activity: { Cast: { SourceHint: "De {itemName}" } },
		FeatureOrigin: { Label: "Talento de Origem" },
		Recharge: { Hint: "{rechargeLabel} (Shift+Clique para pular a rolagem e recarregar instantaneamente) " },
		Spell: { PactLevelCast: "Conjurado em {ordinal}" },
		Weapon: { Mastery: { Label: "Maestria em Arma: {mastery}" } },
		Rarity: { Varies: "Raridade Variável" }
	},
	"TIDY5E.JOURNAL": { Entry: { NewTitle: "Entrada de Diário {number}" } },
	"TIDY5E.KEYBINDINGS": { ToggleHeaderMenu: {
		hint: "Se uma ficha do Tidy for a janela ativa no momento, estas teclas alternam o menu de cabeçalho da ficha.",
		name: "Alternar Menu de Cabeçalho"
	} },
	"TIDY5E.MODULE": { Title: "Tidy 5e Sheets" },
	"TIDY5E.NPC": {
		Lair: { Abbreviation: "Covil" },
		Legendary: {
			Abbreviation: "AL",
			Toolbar: { Title: "Barra Lendária/Covil" }
		},
		Statblock: { Option: {
			ShowLegendaryTrackers: "Mostrar Rastreador Lendário/Covil na aba Bloco de Estatísticas",
			IncludeSpells: "Incluir seções de Magias na aba Bloco de Estatísticas"
		} },
		Refresh: {
			label: "Atualizar Todos os Itens e Características dos PNJs",
			Group: { label: "Atualizar PNJs" }
		}
	},
	"TIDY5E.SECTION": {
		Action: {
			Show: "Exibir Seção",
			Title: "Seção de Ação"
		},
		Selector: {
			Choose: "Escolha uma Seção",
			ChooseAction: "Escolha uma Seção de Ação",
			ChooseForTab: "Escolha a Seção {tabName}",
			CreateNew: "Criar nova seção",
			Existing: "Seções Existentes",
			NewName: "Nome da nova seção",
			SaveNew: "Salvar Nova Seção",
			Title: "{sectionType}: {documentName}"
		},
		Title: {
			one: "Seção",
			other: "Seções"
		}
	},
	"TIDY5E.SETTINGS": /*#__PURE__*/ JSON.parse("{\"About\":{\"Discord\":\"{Servidor do Discord do Tidy 5e Sheets{urlEnd}: Discuta ideias de novos recursos, obtenha ajuda de outras pessoas e acompanhe o progresso deste módulo.\",\"FinancialSupport\":\"Se você gosta do Tidy 5e Sheets e deseja apoiá-lo financeiramente, aqui estão algumas maneiras de fazê-lo:\",\"Github\":\"Você tem uma ideia de recurso? Há algo errado? Envie um {urlStart}Github Issue{urlEnd}.\",\"Link\":{\"BuyMeACoffee\":\"{urlStart}Me Compre Um Café{urlEnd}\",\"KoFi\":\"{urlStart}Ko-Fi{urlEnd}\"},\"Localization\":\"{urlStart}Weblate{urlEnd}: Você traduz conteúdo da Web? O Tidy 5e Sheets precisa de sua ajuda! Acesse o site do Weblate para ver o progresso de nossa localização em vários idiomas. Este módulo está aceitando novas traduções de idiomas e modificações nas traduções existentes.\",\"LogoAltText\":\"Um escudo protetor com quatro estrelas e as palavras \\\"Tidy 5e\\\" na frente.\",\"Maintainer\":\"As ficha do Tidy 5e são mantidas por {urlStart}kgar{urlEnd}.\"},\"Menu\":{\"Defaults\":{\"hint\":\"Atualize aqui as fichas padrão de atores e itens caso o menu Configurações → Fichas Padrão não esteja funcionando conforme esperado.\",\"label\":\"Definir Tidy como Ficha Padrão\",\"name\":\"Definir Tidy como Ficha Padrão\"},\"HeaderControls\":{\"buttonLabel\":\"Controles de Cabeçalho\",\"hint\":\"Apenas Novas Fichas Tidy: Configurar a localização dos controles do cabeçalho da ficha.\",\"name\":\"Configurar Controles de Cabeçalho\"},\"Tabs\":{\"hint\":\"Apenas Novas Fichas Tidy: Configure quais abas serão visíveis para todas as fichas de atores e itens.\",\"name\":\"Abas da Ficha\"},\"TidySettings\":{\"hint\":\"Configure as fichas Tidy para o seu jogo. Defina fichas padrão, personalize temas e configure padrões globais para seus jogadores.\",\"label\":\"Configurar Definições do Tidy\",\"name\":\"Configurações da Ficha Tidy\"}},\"Option\":{\"ActionList\":{\"IncludeConsumables\":{\"hint\":\"Por padrão, inclui consumíveis que têm um custo de ativação (Ação, Ação Bônus, etc.) na lista de Ações.\",\"name\":\"Incluir Consumíveis como Ações\"},\"IncludeMinuteLongSpells\":{\"hint\":\"Por padrão, Inclui magias com duração de um minuto ou menos (por exemplo, 1 rodada) e um tempo de ativação de 1 Ação ou 1 Ação Bônus (por exemplo, Bênção, Maldição, Comando) na aba/painel de Ações.\",\"name\":\"Incluir Magias de 1 Minuto de Duração como Ações\"},\"IncludeSpellsWithActiveEffects\":{\"hint\":\"Por padrão, inclui magias com efeitos ativos (por exemplo, Pele de Árvore) na aba/painel Ações.\",\"name\":\"Incluir Magias com Efeitos Ativos como Ações\"},\"LimitToCantrips\":{\"hint\":\"Por padrão, ao invés de mostrar todas as magias que causam dano na aba de Ações, limita-se apenas aos truques. Este é o comportamento padrão do D&D Beyond.\",\"name\":\"Limitar Ações aos Truques\"}},\"Debug\":{\"hint\":\"Imprime mensagens de depuração no console.\",\"name\":\"Ativar Depuração\"},\"Inspiration\":{\"Banked\":{\"Enable\":{\"hint\":\"Habilite esta opção para permitir que o usuário defina um item de destaque como origem de inspiração. Procure a opção como um item do Menu de Contexto em itens de características com usos.\",\"name\":\"Habilitar Acúmulo de Inspirações\"},\"GmOnly\":{\"hint\":\"Habilite esta opção para limitar o gerenciamento de inspiração acumulada ao Mestre.\",\"name\":\"Gestão de Acúmulo de Inspiração - Apenas Mestre\"},\"Title\":\"Acúmulo de Inspirações\"}},\"Interaction\":{\"ContextMenu\":{\"hint\":\"Ativa o menu de contexto ao clicar com o botão direito do mouse nos itens.\",\"name\":\"Usar Menu de Contexto\"}},\"Item\":{\"IdentificationPermission\":{\"hint\":\"Determina qual tipo de usuário consegue acessar a os controles de UI para identificar itens.\",\"name\":\"Permissão de Identificação de Item\",\"option\":{\"GmAndOwners\":\"Mestre e Donos do Item\",\"GmOnly\":\"Apenas Mestre\"}}},\"Section\":{\"CharacterTabIncludeUsableItems\":{\"hint\":\"Inclui automaticamente todos os itens, magias e características atualmente utilizáveis na aba da ficha.\",\"name\":\"Aba Ficha de Personagem: Auto-Incluir Itens Utilizáveis\"},\"CharacterTabOrganization\":{\"hint\":\"Determina como as seções devem ser organizadas na aba Ficha de Personagem por padrão.\",\"name\":\"Organização da Seção de Abas da Ficha de Personagem\",\"option\":{\"action\":\"Agrupar por Economia de Ação\",\"origin\":\"Agrupar por Item ou Tipo de Característica\"}},\"GlobalCustom\":{\"hint\":\"Seções personalizadas para todos, que podem ser configuradas para diversos fins. As Seções Personalizadas Globais sempre serão incluídas no Seletor de Seção.\",\"name\":\"Seções Personalizadas Globais\"}},\"Security\":{\"GroupSheetMembers\":{\"hint\":\"Permite que o Mestre controle quais informações dos membros do grupo um usuário pode ver na ficha do grupo. Quando o jogador não tem permissão para um membro do grupo, a ficha do grupo não mostra esse membro ou suas informações agregadas. Com a permissão Limitada, o usuário pode ver o nome do membro, mas nenhuma outra informação. Com a permissão Observador ou superior, o usuário pode ver todas as informações da ficha do grupo sobre o membro.\",\"name\":\"Usar Segurança de Membros da Ficha de Grupo\"}},\"Sheet\":{\"DefaultDeathSaveRoll\":{\"hint\":\"Determina o tipo de rolagem padrão a ser usada ao realizar uma Salvaguarda Contra Morte.\",\"name\":\"Rolagem Padrão de Salvaguarda Contra Morte\"},\"DefaultTabs\":{\"hint\":\"Determina quais abas serão exibidas e em qual ordem, por padrão. Aplica-se quando nenhuma seleção de aba seja feita para um ator.\",\"name\":\"Abas Padrão de Ficha\"},\"InlineActivitiesPosition\":{\"hint\":\"Ao expandir um item, Atividades desse item são mostradas. Use esta configuração para determinar se as Atividades são colocadas na parte superior, antes da descrição do item, ou na parte inferior, abaixo da descrição, dos botões e das tags do item.\",\"name\":\"Posição de Atividades Inline\",\"option\":{\"bottom\":\"Inferior\",\"top\":\"Superior\"}},\"SwapAbilityScoreAndBonus\":{\"hint\":\"Troca o valor do atributo e o modificador nos cabeçalhos da ficha.\",\"name\":\"Trocar Valor de Atributo e Modificador\",\"Title\":\"Trocar Valor de Atributo e Modificador\"}},\"Spells\":{\"IncludeFlagsInScrollCreation\":{\"hint\":\"Às vezes, algumas magias podem conter informações especiais de outros módulos, que pode ser útil transportá-la para o pergaminho. Habilite para copiar todas as informações baseadas em flags para o pergaminho, no momento da criação dele.\",\"name\":\"Incluir Flags na Criação de Pergaminhos de Magia\"}},\"Tooltip\":{\"Condition\":{\"name\":\"Mostrar Dicas de Condição do Sistema\"},\"CreatureType\":{\"name\":\"Mostrar Dicas de Tipo de Criatura do Sistema\"},\"Mastery\":{\"name\":\"Mostrar Dicas de Weapon Mastery do Sistema\"},\"Skill\":{\"name\":\"Mostrar Dicas Perícias do Sistema\"},\"Tool\":{\"name\":\"Mostrar Dicas Ferramentas do Sistema\"},\"Favorite\":{\"name\":\"Exibir Dicas dos Favoritos do Sistema\"},\"Property\":{\"name\":\"Exibir Dicas das Propriedades do Sistema\"}}},\"Preference\":{\"Action\":{\"EnableAll\":\"Trocar para Fichas Tidy\",\"RevertToSystem\":\"Reverter para Fichas do Sistema\"},\"Column\":{\"DocumentType\":\"Tipo de Documento\",\"SystemSheets\":\"Fichas do Sistema\",\"TidySheets\":\"Fichas Tidy\"},\"Dialog\":{\"Message\":\"Tem certeza que deseja definir o padrão de todas as fichas para o Tidy?\",\"Title\":\"Definir Tidy como Ficha Padrão\"},\"Explanation\":\"Selecione todos os tipos de documentos onde você prefere que o Tidy 5e Sheets seja o padrão.\",\"name\":\"Definir Tidy como Ficha Padrão\",\"World\":{\"Action\":{\"ChooseSpecific\":\"Escolher tipos específicos de ficha em vez disso\",\"SwitchToTidy\":\"Trocar para Fichas Tidy\"},\"hint\":\"Selecione todos os tipos de documento que você prefere que as Fichas Tidy 5e sejam o padrão.\",\"name\":\"Definir Tidy como Ficha Padrão\"}},\"Reset\":{\"Dialog\":{\"Content\":\"Tem certeza que deseja redefinir todas as configurações do módulo para os padrões do sistema atual? <strong>Isso não pode ser desfeito.</strong>\",\"Title\":\"Redefinir Configurações do Módulo\"},\"name\":\"Redefinir Configurações para Padrão\"},\"Sheet\":{\"Group\":{\"Settings\":\"Configurações da Ficha\",\"Tabs\":\"Abas\"},\"HeaderControls\":{\"Action\":{\"MoveAllToHeader\":\"Mover Todos para o Cabeçalho\",\"MoveAllToMenu\":\"Mover Todos para o Menu\",\"OpenWorldSettings\":\"Abrir Configurações do Mundo\"},\"Hint\":\"O posicionamento dos controles do cabeçalho é uma configuração global do mundo compartilhada por todas as fichas de {sheetName}. As alterações feitas aqui serão aplicadas a todas elas.\",\"Location\":{\"Header\":\"Cabeçalho\",\"Menu\":\"Menu\"},\"Preview\":\"Visualização dos Controles do Cabeçalho\",\"ShowControl\":\"Exibir em {location}\"},\"Sidebar\":{\"Expanded\":{\"label\":\"Exibir Barra Lateral\",\"name\":\"Barra Lateral Expandida\"},\"Title\":\"Barra Lateral\"},\"Spells\":{\"AssignToClasses\":{\"Hint\":\"Atribua magias à classe de origem para atualizar o agrupamento e os indicadores visuais das magias na aba Grimório.\"}},\"Tabs\":{\"Empty\":\"Nenhuma aba está visível no momento. Ajuste a Configuração de Abas para habilitar as abas.\"},\"Title\":\"Configurações da Ficha Tidy\"},\"TabOptions\":{\"ConfigureTab\":{\"Title\":\"Configurar Aba {tabName}\"},\"DefaultPrefix\":\"Padrão: {value}\",\"DisplayOptions\":{\"Actor\":\"Opções de Exibição do Ator\",\"GlobalDefault\":\"Opções Globais de Exibição Padrão\"},\"Group\":{\"Tools\":\"Ferramentas\"},\"IncludeUsableItems\":\"Auto-Incluir Itens Utilizáveis\",\"SectionOrganization\":\"Organização da Seção\",\"Title\":\"Opções\",\"UseSpecificDefault\":\"Usar Padrão ({value})\"},\"Theme\":{\"AccentColor\":{\"Title\":\"Cor de Destaque\"},\"Action\":{\"Export\":\"Exportar\",\"Import\":\"Importar\"},\"ActorHeaderBackground\":{\"Title\":\"Imagem do Cabeçalho do Ator\"},\"HeaderBackgroundColor\":{\"Hint\":\"Use uma cor diferente da cor de destaque da ficha para o cabeçalho da ficha.\",\"Title\":\"Cor do Cabeçalho do Ator\"},\"Hint\":\"Personalize sua ficha para criar uma experiência imersiva que complemente seu jogo.\",\"ItemSidebarBackground\":{\"Title\":\"Imagem da Barra Lateral do Item\"},\"Menu\":{\"buttonLabel\":\"Configurações de Tema\",\"name\":\"Configurações de Tema Tidy\"},\"Notification\":{\"ImportError\":\"Falha na importação do tema. Consulte o console para obter mais detalhes.\",\"ImportSuccess\":\"O tema foi importado com sucesso!\"},\"PortraitShape\":{\"option\":{\"round\":\"Redondo\",\"square\":\"Quadrado\",\"token\":\"Token\",\"transparent\":\"Transparente\"},\"Title\":\"Formato do Retrato do {type}\"},\"RarityColors\":{\"Title\":\"Cores de Raridade\"},\"SheetTheme\":{\"Title\":\"Cor do Tema da Ficha\"},\"SpellcastingMethodColors\":{\"Title\":\"Cores do Modo de Preparação de Magias\"},\"UseBasicTheme\":{\"Hint\":\"Use o estilo clássico de pergaminho sem cabeçalhos estilizados na ficha e nas tabelas.\",\"Title\":\"Usar Tema Básico\"},\"UseHeaderBackground\":{\"Hint\":\"Inclui estilos que suportam um cabeçalho colorido de ficha com uma imagem de fundo.\",\"Title\":\"Usar Fundo do Cabeçalho\"}},\"World\":{\"Defaults\":{\"Intro\":\"Bem-vindo ao <span>Tidy 5e Sheets</span>. Defina aqui as configurações padrão para todo o mundo e, em seguida, utilize as abas à esquerda para ajustar temas, abas das fichas e muito mais.\",\"ResetHint\":\"Redefine todas as configurações globais do Tidy 5e Sheets para seus padrões. Esta ação não pode ser desfeita.\"},\"Group\":{\"ActorSheets\":\"Fichas de Ator\",\"ItemSheets\":\"Fichas de Item\",\"TidySettings\":\"Configurações Tidy\"},\"Homebrew\":{\"name\":\"Configurações de Homebrew\"},\"SheetConfiguration\":{\"Hint\":\"Configure as definições das fichas {sheetName}. Oculte ou exiba controles do cabeçalho e escolha quais abas serão exibidas na ficha, em que ordem e para quem.\",\"Label\":\"Configuração da Ficha de {sheetName}\"},\"Tab\":{\"Character\":\"Personagem\",\"DefaultSheets\":\"Fichas Padrão\",\"Homebrew\":\"Homebrew\",\"Overview\":\"Visão Geral\",\"Theme\":\"Configurações de Tema\"},\"Title\":\"Configurações do Mundo\"}}"),
	"TIDY5E.SHEET": {
		Action: {
			CollapseAll: "Recolher Tudo",
			ExpandAll: "Expandir Tudo"
		},
		Class: {
			Character: "Ficha de Personagem Tidy 5e",
			Container: "Ficha de Recipiente Tidy 5e",
			Encounter: "Ficha de Encontro Tidy 5e",
			Group: "Ficha de Grupo Tidy 5e",
			Item: "Ficha de Item Tidy 5e",
			Npc: "Ficha de PNJ Tidy 5e",
			Vehicle: "Ficha de Veículo Tidy 5e",
			Faction: "Ficha de Facção Tidy 5e"
		},
		Expansion: {
			AllSections: "Todas as Seções",
			Title: "Comportamento de Expansão/Recolhimento",
			TopLevel: "Seções de Nível Superior"
		},
		Mode: {
			Edit: "Mudar para Modo de Jogo",
			Play: "Mudar para Modo de Edição"
		},
		Notification: {
			ClassicsRetired: "<strong>Aviso</strong>: As <strong>Fichas Clássicas</strong> Tidy 5e's foram removidas do módulo Tidy 5e Sheets à partir do Foundry v14.",
			FirstTimeWelcome: "Bem-vindo ao Tidy 5e Sheets! Para começar, você precisará alterar {sheetLinkStart}uma ficha{sheetLinkEnd} (ou {allSheetsLinkStart}todas as suas fichas{allSheetsLinkEnd}!) para usar a versão Tidy. Saiba mais sobre este módulo e o que ele pode fazer na {wikiLinkStart}wiki oficial{wikiLinkEnd}."
		},
		Antimagic: {
			label: "Magia Suprimida",
			warning: "Algo está bloqueando toda a magia."
		}
	},
	"TIDY5E.SORT": {
		Alphabetical: {
			Ascending: {
				Label: "Ordem Crescente",
				Tooltip: "Classificar de A à Z"
			},
			Descending: {
				Label: "Ordem Decrescente",
				Tooltip: "Classificar de Z à A"
			}
		},
		Menu: {
			Manual: "Manual",
			Priority: "Prioridade"
		}
	},
	"TIDY5E.SPELLS": {
		Action: { AssignToClasses: "Atribuir Magias às Classes" },
		CastActivity: {
			Grouping: {
				Additional: "Seção de Magias Adicionais",
				PerItem: "Seção por Item",
				Title: "Agrupamento de Atividade de Conjuração de Magias"
			},
			MissingSpell: "Nenhuma magia está anexada a esta atividade."
		},
		MaxPrepared: {
			ExamplesHeader: "Exemplo de Fórmulas",
			Formula: {
				Artificer: "Artífice",
				Bard: "Bardo",
				Cleric: "Clérigo",
				Druid: "Druida",
				Paladin: "Paladino",
				Ranger: "Patrulheiro",
				Sorcerer: "Feiticeiro",
				Wizard: "Mago"
			},
			MoreFormulas: "Mais Fórmulas",
			Title: "Configuração do Máximo de Magias Preparadas: {documentName}"
		},
		SlotTracking: {
			Pips: "Marcador de Magias",
			Title: "Rastreamento de Espaço de Magia",
			ValueMax: "Valor da Magia/Máx"
		},
		SourceItem: {
			Identifier: "Identificador de Classe de Origem",
			IdentifierHint: "O identificador da classe de origem da magia aparece aqui. Para atribuir um identificador que o personagem não possui, insira o identificador de classe neste campo de texto.",
			ShowUnassignedOnly: "Exibir Apenas Não-Atribuídos"
		},
		Sections: { Title: "Seções de Magias" }
	},
	"TIDY5E.TAB": {
		Configuration: {
			ButtonLabel: "Configurar Abas",
			Column: {
				ShowTab: "Mostrar Aba",
				Tab: "Aba",
				UserVisibility: "Visibilidade para Usuários"
			},
			MenuOptionText: "Configurar Aba",
			Option: {
				Viewers: "Acesso de Usuário",
				Visibility: "Exibir Aba"
			},
			Title: "Configurar Abas da Ficha de {documentName}",
			Visibility: { Title: "Visibilidade de Abas" }
		},
		Name: {
			Actions: "Ações",
			Combat: "Combate",
			Journal: "Diário",
			Statblock: "Bloco de Estatísticas"
		}
	},
	"TIDY5E.VEHICLE": {
		Action: {
			RemoveBrokenLinks: "Remover {value} link(s) inválido(s)",
			Repair: "Reparar"
		},
		Crew: {
			Assigned: { Title: "Tripulação Atribuída" },
			Unassigned: {
				Empty: "Arraste e solte a tripulação aqui ou clique para adicionar. A tripulação pode então ser atribuída a equipamentos ou recursos do veículo.",
				Title: "Tripulação Não-Atribuída"
			}
		},
		DraftAnimals: { Empty: "Arraste e solte animais de carga ou criaturas de trabalho aqui, ou clique para adicionar." },
		Equipment: {
			Empty: "Arraste e solte equipamento aqui ou clique para adicionar. A tripulação poderá então ser atribuída ao equipamento do veículo.",
			HP: { Label: "PV Médio" }
		},
		Features: { Empty: "Arraste e solte os recursos aqui ou clique para adicionar." },
		Member: {
			Action: { AssignTo: "Atribuir a" },
			DraftAnimal: { Title: {
				one: "Animal de Carga / Criatura de Trabalho",
				other: "Animais de Carga / Criaturas de Trabalho"
			} },
			Passenger: { Title: { one: "Passageiro" } }
		},
		Passengers: { Empty: "Arraste e solte os passageiros aqui ou clique para adicionar." },
		Weapons: { Empty: "Arraste e solte armas aqui ou clique para adicionar." }
	}
};
// src/projeto-rpg/host-api.ts
async function k(e) {
	try {
		return await e();
	} catch (e) {
		return {
			ok: !1,
			error: {
				code: "HOST_ERROR",
				message: e instanceof Error ? e.message : String(e)
			}
		};
	}
}
function A() {
	let e = () => globalThis.vtt, t = (e) => ({
		ok: !1,
		error: {
			code: "NO_HOST",
			message: "window.vtt." + e + " not available"
		}
	});
	return {
		characterSheet(n) {
			return k(async () => {
				let r = e();
				return r?.characterSheet ? r.characterSheet(n) : t("characterSheet");
			});
		},
		monsterBlock(n) {
			return k(async () => {
				let r = e();
				return r?.monsterBlock ? r.monsterBlock(n) : t("monsterBlock");
			});
		},
		sendIntent(n) {
			return k(async () => {
				let r = e();
				return r?.sendIntent ? r.sendIntent(n) : t("sendIntent");
			});
		},
		searchItems(n) {
			return k(async () => {
				let r = e();
				return r?.searchItems ? r.searchItems(n) : t("searchItems");
			});
		},
		importAsset() {
			return k(async () => {
				let n = e();
				return n?.importAsset ? n.importAsset() : t("importAsset");
			});
		},
		getViewerRole() {
			return e()?.getViewerRole?.();
		}
	};
}
// src/projeto-rpg/FoundryBridgeAdapter.ts
var te = "tidy5e:projeto-rpg:setting:", ne = class {
	bridge;
	isGmFlag = !1;
	pendingInventory = /* @__PURE__ */ new Map();
	localeMap;
	constructor(e = A()) {
		this.bridge = e, this.localeMap = re(O);
	}
	setHostBridge(e) {
		this.bridge = e, this.isGmFlag = !1, this.pendingInventory.clear();
	}
	getHostBridge() {
		return this.bridge;
	}
	setUserIsGm(e) {
		this.isGmFlag = e;
	}
	userIsGm() {
		try {
			let e = this.bridge.getViewerRole?.();
			return e === void 0 ? this.isGmFlag : e === "gm";
		} catch {
			return !1;
		}
	}
	deepClone(e) {
		return structuredClone(e);
	}
	localize(e, t) {
		let n = this.localeMap[e] ?? e;
		return t ? n.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : `{${n}}`) : n;
	}
	formatNumber(e, t = "pt-BR") {
		return new Intl.NumberFormat(t).format(e);
	}
	getTidySetting(e, t) {
		try {
			let n = globalThis.localStorage?.getItem(`${te}${e}`);
			return n == null ? t : JSON.parse(n);
		} catch {
			return t;
		}
	}
	setTidySetting(e, t) {
		try {
			globalThis.localStorage?.setItem(`${te}${e}`, JSON.stringify(t));
		} catch {}
	}
	async dispatch(e) {
		let t;
		try {
			t = await this.bridge.sendIntent(e);
		} catch (e) {
			return e instanceof Error ? e.message : String(e);
		}
		if (!t.ok) return t.error.message;
		let n = t.value;
		return "status" in n ? n.status === "pending_gm" ? "Ação pendente de aprovação do Mestre." : n.status === "rejected" ? n.message ?? "Ação recusada pelo Host." : null : n.accepted ? null : n.reason ?? "Ação recusada pelo Host.";
	}
	renameCharacter(e, t) {
		return this.dispatch({
			kind: "character.update",
			data: {
				characterId: e,
				name: t.trim()
			}
		});
	}
	setCharacterPortrait(e, t) {
		return this.dispatch({
			kind: "character.update",
			data: {
				characterId: e,
				portrait: t
			}
		});
	}
	async importAsset() {
		if (!this.bridge.importAsset) return {
			ok: !1,
			error: "Importação de imagens indisponível neste ambiente."
		};
		let e = this.bridge, t = await k(() => e.importAsset());
		return t.ok ? {
			ok: !0,
			asset: t.value
		} : {
			ok: !1,
			error: t.error.message
		};
	}
	removeCharacter(e) {
		return this.dispatch({
			kind: "character.remove",
			data: { characterId: e }
		});
	}
	changeHitPoints(e, t, n) {
		return !Number.isSafeInteger(n) || n < 0 ? Promise.resolve("Quantidade de pontos de vida inválida.") : this.dispatch({
			kind: "hp.change",
			data: {
				target: { characterId: e },
				change: {
					kind: t,
					amount: Math.max(0, Math.floor(n))
				}
			}
		});
	}
	setTempMaxHpStub(e, t) {
		return Promise.resolve("TODO(projeto_rpg): Temp Max HP ainda não suportado pelo protocolo; use Ajustes do Mestre.");
	}
	setExhaustion(e, t) {
		if (!Number.isFinite(t)) return Promise.resolve("Nível de exaustão inválido.");
		let n = Math.max(0, Math.min(6, Math.round(t)));
		return this.dispatch({
			kind: "exhaustion.set",
			data: {
				target: { characterId: e },
				level: n
			}
		});
	}
	toggleCondition(e, t, n) {
		return this.dispatch({
			kind: n ? "condition.remove" : "condition.add",
			data: {
				target: { characterId: e },
				condition: t
			}
		});
	}
	setDeathSaves(e, t) {
		return this.dispatch({
			kind: "death.set",
			data: {
				characterId: e,
				deathSaves: t
			}
		});
	}
	startRest(e, t) {
		return this.dispatch({
			kind: "rest.start",
			data: {
				kind: t,
				characterIds: [e]
			}
		});
	}
	spendHitDie(e, t) {
		return this.dispatch({
			kind: "hit_dice.spend",
			data: {
				characterId: e,
				die: t
			}
		});
	}
	async dispatchInventory(e, t, n) {
		let r = JSON.stringify([e, t]);
		if (this.pendingInventory.has(r)) return "Aguarde a conclusão da ação anterior.";
		let i = {};
		this.pendingInventory.set(r, i);
		try {
			return await this.dispatch(n);
		} finally {
			this.pendingInventory.get(r) === i && this.pendingInventory.delete(r);
		}
	}
	updateInventoryItem(e, t, n) {
		return n.quantity !== void 0 && (!Number.isSafeInteger(n.quantity) || n.quantity < 1) ? Promise.resolve("Quantidade de itens inválida.") : this.dispatchInventory(e, t, {
			kind: "inventory.update",
			data: {
				characterId: e,
				instanceId: t,
				...n
			}
		});
	}
	readInventoryItem(e, t) {
		return this.dispatchInventory(e, t, {
			kind: "item.read",
			data: {
				characterId: e,
				instanceId: t
			}
		});
	}
	removeInventoryItem(e, t, n) {
		return n !== void 0 && (!Number.isSafeInteger(n) || n < 1) ? Promise.resolve("Quantidade de itens inválida.") : this.dispatchInventory(e, t, {
			kind: "inventory.remove",
			data: {
				characterId: e,
				instanceId: t,
				...n === void 0 ? {} : { quantity: n }
			}
		});
	}
	updateCurrency(e, t) {
		return [
			"pp",
			"gp",
			"ep",
			"sp",
			"cp"
		].some((e) => !Number.isSafeInteger(t[e]) || t[e] < 0) ? Promise.resolve("Quantidade de moedas inválida.") : this.dispatchInventory(e, null, {
			kind: "inventory.currency",
			data: {
				characterId: e,
				currency: t
			}
		});
	}
	rollSave(e, t, n = "public") {
		return this.dispatch({
			kind: "roll.d20",
			data: {
				characterId: e,
				target: {
					kind: "save",
					ability: t
				},
				visibility: n
			}
		});
	}
	rollSkill(e, t, n = "public") {
		return this.dispatch({
			kind: "roll.d20",
			data: {
				characterId: e,
				target: {
					kind: "skill",
					skill: t
				},
				visibility: n
			}
		});
	}
	rollInitiative(e, t = "public") {
		return this.dispatch({
			kind: "roll.d20",
			data: {
				characterId: e,
				target: { kind: "initiative" },
				visibility: t
			}
		});
	}
	rollDeathSave(e, t = "public") {
		return this.dispatch({
			kind: "roll.d20",
			data: {
				characterId: e,
				target: { kind: "death_save" },
				visibility: t
			}
		});
	}
	rollAbilityCheck(e, t, n, r = "public") {
		let i = n === 0 ? "1d20" : n > 0 ? `1d20+${n}` : `1d20${n}`;
		return this.dispatch({
			kind: "dice.roll",
			data: {
				formula: i,
				label: `${e} · ${t}`,
				visibility: r
			}
		});
	}
	rollAttack(e, t, n = "public") {
		return this.dispatch({
			kind: "roll.d20",
			data: {
				characterId: e,
				target: {
					kind: "attack",
					instanceId: t
				},
				visibility: n
			}
		});
	}
	rollDamage(e, t, n, r = "public") {
		return this.dispatch({
			kind: "roll.damage",
			data: {
				characterId: e,
				instanceId: t,
				critical: n,
				visibility: r
			}
		});
	}
	changeTokenHitPoints(e, t, n) {
		return !Number.isSafeInteger(n) || n < 0 ? Promise.resolve("Quantidade de pontos de vida inválida.") : this.dispatch({
			kind: "hp.change",
			data: {
				target: { tokenId: e },
				change: {
					kind: t,
					amount: Math.max(0, Math.floor(n))
				}
			}
		});
	}
	toggleTokenCondition(e, t, n) {
		return this.dispatch({
			kind: n ? "condition.remove" : "condition.add",
			data: {
				target: { tokenId: e },
				condition: t
			}
		});
	}
	setTokenExhaustion(e, t) {
		if (!Number.isFinite(t)) return Promise.resolve("Nível de exaustão inválido.");
		let n = Math.max(0, Math.min(6, Math.round(t)));
		return this.dispatch({
			kind: "exhaustion.set",
			data: {
				target: { tokenId: e },
				level: n
			}
		});
	}
	monsterUse(e, t, n) {
		return this.dispatch({
			kind: "monster.use",
			data: {
				tokenId: e,
				featureId: t,
				change: n
			}
		});
	}
	monsterCast(e, t, n) {
		return this.dispatch({
			kind: "monster.cast",
			data: {
				tokenId: e,
				spellId: t,
				...n ? { actionId: n } : {}
			}
		});
	}
	monsterSetLair(e, t) {
		return this.dispatch({
			kind: "monster.lair",
			data: {
				tokenId: e,
				lair: t
			}
		});
	}
	monsterRest(e, t) {
		return this.dispatch({
			kind: "monster.rest",
			data: {
				tokenId: e,
				kind: t
			}
		});
	}
	startGroupRest(e, t) {
		return this.dispatch({
			kind: "rest.start",
			data: {
				kind: t,
				characterIds: e
			}
		});
	}
	addEffectStub(e, t) {
		return Promise.resolve("TODO(projeto_rpg): Use Ajustes do Mestre para adicionar efeitos.");
	}
	setHeroicInspiration(e, t) {
		return this.dispatch({
			kind: "heroic.set",
			data: {
				characterId: e,
				value: t
			}
		});
	}
	toggleHeroicInspirationStub(e, t = !1) {
		return this.setHeroicInspiration(e, !t);
	}
	openCompendiumStub(e) {}
};
function re(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = t ? `${t}.${r}` : r;
		typeof i == "string" ? n[e] = i : typeof i == "object" && i && !Array.isArray(i) && re(i, e, n);
	}
	return n;
}
// src/projeto-rpg/persistence-scope.ts
function ie(e, t, ...n) {
	return `${e}:v2:${JSON.stringify([
		t.campaignId,
		t.playerId,
		...n
	])}`;
}
function j(e) {
	return JSON.stringify([e.campaignId, e.playerId]).split("").map((e) => e.charCodeAt(0).toString(16).padStart(4, "0")).join("");
}
// src/projeto-rpg/settings/store.ts
var ae = "tidy5e:projeto-rpg:settings:v1", M = {
	colorScheme: "theme-dark",
	useContextMenu: !0,
	defaultCharacterSheetTabs: [
		"actions",
		"inventory",
		"spellbook",
		"features",
		"effects",
		"biography"
	],
	defaultNpcSheetTabs: [
		"statblock",
		"inventory",
		"spellbook",
		"effects",
		"biography"
	],
	defaultGroupSheetTabs: [
		"members",
		"inventory",
		"bastions",
		"description"
	],
	defaultEncounterSheetTabs: [
		"members",
		"combat",
		"inventory",
		"description"
	],
	tabConfiguration: {},
	headerControlConfiguration: {},
	useGroupSheetMemberSecurity: !1,
	defaultDeathSaveRoll: "normal",
	actionListLimitActionsToCantrips: !1,
	actionListIncludeMinuteLongSpellsAsActions: !1,
	actionListIncludeSpellsWithActiveEffects: !0,
	actionListIncludeConsumables: !0,
	itemIdentificationPermission: "gm",
	includeFlagsInSpellScrollCreation: !0,
	applyThemeToEmbeddedDocuments: !0,
	globalCustomSections: [],
	inlineActivitiesPosition: "top",
	enableBankedInspiration: !1,
	bankedInspirationGmOnly: !1,
	swapAbilityScoreAndBonus: !1,
	sectionExpansionState: {},
	characterSheetTabOrganization: "default",
	characterSheetTabAutomaticallyIncludeUsableItems: !0,
	referenceTooltipCondition: !0,
	referenceTooltipCreatureType: !0,
	referenceTooltipFavorite: !0,
	referenceTooltipSkill: !0,
	referenceTooltipTool: !0,
	referenceTooltipMastery: !0,
	referenceTooltipProperty: !0,
	performanceMode: 2,
	debug: !1,
	truesight: !1
};
function N(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function oe(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function P(e, t) {
	return N(e) && Object.values(e).every(t);
}
function se(e, t) {
	switch (e) {
		case "colorScheme": return t === "theme-light" || t === "theme-dark";
		case "defaultDeathSaveRoll": return t === "normal" || t === "advantage" || t === "disadvantage";
		case "itemIdentificationPermission": return t === "gm" || t === "owner" || t === "all";
		case "inlineActivitiesPosition": return t === "top" || t === "bottom";
		case "characterSheetTabOrganization": return t === "default" || t === "compact";
		case "performanceMode": return typeof t == "number" && Number.isSafeInteger(t);
		case "sectionExpansionState": return P(t, (e) => P(e, (e) => typeof e == "boolean"));
		case "headerControlConfiguration": return P(t, (e) => P(e, (e) => N(e) && oe(e.header) && oe(e.menu)));
		case "tabConfiguration": return P(t, (e) => P(e, (e) => N(e) && P(e.tabs, (e) => N(e) && typeof e.key == "string" && typeof e.order == "number" && Number.isFinite(e.order) && typeof e.show == "boolean" && typeof e.visibilityLevel == "number" && Number.isFinite(e.visibilityLevel))));
		case "globalCustomSections": return Array.isArray(t) && t.every((e) => N(e) && typeof e.section == "string" && typeof e.showWhenEmpty == "boolean" && P(e.showWhenEmptyFilters, oe));
		default: return Array.isArray(M[e]) ? oe(t) : typeof t == "boolean";
	}
}
function F(e) {
	if (!N(e)) return {};
	let t = Object.keys(M).filter((t) => Object.hasOwn(e, t) && se(t, e[t])).map((t) => [t, e[t]]);
	return Object.fromEntries(t);
}
var ce = class e {
	static _instance;
	storage;
	state;
	listeners = /* @__PURE__ */ new Set();
	storageKey;
	scope;
	constructor(e, t) {
		this.scope = t ? { ...t } : void 0, this.storageKey = t ? ie(ae, t) : ae;
		try {
			this.storage = e ?? globalThis.localStorage;
		} catch {
			this.storage = e;
		}
		this.state = this.load();
	}
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	setStorage(e) {
		this.storage = e, this.state = this.load(), this.notify();
	}
	getSnapshot = () => this.state;
	get(e) {
		return this.state[e];
	}
	set(e, t) {
		Object.is(this.state[e], t) || (this.state = {
			...this.state,
			[e]: t
		}, this.persist(), this.notify());
	}
	update(e) {
		this.state = {
			...this.state,
			...e
		}, this.persist(), this.notify();
	}
	reset() {
		this.state = { ...M }, this.persist(), this.notify();
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	load() {
		try {
			let e = this.storage?.getItem(this.storageKey);
			if (!e) return { ...M };
			let t = JSON.parse(e);
			return typeof t != "object" || !t ? { ...M } : {
				...M,
				...F(t)
			};
		} catch {
			return { ...M };
		}
	}
	persist() {
		try {
			this.storage?.setItem(this.storageKey, JSON.stringify(this.state));
		} catch {}
	}
	notify() {
		for (let e of this.listeners) e();
	}
}, le = ce.getInstance(), ue = t(le), de = /* @__PURE__ */ new Map();
function fe({ scope: e, children: t }) {
	let { campaignId: r, playerId: i } = e, a = c(() => {
		let e = ie(ae, {
			campaignId: r,
			playerId: i
		}), t = de.get(e);
		return t || (t = new ce(void 0, {
			campaignId: r,
			playerId: i
		}), de.set(e, t)), t;
	}, [r, i]);
	return n(ue.Provider, { value: a }, t);
}
function I() {
	return i(ue);
}
function pe() {
	let e = I();
	return d(e.subscribe, e.getSnapshot, e.getSnapshot);
}
function me(e) {
	let t = I();
	return [pe()[e], (n) => {
		t.set(e, n);
	}];
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/limit.js
var { min: he, max: ge } = Math, L = (e, t = 0, n = 1) => he(ge(t, e), n), R = (e) => {
	e._clipped = !1, e._unclipped = e.slice(0);
	for (let t = 0; t <= 3; t++) t < 3 ? ((e[t] < 0 || e[t] > 255) && (e._clipped = !0), e[t] = L(e[t], 0, 255)) : t === 3 && e.length > 3 && (e[t] = L(e[t], 0, 1));
	return e;
}, _e = {};
for (let e of [
	"Boolean",
	"Number",
	"String",
	"Function",
	"Array",
	"Date",
	"RegExp",
	"Undefined",
	"Null"
]) _e[`[object ${e}]`] = e.toLowerCase();
function z(e) {
	return _e[Object.prototype.toString.call(e)] || "object";
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/unpack.js
var B = (e, t = null) => e.length >= 3 ? Array.prototype.slice.call(e) : z(e[0]) == "object" && t ? t.split("").filter((t) => e[0][t] !== void 0).map((t) => e[0][t]) : e[0].slice(0), ve = (e) => {
	if (e.length < 2) return null;
	let t = e.length - 1;
	return z(e[t]) == "string" ? e[t].toLowerCase() : null;
}, { PI: V, min: H, max: ye } = Math, be = (e) => Math.round(e * 100) / 100, xe = (e) => Math.round(e * 100) / 100, Se = V * 2, Ce = V / 3, we = V / 180, Te = 180 / V;
function Ee(e) {
	return [...e.slice(0, 3).reverse(), ...e.slice(3)];
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/input.js
var U = {
	format: {},
	autodetect: []
}, W = class {
	constructor(...e) {
		let t = this;
		if (z(e[0]) === "object" && e[0].constructor && e[0].constructor === this.constructor) return e[0];
		let n = ve(e), r = !1;
		if (!n) {
			r = !0, U.sorted ||= (U.autodetect = U.autodetect.sort((e, t) => t.p - e.p), !0);
			for (let t of U.autodetect) if (n = t.test(...e), n) break;
		}
		if (U.format[n]) t._rgb = R(U.format[n].apply(null, r ? e : e.slice(0, -1)));
		else throw Error("unknown format: " + e);
		t._rgb.length === 3 && t._rgb.push(1);
	}
	toString() {
		return z(this.hex) == "function" ? this.hex() : `[${this._rgb.join(",")}]`;
	}
}, De = "3.3.0", G = (...e) => new W(...e);
G.version = De;
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/colors/w3cx11.js
var Oe = {
	aliceblue: "#f0f8ff",
	antiquewhite: "#faebd7",
	aqua: "#00ffff",
	aquamarine: "#7fffd4",
	azure: "#f0ffff",
	beige: "#f5f5dc",
	bisque: "#ffe4c4",
	black: "#000000",
	blanchedalmond: "#ffebcd",
	blue: "#0000ff",
	blueviolet: "#8a2be2",
	brown: "#a52a2a",
	burlywood: "#deb887",
	cadetblue: "#5f9ea0",
	chartreuse: "#7fff00",
	chocolate: "#d2691e",
	coral: "#ff7f50",
	cornflowerblue: "#6495ed",
	cornsilk: "#fff8dc",
	crimson: "#dc143c",
	cyan: "#00ffff",
	darkblue: "#00008b",
	darkcyan: "#008b8b",
	darkgoldenrod: "#b8860b",
	darkgray: "#a9a9a9",
	darkgreen: "#006400",
	darkgrey: "#a9a9a9",
	darkkhaki: "#bdb76b",
	darkmagenta: "#8b008b",
	darkolivegreen: "#556b2f",
	darkorange: "#ff8c00",
	darkorchid: "#9932cc",
	darkred: "#8b0000",
	darksalmon: "#e9967a",
	darkseagreen: "#8fbc8f",
	darkslateblue: "#483d8b",
	darkslategray: "#2f4f4f",
	darkslategrey: "#2f4f4f",
	darkturquoise: "#00ced1",
	darkviolet: "#9400d3",
	deeppink: "#ff1493",
	deepskyblue: "#00bfff",
	dimgray: "#696969",
	dimgrey: "#696969",
	dodgerblue: "#1e90ff",
	firebrick: "#b22222",
	floralwhite: "#fffaf0",
	forestgreen: "#228b22",
	fuchsia: "#ff00ff",
	gainsboro: "#dcdcdc",
	ghostwhite: "#f8f8ff",
	gold: "#ffd700",
	goldenrod: "#daa520",
	gray: "#808080",
	green: "#008000",
	greenyellow: "#adff2f",
	grey: "#808080",
	honeydew: "#f0fff0",
	hotpink: "#ff69b4",
	indianred: "#cd5c5c",
	indigo: "#4b0082",
	ivory: "#fffff0",
	khaki: "#f0e68c",
	laserlemon: "#ffff54",
	lavender: "#e6e6fa",
	lavenderblush: "#fff0f5",
	lawngreen: "#7cfc00",
	lemonchiffon: "#fffacd",
	lightblue: "#add8e6",
	lightcoral: "#f08080",
	lightcyan: "#e0ffff",
	lightgoldenrod: "#fafad2",
	lightgoldenrodyellow: "#fafad2",
	lightgray: "#d3d3d3",
	lightgreen: "#90ee90",
	lightgrey: "#d3d3d3",
	lightpink: "#ffb6c1",
	lightsalmon: "#ffa07a",
	lightseagreen: "#20b2aa",
	lightskyblue: "#87cefa",
	lightslategray: "#778899",
	lightslategrey: "#778899",
	lightsteelblue: "#b0c4de",
	lightyellow: "#ffffe0",
	lime: "#00ff00",
	limegreen: "#32cd32",
	linen: "#faf0e6",
	magenta: "#ff00ff",
	maroon: "#800000",
	maroon2: "#7f0000",
	maroon3: "#b03060",
	mediumaquamarine: "#66cdaa",
	mediumblue: "#0000cd",
	mediumorchid: "#ba55d3",
	mediumpurple: "#9370db",
	mediumseagreen: "#3cb371",
	mediumslateblue: "#7b68ee",
	mediumspringgreen: "#00fa9a",
	mediumturquoise: "#48d1cc",
	mediumvioletred: "#c71585",
	midnightblue: "#191970",
	mintcream: "#f5fffa",
	mistyrose: "#ffe4e1",
	moccasin: "#ffe4b5",
	navajowhite: "#ffdead",
	navy: "#000080",
	oldlace: "#fdf5e6",
	olive: "#808000",
	olivedrab: "#6b8e23",
	orange: "#ffa500",
	orangered: "#ff4500",
	orchid: "#da70d6",
	palegoldenrod: "#eee8aa",
	palegreen: "#98fb98",
	paleturquoise: "#afeeee",
	palevioletred: "#db7093",
	papayawhip: "#ffefd5",
	peachpuff: "#ffdab9",
	peru: "#cd853f",
	pink: "#ffc0cb",
	plum: "#dda0dd",
	powderblue: "#b0e0e6",
	purple: "#800080",
	purple2: "#7f007f",
	purple3: "#a020f0",
	rebeccapurple: "#663399",
	red: "#ff0000",
	rosybrown: "#bc8f8f",
	royalblue: "#4169e1",
	saddlebrown: "#8b4513",
	salmon: "#fa8072",
	sandybrown: "#f4a460",
	seagreen: "#2e8b57",
	seashell: "#fff5ee",
	sienna: "#a0522d",
	silver: "#c0c0c0",
	skyblue: "#87ceeb",
	slateblue: "#6a5acd",
	slategray: "#708090",
	slategrey: "#708090",
	snow: "#fffafa",
	springgreen: "#00ff7f",
	steelblue: "#4682b4",
	tan: "#d2b48c",
	teal: "#008080",
	thistle: "#d8bfd8",
	tomato: "#ff6347",
	turquoise: "#40e0d0",
	violet: "#ee82ee",
	wheat: "#f5deb3",
	white: "#ffffff",
	whitesmoke: "#f5f5f5",
	yellow: "#ffff00",
	yellowgreen: "#9acd32"
}, ke = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, Ae = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/, je = (e) => {
	if (e.match(ke)) {
		(e.length === 4 || e.length === 7) && (e = e.substr(1)), e.length === 3 && (e = e.split(""), e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]);
		let t = parseInt(e, 16);
		return [
			t >> 16,
			t >> 8 & 255,
			t & 255,
			1
		];
	}
	if (e.match(Ae)) {
		(e.length === 5 || e.length === 9) && (e = e.substr(1)), e.length === 4 && (e = e.split(""), e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2] + e[3] + e[3]);
		let t = parseInt(e, 16);
		return [
			t >> 24 & 255,
			t >> 16 & 255,
			t >> 8 & 255,
			(t & 255) / 255
		];
	}
	throw Error(`unknown hex color: ${e}`);
}, { round: Me } = Math, Ne = (...e) => {
	let [t, n, r, i] = B(e, "rgba"), a = ve(e) || "auto";
	i === void 0 && (i = 1), a === "auto" && (a = i < 1 ? "rgba" : "rgb"), t = Me(t), n = Me(n), r = Me(r);
	let o = "000000" + (t << 16 | n << 8 | r).toString(16);
	o = o.substr(o.length - 6);
	let s = "0" + Me(i * 255).toString(16);
	switch (s = s.substr(s.length - 2), a.toLowerCase()) {
		case "rgba": return `#${o}${s}`;
		case "argb": return `#${s}${o}`;
		default: return `#${o}`;
	}
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/clipped.js
W.prototype.name = function() {
	let e = Ne(this._rgb, "rgb");
	for (let t of Object.keys(Oe)) if (Oe[t] === e) return t.toLowerCase();
	return e;
}, U.format.named = (e) => {
	if (e = e.toLowerCase(), Oe[e]) return je(Oe[e]);
	throw Error("unknown color name: " + e);
}, U.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && z(e) === "string" && Oe[e.toLowerCase()]) return "named";
	}
}), W.prototype.alpha = function(e, t = !1) {
	return e !== void 0 && z(e) === "number" ? t ? (this._rgb[3] = e, this) : new W([
		this._rgb[0],
		this._rgb[1],
		this._rgb[2],
		e
	], "rgb") : this._rgb[3];
}, W.prototype.clipped = function() {
	return this._rgb._clipped || !1;
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/lab/lab-constants.js
var Pe = {
	Kn: 18,
	labWhitePoint: "d65",
	Xn: .95047,
	Yn: 1,
	Zn: 1.08883,
	t0: .137931034,
	t1: .206896552,
	t2: .12841855,
	t3: .008856452,
	kE: 216 / 24389,
	kKE: 8,
	kK: 24389 / 27,
	RefWhiteRGB: {
		X: .95047,
		Y: 1,
		Z: 1.08883
	},
	MtxRGB2XYZ: {
		m00: .4124564390896922,
		m01: .21267285140562253,
		m02: .0193338955823293,
		m10: .357576077643909,
		m11: .715152155287818,
		m12: .11919202588130297,
		m20: .18043748326639894,
		m21: .07217499330655958,
		m22: .9503040785363679
	},
	MtxXYZ2RGB: {
		m00: 3.2404541621141045,
		m01: -.9692660305051868,
		m02: .055643430959114726,
		m10: -1.5371385127977166,
		m11: 1.8760108454466942,
		m12: -.2040259135167538,
		m20: -.498531409556016,
		m21: .041556017530349834,
		m22: 1.0572251882231791
	},
	As: .9414285350000001,
	Bs: 1.040417467,
	Cs: 1.089532651,
	MtxAdaptMa: {
		m00: .8951,
		m01: -.7502,
		m02: .0389,
		m10: .2664,
		m11: 1.7135,
		m12: -.0685,
		m20: -.1614,
		m21: .0367,
		m22: 1.0296
	},
	MtxAdaptMaI: {
		m00: .9869929054667123,
		m01: .43230526972339456,
		m02: -.008528664575177328,
		m10: -.14705425642099013,
		m11: .5183602715367776,
		m12: .04004282165408487,
		m20: .15996265166373125,
		m21: .0492912282128556,
		m22: .9684866957875502
	}
}, Fe = /* @__PURE__ */ new Map([
	["a", [1.0985, .35585]],
	["b", [1.0985, .35585]],
	["c", [.98074, 1.18232]],
	["d50", [.96422, .82521]],
	["d55", [.95682, .92149]],
	["d65", [.95047, 1.08883]],
	["e", [
		1,
		1,
		1
	]],
	["f2", [.99186, .67393]],
	["f7", [.95041, 1.08747]],
	["f11", [1.00962, .6435]],
	["icc", [.96422, .82521]]
]);
function Ie(e) {
	let t = Fe.get(String(e).toLowerCase());
	if (!t) throw Error("unknown Lab illuminant " + e);
	Pe.labWhitePoint = e, Pe.Xn = t[0], Pe.Zn = t[1];
}
function Le() {
	return Pe.labWhitePoint;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/lab/lab2rgb.js
var Re = (...e) => {
	e = B(e, "lab");
	let [t, n, r] = e, [i, a, o] = ze(t, n, r), [s, c, l] = Ve(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, ze = (e, t, n) => {
	let { kE: r, kK: i, kKE: a, Xn: o, Yn: s, Zn: c } = Pe, l = (e + 16) / 116, u = .002 * t + l, d = l - .005 * n, f = u * u * u, p = d * d * d, m = f > r ? f : (116 * u - 16) / i, h = e > a ? ((e + 16) / 116) ** 3 : e / i, g = p > r ? p : (116 * d - 16) / i;
	return [
		m * o,
		h * s,
		g * c
	];
}, Be = (e) => {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055) * t;
}, Ve = (e, t, n) => {
	let { MtxAdaptMa: r, MtxAdaptMaI: i, MtxXYZ2RGB: a, RefWhiteRGB: o, Xn: s, Yn: c, Zn: l } = Pe, u = s * r.m00 + c * r.m10 + l * r.m20, d = s * r.m01 + c * r.m11 + l * r.m21, f = s * r.m02 + c * r.m12 + l * r.m22, p = o.X * r.m00 + o.Y * r.m10 + o.Z * r.m20, m = o.X * r.m01 + o.Y * r.m11 + o.Z * r.m21, h = o.X * r.m02 + o.Y * r.m12 + o.Z * r.m22, g = (e * r.m00 + t * r.m10 + n * r.m20) * (p / u), _ = (e * r.m01 + t * r.m11 + n * r.m21) * (m / d), v = (e * r.m02 + t * r.m12 + n * r.m22) * (h / f), y = g * i.m00 + _ * i.m10 + v * i.m20, b = g * i.m01 + _ * i.m11 + v * i.m21, x = g * i.m02 + _ * i.m12 + v * i.m22, S = Be(y * a.m00 + b * a.m10 + x * a.m20), C = Be(y * a.m01 + b * a.m11 + x * a.m21), w = Be(y * a.m02 + b * a.m12 + x * a.m22);
	return [
		S * 255,
		C * 255,
		w * 255
	];
}, He = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb"), [a, o, s] = Ge(t, n, r), [c, l, u] = Ue(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function Ue(e, t, n) {
	let { Xn: r, Yn: i, Zn: a, kE: o, kK: s } = Pe, c = e / r, l = t / i, u = n / a, d = c > o ? c ** (1 / 3) : (s * c + 16) / 116, f = l > o ? l ** (1 / 3) : (s * l + 16) / 116, p = u > o ? u ** (1 / 3) : (s * u + 16) / 116;
	return [
		116 * f - 16,
		500 * (d - f),
		200 * (f - p)
	];
}
function We(e) {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4) * t;
}
var Ge = (e, t, n) => {
	e = We(e / 255), t = We(t / 255), n = We(n / 255);
	let { MtxRGB2XYZ: r, MtxAdaptMa: i, MtxAdaptMaI: a, Xn: o, Yn: s, Zn: c, As: l, Bs: u, Cs: d } = Pe, f = e * r.m00 + t * r.m10 + n * r.m20, p = e * r.m01 + t * r.m11 + n * r.m21, m = e * r.m02 + t * r.m12 + n * r.m22, h = o * i.m00 + s * i.m10 + c * i.m20, g = o * i.m01 + s * i.m11 + c * i.m21, _ = o * i.m02 + s * i.m12 + c * i.m22, v = f * i.m00 + p * i.m10 + m * i.m20, y = f * i.m01 + p * i.m11 + m * i.m21, b = f * i.m02 + p * i.m12 + m * i.m22;
	return v *= h / l, y *= g / u, b *= _ / d, f = v * a.m00 + y * a.m10 + b * a.m20, p = v * a.m01 + y * a.m11 + b * a.m21, m = v * a.m02 + y * a.m12 + b * a.m22, [
		f,
		p,
		m
	];
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/get.js
W.prototype.lab = function() {
	return He(this._rgb);
}, Object.assign(G, {
	lab: (...e) => new W(...e, "lab"),
	getLabWhitePoint: Le,
	setLabWhitePoint: Ie
}), U.format.lab = Re, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "lab"), z(e) === "array" && e.length === 3) return "lab";
	}
}), W.prototype.darken = function(e = 1) {
	let t = this, n = t.lab();
	return n[0] -= Pe.Kn * e, new W(n, "lab").alpha(t.alpha(), !0);
}, W.prototype.brighten = function(e = 1) {
	return this.darken(-e);
}, W.prototype.darker = W.prototype.darken, W.prototype.brighter = W.prototype.brighten, W.prototype.get = function(e) {
	let [t, n] = e.split("."), r = this[t]();
	if (n) {
		let e = t.indexOf(n) - (t.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) return r[e];
		throw Error(`unknown channel ${n} in mode ${t}`);
	}
	return r;
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/luminance.js
var { pow: Ke } = Math, qe = 1e-7, Je = 20;
W.prototype.luminance = function(e, t = "rgb") {
	if (e !== void 0 && z(e) === "number") {
		if (e === 0) return new W([
			0,
			0,
			0,
			this._rgb[3]
		], "rgb");
		if (e === 1) return new W([
			255,
			255,
			255,
			this._rgb[3]
		], "rgb");
		let n = this.luminance(), r = Je, i = (n, a) => {
			let o = n.interpolate(a, .5, t), s = o.luminance();
			return Math.abs(e - s) < qe || !r-- ? o : s > e ? i(n, o) : i(o, a);
		};
		return new W([...(n > e ? i(new W([
			0,
			0,
			0
		]), this) : i(this, new W([
			255,
			255,
			255
		]))).rgb(), this._rgb[3]]);
	}
	return Ye(...this._rgb.slice(0, 3));
};
var Ye = (e, t, n) => (e = Xe(e), t = Xe(t), n = Xe(n), .2126 * e + .7152 * t + .0722 * n), Xe = (e) => (e /= 255, e <= .03928 ? e / 12.92 : Ke((e + .055) / 1.055, 2.4)), K = {}, Ze = (e, t, n = .5, ...r) => {
	let i = r[0] || "lrgb";
	if (!K[i] && !r.length && (i = Object.keys(K)[0]), !K[i]) throw Error(`interpolation mode ${i} is not defined`);
	return z(e) !== "object" && (e = new W(e)), z(t) !== "object" && (t = new W(t)), K[i](e, t, n).alpha(e.alpha() + n * (t.alpha() - e.alpha()));
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/premultiply.js
W.prototype.mix = W.prototype.interpolate = function(e, t = .5, ...n) {
	return Ze(this, e, t, ...n);
}, W.prototype.premultiply = function(e = !1) {
	let t = this._rgb, n = t[3];
	return e ? (this._rgb = [
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], this) : new W([
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], "rgb");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/lch/lch2lab.js
var { sin: Qe, cos: $e } = Math, et = (...e) => {
	let [t, n, r] = B(e, "lch");
	return isNaN(r) && (r = 0), r *= we, [
		t,
		$e(r) * n,
		Qe(r) * n
	];
}, tt = (...e) => {
	e = B(e, "lch");
	let [t, n, r] = e, [i, a, o] = et(t, n, r), [s, c, l] = Re(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, nt = (...e) => tt(...Ee(B(e, "hcl"))), { sqrt: rt, atan2: it, round: at } = Math, ot = (...e) => {
	let [t, n, r] = B(e, "lab"), i = rt(n * n + r * r), a = (it(r, n) * Te + 360) % 360;
	return at(i * 1e4) === 0 && (a = NaN), [
		t,
		i,
		a
	];
}, st = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb"), [a, o, s] = He(t, n, r), [c, l, u] = ot(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
W.prototype.lch = function() {
	return st(this._rgb);
}, W.prototype.hcl = function() {
	return Ee(st(this._rgb));
}, Object.assign(G, {
	lch: (...e) => new W(...e, "lch"),
	hcl: (...e) => new W(...e, "hcl")
}), U.format.lch = tt, U.format.hcl = nt, ["lch", "hcl"].forEach((e) => U.autodetect.push({
	p: 2,
	test: (...t) => {
		if (t = B(t, e), z(t) === "array" && t.length === 3) return e;
	}
})), W.prototype.saturate = function(e = 1) {
	let t = this, n = t.lch();
	return n[1] += Pe.Kn * e, n[1] < 0 && (n[1] = 0), new W(n, "lch").alpha(t.alpha(), !0);
}, W.prototype.desaturate = function(e = 1) {
	return this.saturate(-e);
}, W.prototype.set = function(e, t, n = !1) {
	let [r, i] = e.split("."), a = this[r]();
	if (i) {
		let e = r.indexOf(i) - (r.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) {
			if (z(t) == "string") switch (t.charAt(0)) {
				case "+":
				case "-":
					a[e] += +t;
					break;
				case "*":
					a[e] *= +t.substr(1);
					break;
				case "/":
					a[e] /= +t.substr(1);
					break;
				default: a[e] = +t;
			}
			else if (z(t) === "number") a[e] = t;
			else throw Error("unsupported value for Color.set");
			let i = new W(a, r).alpha(this.alpha(), !0);
			return n ? (this._rgb = i._rgb, this) : i;
		}
		throw Error(`unknown channel ${i} in mode ${r}`);
	}
	return a;
}, W.prototype.tint = function(e = .5, ...t) {
	return Ze(this, "white", e, ...t);
}, W.prototype.shade = function(e = .5, ...t) {
	return Ze(this, "black", e, ...t);
}, K.rgb = (e, t, n) => {
	let r = e._rgb, i = t._rgb;
	return new W(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "rgb");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/interpolator/lrgb.js
var { sqrt: ct, pow: lt } = Math;
K.lrgb = (e, t, n) => {
	let [r, i, a] = e._rgb, [o, s, c] = t._rgb;
	return new W(ct(lt(r, 2) * (1 - n) + lt(o, 2) * n), ct(lt(i, 2) * (1 - n) + lt(s, 2) * n), ct(lt(a, 2) * (1 - n) + lt(c, 2) * n), "rgb");
}, K.lab = (e, t, n) => {
	let r = e.lab(), i = t.lab();
	return new W(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "lab");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/interpolator/_hsx.js
var ut = (e, t, n, r) => {
	let i, a;
	r === "hsl" ? (i = e.hsl(), a = t.hsl()) : r === "hsv" ? (i = e.hsv(), a = t.hsv()) : r === "hcg" ? (i = e.hcg(), a = t.hcg()) : r === "hsi" ? (i = e.hsi(), a = t.hsi()) : r === "lch" || r === "hcl" ? (r = "hcl", i = e.hcl(), a = t.hcl()) : r === "oklch" && (i = e.oklch().reverse(), a = t.oklch().reverse());
	let o, s, c, l, u, d;
	(r.substr(0, 1) === "h" || r === "oklch") && ([o, c, u] = i, [s, l, d] = a);
	let f, p, m, h;
	return !isNaN(o) && !isNaN(s) ? (h = s > o && s - o > 180 ? s - (o + 360) : s < o && o - s > 180 ? s + 360 - o : s - o, p = o + n * h) : isNaN(o) ? isNaN(s) ? p = NaN : (p = s, n > 0 && (u == 1 || u == 0) && r != "hsv" && (f = l)) : (p = o, n < 1 && (d == 1 || d == 0) && r != "hsv" && (f = c)), f === void 0 && (f = c + n * (l - c)), m = u + n * (d - u), r === "oklch" ? new W([
		m,
		f,
		p
	], r) : new W([
		p,
		f,
		m
	], r);
}, dt = (e, t, n) => ut(e, t, n, "lch");
K.lch = dt, K.hcl = dt;
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/num/num2rgb.js
var ft = (e) => {
	if (z(e) == "number" && e >= 0 && e <= 0xffffff) return [
		e >> 16,
		e >> 8 & 255,
		e & 255,
		1
	];
	throw Error("unknown num color: " + e);
}, pt = (...e) => {
	let [t, n, r] = B(e, "rgb");
	return (t << 16) + (n << 8) + r;
};
W.prototype.num = function() {
	return pt(this._rgb);
}, Object.assign(G, { num: (...e) => new W(...e, "num") }), U.format.num = ft, U.autodetect.push({
	p: 5,
	test: (...e) => {
		if (e.length === 1 && z(e[0]) === "number" && e[0] >= 0 && e[0] <= 0xffffff) return "num";
	}
}), K.num = (e, t, n) => {
	let r = e.num();
	return new W(r + n * (t.num() - r), "num");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hcg/hcg2rgb.js
var { floor: mt } = Math, ht = (...e) => {
	e = B(e, "hcg");
	let [t, n, r] = e, i, a, o;
	r *= 255;
	let s = n * 255;
	if (n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = mt(t), c = t - e, l = r * (1 - n), u = l + s * (1 - c), d = l + s * c, f = l + s;
		switch (e) {
			case 0:
				[i, a, o] = [
					f,
					d,
					l
				];
				break;
			case 1:
				[i, a, o] = [
					u,
					f,
					l
				];
				break;
			case 2:
				[i, a, o] = [
					l,
					f,
					d
				];
				break;
			case 3:
				[i, a, o] = [
					l,
					u,
					f
				];
				break;
			case 4:
				[i, a, o] = [
					d,
					l,
					f
				];
				break;
			case 5: [i, a, o] = [
				f,
				l,
				u
			];
		}
	}
	return [
		i,
		a,
		o,
		e.length > 3 ? e[3] : 1
	];
}, gt = (...e) => {
	let [t, n, r] = B(e, "rgb").map((e) => e / 255), i = H(t, n, r), a = ye(t, n, r), o = a - i, s = o, c = o < 1 ? i / (1 - o) : 0, l;
	return o === 0 ? l = NaN : (t === a && (l = (n - r) / o), n === a && (l = 2 + (r - t) / o), r === a && (l = 4 + (t - n) / o), l *= 60, l < 0 && (l += 360)), [
		l,
		s,
		c
	];
};
W.prototype.hcg = function() {
	return gt(this._rgb);
}, G.hcg = (...e) => new W(...e, "hcg"), U.format.hcg = ht, U.autodetect.push({
	p: 1,
	test: (...e) => {
		if (e = B(e, "hcg"), z(e) === "array" && e.length === 3) return "hcg";
	}
}), K.hcg = (e, t, n) => ut(e, t, n, "hcg");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hsi/hsi2rgb.js
var { cos: _t } = Math, vt = (...e) => {
	e = B(e, "hsi");
	let [t, n, r] = e, i, a, o;
	return isNaN(t) && (t = 0), isNaN(n) && (n = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 360, t < 1 / 3 ? (o = (1 - n) / 3, i = (1 + n * _t(Se * t) / _t(Ce - Se * t)) / 3, a = 1 - (o + i)) : t < 2 / 3 ? (t -= 1 / 3, i = (1 - n) / 3, a = (1 + n * _t(Se * t) / _t(Ce - Se * t)) / 3, o = 1 - (i + a)) : (t -= 2 / 3, a = (1 - n) / 3, o = (1 + n * _t(Se * t) / _t(Ce - Se * t)) / 3, i = 1 - (a + o)), i = L(r * i * 3), a = L(r * a * 3), o = L(r * o * 3), [
		i * 255,
		a * 255,
		o * 255,
		e.length > 3 ? e[3] : 1
	];
}, { min: yt, sqrt: bt, acos: xt } = Math, St = (...e) => {
	let [t, n, r] = B(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i, a = yt(t, n, r), o = (t + n + r) / 3, s = o > 0 ? 1 - a / o : 0;
	return s === 0 ? i = NaN : (i = (t - n + (t - r)) / 2, i /= bt((t - n) * (t - n) + (t - r) * (n - r)), i = xt(i), r > n && (i = Se - i), i /= Se), [
		i * 360,
		s,
		o
	];
};
W.prototype.hsi = function() {
	return St(this._rgb);
}, G.hsi = (...e) => new W(...e, "hsi"), U.format.hsi = vt, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "hsi"), z(e) === "array" && e.length === 3) return "hsi";
	}
}), K.hsi = (e, t, n) => ut(e, t, n, "hsi");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hsl/hsl2rgb.js
var Ct = (...e) => {
	e = B(e, "hsla");
	let [t, n, r] = e, i, a, o;
	if (n === 0) i = a = o = r * 255;
	else {
		let e = [
			0,
			0,
			0
		], s = [
			0,
			0,
			0
		], c = r < .5 ? r * (1 + n) : r + n - r * n, l = 2 * r - c, u = t / 360;
		e[0] = u + 1 / 3, e[1] = u, e[2] = u - 1 / 3;
		for (let t = 0; t < 3; t++) e[t] < 0 && (e[t] += 1), e[t] > 1 && --e[t], 6 * e[t] < 1 ? s[t] = l + (c - l) * 6 * e[t] : 2 * e[t] < 1 ? s[t] = c : 3 * e[t] < 2 ? s[t] = l + (c - l) * (2 / 3 - e[t]) * 6 : s[t] = l;
		[i, a, o] = [
			s[0] * 255,
			s[1] * 255,
			s[2] * 255
		];
	}
	return e.length > 3 ? [
		i,
		a,
		o,
		e[3]
	] : [
		i,
		a,
		o,
		1
	];
}, wt = (...e) => {
	e = B(e, "rgba");
	let [t, n, r] = e;
	t /= 255, n /= 255, r /= 255;
	let i = H(t, n, r), a = ye(t, n, r), o = (a + i) / 2, s, c;
	return a === i ? (s = 0, c = NaN) : s = o < .5 ? (a - i) / (a + i) : (a - i) / (2 - a - i), t == a ? c = (n - r) / (a - i) : n == a ? c = 2 + (r - t) / (a - i) : r == a && (c = 4 + (t - n) / (a - i)), c *= 60, c < 0 && (c += 360), e.length > 3 && e[3] !== void 0 ? [
		c,
		s,
		o,
		e[3]
	] : [
		c,
		s,
		o
	];
};
W.prototype.hsl = function() {
	return wt(this._rgb);
}, G.hsl = (...e) => new W(...e, "hsl"), U.format.hsl = Ct, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "hsl"), z(e) === "array" && e.length === 3) return "hsl";
	}
}), K.hsl = (e, t, n) => ut(e, t, n, "hsl");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hsv/hsv2rgb.js
var { floor: Tt } = Math, Et = (...e) => {
	e = B(e, "hsv");
	let [t, n, r] = e, i, a, o;
	if (r *= 255, n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = Tt(t), s = t - e, c = r * (1 - n), l = r * (1 - n * s), u = r * (1 - n * (1 - s));
		switch (e) {
			case 0:
				[i, a, o] = [
					r,
					u,
					c
				];
				break;
			case 1:
				[i, a, o] = [
					l,
					r,
					c
				];
				break;
			case 2:
				[i, a, o] = [
					c,
					r,
					u
				];
				break;
			case 3:
				[i, a, o] = [
					c,
					l,
					r
				];
				break;
			case 4:
				[i, a, o] = [
					u,
					c,
					r
				];
				break;
			case 5: [i, a, o] = [
				r,
				c,
				l
			];
		}
	}
	return [
		i,
		a,
		o,
		e.length > 3 ? e[3] : 1
	];
}, { min: Dt, max: Ot } = Math, kt = (...e) => {
	e = B(e, "rgb");
	let [t, n, r] = e, i = Dt(t, n, r), a = Ot(t, n, r), o = a - i, s, c, l;
	return l = a / 255, a === 0 ? (s = NaN, c = 0) : (c = o / a, t === a && (s = (n - r) / o), n === a && (s = 2 + (r - t) / o), r === a && (s = 4 + (t - n) / o), s *= 60, s < 0 && (s += 360)), [
		s,
		c,
		l
	];
};
W.prototype.hsv = function() {
	return kt(this._rgb);
}, G.hsv = (...e) => new W(...e, "hsv"), U.format.hsv = Et, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "hsv"), z(e) === "array" && e.length === 3) return "hsv";
	}
}), K.hsv = (e, t, n) => ut(e, t, n, "hsv");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/multiply-matrices.js
function At(e, t) {
	let n = e.length;
	Array.isArray(e[0]) || (e = [e]), Array.isArray(t[0]) || (t = t.map((e) => [e]));
	let r = t[0].length, i = t[0].map((e, n) => t.map((e) => e[n])), a = e.map((e) => i.map((t) => Array.isArray(e) ? e.reduce((e, n, r) => e + n * (t[r] || 0), 0) : t.reduce((t, n) => t + n * e, 0)));
	return n === 1 && (a = a[0]), r === 1 ? a.map((e) => e[0]) : a;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/oklab/oklab2rgb.js
var jt = (...e) => {
	e = B(e, "lab");
	let [t, n, r, ...i] = e, [a, o, s] = Mt([
		t,
		n,
		r
	]), [c, l, u] = Ve(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function Mt(e) {
	return At([
		[
			1.2268798758459243,
			-.5578149944602171,
			.2813910456659647
		],
		[
			-.0405757452148008,
			1.112286803280317,
			-.0717110580655164
		],
		[
			-.0763729366746601,
			-.4214933324022432,
			1.5869240198367816
		]
	], At([
		[
			1,
			.3963377773761749,
			.2158037573099136
		],
		[
			1,
			-.1055613458156586,
			-.0638541728258133
		],
		[
			1,
			-.0894841775298119,
			-1.2914855480194092
		]
	], e).map((e) => e ** 3));
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/oklab/rgb2oklab.js
var Nt = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb");
	return [...Pt(Ge(t, n, r)), ...i.length > 0 && i[0] < 1 ? [i[0]] : []];
};
function Pt(e) {
	return At([
		[
			.210454268309314,
			.7936177747023054,
			-.0040720430116193
		],
		[
			1.9779985324311684,
			-2.42859224204858,
			.450593709617411
		],
		[
			.0259040424655478,
			.7827717124575296,
			-.8086757549230774
		]
	], At([
		[
			.819022437996703,
			.3619062600528904,
			-.1288737815209879
		],
		[
			.0329836539323885,
			.9292868615863434,
			.0361446663506424
		],
		[
			.0481771893596242,
			.2642395317527308,
			.6335478284694309
		]
	], e).map((e) => Math.cbrt(e)));
}
W.prototype.oklab = function() {
	return Nt(this._rgb);
}, Object.assign(G, { oklab: (...e) => new W(...e, "oklab") }), U.format.oklab = jt, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "oklab"), z(e) === "array" && e.length === 3) return "oklab";
	}
}), K.oklab = (e, t, n) => {
	let r = e.oklab(), i = t.oklab();
	return new W(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "oklab");
}, K.oklch = (e, t, n) => ut(e, t, n, "oklch");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/average.js
var { pow: Ft, sqrt: It, PI: Lt, cos: Rt, sin: zt, atan2: Bt } = Math, Vt = (e, t = "lrgb", n = null) => {
	let r = e.length;
	n ||= Array.from(Array(r)).map(() => 1);
	let i = r / n.reduce(function(e, t) {
		return e + t;
	});
	if (n.forEach((e, t) => {
		n[t] *= i;
	}), e = e.map((e) => new W(e)), t === "lrgb") return Ht(e, n);
	let a = e.shift(), o = a.get(t), s = [], c = 0, l = 0;
	for (let e = 0; e < o.length; e++) if (s.push(isNaN(o[e]) ? 0 : n[0]), t.charAt(e) === "h") {
		if (!isNaN(o[e])) {
			let t = o[e] / 180 * Lt;
			c += Rt(t) * n[0], l += zt(t) * n[0];
		}
		o[e] = 0;
	} else o[e] = (o[e] || 0) * n[0];
	let u = a.alpha() * n[0];
	e.forEach((e, r) => {
		let i = e.get(t);
		u += e.alpha() * n[r + 1];
		for (let e = 0; e < o.length; e++) if (!isNaN(i[e])) {
			if (s[e] += n[r + 1], t.charAt(e) === "h") {
				let t = i[e] / 180 * Lt;
				c += Rt(t) * n[r + 1], l += zt(t) * n[r + 1];
			} else o[e] += i[e] * n[r + 1];
		}
	});
	for (let e = 0; e < o.length; e++) if (t.charAt(e) === "h") {
		let t = Bt(l / s[e], c / s[e]) / Lt * 180;
		for (; t < 0;) t += 360;
		for (; t >= 360;) t -= 360;
		o[e] = t;
	} else o[e] = o[e] / s[e];
	return u /= r, new W(o, t).alpha(u > .99999 ? 1 : u, !0);
}, Ht = (e, t) => {
	let n = e.length, r = [
		0,
		0,
		0,
		0
	];
	for (let i = 0; i < e.length; i++) {
		let a = e[i], o = t[i] / n, s = a._rgb;
		r[0] += Ft(s[0], 2) * o, r[1] += Ft(s[1], 2) * o, r[2] += Ft(s[2], 2) * o, r[3] += s[3] * o;
	}
	return r[0] = It(r[0]), r[1] = It(r[1]), r[2] = It(r[2]), r[3] > .9999999 && (r[3] = 1), new W(R(r));
}, { pow: Ut } = Math;
function Wt(e) {
	let t = "rgb", n = G("#ccc"), r = 0, i = [0, 1], a = [0, 1], o = [], s = [0, 0], c = !1, l = null, u = [], d = !1, f = 0, p = 1, m = !1, h = {}, g = !0, _ = 1, v = function(e) {
		if (e ||= ["#fff", "#000"], e && z(e) === "string" && G.brewer && G.brewer[e.toLowerCase()] && (e = G.brewer[e.toLowerCase()]), z(e) === "array") {
			e.length === 1 && (e = [e[0], e[0]]), e = e.slice(0);
			for (let t = 0; t < e.length; t++) e[t] = G(e[t]);
			o.length = 0;
			for (let t = 0; t < e.length; t++) o.push(t / (e.length - 1));
		}
		return C(), u = e;
	}, y = function(e) {
		if (c != null) {
			let t = c.length - 1, n = 0;
			for (; n < t && e >= c[n];) n++;
			return n - 1;
		}
		return 0;
	}, b = (e) => e, x = (e) => e, S = function(e, r) {
		let i, a;
		if (r ??= !1, isNaN(e) || e === null) return n;
		a = r ? e : c && c.length > 2 ? y(e) / (c.length - 2) : p === f ? 1 : (e - f) / (p - f), a = x(a), r || (a = b(a)), _ !== 1 && (a = Ut(L(a, 0, 1), _)), a = s[0] + a * (1 - s[0] - s[1]), a = L(a, 0, 1);
		let l = Math.floor(a * 1e4);
		if (g && h[l]) i = h[l];
		else {
			if (z(u) === "array") for (let e = 0; e < o.length; e++) {
				let n = o[e];
				if (a <= n || a >= n && e === o.length - 1) {
					i = u[e];
					break;
				}
				if (a > n && a < o[e + 1]) {
					a = (a - n) / (o[e + 1] - n), i = G.interpolate(u[e], u[e + 1], a, t);
					break;
				}
			}
			else z(u) === "function" && (i = u(a));
			g && (h[l] = i);
		}
		return i;
	};
	var C = () => h = {};
	v(e);
	let w = function(e) {
		let t = G(S(e));
		return d && t[d] ? t[d]() : t;
	};
	return w.classes = function(e) {
		if (e != null) {
			if (z(e) === "array") l = null, c = e, i = [e[0], e[e.length - 1]];
			else {
				l = e;
				let t = G.analyze(i);
				c = e === 0 ? [t.min, t.max] : G.limits(t, "e", e);
			}
			return w;
		}
		return c;
	}, w.domain = function(e) {
		if (!arguments.length) return a;
		a = e.slice(0), f = e[0], p = e[e.length - 1], o = [];
		let t = u.length;
		if (e.length === t && f !== p) for (let t of Array.from(e)) o.push((t - f) / (p - f));
		else {
			for (let e = 0; e < t; e++) o.push(e / (t - 1));
			if (e.length > 2) {
				let t = e.map((t, n) => n / (e.length - 1)), n = e.map((e) => (e - f) / (p - f));
				n.every((e, n) => t[n] === e) || (x = (e) => {
					if (e <= 0 || e >= 1) return e;
					let r = 0;
					for (; e >= n[r + 1];) r++;
					let i = (e - n[r]) / (n[r + 1] - n[r]);
					return t[r] + i * (t[r + 1] - t[r]);
				});
			}
		}
		return i = [f, p], l !== null && w.classes(l), w;
	}, w.mode = function(e) {
		return arguments.length ? (t = e, C(), w) : t;
	}, w.range = function(e, t) {
		return v(e, t), w;
	}, w.out = function(e) {
		return d = e, w;
	}, w.spread = function(e) {
		return arguments.length ? (r = e, w) : r;
	}, w.correctLightness = function(e) {
		return e ??= !0, m = e, C(), b = m ? function(e) {
			let t = S(0, !0).lab()[0], n = S(1, !0).lab()[0], r = t > n, i = S(e, !0).lab()[0], a = t + (n - t) * e, o = i - a, s = 0, c = 1, l = 20;
			for (; Math.abs(o) > .01 && l-- > 0;) (function() {
				return r && (o *= -1), o < 0 ? (s = e, e += (c - e) * .5) : (c = e, e += (s - e) * .5), i = S(e, !0).lab()[0], o = i - a;
			})();
			return e;
		} : (e) => e, w;
	}, w.padding = function(e) {
		return e == null ? s : (z(e) === "number" && (e = [e, e]), s = e, w);
	}, w.colors = function(t, n) {
		arguments.length < 2 && (n = "hex");
		let r = [];
		if (arguments.length === 0) r = u.slice(0);
		else if (t === 1) r = [w(.5)];
		else if (t > 1) {
			let e = i[0], n = i[1] - e;
			r = Gt(0, t, !1).map((r) => w(e + r / (t - 1) * n));
		} else {
			e = [];
			let t = [];
			if (c && c.length > 2) for (let e = 1, n = c.length, r = 1 <= n; r ? e < n : e > n; r ? e++ : e--) t.push((c[e - 1] + c[e]) * .5);
			else t = i;
			r = t.map((e) => w(e));
		}
		return G[n] && (r = r.map((e) => e[n]())), r;
	}, w.cache = function(e) {
		return e == null ? g : (g = e, w);
	}, w.gamma = function(e) {
		return e == null ? _ : (_ = e, w);
	}, w.nodata = function(e) {
		return e == null ? n : (n = G(e), w);
	}, w;
}
function Gt(e, t, n) {
	let r = [], i = e < t, a = n ? i ? t + 1 : t - 1 : t;
	for (let t = e; i ? t < a : t > a; i ? t++ : t--) r.push(t);
	return r;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/bezier.js
var Kt = function(e) {
	let t = [1, 1];
	for (let n = 1; n < e; n++) {
		let e = [1];
		for (let n = 1; n <= t.length; n++) e[n] = (t[n] || 0) + t[n - 1];
		t = e;
	}
	return t;
}, qt = function(e) {
	let t, n, r, i;
	if (e = e.map((e) => new W(e)), e.length === 2) [n, r] = e.map((e) => e.lab()), t = function(e) {
		return new W([
			0,
			1,
			2
		].map((t) => n[t] + e * (r[t] - n[t])), "lab");
	};
	else if (e.length === 3) [n, r, i] = e.map((e) => e.lab()), t = function(e) {
		return new W([
			0,
			1,
			2
		].map((t) => (1 - e) * (1 - e) * n[t] + 2 * (1 - e) * e * r[t] + e * e * i[t]), "lab");
	};
	else if (e.length === 4) {
		let a;
		[n, r, i, a] = e.map((e) => e.lab()), t = function(e) {
			return new W([
				0,
				1,
				2
			].map((t) => (1 - e) * (1 - e) * (1 - e) * n[t] + 3 * (1 - e) * (1 - e) * e * r[t] + 3 * (1 - e) * e * e * i[t] + e * e * e * a[t]), "lab");
		};
	} else if (e.length >= 5) {
		let n, r, i;
		n = e.map((e) => e.lab()), i = e.length - 1, r = Kt(i), t = function(e) {
			let t = 1 - e;
			return new W([
				0,
				1,
				2
			].map((a) => n.reduce((n, o, s) => n + r[s] * t ** (i - s) * e ** s * o[a], 0)), "lab");
		};
	} else throw RangeError("No point in running bezier with only one color.");
	return t;
}, Jt = (e) => {
	let t = qt(e);
	return t.scale = () => Wt(t), t;
}, { round: Yt } = Math;
W.prototype.rgb = function(e = !0) {
	return e === !1 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(Yt);
}, W.prototype.rgba = function(e = !0) {
	return this._rgb.slice(0, 4).map((t, n) => n < 3 ? e === !1 ? t : Yt(t) : t);
}, Object.assign(G, { rgb: (...e) => new W(...e, "rgb") });
var Xt = (e) => z(e) === "number" && !Number.isNaN(e);
U.format.rgb = (...e) => {
	let t = B(e, "rgba");
	if (!t.slice(0, 3).every(Xt) || t[3] !== void 0 && !Xt(t[3])) throw Error("invalid rgb color");
	return t[3] === void 0 && (t[3] = 1), t;
}, U.autodetect.push({
	p: 3,
	test: (...e) => {
		if (e = B(e, "rgba"), z(e) === "array" && e.slice(0, 3).every(Xt) && (e.length === 3 || e.length === 4 && z(e[3]) == "number" && e[3] >= 0 && e[3] <= 1)) return "rgb";
	}
});
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/blend.js
var Zt = (e, t, n) => {
	if (!Zt[n]) throw Error("unknown blend mode " + n);
	return Zt[n](e, t);
}, Qt = (e) => (t, n) => {
	let r = G(n).rgba(), i = G(t).rgba();
	r[3] = L(r[3], 0, 1), i[3] = L(i[3], 0, 1);
	let a = r[3] + i[3] * (1 - r[3]);
	if (a === 0) return G.rgb(0, 0, 0, 0);
	if (r[3] === 0) return G.rgb(i);
	if (i[3] === 0) return G.rgb(r);
	let o = e(r, i);
	if (r[3] === 1 && i[3] === 1) return G.rgb(o);
	for (let e = 0; e < 3; e++) o[e] = (r[3] * (1 - i[3]) * r[e] + r[3] * i[3] * L(o[e], 0, 255) + (1 - r[3]) * i[3] * i[e]) / a;
	return G.rgb(...o, a);
}, $t = (e) => (t, n) => {
	let r = [];
	return r[0] = e(t[0], n[0]), r[1] = e(t[1], n[1]), r[2] = e(t[2], n[2]), r;
};
Zt.normal = Qt($t((e) => e)), Zt.multiply = Qt($t((e, t) => e * t / 255)), Zt.screen = Qt($t((e, t) => 255 * (1 - (1 - e / 255) * (1 - t / 255)))), Zt.overlay = Qt($t((e, t) => t < 128 ? 2 * e * t / 255 : 255 * (1 - 2 * (1 - e / 255) * (1 - t / 255)))), Zt.darken = Qt($t((e, t) => e > t ? t : e)), Zt.lighten = Qt($t((e, t) => e > t ? e : t)), Zt.dodge = Qt($t((e, t) => e === 255 ? 255 : (e = t / 255 * 255 / (1 - e / 255), e > 255 ? 255 : e))), Zt.burn = Qt($t((e, t) => t === 255 ? 255 : 255 * (1 - (1 - t / 255) / (e / 255))));
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/cubehelix.js
var { pow: en, sin: tn, cos: nn } = Math;
function rn(e = 300, t = -1.5, n = 1, r = 1, i = [0, 1]) {
	let a = 0, o;
	z(i) === "array" ? o = i[1] - i[0] : (o = 0, i = [i, i]);
	let s = function(s) {
		let c = Se * ((e + 120) / 360 + t * s), l = en(i[0] + o * s, r), u = (a === 0 ? n : n[0] + s * a) * l * (1 - l) / 2, d = nn(c), f = tn(c), p = l + u * (-.14861 * d + 1.78277 * f), m = l + u * (-.29227 * d - .90649 * f), h = l + 1.97294 * d * u;
		return G(R([
			p * 255,
			m * 255,
			h * 255,
			1
		]));
	};
	return s.start = function(t) {
		return t == null ? e : (e = t, s);
	}, s.rotations = function(e) {
		return e == null ? t : (t = e, s);
	}, s.gamma = function(e) {
		return e == null ? r : (r = e, s);
	}, s.hue = function(e) {
		return e == null ? n : (n = e, z(n) === "array" ? (a = n[1] - n[0], a === 0 && (n = n[1])) : a = 0, s);
	}, s.lightness = function(e) {
		return e == null ? i : (z(e) === "array" ? (i = e, o = e[1] - e[0]) : (i = [e, e], o = 0), s);
	}, s.scale = () => G.scale(s), s.hue(n), s;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/random.js
var an = "0123456789abcdef", { floor: on, random: sn } = Math, cn = (e = sn) => {
	let t = "#";
	for (let n = 0; n < 6; n++) t += an.charAt(on(e() * 16));
	return new W(t, "hex");
}, { log: ln, pow: un, floor: dn, abs: fn } = Math;
function pn(e, t = null) {
	let n = {
		min: Number.MAX_VALUE,
		max: Number.MAX_VALUE * -1,
		sum: 0,
		values: [],
		count: 0
	};
	return z(e) === "object" && (e = Object.values(e)), e.forEach((e) => {
		t && z(e) === "object" && (e = e[t]), e != null && !isNaN(e) && (n.values.push(e), n.sum += e, e < n.min && (n.min = e), e > n.max && (n.max = e), n.count += 1);
	}), n.domain = [n.min, n.max], n.limits = (e, t) => mn(n, e, t), n;
}
function mn(e, t = "equal", n = 7) {
	z(e) == "array" && (e = pn(e));
	let { min: r, max: i } = e, a = e.values.sort((e, t) => e - t);
	if (n === 1) return [r, i];
	let o = [];
	if (t.substr(0, 1) === "c" && (o.push(r), o.push(i)), t.substr(0, 1) === "e") {
		o.push(r);
		for (let e = 1; e < n; e++) o.push(r + e / n * (i - r));
		o.push(i);
	} else if (t.substr(0, 1) === "l") {
		if (r <= 0) throw Error("Logarithmic scales are only possible for values > 0");
		let e = Math.LOG10E * ln(r), t = Math.LOG10E * ln(i);
		o.push(r);
		for (let r = 1; r < n; r++) o.push(un(10, e + r / n * (t - e)));
		o.push(i);
	} else if (t.substr(0, 1) === "q") {
		o.push(r);
		for (let e = 1; e < n; e++) {
			let t = (a.length - 1) * e / n, r = dn(t);
			if (r === t) o.push(a[r]);
			else {
				let e = t - r;
				o.push(a[r] * (1 - e) + a[r + 1] * e);
			}
		}
		o.push(i);
	} else if (t.substr(0, 1) === "k") {
		let e, t = a.length, s = Array(t), c = Array(n), l = !0, u = 0, d = null;
		d = [], d.push(r);
		for (let e = 1; e < n; e++) d.push(r + e / n * (i - r));
		for (d.push(i); l;) {
			for (let e = 0; e < n; e++) c[e] = 0;
			for (let e = 0; e < t; e++) {
				let t = a[e], r = Number.MAX_VALUE, i;
				for (let e = 0; e < n; e++) {
					let n = fn(d[e] - t);
					n < r && (r = n, i = e);
				}
				c[i]++, s[e] = i;
			}
			let r = Array(n);
			for (let e = 0; e < n; e++) r[e] = null;
			for (let n = 0; n < t; n++) e = s[n], r[e] === null ? r[e] = a[n] : r[e] += a[n];
			for (let e = 0; e < n; e++) r[e] *= 1 / c[e];
			l = !1;
			for (let e = 0; e < n; e++) if (r[e] !== d[e]) {
				l = !0;
				break;
			}
			d = r, u++, u > 200 && (l = !1);
		}
		let f = {};
		for (let e = 0; e < n; e++) f[e] = [];
		for (let n = 0; n < t; n++) e = s[n], f[e].push(a[n]);
		let p = [];
		for (let e = 0; e < n; e++) p.push(f[e][0]), p.push(f[e][f[e].length - 1]);
		p = p.sort((e, t) => e - t), o.push(p[0]);
		for (let e = 1; e < p.length; e += 2) {
			let t = p[e];
			!isNaN(t) && o.indexOf(t) === -1 && o.push(t);
		}
	}
	return o;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/contrast.js
var hn = (e, t) => {
	e = new W(e), t = new W(t);
	let n = e.luminance(), r = t.luminance();
	return n > r ? (n + .05) / (r + .05) : (r + .05) / (n + .05);
}, gn = .027, _n = 5e-4, vn = .1, yn = 1.14, bn = .022, xn = 1.414, Sn = (e, t) => {
	e = new W(e), t = new W(t), e.alpha() < 1 && (e = Ze(t, e, e.alpha(), "rgb"));
	let n = Cn(...e.rgb()), r = Cn(...t.rgb()), i = n >= bn ? n : n + (bn - n) ** +xn, a = r >= bn ? r : r + (bn - r) ** +xn, o = a ** .56 - i ** .57, s = a ** .65 - i ** .62, c = Math.abs(a - i) < _n ? 0 : i < a ? o * yn : s * yn;
	return (Math.abs(c) < vn ? 0 : c > 0 ? c - gn : c + gn) * 100;
};
function Cn(e, t, n) {
	return .2126729 * (e / 255) ** 2.4 + .7151522 * (t / 255) ** 2.4 + .072175 * (n / 255) ** 2.4;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/delta-e.js
var { sqrt: wn, pow: q, min: Tn, max: En, atan2: Dn, abs: On, cos: kn, sin: An, exp: jn, PI: Mn } = Math;
function Nn(e, t, n = 1, r = 1, i = 1) {
	var a = function(e) {
		return 360 * e / (2 * Mn);
	}, o = function(e) {
		return 2 * Mn * e / 360;
	};
	e = new W(e), t = new W(t);
	let [s, c, l] = Array.from(e.lab()), [u, d, f] = Array.from(t.lab()), p = (s + u) / 2, m = (wn(q(c, 2) + q(l, 2)) + wn(q(d, 2) + q(f, 2))) / 2, h = .5 * (1 - wn(q(m, 7) / (q(m, 7) + q(25, 7)))), g = c * (1 + h), _ = d * (1 + h), v = wn(q(g, 2) + q(l, 2)), y = wn(q(_, 2) + q(f, 2)), b = (v + y) / 2, x = a(Dn(l, g)), S = a(Dn(f, _)), C = x >= 0 ? x : x + 360, w = S >= 0 ? S : S + 360, T = On(C - w) > 180 ? (C + w + 360) / 2 : (C + w) / 2, E = 1 - .17 * kn(o(T - 30)) + .24 * kn(o(2 * T)) + .32 * kn(o(3 * T + 6)) - .2 * kn(o(4 * T - 63)), D = w - C;
	D = On(D) <= 180 ? D : w <= C ? D + 360 : D - 360, D = 2 * wn(v * y) * An(o(D) / 2);
	let ee = u - s, O = y - v, k = 1 + .015 * q(p - 50, 2) / wn(20 + q(p - 50, 2)), A = 1 + .045 * b, te = 1 + .015 * b * E, ne = 30 * jn(-q((T - 275) / 25, 2)), re = -(2 * wn(q(b, 7) / (q(b, 7) + q(25, 7)))) * An(2 * o(ne));
	return En(0, Tn(100, wn(q(ee / (n * k), 2) + q(O / (r * A), 2) + q(D / (i * te), 2) + re * (O / (r * A)) * (D / (i * te)))));
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/distance.js
function Pn(e, t, n = "lab") {
	e = new W(e), t = new W(t);
	let r = e.get(n), i = t.get(n), a = 0;
	for (let e in r) {
		let t = (r[e] || 0) - (i[e] || 0);
		a += t * t;
	}
	return Math.sqrt(a);
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/valid.js
var Fn = (...e) => {
	try {
		return new W(...e), !0;
	} catch {
		return !1;
	}
}, In = {
	cool() {
		return Wt([G.hsl(180, 1, .9), G.hsl(250, .7, .4)]);
	},
	hot() {
		return Wt([
			"#000",
			"#f00",
			"#ff0",
			"#fff"
		], [
			0,
			.25,
			.75,
			1
		]).mode("rgb");
	}
}, Ln = {
	OrRd: [
		"#fff7ec",
		"#fee8c8",
		"#fdd49e",
		"#fdbb84",
		"#fc8d59",
		"#ef6548",
		"#d7301f",
		"#b30000",
		"#7f0000"
	],
	PuBu: [
		"#fff7fb",
		"#ece7f2",
		"#d0d1e6",
		"#a6bddb",
		"#74a9cf",
		"#3690c0",
		"#0570b0",
		"#045a8d",
		"#023858"
	],
	BuPu: [
		"#f7fcfd",
		"#e0ecf4",
		"#bfd3e6",
		"#9ebcda",
		"#8c96c6",
		"#8c6bb1",
		"#88419d",
		"#810f7c",
		"#4d004b"
	],
	Oranges: [
		"#fff5eb",
		"#fee6ce",
		"#fdd0a2",
		"#fdae6b",
		"#fd8d3c",
		"#f16913",
		"#d94801",
		"#a63603",
		"#7f2704"
	],
	BuGn: [
		"#f7fcfd",
		"#e5f5f9",
		"#ccece6",
		"#99d8c9",
		"#66c2a4",
		"#41ae76",
		"#238b45",
		"#006d2c",
		"#00441b"
	],
	YlOrBr: [
		"#ffffe5",
		"#fff7bc",
		"#fee391",
		"#fec44f",
		"#fe9929",
		"#ec7014",
		"#cc4c02",
		"#993404",
		"#662506"
	],
	YlGn: [
		"#ffffe5",
		"#f7fcb9",
		"#d9f0a3",
		"#addd8e",
		"#78c679",
		"#41ab5d",
		"#238443",
		"#006837",
		"#004529"
	],
	Reds: [
		"#fff5f0",
		"#fee0d2",
		"#fcbba1",
		"#fc9272",
		"#fb6a4a",
		"#ef3b2c",
		"#cb181d",
		"#a50f15",
		"#67000d"
	],
	RdPu: [
		"#fff7f3",
		"#fde0dd",
		"#fcc5c0",
		"#fa9fb5",
		"#f768a1",
		"#dd3497",
		"#ae017e",
		"#7a0177",
		"#49006a"
	],
	Greens: [
		"#f7fcf5",
		"#e5f5e0",
		"#c7e9c0",
		"#a1d99b",
		"#74c476",
		"#41ab5d",
		"#238b45",
		"#006d2c",
		"#00441b"
	],
	YlGnBu: [
		"#ffffd9",
		"#edf8b1",
		"#c7e9b4",
		"#7fcdbb",
		"#41b6c4",
		"#1d91c0",
		"#225ea8",
		"#253494",
		"#081d58"
	],
	Purples: [
		"#fcfbfd",
		"#efedf5",
		"#dadaeb",
		"#bcbddc",
		"#9e9ac8",
		"#807dba",
		"#6a51a3",
		"#54278f",
		"#3f007d"
	],
	GnBu: [
		"#f7fcf0",
		"#e0f3db",
		"#ccebc5",
		"#a8ddb5",
		"#7bccc4",
		"#4eb3d3",
		"#2b8cbe",
		"#0868ac",
		"#084081"
	],
	Greys: [
		"#ffffff",
		"#f0f0f0",
		"#d9d9d9",
		"#bdbdbd",
		"#969696",
		"#737373",
		"#525252",
		"#252525",
		"#000000"
	],
	YlOrRd: [
		"#ffffcc",
		"#ffeda0",
		"#fed976",
		"#feb24c",
		"#fd8d3c",
		"#fc4e2a",
		"#e31a1c",
		"#bd0026",
		"#800026"
	],
	PuRd: [
		"#f7f4f9",
		"#e7e1ef",
		"#d4b9da",
		"#c994c7",
		"#df65b0",
		"#e7298a",
		"#ce1256",
		"#980043",
		"#67001f"
	],
	Blues: [
		"#f7fbff",
		"#deebf7",
		"#c6dbef",
		"#9ecae1",
		"#6baed6",
		"#4292c6",
		"#2171b5",
		"#08519c",
		"#08306b"
	],
	PuBuGn: [
		"#fff7fb",
		"#ece2f0",
		"#d0d1e6",
		"#a6bddb",
		"#67a9cf",
		"#3690c0",
		"#02818a",
		"#016c59",
		"#014636"
	],
	Viridis: [
		"#440154",
		"#482777",
		"#3f4a8a",
		"#31678e",
		"#26838f",
		"#1f9d8a",
		"#6cce5a",
		"#b6de2b",
		"#fee825"
	],
	Spectral: [
		"#9e0142",
		"#d53e4f",
		"#f46d43",
		"#fdae61",
		"#fee08b",
		"#ffffbf",
		"#e6f598",
		"#abdda4",
		"#66c2a5",
		"#3288bd",
		"#5e4fa2"
	],
	RdYlGn: [
		"#a50026",
		"#d73027",
		"#f46d43",
		"#fdae61",
		"#fee08b",
		"#ffffbf",
		"#d9ef8b",
		"#a6d96a",
		"#66bd63",
		"#1a9850",
		"#006837"
	],
	RdBu: [
		"#67001f",
		"#b2182b",
		"#d6604d",
		"#f4a582",
		"#fddbc7",
		"#f7f7f7",
		"#d1e5f0",
		"#92c5de",
		"#4393c3",
		"#2166ac",
		"#053061"
	],
	PiYG: [
		"#8e0152",
		"#c51b7d",
		"#de77ae",
		"#f1b6da",
		"#fde0ef",
		"#f7f7f7",
		"#e6f5d0",
		"#b8e186",
		"#7fbc41",
		"#4d9221",
		"#276419"
	],
	PRGn: [
		"#40004b",
		"#762a83",
		"#9970ab",
		"#c2a5cf",
		"#e7d4e8",
		"#f7f7f7",
		"#d9f0d3",
		"#a6dba0",
		"#5aae61",
		"#1b7837",
		"#00441b"
	],
	RdYlBu: [
		"#a50026",
		"#d73027",
		"#f46d43",
		"#fdae61",
		"#fee090",
		"#ffffbf",
		"#e0f3f8",
		"#abd9e9",
		"#74add1",
		"#4575b4",
		"#313695"
	],
	BrBG: [
		"#543005",
		"#8c510a",
		"#bf812d",
		"#dfc27d",
		"#f6e8c3",
		"#f5f5f5",
		"#c7eae5",
		"#80cdc1",
		"#35978f",
		"#01665e",
		"#003c30"
	],
	RdGy: [
		"#67001f",
		"#b2182b",
		"#d6604d",
		"#f4a582",
		"#fddbc7",
		"#ffffff",
		"#e0e0e0",
		"#bababa",
		"#878787",
		"#4d4d4d",
		"#1a1a1a"
	],
	PuOr: [
		"#7f3b08",
		"#b35806",
		"#e08214",
		"#fdb863",
		"#fee0b6",
		"#f7f7f7",
		"#d8daeb",
		"#b2abd2",
		"#8073ac",
		"#542788",
		"#2d004b"
	],
	Set2: [
		"#66c2a5",
		"#fc8d62",
		"#8da0cb",
		"#e78ac3",
		"#a6d854",
		"#ffd92f",
		"#e5c494",
		"#b3b3b3"
	],
	Accent: [
		"#7fc97f",
		"#beaed4",
		"#fdc086",
		"#ffff99",
		"#386cb0",
		"#f0027f",
		"#bf5b17",
		"#666666"
	],
	Set1: [
		"#e41a1c",
		"#377eb8",
		"#4daf4a",
		"#984ea3",
		"#ff7f00",
		"#ffff33",
		"#a65628",
		"#f781bf",
		"#999999"
	],
	Set3: [
		"#8dd3c7",
		"#ffffb3",
		"#bebada",
		"#fb8072",
		"#80b1d3",
		"#fdb462",
		"#b3de69",
		"#fccde5",
		"#d9d9d9",
		"#bc80bd",
		"#ccebc5",
		"#ffed6f"
	],
	Dark2: [
		"#1b9e77",
		"#d95f02",
		"#7570b3",
		"#e7298a",
		"#66a61e",
		"#e6ab02",
		"#a6761d",
		"#666666"
	],
	Paired: [
		"#a6cee3",
		"#1f78b4",
		"#b2df8a",
		"#33a02c",
		"#fb9a99",
		"#e31a1c",
		"#fdbf6f",
		"#ff7f00",
		"#cab2d6",
		"#6a3d9a",
		"#ffff99",
		"#b15928"
	],
	Pastel2: [
		"#b3e2cd",
		"#fdcdac",
		"#cbd5e8",
		"#f4cae4",
		"#e6f5c9",
		"#fff2ae",
		"#f1e2cc",
		"#cccccc"
	],
	Pastel1: [
		"#fbb4ae",
		"#b3cde3",
		"#ccebc5",
		"#decbe4",
		"#fed9a6",
		"#ffffcc",
		"#e5d8bd",
		"#fddaec",
		"#f2f2f2"
	]
}, Rn = Object.keys(Ln), zn = new Map(Rn.map((e) => [e.toLowerCase(), e])), Bn = typeof Proxy == "function" ? new Proxy(Ln, {
	get(e, t) {
		let n = t.toLowerCase();
		if (zn.has(n)) return e[zn.get(n)];
	},
	getOwnPropertyNames() {
		return Object.getOwnPropertyNames(Rn);
	}
}) : Ln, Vn = (...e) => {
	e = B(e, "cmyk");
	let [t, n, r, i] = e, a = e.length > 4 ? e[4] : 1;
	return i === 1 ? [
		0,
		0,
		0,
		a
	] : [
		t >= 1 ? 0 : 255 * (1 - t) * (1 - i),
		n >= 1 ? 0 : 255 * (1 - n) * (1 - i),
		r >= 1 ? 0 : 255 * (1 - r) * (1 - i),
		a
	];
}, { max: Hn } = Math, Un = (...e) => {
	let [t, n, r] = B(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i = 1 - Hn(t, Hn(n, r)), a = i < 1 ? 1 / (1 - i) : 0;
	return [
		(1 - t - i) * a,
		(1 - n - i) * a,
		(1 - r - i) * a,
		i
	];
};
W.prototype.cmyk = function() {
	return Un(this._rgb);
}, Object.assign(G, { cmyk: (...e) => new W(...e, "cmyk") }), U.format.cmyk = Vn, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "cmyk"), z(e) === "array" && e.length === 4) return "cmyk";
	}
});
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/css/hsl2css.js
var Wn = (...e) => {
	let t = B(e, "hsla"), n = ve(e) || "lsa";
	return t[0] = be(t[0] || 0) + "deg", t[1] = be(t[1] * 100) + "%", t[2] = be(t[2] * 100) + "%", n === "hsla" || t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "hsla") : t.length = 3, `${n.substr(0, 3)}(${t.join(" ")})`;
}, Gn = (...e) => {
	let t = B(e, "lab"), n = ve(e) || "lab";
	return t[0] = be(t[0]) + "%", t[1] = be(t[1]), t[2] = be(t[2]), n === "laba" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lab(${t.join(" ")})`;
}, Kn = (...e) => {
	let t = B(e, "lch"), n = ve(e) || "lab";
	return t[0] = be(t[0]) + "%", t[1] = be(t[1]), t[2] = isNaN(t[2]) ? "none" : be(t[2]) + "deg", n === "lcha" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lch(${t.join(" ")})`;
}, qn = (...e) => {
	let t = B(e, "lab");
	return t[0] = be(t[0] * 100) + "%", t[1] = xe(t[1]), t[2] = xe(t[2]), t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklab(${t.join(" ")})`;
}, Jn = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb"), [a, o, s] = Nt(t, n, r), [c, l, u] = ot(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, Yn = (...e) => {
	let t = B(e, "lch");
	return t[0] = be(t[0] * 100) + "%", t[1] = xe(t[1]), t[2] = isNaN(t[2]) ? "none" : be(t[2]) + "deg", t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklch(${t.join(" ")})`;
}, { round: Xn } = Math, Zn = (...e) => {
	let t = B(e, "rgba"), n = ve(e) || "rgb";
	if (n.substr(0, 3) === "hsl") return Wn(wt(t), n);
	if (n.substr(0, 3) === "lab") {
		let e = Le();
		Ie("d50");
		let r = Gn(He(t), n);
		return Ie(e), r;
	}
	if (n.substr(0, 3) === "lch") {
		let e = Le();
		Ie("d50");
		let r = Kn(st(t), n);
		return Ie(e), r;
	}
	return n.substr(0, 5) === "oklab" ? qn(Nt(t)) : n.substr(0, 5) === "oklch" ? Yn(Jn(t)) : (t[0] = Xn(t[0]), t[1] = Xn(t[1]), t[2] = Xn(t[2]), (n === "rgba" || t.length > 3 && t[3] < 1) && (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "rgba"), `${n.substr(0, 3)}(${t.slice(0, n === "rgb" ? 3 : 4).join(" ")})`);
}, Qn = (...e) => {
	e = B(e, "lch");
	let [t, n, r, ...i] = e, [a, o, s] = et(t, n, r), [c, l, u] = jt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, $n = "((?:-?\\d+)|(?:-?\\d+(?:\\.\\d+)?)%|none)", er = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%?)|none)", tr = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%)|none)", nr = "\\s*", rr = "\\s+", ir = "\\s*,\\s*", ar = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:deg)?)|none)", or = "\\s*(?:\\/\\s*((?:[01]|[01]?\\.\\d+)|\\d+(?:\\.\\d+)?%))?", sr = RegExp("^rgba?\\(" + nr + [
	$n,
	$n,
	$n
].join(rr) + or + "\\)$"), cr = RegExp("^rgb\\(" + nr + [
	$n,
	$n,
	$n
].join(ir) + nr + "\\)$"), lr = RegExp("^rgba\\(" + nr + [
	$n,
	$n,
	$n,
	er
].join(ir) + nr + "\\)$"), ur = RegExp("^hsla?\\(" + nr + [
	ar,
	tr,
	tr
].join(rr) + or + "\\)$"), dr = RegExp("^hsl?\\(" + nr + [
	ar,
	tr,
	tr
].join(ir) + nr + "\\)$"), fr = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, pr = RegExp("^lab\\(" + nr + [
	er,
	er,
	er
].join(rr) + or + "\\)$"), mr = RegExp("^lch\\(" + nr + [
	er,
	er,
	ar
].join(rr) + or + "\\)$"), hr = RegExp("^oklab\\(" + nr + [
	er,
	er,
	er
].join(rr) + or + "\\)$"), gr = RegExp("^oklch\\(" + nr + [
	er,
	er,
	ar
].join(rr) + or + "\\)$"), { round: _r } = Math, vr = (e) => e.map((e, t) => t <= 2 ? L(_r(e), 0, 255) : e), J = (e, t = 0, n = 100, r = !1) => (typeof e == "string" && e.endsWith("%") && (e = parseFloat(e.substring(0, e.length - 1)) / 100, e = r ? t + (e + 1) * .5 * (n - t) : t + e * (n - t)), +e), Y = (e, t) => e === "none" ? t : e, yr = (e) => {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t;
	if (U.format.named) try {
		return U.format.named(e);
	} catch {}
	if ((t = e.match(sr)) || (t = e.match(cr))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +J(Y(e[t], 0), 0, 255);
		e = vr(e);
		let n = t[4] === void 0 ? 1 : +J(t[4], 0, 1);
		return e[3] = n, e;
	}
	if (t = e.match(lr)) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +J(Y(e[t], 0), 0, 255);
		return e = vr(e), e[3] = +J(Y(t[4], 0), 0, 1), e;
	}
	if ((t = e.match(ur)) || (t = e.match(dr))) {
		let e = t.slice(1, 4);
		e[0] = +Y(e[0].replace("deg", ""), 0), e[1] = J(Y(e[1], 0), 0, 100) * .01, e[2] = J(Y(e[2], 0), 0, 100) * .01;
		let n = vr(Ct(e));
		return n[3] = t[4] === void 0 ? 1 : +J(t[4], 0, 1), n;
	}
	if (t = e.match(fr)) {
		let e = t.slice(1, 4);
		e[1] *= .01, e[2] *= .01;
		let n = Ct(e);
		for (let e = 0; e < 3; e++) n[e] = _r(n[e]);
		return n[3] = +t[4], n;
	}
	if (t = e.match(pr)) {
		let e = t.slice(1, 4);
		e[0] = J(Y(e[0], 0), 0, 100), e[1] = J(Y(e[1], 0), -125, 125, !0), e[2] = J(Y(e[2], 0), -125, 125, !0);
		let n = Le();
		Ie("d50");
		let r = vr(Re(e));
		return Ie(n), r[3] = t[4] === void 0 ? 1 : +J(t[4], 0, 1), r;
	}
	if (t = e.match(mr)) {
		let e = t.slice(1, 4);
		e[0] = J(Y(e[0], 0), 0, 100), e[1] = J(Y(e[1], 0), 0, 150, !1), e[2] = +Y(e[2].replace("deg", ""), 0);
		let n = Le();
		Ie("d50");
		let r = vr(tt(e));
		return Ie(n), r[3] = t[4] === void 0 ? 1 : +J(t[4], 0, 1), r;
	}
	if (t = e.match(hr)) {
		let e = t.slice(1, 4);
		e[0] = J(Y(e[0], 0), 0, 1), e[1] = J(Y(e[1], 0), -.4, .4, !0), e[2] = J(Y(e[2], 0), -.4, .4, !0);
		let n = vr(jt(e));
		return n[3] = t[4] === void 0 ? 1 : +J(t[4], 0, 1), n;
	}
	if (t = e.match(gr)) {
		let e = t.slice(1, 4);
		e[0] = J(Y(e[0], 0), 0, 1), e[1] = J(Y(e[1], 0), 0, .4, !1), e[2] = +Y(e[2].replace("deg", ""), 0);
		let n = vr(Qn(e));
		return n[3] = t[4] === void 0 ? 1 : +J(t[4], 0, 1), n;
	}
};
yr.test = (e) => sr.test(e) || ur.test(e) || pr.test(e) || mr.test(e) || hr.test(e) || gr.test(e) || cr.test(e) || lr.test(e) || dr.test(e) || fr.test(e) || e === "transparent", W.prototype.css = function(e) {
	return Zn(this._rgb, e);
}, G.css = (...e) => new W(...e, "css"), U.format.css = yr, U.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && z(e) === "string" && yr.test(e)) return "css";
	}
}), U.format.gl = (...e) => {
	let t = B(e, "rgba");
	return t[0] *= 255, t[1] *= 255, t[2] *= 255, t;
}, G.gl = (...e) => new W(...e, "gl"), W.prototype.gl = function() {
	let e = this._rgb;
	return [
		e[0] / 255,
		e[1] / 255,
		e[2] / 255,
		e[3]
	];
}, W.prototype.hex = function(e) {
	return Ne(this._rgb, e);
}, G.hex = (...e) => new W(...e, "hex"), U.format.hex = je, U.autodetect.push({
	p: 4,
	test: (e, ...t) => {
		if (!t.length && z(e) === "string" && [
			3,
			4,
			5,
			6,
			7,
			8,
			9
		].indexOf(e.length) >= 0) return "hex";
	}
});
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/temp/temperature2rgb.js
var { log: br } = Math, xr = (e) => {
	let t = e / 100, n, r, i;
	return t < 66 ? (n = 255, r = t < 6 ? 0 : -155.25485562709179 - .44596950469579133 * (r = t - 2) + 104.49216199393888 * br(r), i = t < 20 ? 0 : -254.76935184120902 + .8274096064007395 * (i = t - 10) + 115.67994401066147 * br(i)) : (n = 351.97690566805693 + .114206453784165 * (n = t - 55) - 40.25366309332127 * br(n), r = 325.4494125711974 + .07943456536662342 * (r = t - 50) - 28.0852963507957 * br(r), i = 255), [
		n,
		r,
		i,
		1
	];
}, { round: Sr } = Math, Cr = (...e) => {
	let t = B(e, "rgb"), n = t[0], r = t[2], i = 1e3, a = 4e4, o;
	for (; a - i > .4;) {
		o = (a + i) * .5;
		let e = xr(o);
		e[2] / e[0] >= r / n ? a = o : i = o;
	}
	return Sr(o);
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/temp/index.js
W.prototype.temp = W.prototype.kelvin = W.prototype.temperature = function() {
	return Cr(this._rgb);
};
var wr = (...e) => new W(...e, "temp");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/index.js
Object.assign(G, {
	temp: wr,
	kelvin: wr,
	temperature: wr
}), U.format.temp = U.format.kelvin = U.format.temperature = xr, W.prototype.oklch = function() {
	return Jn(this._rgb);
}, Object.assign(G, { oklch: (...e) => new W(...e, "oklch") }), U.format.oklch = Qn, U.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "oklch"), z(e) === "array" && e.length === 3) return "oklch";
	}
}), Object.assign(G, {
	analyze: pn,
	average: Vt,
	bezier: Jt,
	blend: Zt,
	brewer: Bn,
	Color: W,
	colors: Oe,
	contrast: hn,
	contrastAPCA: Sn,
	cubehelix: rn,
	deltaE: Nn,
	distance: Pn,
	input: U,
	interpolate: Ze,
	limits: mn,
	mix: Ze,
	random: cn,
	scale: Wt,
	scales: In,
	valid: Fn
});
var X = G, Tr = "#ffffff", Er = "#000000", Dr = "theme-light", Or = "theme-dark", kr = {
	foreground: "rgb(255, 255, 255)",
	foregroundDiminished: "rgb(178, 178, 178)",
	foregroundDisabled: "rgb(122, 122, 122)",
	foregroundDarker: "rgb(255, 255, 255)",
	foregroundDarkerDiminished: "rgb(178, 178, 178)",
	foregroundDarkerDisabled: "rgb(122, 122, 122)"
}, Ar = {
	[Dr]: "rgb(248, 244, 241)",
	[Or]: "rgb(40, 42, 48)"
};
function jr(e) {
	try {
		let [t, n, r] = X(e).oklch();
		return X.oklch(t * .85, n * 1.2, Number.isNaN(r) ? 0 : r).css("rgb");
	} catch {
		return e;
	}
}
var Mr = 90, Nr = 75, Pr = 60, Fr = 45, Ir = 30;
function Lr(e) {
	switch (e) {
		case "body-high-contrast": return Mr;
		case "headline": return Fr;
		case "large": return Pr;
		case "minimum": return Ir;
		default: return Nr;
	}
}
function Rr(e, t) {
	try {
		let n = X.contrastAPCA(e, t);
		return Math.abs(n);
	} catch {
		return 0;
	}
}
function zr(e, t = Er, n = Tr) {
	let r = Rr(n, e), i = Rr(t, e);
	return r >= i ? {
		foregroundColor: n,
		themeClass: Or,
		contrastLc: r
	} : {
		foregroundColor: t,
		themeClass: Dr,
		contrastLc: i
	};
}
function Br(e, t, n, r = !1) {
	try {
		let i = X(e), [a, o, s] = i.lch(), c = (e) => r ? Rr(e.hex(), t) : Rr(t, e.hex()), l = (e) => {
			let t = e ? a : 0, r = e ? 100 : a, l = i, u = c(i);
			for (let i = 0; i < 20; i++) {
				let i = (t + r) / 2, a = Number.isNaN(s) ? X.lch(i, o, 0) : X.lch(i, o, s), d = c(a);
				if (d > u && (l = a, u = d), Math.abs(d - n) < 1) break;
				d < n ? e ? t = i : r = i : e ? r = i : t = i;
			}
			return {
				color: l,
				lc: u
			};
		}, u = l(!0), d = l(!1), f = u.lc >= n, p = d.lc >= n, m;
		if (m = f && p ? Math.abs(u.color.lch()[0] - a) <= Math.abs(d.color.lch()[0] - a) ? u.color : d.color : f ? u.color : p ? d.color : u.lc >= d.lc ? u.color : d.color, c(m) < n) {
			let e = Math.max(0, o * .5), [t] = m.lch();
			m = Number.isNaN(s) ? X.lch(t, e, 0) : X.lch(t, e, s);
		}
		return m.css("rgb");
	} catch {
		try {
			return X(e).css("rgb");
		} catch {
			return e;
		}
	}
}
function Vr(e, t = Er, n = {}) {
	let { level: r = "body", adjustBackgroundColor: i = !0, adjustForegroundColor: a = !1 } = n;
	if (!X.valid(e)) return {
		backgroundColor: e,
		foregroundColor: t,
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: 0,
		themeClass: Dr,
		passesContrast: !1
	};
	let o = Lr(r), { foregroundColor: s, themeClass: c, contrastLc: l } = zr(e, t), u = l >= o;
	if (u || !i && !a) return {
		backgroundColor: X(e).css("rgb"),
		foregroundColor: X(s).css("rgb"),
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: l,
		themeClass: c,
		passesContrast: u
	};
	let d = e, f = s;
	i && (d = Br(e, s, o, !1)), a && (f = Br(s, e, o, !0));
	let p = Rr(f, d);
	return {
		backgroundColor: d,
		foregroundColor: f,
		wasBackgroundColorAdjusted: i,
		wasForegroundColorAdjusted: a,
		contrastLc: p,
		themeClass: c,
		passesContrast: p >= o
	};
}
function Hr(e, t, n, r) {
	let i = Lr(n);
	try {
		if (!X.valid(e) || !X.valid(t)) return t;
		if (Rr(t, e) >= i) return X(t).css("rgb");
		let n = Br(t, e, i, !0);
		if (r) {
			let [, e, r] = X(t).oklch(), [i] = X(n).oklch();
			n = X.oklch(i, e, Number.isNaN(r) ? 0 : r).css("rgb");
		}
		return n;
	} catch {
		return t;
	}
}
function Ur(e, t = Er, n = Tr, r = {}) {
	let { level: i = "body" } = r, a = Lr(i);
	if (!X.valid(e)) return {
		passesWithLightText: !1,
		passesWithDarkText: !1,
		contrastWithLight: 0,
		contrastWithDark: 0,
		minRequired: a
	};
	let o = Rr(n, e), s = Rr(t, e);
	return {
		passesWithLightText: o >= a,
		passesWithDarkText: s >= a,
		contrastWithLight: o,
		contrastWithDark: s,
		minRequired: a
	};
}
// src/projeto-rpg/theme/styles-provider.ts
var Wr = {
	themeColor: "--t5e-theme-color-default",
	themeColorHighlight: "--t5e-theme-color-highlight",
	themeHeaderColor: "--t5e-theme-color-header",
	themeForeground: "--t5e-theme-color-foreground",
	themeForegroundDiminished: "--t5e-theme-color-foreground-diminished",
	themeForegroundDisabled: "--t5e-theme-color-foreground-disabled",
	themeForegroundDarker: "--t5e-theme-color-foreground-darker",
	themeForegroundDarkerDiminished: "--t5e-theme-color-foreground-darker-diminished",
	themeForegroundDarkerDisabled: "--t5e-theme-color-foreground-darker-disabled",
	textGold: "--t5e-color-text-gold",
	textGoldEmphasis: "--t5e-color-text-gold-emphasis"
};
function Gr(e) {
	return e == null || e.trim() === "";
}
function Kr(e) {
	return `url("${e.replaceAll("\"", "\\\"")}")`;
}
var qr = class {
	static worldSettingIdentifierKey = "--tidy5e-sheet-world-setting";
	static sheetSettingIdentifierKey(e, t) {
		return `--tidy5e-sheet-sheet-setting-${(t ?? e.id).replaceAll(/[^a-zA-Z0-9_-]/g, "-")}`;
	}
	static themeSettingIdentifierValue(e) {
		return `tidy5e-sheet-theme-setting-${e}`;
	}
	static create(e, t = {}) {
		let { doc: n, idOverride: r } = t, i = this.getSelectorPrefix(n, r, t.scope ?? n?.scope);
		return [
			...this.getAccentColorDeclarations(i, e, n, r),
			...this.getActorHeaderBackgroundDeclarations(i, e, n, r),
			...this.getHeaderBackgroundColorDeclarations(i, e, n, r),
			...this.getHeaderColorDeclarations(i, e, n, r),
			...this.getItemSidebarBackgroundDeclarations(i, e, n, r),
			...this.getRarityColorsDeclarations(i, e, n, r),
			...this.getSpellPreparationMethodDeclarations(i, e, n, r)
		];
	}
	static getAccentColorDeclarations(e, t, n, r) {
		if (Gr(t.accentColor)) return [];
		let i = Vr(t.accentColor), a = this.getDeclarationKeyRule("accentColor", n, r), o = t.accentColor, s = i.themeClass === "theme-dark" ? Or : Dr, c = jr(o), l = Ar[s], u = [
			a,
			{
				property: Wr.themeColor,
				value: o
			},
			{
				property: Wr.themeColorHighlight,
				value: Hr(l, t.accentColor, "minimum", !0)
			},
			{
				property: Wr.themeForeground,
				value: Hr(o, kr.foreground, "body")
			},
			{
				property: Wr.themeForegroundDiminished,
				value: Hr(o, kr.foregroundDiminished, "headline")
			},
			{
				property: Wr.themeForegroundDisabled,
				value: Hr(o, kr.foregroundDisabled, "minimum")
			},
			{
				property: Wr.themeForegroundDarker,
				value: Hr(c, kr.foregroundDarker, "body")
			},
			{
				property: Wr.themeForegroundDarkerDiminished,
				value: Hr(c, kr.foregroundDarkerDiminished, "headline")
			},
			{
				property: Wr.themeForegroundDarkerDisabled,
				value: Hr(c, kr.foregroundDarkerDisabled, "minimum")
			}
		];
		return [{
			identifier: `${a.property}: "${a.value}"`,
			selector: e,
			ruleset: u
		}];
	}
	static getHeaderBackgroundColorDeclarations(e, t, n, r) {
		if (Gr(t.headerBackgroundColor)) return [];
		let i = this.getDeclarationKeyRule("headerBackgroundColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: Wr.themeHeaderColor,
				value: t.headerBackgroundColor
			}]
		}];
	}
	static getActorHeaderBackgroundDeclarations(e, t, n, r) {
		if (!t.useHeaderBackground || Gr(t.actorHeaderBackground)) return [];
		let i = this.getDeclarationKeyRule("actorHeaderBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sheet-header-bg",
				value: Kr(t.actorHeaderBackground)
			}]
		}];
	}
	static getItemSidebarBackgroundDeclarations(e, t, n, r) {
		if (Gr(t.itemSidebarBackground)) return [];
		let i = this.getDeclarationKeyRule("itemSidebarBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sidebar-bg",
				value: Kr(t.itemSidebarBackground)
			}]
		}];
	}
	static getHeaderColorDeclarations(e, t, n, r) {
		if (Gr(t.headerColor)) return [];
		let i = this.getDeclarationKeyRule("headerColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: Wr.themeHeaderColor,
				value: t.headerColor
			}]
		}];
	}
	static getRarityColorsDeclarations(e, t, n, r) {
		return Object.entries(t.rarityColors ?? {}).filter(([, e]) => !Gr(e)).map(([t, i]) => {
			let a = this.getDeclarationKeyRule(`rarityColors-${t}`, n, r);
			return {
				identifier: `${a.property}: "${a.value}"`,
				selector: e,
				ruleset: [a, {
					property: `--t5e-color-rarity-${t.toLowerCase()}`,
					value: i
				}]
			};
		});
	}
	static getSpellPreparationMethodDeclarations(e, t, n, r) {
		return Object.entries(t.spellPreparationMethodColors ?? {}).filter(([, e]) => !Gr(e)).map(([t, i]) => {
			let a = this.getDeclarationKeyRule(`spellPreparationMethodColors-${t}`, n, r);
			return {
				identifier: `${a.property}: "${a.value}"`,
				selector: e,
				ruleset: [a, {
					property: `--t5e-color-spellcasting-${t.toLowerCase()}`,
					value: i
				}]
			};
		});
	}
	static getDeclarationKeyRule(e, t, n) {
		return {
			property: t ? this.sheetSettingIdentifierKey(t, n) : this.worldSettingIdentifierKey,
			value: this.themeSettingIdentifierValue(e)
		};
	}
	static getSelectorPrefix(e, t, n) {
		let r = (e) => Array.from(e).map((e) => /^[a-zA-Z0-9_-]$/.test(e) ? e : "\\" + e.codePointAt(0).toString(16) + " ").join(""), i = n ? "[data-tidy-theme-scope=\"" + j(n) + "\"]" : ":not([data-tidy-theme-scope])";
		return t ? "[id=\"" + r(t) + "\"][id]" + i : e?.sheetElementId ? "[id=\"" + r(e.sheetElementId) + "\"][id]" + i : e ? ".tidy5e-sheet[data-tidy-sheet-id=\"" + r(e.id) + "\"]" + i : ".tidy5e-sheet.application:where(" + i + ")";
	}
};
// src/projeto-rpg/theme/validation.ts
function Jr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Yr(e) {
	return typeof e == "string" && (e === "" || !/[;{}\\]/.test(e) && X.valid(e));
}
function Xr(e) {
	return typeof e == "string" && !/["\\\u0000-\u001f\u007f]/.test(e);
}
function Zr(e) {
	return Jr(e) ? Object.fromEntries(Object.entries(e).filter((e) => /^[a-zA-Z0-9_-]+$/.test(e[0]) && Yr(e[1]))) : {};
}
function Qr(e) {
	if (!Jr(e)) return {};
	let t = {};
	for (let n of [
		"accentColor",
		"headerColor",
		"headerBackgroundColor"
	]) Yr(e[n]) && (t[n] = e[n]);
	for (let n of ["actorHeaderBackground", "itemSidebarBackground"]) Xr(e[n]) && (t[n] = e[n]);
	for (let n of ["useBasicTheme", "useHeaderBackground"]) typeof e[n] == "boolean" && (t[n] = e[n]);
	let n = e.portraitShape;
	return (n === "round" || n === "transparent" || n === "square" || n === "token") && (t.portraitShape = n), Jr(e.rarityColors) && (t.rarityColors = Zr(e.rarityColors)), Jr(e.spellPreparationMethodColors) && (t.spellPreparationMethodColors = Zr(e.spellPreparationMethodColors)), t;
}
function $r(e, t) {
	if (!Jr(e)) return t;
	let n = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string") : void 0;
	return {
		...t,
		id: typeof e.id == "string" && e.id !== "" ? e.id : t.id,
		name: typeof e.name == "string" ? e.name : t.name,
		isWorldDefault: typeof e.isWorldDefault == "boolean" ? e.isWorldDefault : t.isWorldDefault,
		sort: typeof e.sort == "number" && Number.isFinite(e.sort) ? e.sort : t.sort,
		documentNames: n(e.documentNames),
		types: n(e.types),
		filter: typeof e.filter == "string" ? e.filter : void 0,
		filterMode: e.filterMode === "advanced" ? "advanced" : "basic",
		settings: Qr(e.settings)
	};
}
// src/projeto-rpg/theme/engine.ts
var ei = "tidy5e:projeto-rpg:world-themes", ti = "tidy5e:projeto-rpg:sheet-theme", ni = [
	"common",
	"uncommon",
	"rare",
	"veryrare",
	"legendary",
	"artifact"
], ri = [
	"spell",
	"pact",
	"atwill",
	"innate",
	"ritual",
	"always"
];
function ii(e, t, n) {
	return t ? ie(e, t, ...n === void 0 ? [] : [n]) : n === void 0 ? e : `${e}:${n}`;
}
var ai = class e {
	static DEFAULT_ACCENT_COLOR = "rgb(116, 27, 43)";
	static DEFAULT_PORTRAIT_SHAPE = "round";
	static TAG_ID = "tidy5e-sheets-quadrone-theme-settings";
	static _instance;
	listeners = /* @__PURE__ */ new Set();
	externalStylesheets = /* @__PURE__ */ new Set();
	declarationsByScope = /* @__PURE__ */ new Map();
	initialized = !1;
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	static getDefaultThemeSettings(t = {}) {
		return {
			accentColor: e.DEFAULT_ACCENT_COLOR,
			useBasicTheme: !1,
			useHeaderBackground: !0,
			headerColor: "",
			actorHeaderBackground: "",
			headerBackgroundColor: "",
			itemSidebarBackground: "",
			portraitShape: void 0,
			rarityColors: {},
			spellPreparationMethodColors: {},
			...t
		};
	}
	static getActorPortraitShapes() {
		return [
			"round",
			"transparent",
			"square",
			"token"
		];
	}
	ensureInitialized() {
		this.initialized || (this.initialized = !0, this.applyWorldTheme());
	}
	getWorldThemes(e) {
		try {
			let t = globalThis.localStorage?.getItem(ii(ei, e));
			if (!t) return {};
			let n = JSON.parse(t);
			return Jr(n) ? Object.fromEntries(Object.entries(n).filter(([, e]) => Jr(e)).map(([e, t]) => [e, $r(t, {
				id: e,
				name: "",
				isWorldDefault: !1,
				sort: 0,
				settings: {},
				filterMode: "basic"
			})])) : {};
		} catch {
			return {};
		}
	}
	saveWorldThemes(e, t) {
		try {
			globalThis.localStorage?.setItem(ii(ei, t), JSON.stringify(e));
		} catch {}
		this.applyWorldTheme(t), this.notify();
	}
	upsertWorldTheme(e, t) {
		let n = this.getWorldThemes(t);
		n[e.id] = e, this.saveWorldThemes(n, t);
	}
	removeWorldTheme(e, t) {
		let n = this.getWorldThemes(t);
		delete n[e], this.saveWorldThemes(n, t);
	}
	getWorldTheme(t, n = t?.scope) {
		let r = Object.values(this.getWorldThemes(n)).sort((e, t) => e.sort - t.sort), i = r.find((e) => e.isWorldDefault), a = e.getDefaultThemeSettings(i?.settings);
		if (!t) return a;
		for (let e of r) if (!e.isWorldDefault && !(e.documentNames && e.documentNames.length > 0 && t.documentName && !e.documentNames.includes(t.documentName)) && !(e.types && e.types.length > 0 && t.type && !e.types.includes(t.type))) return oi(a, e.settings);
		return a;
	}
	getRawSheetThemeSettings(e, t) {
		try {
			let n = globalThis.localStorage?.getItem(ii(ti, t, e));
			return n ? Qr(JSON.parse(n)) : {};
		} catch {
			return {};
		}
	}
	saveSheetThemeSettings(e, t) {
		try {
			globalThis.localStorage?.setItem(ii(ti, e.scope, e.id), JSON.stringify(Qr(t)));
		} catch {}
		this.applySheetTheme({ doc: e }), this.notify(e.id);
	}
	clearSheetThemeSettings(e) {
		try {
			globalThis.localStorage?.removeItem(ii(ti, e.scope, e.id));
		} catch {}
		this.declarationsByScope.delete(ii("sheet", e.scope, e.id)), this.flushStylesheet(), this.notify(e.id);
	}
	getSheetThemeSettings(t = {}) {
		let n = t.scope ?? t.doc?.scope, r = t.applyWorldThemeSetting ?? !0 ? this.getWorldTheme(t.doc, n) : e.getDefaultThemeSettings(t.alternateDefaults);
		if (t.doc?.parentId) {
			let e = this.getRawSheetThemeSettings(t.doc.parentId, n);
			r = oi(r, e);
		}
		let i = t.settingsOverride ?? (t.doc ? this.getRawSheetThemeSettings(t.doc.id, n) : {});
		return oi(r, Qr(i));
	}
	applyWorldTheme(e) {
		let t = this.getWorldTheme(void 0, e), n = qr.create(t, { scope: e });
		this.declarationsByScope.set(ii("world", e), n), this.flushStylesheet();
	}
	applySheetTheme(e) {
		let t = this.getSheetThemeSettings(e), n = qr.create(t, e), r = ii("sheet", e.scope ?? e.doc?.scope, e.idOverride ?? e.doc?.id ?? "__world__");
		this.declarationsByScope.set(r, n), this.flushStylesheet();
	}
	buildCssText() {
		let e = [];
		for (let t of ni) e.push(`.tidy5e-sheet .rarity.${t} { --t5e-item-color: var(--t5e-color-rarity-${t}); }`);
		for (let t of ri) e.push(`.tidy5e-sheet .method-${t} { --t5e-method-color: var(--t5e-color-spellcasting-${t}); }`);
		for (let t of this.declarationsByScope.values()) for (let n of t) {
			let t = n.ruleset.map((e) => `${e.property}: ${e.value}`).join("; ");
			e.push(`${n.selector} { ${t}; }`);
		}
		return e.join("\n");
	}
	flushStylesheet() {
		if (typeof document > "u") return;
		let t = this.buildCssText(), n = document.getElementById(e.TAG_ID);
		n || (n = document.createElement("style"), n.id = e.TAG_ID, document.head.appendChild(n)), n.textContent = t;
		for (let e of this.externalStylesheets) e.replaceSync(t);
	}
	subscribeStylesheet(e) {
		e.replaceSync(this.buildCssText()), this.externalStylesheets.add(e);
	}
	unsubscribeStylesheet(e) {
		this.externalStylesheets.delete(e);
	}
	subscribe(e) {
		return this.listeners.add(e), () => {
			this.listeners.delete(e);
		};
	}
	notify(e) {
		for (let t of this.listeners) t(e);
	}
};
function oi(e, t) {
	let n = {};
	for (let [e, r] of Object.entries(t)) r !== void 0 && r !== "" && (n[e] = r);
	return {
		...e,
		...n,
		rarityColors: {
			...e.rarityColors,
			...t.rarityColors ?? {}
		},
		spellPreparationMethodColors: {
			...e.spellPreparationMethodColors,
			...t.spellPreparationMethodColors ?? {}
		}
	};
}
var Z = ai.getInstance();
function si(e) {
	let { scope: t } = I(), n = e?.scope ?? t, r = e ? {
		...e,
		scope: n
	} : void 0, i = JSON.stringify([
		n?.campaignId,
		n?.playerId,
		e?.id,
		e?.documentName,
		e?.type,
		e?.parentId,
		e?.sheetElementId
	]), [o, s] = u(() => ({
		identity: i,
		settings: Z.getSheetThemeSettings({
			doc: r,
			scope: n
		})
	}));
	return a(() => {
		Z.ensureInitialized();
		let e = () => {
			r ? Z.applySheetTheme({
				doc: r,
				scope: n
			}) : Z.applyWorldTheme(n), s({
				identity: i,
				settings: Z.getSheetThemeSettings({
					doc: r,
					scope: n
				})
			});
		};
		return e(), Z.subscribe((t) => {
			t && r && t !== r.id && t !== r.parentId || e();
		});
	}, [i]), o.identity === i ? o.settings : Z.getSheetThemeSettings({
		doc: r,
		scope: n
	});
}
// src/projeto-rpg/ProjetoRpgTidyApi.ts
var ci = class e {
	static _instance;
	constants = ee;
	adapter;
	theme = Z;
	settings = le;
	config = {
		defaultTheme: "theme-dark",
		defaultPortraitShape: "round",
		showExhaustionBar: !0,
		showDeathSavesToggle: !0,
		defaultSheets: {
			character: !0,
			npc: !0,
			item: !0,
			container: !0,
			group: !0,
			encounter: !0,
			vehicle: !0,
			faction: !0
		}
	};
	characterTabs = [];
	npcTabs = [];
	itemTabs = [];
	containerTabs = [];
	groupTabs = [];
	encounterTabs = [];
	vehicleTabs = [];
	factionTabs = [];
	characterContent = [];
	headerControls = [];
	readyListeners = /* @__PURE__ */ new Set();
	initialized = !1;
	constructor(e = A()) {
		this.adapter = new ne(e);
	}
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	static create(t = A()) {
		return new e(t);
	}
	setHostBridge(e) {
		this.adapter.setHostBridge(e);
	}
	getHostBridge() {
		return this.adapter.getHostBridge();
	}
	markReady() {
		if (this.initialized) return;
		this.initialized = !0;
		let e = [...this.readyListeners];
		this.readyListeners.clear();
		let t = [];
		for (let n of e) try {
			n(this);
		} catch (e) {
			t.push(e);
		}
		if (t.length) throw AggregateError(t, "Tidy API readiness listener failed");
	}
	onReady(e) {
		return this.initialized ? (e(this), () => {}) : (this.readyListeners.add(e), () => {
			this.readyListeners.delete(e);
		});
	}
	getSheetPartSelector(e) {
		return `[${D.SHEET_PART_ATTRIBUTE}="${e}"]`;
	}
	isTidy5eCharacterSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "character";
	}
	isTidy5eNpcSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "npc";
	}
	isTidy5eItemSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "item";
	}
	isTidy5eContainerSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "container";
	}
	isTidy5eGroupSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "group";
	}
	isTidy5eEncounterSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "encounter";
	}
	isTidy5eVehicleSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "vehicle";
	}
	isTidy5eFactionSheet(e) {
		return typeof e == "object" && !!e && "sheetKind" in e && e.sheetKind === "faction";
	}
	registerCharacterTab(e) {
		this.characterTabs.some((t) => t.id === e.id) || this.characterTabs.push({ ...e });
	}
	getRegisteredCharacterTabs() {
		return this.characterTabs.map((e) => ({ ...e }));
	}
	registerCharacterContent(e) {
		this.characterContent.some((t) => t.id === e.id) || this.characterContent.push({
			...e,
			injectParams: { ...e.injectParams }
		});
	}
	getRegisteredCharacterContent() {
		return this.characterContent.map((e) => ({
			...e,
			injectParams: { ...e.injectParams }
		}));
	}
	registerNpcTab(e) {
		this.npcTabs.some((t) => t.id === e.id) || this.npcTabs.push({ ...e });
	}
	getRegisteredNpcTabs() {
		return this.npcTabs.map((e) => ({ ...e }));
	}
	registerItemTab(e) {
		this.itemTabs.some((t) => t.id === e.id) || this.itemTabs.push({ ...e });
	}
	getRegisteredItemTabs() {
		return this.itemTabs.map((e) => ({ ...e }));
	}
	registerContainerTab(e) {
		this.containerTabs.some((t) => t.id === e.id) || this.containerTabs.push({ ...e });
	}
	getRegisteredContainerTabs() {
		return this.containerTabs.map((e) => ({ ...e }));
	}
	registerGroupTab(e) {
		this.groupTabs.some((t) => t.id === e.id) || this.groupTabs.push({ ...e });
	}
	getRegisteredGroupTabs() {
		return this.groupTabs.map((e) => ({ ...e }));
	}
	registerEncounterTab(e) {
		this.encounterTabs.some((t) => t.id === e.id) || this.encounterTabs.push({ ...e });
	}
	getRegisteredEncounterTabs() {
		return this.encounterTabs.map((e) => ({ ...e }));
	}
	registerVehicleTab(e) {
		this.vehicleTabs.some((t) => t.id === e.id) || this.vehicleTabs.push({ ...e });
	}
	getRegisteredVehicleTabs() {
		return this.vehicleTabs.map((e) => ({ ...e }));
	}
	registerFactionTab(e) {
		this.factionTabs.some((t) => t.id === e.id) || this.factionTabs.push({ ...e });
	}
	getRegisteredFactionTabs() {
		return this.factionTabs.map((e) => ({ ...e }));
	}
	registerHeaderControl(e) {
		this.headerControls.some((t) => t.id === e.id) || this.headerControls.push({ ...e });
	}
	getRegisteredHeaderControls() {
		return this.headerControls.map((e) => ({ ...e }));
	}
	useDefaultSheet(e, t = !0) {
		this.config.defaultSheets[e] = t;
	}
	loadCharacterSheet(e) {
		return k(() => this.adapter.getHostBridge().characterSheet(e));
	}
	loadMonsterBlock(e) {
		let t = this.adapter.getHostBridge();
		return t.monsterBlock ? k(() => t.monsterBlock(e)) : Promise.resolve({
			ok: !1,
			error: {
				code: "NO_HOST",
				message: "Host bridge does not implement monsterBlock()"
			}
		});
	}
	dispatchIntent(e) {
		return this.adapter.dispatch(e);
	}
	registerHandlebarsTabStub(e) {}
	registerGroupTabStub(e) {
		this.registerGroupTab(e);
	}
}, li = ci.getInstance(), ui = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
], di = [
	"acrobatics",
	"animal_handling",
	"arcana",
	"athletics",
	"deception",
	"history",
	"insight",
	"intimidation",
	"investigation",
	"medicine",
	"nature",
	"perception",
	"performance",
	"persuasion",
	"religion",
	"sleight_of_hand",
	"stealth",
	"survival"
], fi = [
	"blinded",
	"charmed",
	"deafened",
	"frightened",
	"grappled",
	"incapacitated",
	"invisible",
	"paralyzed",
	"petrified",
	"poisoned",
	"prone",
	"restrained",
	"stunned",
	"unconscious"
], pi = 6, mi = {
	str: {
		short: "FOR",
		long: "Força"
	},
	dex: {
		short: "DES",
		long: "Destreza"
	},
	con: {
		short: "CON",
		long: "Constituição"
	},
	int: {
		short: "INT",
		long: "Inteligência"
	},
	wis: {
		short: "SAB",
		long: "Sabedoria"
	},
	cha: {
		short: "CAR",
		long: "Carisma"
	}
}, hi = {
	acrobatics: "Acrobacia",
	animal_handling: "Lidar com Animais",
	arcana: "Arcanismo",
	athletics: "Atletismo",
	deception: "Enganação",
	history: "História",
	insight: "Intuição",
	intimidation: "Intimidação",
	investigation: "Investigação",
	medicine: "Medicina",
	nature: "Natureza",
	perception: "Percepção",
	performance: "Atuação",
	persuasion: "Persuasão",
	religion: "Religião",
	sleight_of_hand: "Prestidigitação",
	stealth: "Furtividade",
	survival: "Sobrevivência"
}, gi = {
	acid: "Ácido",
	bludgeoning: "Concussão",
	cold: "Frio",
	fire: "Fogo",
	force: "Energia",
	lightning: "Elétrico",
	necrotic: "Necrótico",
	piercing: "Perfurante",
	poison: "Veneno",
	psychic: "Psíquico",
	radiant: "Radiante",
	slashing: "Cortante",
	thunder: "Trovejante"
}, _i = {
	blinded: "Cego",
	charmed: "Enfeitiçado",
	deafened: "Surdo",
	exhaustion: "Exaustão",
	frightened: "Amedrontado",
	grappled: "Agarrado",
	incapacitated: "Incapacitado",
	invisible: "Invisível",
	paralyzed: "Paralisado",
	petrified: "Petrificado",
	poisoned: "Envenenado",
	prone: "Caído",
	restrained: "Impedido",
	stunned: "Atordoado",
	unconscious: "Inconsciente"
}, vi = {
	blindsight: "Percepção às Cegas",
	darkvision: "Visão no Escuro",
	tremorsense: "Sentido Sísmico",
	truesight: "Visão Verdadeira"
}, yi = {
	tiny: "Miúdo",
	small: "Pequeno",
	medium: "Médio",
	large: "Grande",
	huge: "Enorme",
	gargantuan: "Imenso"
}, bi = {
	simple: "Armas simples",
	martial: "Armas marciais",
	light: "Armaduras leves",
	medium: "Armaduras médias",
	heavy: "Armaduras pesadas",
	shield: "Escudos",
	shields: "Escudos"
};
function xi(e) {
	return fi.includes(e);
}
function Q(e) {
	let t = e.replaceAll("_", " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function $(e, t) {
	return t[e] ?? bi[e] ?? Q(e);
}
function Si(e) {
	return e < 0 ? `−${-e}` : `+${e}`;
}
function Ci(e) {
	return gi[e] ?? Q(e);
}
function wi(e) {
	return _i[e] ?? Q(e);
}
function Ti(e) {
	return vi[e] ?? Q(e);
}
function Ei(e) {
	return yi[e] ?? Q(e);
}
function Di(e, t) {
	return Math.max(0, e - t.damage);
}
function Oi(e, t) {
	return e.map(({ die: e, count: n }) => {
		let r = Math.max(0, t[String(e)] ?? 0);
		return {
			die: e,
			count: n,
			available: Math.max(0, n - r)
		};
	});
}
function ki(e) {
	if (!e) return [];
	if (e.blinded) {
		let t = ["Cego (sentidos visuais desativados)"];
		return e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), t;
	}
	let t = [e.normalRangeFeet === null ? "Visão normal: ilimitada (na luz)" : `Visão normal: ${e.normalRangeFeet} ft`];
	return e.darkvisionFeet > 0 && t.push(`Visão no Escuro: ${e.darkvisionFeet} ft (P&B na escuridão)`), e.magicalDarknessVisionFeet > 0 && t.push(`Escuridão mágica: ${e.magicalDarknessVisionFeet} ft`), e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), e.truesightFeet > 0 && t.push(`Visão Verdadeira: ${e.truesightFeet} ft`), t;
}
function Ai(e) {
	return (e.combat?.combatants ?? []).map((t) => ({
		tokenId: t.tokenId,
		name: e.tokens[t.tokenId]?.name ?? "Fora da visão"
	}));
}
// src/projeto-rpg/TidyHeader.tsx
var ji = [
	{
		id: "actions",
		label: "Ações",
		icon: "fas fa-dice-d20"
	},
	{
		id: "attributes",
		label: "Atributos",
		icon: "fas fa-sliders"
	},
	{
		id: "inventory",
		label: "Inventário",
		icon: "fas fa-box-open"
	},
	{
		id: "spellbook",
		label: "Magias",
		icon: "fas fa-wand-sparkles"
	},
	{
		id: "features",
		label: "Características",
		icon: "fas fa-star"
	},
	{
		id: "effects",
		label: "Efeitos",
		icon: "fas fa-bolt"
	},
	{
		id: "biography",
		label: "Biografia",
		icon: "fas fa-book-open"
	},
	{
		id: "journal",
		label: "Diário",
		icon: "fas fa-feather"
	},
	{
		id: "bastion",
		label: "Bastião",
		icon: "fas fa-chess-rook"
	}
], Mi = [
	{
		shape: "round",
		label: "Redondo",
		icon: "fa-circle-user"
	},
	{
		shape: "square",
		label: "Quadrado",
		icon: "fa-square-user"
	},
	{
		shape: "transparent",
		label: "Transparente",
		icon: "fa-user"
	},
	{
		shape: "token",
		label: "Token",
		icon: "fa-circle"
	}
];
function Ni({ ctx: e, activeTab: t, onSelectTab: n, customTabs: r = [], sidebarExpanded: i, onToggleSidebar: o, onOpenScoreEditor: s }) {
	let { character: c, sheet: d, canEdit: h, unlocked: g, actions: _, setDetail: v } = e, [y, b] = u(c.name), [x, S] = u(c.name);
	x !== c.name && (S(c.name), b(c.name));
	let [C, w] = u(!1), [T, E] = u(String(e.hp.value)), D = l(null), [ee, O] = u(!1), [k, A] = u(String(e.hp.temp)), [te, ne] = u("0"), re = l(null), [ie, j] = u(!1), ae = () => {
		E(String(e.hp.value)), w(!0);
	}, M = () => {
		A(String(e.hp.temp)), O(!0);
	};
	a(() => {
		C && (D.current?.focus(), D.current?.select());
	}, [C]), a(() => {
		ee && (re.current?.focus(), re.current?.select());
	}, [ee]);
	let N = () => {
		w(!1), T.trim() !== String(e.hp.value) && _.applyHpValue(T);
	}, oe = () => {
		k.trim() !== String(e.hp.temp) && _.applyTempHp(k), O(!1);
	}, P = c.deathSaves.dead || e.hp.value === 0 && e.hp.max > 0 && c.deathSaves.failures >= 3 && c.deathSaves.successes < 3, se = c.inspiration !== null, F = c.heroicInspiration === !0;
	return /* @__PURE__ */ m("header", {
		className: "sheet-header flexcol theme-dark",
		children: [/* @__PURE__ */ m("div", {
			className: "sheet-header-content flexrow",
			children: [/* @__PURE__ */ m("div", {
				className: "actor-details-container flexcol",
				children: [/* @__PURE__ */ m("div", {
					className: "actor-context-row flexrow",
					children: [/* @__PURE__ */ m("div", {
						className: "flexcol flex1",
						children: [/* @__PURE__ */ m("div", {
							className: "actor-details-name-row",
							"data-tidy-sheet-part": "name-header-row",
							children: [g && h ? /* @__PURE__ */ p("input", {
								type: "text",
								className: "actor-name flex1 h1 uninput",
								"data-tidy-sheet-part": "actor-name",
								"aria-label": "Nome do personagem",
								maxLength: 100,
								value: y,
								onChange: (e) => {
									b(e.target.value);
								},
								onBlur: () => {
									_.rename(y);
								},
								onKeyDown: (e) => {
									e.key === "Enter" ? e.currentTarget.blur() : e.key === "Escape" && (b(c.name), e.currentTarget.blur());
								}
							}) : /* @__PURE__ */ p("h1", {
								className: "actor-name flex1",
								"data-tidy-sheet-part": "actor-name",
								title: c.name,
								children: /* @__PURE__ */ p("span", { children: c.name })
							}), h && /* @__PURE__ */ m("div", {
								className: "sheet-header-actions flexrow",
								"data-tidy-sheet-part": "sheet-header-actions-container",
								children: [/* @__PURE__ */ p("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso curto" : "Descanso curto (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso curto",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										_.startRest("short");
									},
									children: /* @__PURE__ */ p("i", { className: "fas fa-utensils" })
								}), /* @__PURE__ */ p("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso longo" : "Descanso longo (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso longo",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										_.startRest("long");
									},
									children: /* @__PURE__ */ p("i", { className: "fas fa-campground" })
								})]
							})]
						}), /* @__PURE__ */ p("div", {
							className: "actor-details-subtitle-row",
							"data-tidy-sheet-part": "actor-details-row",
							children: /* @__PURE__ */ m("div", {
								className: "actor-subtitle flexrow",
								"data-tidy-sheet-part": "subtitle-row",
								children: [
									e.speeds.map((e) => /* @__PURE__ */ m("span", {
										className: "speed main-speed flexrow",
										style: { gap: "0.25rem" },
										children: [/* @__PURE__ */ m("button", {
											type: "button",
											className: "unbutton flexrow",
											style: { gap: "0.2rem" },
											title: "Ver origem do deslocamento",
											onClick: () => {
												e.stat && v({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [
												/* @__PURE__ */ p("span", {
													className: "color-text-gold font-label-medium",
													children: e.label
												}),
												/* @__PURE__ */ p("span", {
													className: "color-text-default font-data-medium",
													children: e.value
												}),
												/* @__PURE__ */ p("span", {
													className: "color-text-lighter font-label-medium",
													children: e.units
												})
											]
										}), /* @__PURE__ */ p("div", { className: "divider-dot" })]
									}, e.key)),
									e.senses.map((e) => /* @__PURE__ */ m("span", {
										className: "sense main-sense hide-under-600 flexrow",
										style: { gap: "0.25rem" },
										children: [
											/* @__PURE__ */ p("span", {
												className: "color-text-gold font-label-medium",
												children: e.label
											}),
											/* @__PURE__ */ p("span", {
												className: "color-text-default font-data-medium",
												children: e.value
											}),
											/* @__PURE__ */ p("span", {
												className: "color-text-lighter font-label-medium",
												children: e.units
											}),
											/* @__PURE__ */ p("div", { className: "divider-dot" })
										]
									}, e.key)),
									e.sizeLabel && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
										className: "size",
										children: /* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: e.sizeLabel
										})
									}), /* @__PURE__ */ p("div", { className: "divider-dot" })] }),
									e.speciesName && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
										className: "species hide-under-600",
										children: /* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: e.speciesName
										})
									}), /* @__PURE__ */ p("div", { className: "divider-dot hide-under-600" })] }),
									e.backgroundName && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
										className: "species hide-under-700",
										children: /* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: e.backgroundName
										})
									}), /* @__PURE__ */ p("div", { className: "divider-dot hide-under-700" })] }),
									e.classes.map((t, n) => /* @__PURE__ */ m("span", {
										className: "class flexrow",
										style: { gap: "0.25rem" },
										children: [
											/* @__PURE__ */ m("span", {
												className: "color-text-gold font-label-medium",
												children: [t.name, t.subclassName ? ` (${t.subclassName})` : ""]
											}),
											/* @__PURE__ */ p("span", {
												className: "color-text-default font-data-medium",
												children: t.levels
											}),
											t.spellcasting && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("span", {
												className: "color-text-lighter font-label-medium dc",
												children: [t.spellcasting.ability, " CD"]
											}), /* @__PURE__ */ p("span", {
												className: "color-text-default font-data-medium",
												children: t.spellcasting.dc
											})] }),
											n < e.classes.length - 1 && /* @__PURE__ */ p("div", { className: "divider-dot" })
										]
									}, t.classId))
								]
							})
						})]
					}), /* @__PURE__ */ m("div", {
						className: "level-container flex0 flexrow",
						children: [/* @__PURE__ */ p("div", {
							className: `inspiration-badge theme-dark ${se ? "stacked" : "single"}`,
							"data-tidy-sheet-part": "inspiration-tracker-container",
							children: /* @__PURE__ */ p("button", {
								type: "button",
								className: `inspiration button button-borderless button-icon-only single${F || se ? " inspired" : ""}`,
								"aria-label": "Inspiração Heroica",
								"aria-pressed": F,
								disabled: !h && !se,
								title: F ? "Inspiração Heroica ativa — clique para gastar/desativar" : c.inspiration ? `${c.inspiration.name} (${c.inspiration.dice}) — clique para ativar Inspiração Heroica` : "Inspiração Heroica — clique para ativar",
								onClick: () => {
									h ? _.setHeroicInspiration(!F) : c.inspiration && v({
										title: c.inspiration.name,
										text: `Dado guardado: ${c.inspiration.dice} (concedido por ${c.inspiration.giverName}).`
									});
								},
								children: se && /* @__PURE__ */ p("span", {
									className: "inspiration-level theme-dark",
									children: /* @__PURE__ */ p("span", {
										className: "level font-data-small color-text-inverse",
										children: c.inspiration?.dice
									})
								})
							})
						}), /* @__PURE__ */ m("div", {
							className: "level-block",
							children: [/* @__PURE__ */ p("span", {
								className: "level bonus font-data-xlarge color-text-default",
								title: "Nível do personagem",
								children: d.level
							}), /* @__PURE__ */ m("div", {
								className: "proficiency-bonus flexrow",
								title: "Bônus de Proficiência",
								children: [
									/* @__PURE__ */ p("span", {
										className: "label font-label-medium color-text-gold",
										children: "BP"
									}),
									/* @__PURE__ */ p("span", {
										className: "modifier font-label-medium color-text-lightest",
										children: e.proficiencyBonus.sign
									}),
									/* @__PURE__ */ p("span", {
										className: "value font-data-medium color-text-default",
										children: e.proficiencyBonus.value
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ p("div", {
					className: "abilities-container",
					children: /* @__PURE__ */ m("div", {
						className: "abilities-container-inner",
						children: [
							/* @__PURE__ */ m("div", {
								className: "ac-container flexcol aux-config",
								children: [/* @__PURE__ */ m("div", {
									className: "shield pointer",
									role: "button",
									tabIndex: 0,
									title: "Classe de Armadura — clique para ver a conta",
									onClick: () => {
										v({
											title: "Classe de Armadura",
											stat: d.ac,
											signedTotal: !1
										});
									},
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), v({
											title: "Classe de Armadura",
											stat: d.ac,
											signedTotal: !1
										}));
									},
									children: [/* @__PURE__ */ p("span", {
										className: "ac-value color-text-default",
										children: d.ac.total
									}), /* @__PURE__ */ p("span", {
										className: "ac-label font-label-medium color-text-gold",
										children: "CA"
									})]
								}), /* @__PURE__ */ m("div", {
									className: "ability-labels flexcol",
									children: [
										/* @__PURE__ */ p("span", {
											className: "label font-label-medium color-text-gold",
											children: "Valor"
										}),
										/* @__PURE__ */ p("span", { className: "divider" }),
										/* @__PURE__ */ p("span", {
											className: "label font-label-medium color-text-gold",
											children: "Salv."
										})
									]
								})]
							}),
							e.abilities.map((e) => /* @__PURE__ */ m("div", {
								className: `ability aux-config ${e.key}${e.saveProficient ? " has-proficiency" : ""}`,
								"data-tidy-sheet-part": "ability-container",
								children: [
									/* @__PURE__ */ p("div", {
										className: `ability-bonus-container${e.saveProficient ? " proficient" : ""}`,
										"data-tidy-sheet-part": "ability-mod-container",
										children: /* @__PURE__ */ m("button", {
											type: "button",
											className: "button-borderless ability-roll-button",
											"data-tidy-sheet-part": "ability-roller",
											title: `Rolar teste de ${e.label} (clique direito para ver a conta)`,
											disabled: !h,
											onClick: () => {
												_.rollAbility(e.key);
											},
											onContextMenu: (t) => {
												t.preventDefault(), v({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [/* @__PURE__ */ p("span", {
												className: "ability-abbr color-text-gold",
												children: e.abbr
											}), /* @__PURE__ */ m("span", {
												className: "ability-label-container",
												children: [/* @__PURE__ */ p("span", {
													className: "modifier font-label-xlarge color-text-lightest",
													"data-tidy-sheet-part": "ability-mod",
													children: e.mod.sign
												}), /* @__PURE__ */ p("span", {
													className: "value bonus font-data-xlarge color-text-default",
													"data-tidy-sheet-part": "ability-value",
													children: e.mod.value
												})]
											})]
										})
									}),
									/* @__PURE__ */ m("div", {
										className: "ability-score-container",
										children: [/* @__PURE__ */ m("button", {
											type: "button",
											className: "ability-score unbutton",
											title: g ? `Editar atributos (${e.label}: ${e.score})` : `${e.label}: ${e.score} — clique para ver a conta`,
											"data-tidy-sheet-part": "ability-score",
											onClick: () => {
												g && h ? s() : v({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [/* @__PURE__ */ p("span", {
												className: "font-title-small color-text-default",
												children: e.score
											}), e.saveProficient && /* @__PURE__ */ p("span", { className: `ability-proficiency-indicator${g ? " config-button-visible" : ""}` })]
										}), h && /* @__PURE__ */ p("button", {
											type: "button",
											"aria-label": `Editar atributos (${e.label})`,
											title: "Abrir editor de atributos base",
											className: `button button-borderless button-icon-only button-config aux-config-target${g ? "" : " hidden"}`,
											onClick: s,
											children: /* @__PURE__ */ p("i", { className: "fas fa-cog" })
										})]
									}),
									/* @__PURE__ */ p("div", {
										className: "ability-save-container",
										children: /* @__PURE__ */ m("button", {
											type: "button",
											"aria-label": `Rolar salvaguarda de ${e.label}`,
											title: `Rolar salvaguarda de ${e.label} (clique direito para ver a conta)`,
											className: "button-borderless ability-save flexrow saving-throw",
											"data-tidy-sheet-part": "ability-save-roller",
											disabled: !h,
											onClick: () => {
												_.rollSave(e.key);
											},
											onContextMenu: (t) => {
												t.preventDefault(), v({
													title: `Salvaguarda de ${e.label}`,
													stat: e.saveStat,
													signedTotal: !0
												});
											},
											children: [
												/* @__PURE__ */ p("span", {
													className: "modifier font-label-medium color-text-lightest",
													children: e.save.sign
												}),
												/* @__PURE__ */ p("span", {
													className: "value save font-data-medium color-text-default",
													children: e.save.value
												}),
												/* @__PURE__ */ p("span", {
													className: "icon",
													children: /* @__PURE__ */ p("i", { className: "fas fa-shield-heart" })
												})
											]
										})
									})
								]
							}, e.key)),
							/* @__PURE__ */ m("div", {
								className: "ability initiative flexcol aux-config",
								children: [/* @__PURE__ */ p("div", {
									className: "initiative-score-container",
									title: "Iniciativa — clique para rolar, clique direito para ver a conta",
									children: /* @__PURE__ */ m("button", {
										type: "button",
										className: "ability-roll-button button-borderless",
										disabled: !h,
										onClick: () => {
											_.rollInitiative();
										},
										onContextMenu: (e) => {
											e.preventDefault(), v({
												title: "Iniciativa",
												stat: d.initiative,
												signedTotal: !0
											});
										},
										children: [/* @__PURE__ */ p("span", {
											className: "ability-abbr color-text-gold",
											children: "INI"
										}), /* @__PURE__ */ m("span", {
											className: "ability-label-container initiative-bonus",
											children: [/* @__PURE__ */ p("span", {
												className: "modifier color-text-lightest",
												children: e.initiative.sign
											}), /* @__PURE__ */ p("span", {
												className: "bonus color-text-default",
												children: e.initiative.value
											})]
										})]
									})
								}), /* @__PURE__ */ m("div", {
									className: "concentration flexcol aux-config",
									children: [/* @__PURE__ */ m("div", {
										className: "flexrow concentration-bonus",
										children: [
											e.isConcentrating ? /* @__PURE__ */ p("i", {
												className: "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse color-text-gold-emphasis",
												title: `Concentrando em ${c.concentration?.name ?? "magia"}`
											}) : /* @__PURE__ */ p("i", { className: "fas fa-head-side-brain color-text-gold" }),
											/* @__PURE__ */ p("span", {
												className: "modifier font-label-medium color-text-lightest",
												children: e.concentrationSave.sign
											}),
											/* @__PURE__ */ p("span", {
												className: "value font-data-medium color-text-default",
												children: e.concentrationSave.value
											})
										]
									}), /* @__PURE__ */ p("button", {
										type: "button",
										className: "unbutton concentration-roll-button",
										disabled: !h,
										title: "Rolar salvaguarda de Concentração (CON)",
										onClick: () => {
											_.rollConcentration();
										},
										children: /* @__PURE__ */ p("span", {
											className: "label font-label-medium color-text-gold",
											children: "Conc."
										})
									})]
								})]
							})
						]
					})
				})]
			}), /* @__PURE__ */ m("div", {
				className: "actor-vitals-container",
				children: [
					/* @__PURE__ */ m("div", {
						className: `actor-image ${e.portraitShape}${e.showDeathSaves ? " death-saves-open" : ""}${P ? " dead" : ""}${h && g ? " portrait-editable" : ""}`,
						style: { position: "relative" },
						role: h && g ? "button" : void 0,
						tabIndex: h && g ? 0 : void 0,
						"aria-label": h && g ? "Escolher retrato do personagem" : void 0,
						title: h && g ? "Clique para escolher retrato / token" : "Retrato do personagem",
						onClick: () => {
							h && g && _.choosePortrait();
						},
						onKeyDown: (e) => {
							h && g && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), _.choosePortrait());
						},
						children: [
							e.portraitSrc ? /* @__PURE__ */ p("img", {
								src: e.portraitSrc,
								alt: c.name,
								className: `${h && g ? "pointer" : ""}${P ? " dead" : ""}`
							}) : /* @__PURE__ */ p("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ p("i", { className: "fas fa-user-shield" })
							}),
							h && g && !e.showDeathSaves && /* @__PURE__ */ p("div", {
								className: "portrait-edit-overlay",
								"aria-hidden": "true",
								children: /* @__PURE__ */ p("i", { className: "fas fa-camera" })
							}),
							P && /* @__PURE__ */ p("div", { className: "dead-overlay" })
						]
					}),
					e.showDeathSaves && /* @__PURE__ */ m("div", {
						className: "death-saves-overlay",
						children: [
							/* @__PURE__ */ p("div", {
								className: "failures flexcol",
								"data-tidy-sheet-part": "death-save-failures",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = c.deathSaves.failures >= t + 1;
									return /* @__PURE__ */ p("button", {
										type: "button",
										"aria-label": "Falha na salvaguarda contra a morte",
										title: "Falha na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? c.deathSaves.failures - 1 : c.deathSaves.failures + 1;
											_.setDeathSaves(c.deathSaves.successes, e);
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-skull" })
									}, `fail-${t}`);
								})
							}),
							/* @__PURE__ */ p("button", {
								type: "button",
								"aria-label": "Rolar salvaguarda contra a morte",
								title: "Rolar salvaguarda contra a morte (clique direito para zerar, se mestre)",
								className: "death-save-roll-button button button-borderless button-icon-only",
								disabled: !h,
								onClick: () => {
									_.rollDeathSave();
								},
								onContextMenu: (t) => {
									t.preventDefault(), e.isGm && _.resetDeathSaves();
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-dice-d20" })
							}),
							/* @__PURE__ */ p("div", {
								className: "successes flexcol",
								"data-tidy-sheet-part": "death-save-successes",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = c.deathSaves.successes >= t + 1;
									return /* @__PURE__ */ p("button", {
										type: "button",
										"aria-label": "Sucesso na salvaguarda contra a morte",
										title: "Sucesso na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? c.deathSaves.successes - 1 : c.deathSaves.successes + 1;
											_.setDeathSaves(e, c.deathSaves.failures);
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-heart" })
									}, `succ-${t}`);
								})
							})
						]
					}),
					g && /* @__PURE__ */ m("div", {
						className: "portrait-shape-config",
						children: [/* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-borderless button-icon-only button-config",
							title: "Formato do retrato",
							"aria-label": "Formato do retrato",
							children: /* @__PURE__ */ p("i", { className: "fas fa-gear" })
						}), /* @__PURE__ */ m("div", {
							className: "portrait-shape-options",
							role: "group",
							children: [Mi.map(({ shape: t, label: n, icon: r }) => /* @__PURE__ */ p("button", {
								type: "button",
								className: `button button-borderless button-icon-only button-config${t === e.portraitShape ? " active" : ""}`,
								"aria-pressed": t === e.portraitShape,
								"aria-label": n,
								title: n,
								onClick: () => {
									e.setPortraitShape(t);
								},
								children: /* @__PURE__ */ p("i", { className: `fas ${r}` })
							}, t)), e.portraitSrc && /* @__PURE__ */ p("button", {
								type: "button",
								className: "button button-borderless button-icon-only button-config",
								"aria-label": "Remover retrato",
								title: "Remover retrato",
								onClick: () => {
									_.removePortrait();
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-trash" })
							})]
						})]
					}),
					/* @__PURE__ */ m("div", {
						className: "actor-vitals theme-dark",
						children: [/* @__PURE__ */ m("div", {
							className: "hp-row flexrow aux-config",
							children: [
								/* @__PURE__ */ p("div", {
									className: "meter progress hit-points",
									style: { "--bar-percentage": `${e.hp.pct}%` },
									children: C ? /* @__PURE__ */ p("input", {
										ref: D,
										type: "text",
										className: "hp-input uninput",
										"aria-label": "Alterar pontos de vida (aceita +N, -N ou valor)",
										value: T,
										onChange: (e) => {
											E(e.target.value);
										},
										onBlur: N,
										onKeyDown: (t) => {
											t.key === "Enter" ? (t.preventDefault(), N()) : t.key === "Escape" && (t.preventDefault(), E(String(e.hp.value)), w(!1));
										}
									}) : /* @__PURE__ */ m("button", {
										type: "button",
										className: "label pointer",
										disabled: !h,
										title: "Clique para alterar PV (ex.: -5, +10 ou valor exato). Clique direito para PV temporários.",
										onClick: ae,
										onContextMenu: (e) => {
											e.preventDefault(), h && M();
										},
										children: [
											/* @__PURE__ */ p("div", {
												className: "value",
												"aria-label": "PV atuais",
												children: e.hp.value
											}),
											/* @__PURE__ */ p("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ p("div", {
												className: "max",
												"aria-label": "PV máximos",
												children: e.hp.max
											})
										]
									})
								}),
								!g && (e.hp.temp > 0 ? /* @__PURE__ */ m("button", {
									type: "button",
									className: "temp-hp label pointer unbutton",
									title: "PV temporários — clique para editar",
									disabled: !h,
									onClick: M,
									children: [/* @__PURE__ */ p("span", {
										className: "modifier font-label-large color-text-lighter",
										children: "+"
									}), /* @__PURE__ */ p("span", {
										className: "value font-data-large color-text-default",
										children: e.hp.temp
									})]
								}) : h ? /* @__PURE__ */ p("button", {
									type: "button",
									"aria-label": "PV temporários",
									title: "Definir PV temporários",
									className: "button button-borderless button-icon-only temp-hp",
									onClick: M,
									children: /* @__PURE__ */ p("i", { className: "fas fa-hand-holding-heart" })
								}) : null),
								ee && /* @__PURE__ */ m("div", {
									className: "hp-overlay-bar flexrow",
									children: [
										/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: "Max"
										}),
										/* @__PURE__ */ p("input", {
											type: "text",
											className: "hp-temp-input uninput",
											"aria-label": "PV máximo temporário (stub)",
											title: "TODO: Temp Max ainda não suportado no protocolo",
											value: te,
											onChange: (e) => {
												ne(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), _.applyTempMaxStub(), O(!1)) : e.key === "Escape" && O(!1);
											}
										}),
										/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: "Temp"
										}),
										/* @__PURE__ */ p("input", {
											ref: re,
											type: "text",
											className: "hp-temp-input uninput",
											"aria-label": "PV temporários",
											value: k,
											onChange: (e) => {
												A(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), oe()) : e.key === "Escape" && O(!1);
											}
										}),
										/* @__PURE__ */ p("button", {
											type: "button",
											"aria-label": "Aplicar PV temporários",
											title: "Aplicar",
											className: "button-borderless button-icon-only",
											onClick: oe,
											children: /* @__PURE__ */ p("i", { className: "fas fa-check" })
										}),
										/* @__PURE__ */ p("button", {
											type: "button",
											"aria-label": "Fechar",
											className: "button-borderless button-icon-only",
											onClick: () => {
												O(!1);
											},
											children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
										})
									]
								})
							]
						}), /* @__PURE__ */ p("div", {
							className: "actor-vitals-row",
							children: ie ? /* @__PURE__ */ m("div", {
								className: "exhaustion-bar flexrow",
								children: [Array.from({ length: 7 }, (t, n) => /* @__PURE__ */ p("button", {
									type: "button",
									"aria-label": `Exaustão nível ${n}`,
									title: `Exaustão nível ${n}`,
									className: `button button-borderless button-icon-only button-config${n === e.exhaustion ? " active" : ""}`,
									onClick: () => {
										_.setExhaustion(n), j(!1);
									},
									children: n
								}, n)), /* @__PURE__ */ p("button", {
									type: "button",
									"aria-label": "Fechar barra de exaustão",
									className: "button button-borderless button-icon-only button-config",
									onClick: () => {
										j(!1);
									},
									children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
								})]
							}) : /* @__PURE__ */ m(f, { children: [
								/* @__PURE__ */ p("div", {
									className: "hd-row-container aux-config",
									children: /* @__PURE__ */ p("button", {
										type: "button",
										className: "unbutton hd-row aux-config-target",
										title: "Dados de Vida — clique para ver a conta de PV máximos",
										onClick: () => {
											v({
												title: "Pontos de Vida máximos",
												stat: d.hpMax,
												signedTotal: !1
											});
										},
										children: /* @__PURE__ */ p("div", {
											className: "meter progress hit-die view-only",
											style: { "--bar-percentage": `${e.hd.pct}%` },
											children: /* @__PURE__ */ m("span", {
												className: "label",
												children: [
													/* @__PURE__ */ p("div", {
														className: "value",
														children: e.hd.current
													}),
													/* @__PURE__ */ p("div", {
														className: "separator color-text-gold",
														children: "/"
													}),
													/* @__PURE__ */ p("div", {
														className: "max",
														children: e.hd.max
													}),
													/* @__PURE__ */ p("div", {
														className: "hd-label",
														children: "DV"
													})
												]
											})
										})
									})
								}),
								e.api.config.showExhaustionBar && (h || e.exhaustion > 0) && /* @__PURE__ */ p("div", {
									className: `exhaustion${e.exhaustion > 0 ? " exhausted" : ""}`,
									children: /* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										"aria-label": "Exaustão",
										title: `Exaustão: nível ${e.exhaustion}`,
										disabled: !h,
										onClick: () => {
											j(!0);
										},
										children: [/* @__PURE__ */ p("i", { className: "fas fa-heart-pulse" }), /* @__PURE__ */ p("span", {
											className: "value",
											children: e.exhaustion
										})]
									})
								}),
								e.api.config.showDeathSavesToggle && (h || g) && /* @__PURE__ */ p("div", {
									className: `death-saves aux-config${e.showDeathSaves ? " dying" : ""}`,
									children: /* @__PURE__ */ p("button", {
										type: "button",
										className: `button button-borderless button-icon-only button-death-saves${P ? " dead" : ""}`,
										"aria-label": e.showDeathSaves ? "Ocultar salvaguardas contra a morte" : "Mostrar salvaguardas contra a morte",
										title: "Alternar salvaguardas contra a morte no retrato",
										onClick: () => {
											e.setShowDeathSaves(!e.showDeathSaves);
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-skull" })
									})
								})
							] })
						})]
					})
				]
			})]
		}), /* @__PURE__ */ m("div", {
			className: "tabs-row",
			children: [/* @__PURE__ */ p("button", {
				type: "button",
				className: "sidebar-toggle button button-borderless",
				title: i ? "Recolher barra lateral" : "Expandir barra lateral",
				"aria-label": i ? "Recolher barra lateral" : "Expandir barra lateral",
				onClick: o,
				children: i ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("i", { className: "fa-solid fa-caret-left" }), /* @__PURE__ */ p("i", { className: "fa-solid fa-sidebar-flip" })] }) : /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("i", { className: "fa-solid fa-sidebar" }), /* @__PURE__ */ p("i", { className: "fa-solid fa-caret-right" })] })
			}), /* @__PURE__ */ m("nav", {
				className: "tidy-tabs actor-tabs",
				role: "tablist",
				"aria-label": "Seções da ficha",
				children: [ji.map((e) => {
					let r = t === e.id;
					return /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": r,
						className: `tab-option item${r ? " active" : ""}`,
						"data-tab": e.id,
						onClick: () => {
							n(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id);
				}), r.map((e) => {
					let r = t === e.id;
					return /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": r,
						className: `tab-option item${r ? " active" : ""}`,
						"data-tab": e.id,
						onClick: () => {
							n(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id);
				})]
			})]
		})]
	});
}
// src/projeto-rpg/context-menu/FloatingContextMenu.tsx
var Pi = t(null), Fi;
function Ii({ children: e }) {
	let { useContextMenu: t } = pe(), n = l(null), [i, o] = u(null), [c, d] = u({
		left: 0,
		top: 0
	}), f = l(null), g = r(() => {
		Fi === g && (Fi = void 0), o(null);
	}, []), _ = r((e, r, i = "theme-dark") => {
		if (!t) return;
		let a = r.filter((e) => e.visible !== !1);
		a.length !== 0 && (Fi && Fi !== g && Fi(), Fi = g, n.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, e.preventDefault(), e.stopPropagation(), d({
			left: e.clientX,
			top: e.clientY
		}), o({
			x: e.clientX,
			y: e.clientY,
			items: a,
			theme: i
		}));
	}, [t, g]);
	s(() => {
		if (!i || !f.current) return;
		let e = f.current.getBoundingClientRect(), t = Math.max(8, window.innerWidth - e.width - 8), n = Math.max(8, window.innerHeight - e.height - 8);
		d({
			left: Math.min(i.x, t),
			top: Math.min(i.y, n)
		});
	}, [i]), a(() => (t || g(), () => {
		Fi === g && (Fi = void 0);
	}), [t, g]), a(() => {
		if (!i) return;
		let e = (e) => {
			f.current && !f.current.contains(e.target) && g();
		}, t = (e) => {
			if (Fi === g) {
				if (e.key === "Escape") e.preventDefault(), e.stopImmediatePropagation(), g(), n.current?.focus();
				else if ([
					"ArrowDown",
					"ArrowUp",
					"Home",
					"End"
				].includes(e.key)) {
					let t = Array.from(f.current?.querySelectorAll("button[role=\"menuitem\"]:not(:disabled)") ?? []);
					if (!t.length) return;
					e.preventDefault(), e.stopImmediatePropagation();
					let n = t.findIndex((e) => e === document.activeElement);
					t[e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : n === -1 ? e.key === "ArrowDown" ? 0 : t.length - 1 : (n + (e.key === "ArrowDown" ? 1 : -1) + t.length) % t.length]?.focus();
				}
			}
		};
		return window.addEventListener("pointerdown", e, !0), f.current?.querySelector("button[role=\"menuitem\"]:not(:disabled)")?.focus(), window.addEventListener("keydown", t, !0), window.addEventListener("scroll", g, !0), () => {
			window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", t, !0), window.removeEventListener("scroll", g, !0);
		};
	}, [i, g]);
	let v = [];
	if (i) for (let e of i.items) {
		let t = v[v.length - 1];
		t && t.name === e.group ? t.items.push(e) : v.push({
			name: e.group,
			items: [e]
		});
	}
	return /* @__PURE__ */ m(Pi.Provider, {
		value: {
			openMenu: _,
			closeMenu: g
		},
		children: [e, i && typeof document < "u" && h(/* @__PURE__ */ p("div", {
			ref: f,
			className: `tidy5e-sheet floating-context-menu themed ${i.theme}`,
			role: "menu",
			style: {
				position: "fixed",
				left: `${c.left}px`,
				top: `${c.top}px`,
				zIndex: 9999,
				minWidth: "12rem",
				padding: "0.3rem 0",
				borderRadius: "6px",
				background: i.theme === "theme-dark" ? "#1c1e24" : "#f5f1e8",
				border: "1px solid var(--t5e-color-gold, #9f9275)",
				boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)"
			},
			children: /* @__PURE__ */ p("ul", {
				className: "unlist context-items",
				children: v.map((e, t) => /* @__PURE__ */ m("li", {
					role: "none",
					children: [t > 0 && /* @__PURE__ */ p("hr", { style: {
						border: "none",
						borderTop: "1px solid rgba(159, 146, 117, 0.28)",
						margin: "0.25rem 0.5rem"
					} }), /* @__PURE__ */ p("ul", {
						className: "unlist",
						children: e.items.map((e) => /* @__PURE__ */ p("li", {
							role: "none",
							children: /* @__PURE__ */ m("button", {
								type: "button",
								role: "menuitem",
								disabled: e.disabled,
								className: `unbutton context-item flexrow${e.danger ? " danger" : ""}`,
								style: {
									width: "100%",
									padding: "0.35rem 0.75rem",
									gap: "0.5rem",
									textAlign: "left",
									color: e.danger ? "#ff8a8a" : e.disabled ? "var(--t5e-color-text-disabled, #7a7a7a)" : "inherit"
								},
								onClick: () => {
									g(), n.current?.focus(), e.disabled || e.onSelect();
								},
								children: [e.icon && /* @__PURE__ */ p("i", {
									className: e.icon,
									style: {
										width: "1rem",
										textAlign: "center",
										opacity: .85
									}
								}), /* @__PURE__ */ p("span", {
									className: "font-label-medium flex1",
									children: e.label
								})]
							})
						}, e.id))
					})]
				}, `${e.name ?? "default"}-${t}`))
			})
		}), document.body)]
	});
}
function Li() {
	return i(Pi) || {
		openMenu: () => {},
		closeMenu: () => {}
	};
}
function Ri({ children: e }) {
	return i(Pi) ? /* @__PURE__ */ p(f, { children: e }) : /* @__PURE__ */ p(Ii, { children: e });
}
// src/projeto-rpg/context-menu/builders.ts
function zi(e) {
	let t = [];
	return e.onUse && t.push({
		id: "use",
		label: "Usar / Ativar",
		icon: "fas fa-dice-d20",
		group: "action",
		onSelect: e.onUse
	}), e.onInspect && t.push({
		id: "inspect",
		label: "Ver Detalhes",
		icon: "fas fa-circle-info",
		group: "action",
		onSelect: e.onInspect
	}), e.canEdit && e.onToggleEquip && t.push({
		id: "equip",
		label: e.equipped ? "Desequipar" : "Equipar",
		icon: "fas fa-shield-halved",
		group: "state",
		onSelect: e.onToggleEquip
	}), e.canEdit && e.requiresAttunement && e.onToggleAttune && t.push({
		id: "attune",
		label: e.attuned ? "Encerrar Sintonia" : "Sintonizar",
		icon: "fas fa-sun",
		group: "state",
		onSelect: e.onToggleAttune
	}), e.onToggleFavorite && t.push({
		id: "favorite",
		label: e.isFavorite ? "Remover dos Favoritos" : "Fixar nos Favoritos",
		icon: e.isFavorite ? "fas fa-star" : "far fa-star",
		group: "organize",
		onSelect: e.onToggleFavorite
	}), e.onTogglePin && t.push({
		id: "pin",
		label: e.isPinned ? "Desafixar da Ficha" : "Fixar na Ficha",
		icon: "fas fa-thumbtack",
		group: "organize",
		onSelect: e.onTogglePin
	}), e.canEdit && e.onChooseSection && t.push({
		id: "section",
		label: "Escolher Seção…",
		icon: "fas fa-folder-open",
		group: "organize",
		onSelect: e.onChooseSection
	}), e.canEdit && e.onDelete && t.push({
		id: "delete",
		label: "Remover",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
function Bi(e) {
	let t = [];
	return e.onInspect && t.push({
		id: "inspect",
		label: "Ver Efeito",
		icon: "fas fa-eye",
		group: "action",
		onSelect: e.onInspect
	}), e.canEdit && e.onToggle && t.push({
		id: "toggle",
		label: e.disabled ? "Ativar Efeito" : "Desativar Efeito",
		icon: e.disabled ? "fas fa-toggle-on" : "fas fa-toggle-off",
		group: "state",
		onSelect: e.onToggle
	}), e.canEdit && e.onDelete && t.push({
		id: "delete",
		label: "Remover Efeito",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
function Vi(e) {
	let t = [];
	return e.onUse && t.push({
		id: "use",
		label: "Executar Atividade",
		icon: "fas fa-bolt",
		group: "action",
		onSelect: e.onUse
	}), e.canEdit && e.onEdit && t.push({
		id: "edit",
		label: "Editar Atividade",
		icon: "fas fa-pen",
		group: "action",
		onSelect: e.onEdit
	}), e.canEdit && e.onDelete && t.push({
		id: "delete",
		label: "Remover Atividade",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
function Hi(e) {
	let t = [{
		id: "roll-normal",
		label: `Rolar ${e.label}`,
		icon: "fas fa-dice-d20",
		group: "roll",
		disabled: !e.canRoll,
		onSelect: e.onRollNormal
	}];
	return e.onRollAdvantage && t.push({
		id: "roll-adv",
		label: "Rolar com Vantagem",
		icon: "fas fa-angles-up",
		group: "roll",
		disabled: !e.canRoll,
		onSelect: e.onRollAdvantage
	}), e.onRollDisadvantage && t.push({
		id: "roll-dis",
		label: "Rolar com Desvantagem",
		icon: "fas fa-angles-down",
		group: "roll",
		disabled: !e.canRoll,
		onSelect: e.onRollDisadvantage
	}), e.onInspect && t.push({
		id: "inspect",
		label: "Ver Conta / Modificadores",
		icon: "fas fa-calculator",
		group: "info",
		onSelect: e.onInspect
	}), t;
}
function Ui(e) {
	let t = [];
	return e.onUse && t.push({
		id: "use",
		label: "Usar",
		icon: "fas fa-dice-d20",
		group: "action",
		onSelect: e.onUse
	}), t.push({
		id: "unfav",
		label: "Remover dos Favoritos",
		icon: "far fa-star",
		group: "danger",
		danger: !0,
		onSelect: e.onRemoveFavorite
	}), t;
}
function Wi(e) {
	let t = [{
		id: "collapse",
		label: e.collapsed ? "Expandir Seção" : "Recolher Seção",
		icon: e.collapsed ? "fas fa-chevron-down" : "fas fa-chevron-right",
		group: "view",
		onSelect: e.onToggleCollapse
	}];
	return e.canEdit && e.onMoveUp && t.push({
		id: "up",
		label: "Mover para Cima",
		icon: "fas fa-arrow-up",
		group: "sort",
		onSelect: e.onMoveUp
	}), e.canEdit && e.onMoveDown && t.push({
		id: "down",
		label: "Mover para Baixo",
		icon: "fas fa-arrow-down",
		group: "sort",
		onSelect: e.onMoveDown
	}), e.canEdit && e.onResetSort && t.push({
		id: "reset",
		label: "Restaurar Ordem Padrão",
		icon: "fas fa-rotate-left",
		group: "sort",
		onSelect: e.onResetSort
	}), t;
}
function Gi(e) {
	let t = [{
		id: "open",
		label: "Abrir Anotação",
		icon: "fas fa-book-open",
		group: "action",
		onSelect: e.onOpen
	}];
	return e.canEdit && e.onEdit && t.push({
		id: "edit",
		label: "Editar",
		icon: "fas fa-pen",
		group: "action",
		onSelect: e.onEdit
	}), e.canEdit && e.onDelete && t.push({
		id: "delete",
		label: "Excluir",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
function Ki(e) {
	let t = [];
	return e.canEdit && e.onIssueOrder && t.push({
		id: "order",
		label: "Emitir Ordem",
		icon: "fas fa-scroll",
		group: "action",
		onSelect: e.onIssueOrder
	}), e.canEdit && e.onToggleDisabled && t.push({
		id: "toggle",
		label: e.disabled ? "Reativar Instalação" : "Desativar Instalação",
		icon: "fas fa-power-off",
		group: "state",
		onSelect: e.onToggleDisabled
	}), e.canEdit && e.onDelete && t.push({
		id: "delete",
		label: "Remover Instalação",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
function qi(e) {
	let t = [];
	return e.onOpenSheet && t.push({
		id: "open",
		label: "Abrir Ficha",
		icon: "fas fa-address-card",
		group: "action",
		onSelect: e.onOpenSheet
	}), e.canEdit && e.onRemoveMember && t.push({
		id: "remove",
		label: "Remover do Grupo",
		icon: "fas fa-user-minus",
		group: "danger",
		danger: !0,
		onSelect: e.onRemoveMember
	}), t;
}
function Ji(e) {
	let t = [];
	return e.onOpenSheet && t.push({
		id: "open",
		label: "Abrir Bloco",
		icon: "fas fa-skull",
		group: "action",
		onSelect: e.onOpenSheet
	}), e.canEdit && e.onRollInitiative && t.push({
		id: "init",
		label: "Rolar Iniciativa",
		icon: "fas fa-dice-d20",
		group: "action",
		onSelect: e.onRollInitiative
	}), e.canEdit && e.onRemoveMember && t.push({
		id: "remove",
		label: "Remover do Encontro",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onRemoveMember
	}), t;
}
function Yi(e) {
	let t = [];
	return e.canEdit && e.onSwitchRole && t.push({
		id: "switch-role",
		label: e.role === "crew" ? "Mover para Passageiros" : "Designar como Tripulação",
		icon: "fas fa-right-left",
		group: "action",
		onSelect: e.onSwitchRole
	}), e.canEdit && e.onRemove && t.push({
		id: "remove",
		label: "Remover do Veículo",
		icon: "fas fa-user-minus",
		group: "danger",
		danger: !0,
		onSelect: e.onRemove
	}), t;
}
function Xi(e) {
	let t = [{
		id: "edit",
		label: "Editar Tema",
		icon: "fas fa-palette",
		group: "action",
		onSelect: e.onEdit
	}, {
		id: "export",
		label: "Exportar (.tidy5e-theme)",
		icon: "fas fa-file-export",
		group: "action",
		onSelect: e.onExport
	}];
	return !e.isWorldDefault && e.onSetDefault && t.push({
		id: "default",
		label: "Definir como Padrão da Mesa",
		icon: "fas fa-star",
		group: "state",
		onSelect: e.onSetDefault
	}), e.onDuplicate && t.push({
		id: "duplicate",
		label: "Duplicar",
		icon: "fas fa-copy",
		group: "state",
		onSelect: e.onDuplicate
	}), e.onDelete && t.push({
		id: "delete",
		label: "Excluir Tema",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
// src/projeto-rpg/TidySidebar.tsx
function Zi(e) {
	switch (e) {
		case "expertise": return {
			icon: "fas fa-angles-up",
			label: "Especialização",
			cls: "expert"
		};
		case "proficient": return {
			icon: "fas fa-circle",
			label: "Proficiente",
			cls: "proficient"
		};
		case "half": return {
			icon: "fas fa-circle-half-stroke",
			label: "Meia proficiência",
			cls: "half"
		};
		default: return {
			icon: "far fa-circle",
			label: "Sem proficiência",
			cls: "none"
		};
	}
}
function Qi({ icon: e, label: t, items: n }) {
	return n.length === 0 ? null : /* @__PURE__ */ m("div", {
		className: "list-entry",
		children: [/* @__PURE__ */ p("div", {
			className: "list-label flexrow",
			children: /* @__PURE__ */ m("h4", {
				className: "font-weight-label",
				children: [
					/* @__PURE__ */ p("i", { className: e }),
					" ",
					t
				]
			})
		}), /* @__PURE__ */ p("div", {
			className: "list-content",
			children: /* @__PURE__ */ p("div", {
				className: "list-values",
				children: /* @__PURE__ */ p("ul", {
					className: "pills",
					children: n.map((e) => /* @__PURE__ */ p("li", {
						className: "pill pill-medium trait-pill",
						children: /* @__PURE__ */ p("span", {
							className: "label font-label-medium",
							children: e
						})
					}, e))
				})
			})
		})]
	});
}
function $i({ ctx: e, expanded: t }) {
	let [n, r] = u("skills"), [i, a] = u(!1), { openMenu: o } = Li(), { sheet: s, sheetView: c, canEdit: l, actions: d, setDetail: h, theme: g } = e, { names: _ } = c, v = i ? e.skills.filter((e) => e.proficiency !== "none") : e.skills, y = ki(s.vision), { defenses: b, proficiencies: x } = s, S = s.attacks.filter((t) => e.favorites.has(`attack:${t.instanceId}`)), C = s.inventory.filter((t) => e.favorites.has(`item:${t.instanceId}`)), w = s.features.filter((t) => e.favorites.has(`feature:${t.source.id}:${t.feature.id}`));
	return /* @__PURE__ */ m("div", {
		className: `sidebar flexcol${t ? " expanded" : ""}`,
		"data-tidy-sheet-part": "sidebar-container",
		children: [/* @__PURE__ */ p("div", {
			className: "sidebar-header",
			"data-tidy-sheet-part": "sidebar-header",
			children: /* @__PURE__ */ p("div", {
				className: "flexrow",
				children: /* @__PURE__ */ m("div", {
					className: "sidebar-tab-strip button-group wrap flexrow flex1",
					role: "tablist",
					"aria-label": "Barra lateral",
					children: [
						/* @__PURE__ */ p("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "skills",
							className: `button button-secondary button-toggle${n === "skills" ? " active" : ""}`,
							onClick: () => {
								r("skills");
							},
							children: "Perícias"
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "traits",
							className: `button button-secondary button-toggle${n === "traits" ? " active" : ""}`,
							onClick: () => {
								r("traits");
							},
							children: "Traços"
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "skills-and-traits",
							className: `button button-secondary button-toggle${n === "skills-and-traits" ? " active" : ""}`,
							title: "Perícias & Traços combinados",
							onClick: () => {
								r("skills-and-traits");
							},
							children: "Tudo"
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "favorites",
							className: `button button-secondary button-toggle${n === "favorites" ? " active" : ""}`,
							onClick: () => {
								r("favorites");
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-star" })
						})
					]
				})
			})
		}), /* @__PURE__ */ m("div", {
			className: "sidebar-tab-contents flexcol",
			style: {
				overflowY: "auto",
				flex: "1 1 0%"
			},
			children: [
				(n === "skills" || n === "skills-and-traits") && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("div", {
					className: "skills card",
					children: [/* @__PURE__ */ m("div", {
						className: "card-header flexrow",
						children: [/* @__PURE__ */ m("button", {
							type: "button",
							className: "unbutton flexrow flex1",
							style: {
								gap: "0.35rem",
								alignItems: "center"
							},
							title: i ? "Mostrar todas as perícias" : "Mostrar só perícias proficientes",
							onClick: () => {
								a((e) => !e);
							},
							children: [/* @__PURE__ */ m("h3", { children: [/* @__PURE__ */ p("i", { className: "fas fa-briefcase" }), " Perícias"] }), /* @__PURE__ */ p("i", { className: `fas fa-chevron-${i ? "right" : "down"} font-default-small color-text-lighter` })]
						}), /* @__PURE__ */ p("span", {
							className: "legend font-label-small color-text-lighter",
							children: "Mod / Pass."
						})]
					}), /* @__PURE__ */ p("ul", {
						className: "skill-list unlist use-ability-list",
						"data-tidy-sheet-part": "skills-list",
						children: v.map((e) => {
							let t = Zi(e.proficiency);
							return /* @__PURE__ */ m("li", {
								className: "skill-list-item aux-config",
								"data-key": e.key,
								children: [
									/* @__PURE__ */ p("span", {
										className: `proficiency-icon ${t.cls}`,
										title: t.label,
										style: {
											width: "1rem",
											textAlign: "center",
											fontSize: "0.7rem",
											color: e.proficiency === "none" ? "var(--t5e-color-text-lightest)" : "var(--t5e-color-gold)"
										},
										children: /* @__PURE__ */ p("i", { className: t.icon })
									}),
									/* @__PURE__ */ p("span", {
										className: "skill-ability font-label-medium color-text-gold-emphasis",
										children: e.abilityAbbr
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-borderless use-ability-roll-button",
										disabled: !l,
										"aria-label": `Rolar ${e.label}`,
										title: `Rolar ${e.label} (clique direito para ver a conta)`,
										onClick: () => {
											d.rollSkill(e.key);
										},
										onContextMenu: (t) => {
											o(t, Hi({
												label: e.label,
												canRoll: l,
												onRollNormal: () => {
													d.rollSkill(e.key);
												},
												onInspect: () => {
													h({
														title: e.label,
														stat: e.stat,
														signedTotal: !0
													});
												}
											}), g);
										},
										children: e.label
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "modifier unbutton",
										title: "Ver a conta",
										onClick: () => {
											h({
												title: e.label,
												stat: e.stat,
												signedTotal: !0
											});
										},
										children: [/* @__PURE__ */ p("span", {
											className: "color-text-lightest font-label-medium",
											children: e.modifier.sign
										}), /* @__PURE__ */ p("span", {
											className: "font-data-medium",
											children: e.modifier.value
										})]
									}),
									/* @__PURE__ */ p("span", {
										className: "passive color-text-lighter",
										title: `Passiva: ${e.passive}`,
										children: e.passive
									})
								]
							}, e.key);
						})
					})]
				}), x.tools.length > 0 && /* @__PURE__ */ m("div", {
					className: "tools card",
					style: { marginTop: "0.5rem" },
					children: [/* @__PURE__ */ p("div", {
						className: "card-header flexrow",
						children: /* @__PURE__ */ m("h3", { children: [/* @__PURE__ */ p("i", { className: "fas fa-hammer" }), " Ferramentas"] })
					}), /* @__PURE__ */ p("ul", {
						className: "unlist use-ability-list",
						children: x.tools.map((e) => /* @__PURE__ */ m("li", {
							className: "skill-list-item",
							children: [/* @__PURE__ */ p("span", {
								style: {
									width: "1rem",
									textAlign: "center",
									fontSize: "0.7rem",
									color: "var(--t5e-color-gold)"
								},
								title: e.level === "expertise" ? "Especialização" : "Proficiente",
								children: /* @__PURE__ */ p("i", { className: e.level === "expertise" ? "fas fa-angles-up" : "fas fa-circle" })
							}), /* @__PURE__ */ p("span", {
								className: "flex1 font-default-medium",
								children: $(e.id, _)
							})]
						}, e.id))
					})]
				})] }),
				(n === "traits" || n === "skills-and-traits") && /* @__PURE__ */ m("div", {
					className: "list traits",
					children: [
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-eye",
							label: "Visão",
							items: y
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-binoculars",
							label: "Sentidos",
							items: s.senses.map((e) => `${Ti(e.sense)} ${e.range} ft`)
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-shield-halved",
							label: "Resistências",
							items: b.resistances.map((e) => Ci(e.damageType))
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-shield",
							label: "Imunidades",
							items: [...b.damageImmunities.map((e) => Ci(e.damageType)), ...b.conditionImmunities.map((e) => wi(e.condition))]
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-heart-crack",
							label: "Vulnerabilidades",
							items: b.vulnerabilities.map((e) => Ci(e.damageType))
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-vest",
							label: "Armaduras",
							items: x.armor.map((e) => $(e, _))
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-gavel",
							label: "Armas",
							items: x.weapons.map((e) => $(e, _))
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-award",
							label: "Maestrias",
							items: s.weaponMasteries.map((e) => $(e, _))
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-comments",
							label: "Idiomas",
							items: x.languages.map((e) => $(e, _))
						}),
						/* @__PURE__ */ p(Qi, {
							icon: "fas fa-star",
							label: "Talentos",
							items: s.feats.map((e) => e.source.name)
						})
					]
				}),
				n === "favorites" && /* @__PURE__ */ p("div", {
					className: "list favorites",
					style: { padding: "0.25rem 0.5rem" },
					children: S.length === 0 && C.length === 0 && w.length === 0 ? /* @__PURE__ */ p("p", {
						className: "color-text-lighter font-default-small",
						style: { padding: "0.5rem" },
						children: "Clique na estrela em ataques, itens ou características para fixá-los aqui."
					}) : /* @__PURE__ */ m("ul", {
						className: "unlist",
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "0.35rem"
						},
						children: [
							S.map((t) => /* @__PURE__ */ p("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-secondary flex1",
									style: { justifyContent: "space-between" },
									disabled: !e.roller,
									onClick: () => {
										e.roller?.attack(t);
									},
									onContextMenu: (n) => {
										o(n, Ui({
											onUse: e.roller ? () => e.roller?.attack(t) : void 0,
											onRemoveFavorite: () => {
												e.toggleFavorite(`attack:${t.instanceId}`);
											}
										}), g);
									},
									children: [/* @__PURE__ */ m("span", { children: [
										/* @__PURE__ */ p("i", { className: "fas fa-sword" }),
										" ",
										t.name
									] }), /* @__PURE__ */ p("strong", { children: Si(t.attack.total) })]
								})
							}, `fav-atk-${t.instanceId}`)),
							C.map((e) => /* @__PURE__ */ p("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ m("span", {
									className: "pill pill-medium flex1",
									children: [
										/* @__PURE__ */ p("i", { className: "fas fa-box-open" }),
										" ",
										e.name,
										" ×",
										e.quantity
									]
								})
							}, `fav-item-${e.instanceId}`)),
							w.map((e, t) => /* @__PURE__ */ p("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-secondary flex1",
									style: { justifyContent: "flex-start" },
									onClick: () => {
										h({
											title: e.feature.name,
											text: e.feature.description
										});
									},
									children: [
										/* @__PURE__ */ p("i", { className: "fas fa-star" }),
										" ",
										e.feature.name
									]
								})
							}, `fav-feat-${e.source.id}-${e.feature.id}-${t}`))
						]
					})
				})
			]
		})]
	});
}
// src/projeto-rpg/adapter.ts
function ea(e) {
	return {
		sign: e < 0 ? "-" : "+",
		value: String(Math.abs(e))
	};
}
var ta = {
	appearance: "",
	biography: "",
	trait: "",
	ideal: "",
	bond: "",
	flaw: "",
	alignment: "",
	gender: "",
	age: "",
	height: "",
	weight: "",
	eyes: "",
	skin: "",
	hair: "",
	faith: ""
};
function na(e, t) {
	let n = e.state.characters[t];
	if (n?.portrait) return `vtt-asset://${n.portrait}`;
	for (let n of Object.values(e.state.tokens)) if (n.characterId === t && n.image) return `vtt-asset://${n.image}`;
	return null;
}
function ra(e) {
	return ui.map((t) => {
		let n = e.abilities[t], r = e.saves[t];
		return {
			key: t,
			abbr: mi[t].short.toUpperCase(),
			label: mi[t].long,
			score: n.total,
			mod: ea(n.modifier),
			save: ea(r.total),
			saveProficient: r.proficient,
			stat: n,
			saveStat: r
		};
	});
}
function ia(e) {
	return [...di].sort((e, t) => hi[e].localeCompare(hi[t], "pt-BR")).map((t) => {
		let n = e.skills[t];
		return {
			key: t,
			label: hi[t],
			ability: n.ability,
			abilityAbbr: mi[n.ability].short.toUpperCase(),
			proficiency: n.proficiency,
			modifier: ea(n.total),
			passive: n.passive.total,
			stat: n
		};
	});
}
function aa(e) {
	let t = [{
		key: "walk",
		label: "Deslocamento",
		value: e.speed.walk.total,
		units: "ft",
		stat: e.speed.walk
	}];
	for (let [n, r] of [
		["fly", "Voo"],
		["swim", "Natação"],
		["climb", "Escalada"],
		["burrow", "Escavação"]
	]) e.speed[n].total > 0 && t.push({
		key: n,
		label: r,
		value: e.speed[n].total,
		units: "ft",
		stat: e.speed[n]
	});
	return t;
}
function oa(e) {
	return e.senses.map((e) => ({
		key: e.sense,
		label: Ti(e.sense),
		value: e.range,
		units: "ft"
	}));
}
function sa(e, t) {
	return e.classes.map((n) => {
		let r = e.spellcasting.classes.find((e) => e.classId === n.classId);
		return {
			classId: n.classId,
			name: $(n.classId, t),
			...n.subclassId ? { subclassName: $(n.subclassId, t) } : {},
			levels: n.level,
			...r ? { spellcasting: {
				ability: mi[r.ability].short.toUpperCase(),
				dc: r.saveDc.total
			} } : {}
		};
	});
}
function ca(e, t) {
	let n = Oi(e.hitDice, t.hitDiceSpent), r = n.reduce((e, t) => e + t.available, 0), i = n.reduce((e, t) => e + t.count, 0);
	return {
		current: r,
		max: i,
		pct: i > 0 ? Math.round(r / i * 100) : 0
	};
}
function la(e, t) {
	let n = e.hpMax.total, r = Di(n, t.hp), i = n > 0 ? Math.max(0, Math.min(100, Math.round(r / n * 100))) : 0;
	return {
		value: r,
		max: n,
		temp: t.hp.temp,
		pct: i
	};
}
function ua(e, t) {
	return {
		speciesName: t.speciesId ? $(t.speciesId, e.names) : null,
		backgroundName: t.backgroundId ? $(t.backgroundId, e.names) : null,
		sizeLabel: t.size ? Ei(t.size) : null
	};
}
function da(e, t, n) {
	let r = (e) => {
		e.then((e) => {
			e && n(e);
		}, (e) => n(e instanceof Error ? e.message : String(e)));
	};
	return {
		roll: (n) => {
			r(t.dispatch({
				kind: "roll.d20",
				data: {
					characterId: e,
					target: n,
					visibility: "public"
				}
			}));
		},
		attack: (n) => {
			r(t.rollAttack(e, n.instanceId));
		},
		damage: (n, i) => {
			r(t.rollDamage(e, n, i));
		}
	};
}
function fa(e, t) {
	let n = e.trim();
	if (!/^[+-]?\d+$/.test(n)) return null;
	if (n.startsWith("+") || n.startsWith("-")) {
		let e = Number(n);
		return Number.isSafeInteger(e) ? { delta: e } : null;
	}
	let r = Number(n);
	return !Number.isSafeInteger(r) || r < 0 ? null : Number.isSafeInteger(r - t) ? { delta: r - t } : null;
}
function pa(e) {
	let { character: t, sheet: n, adapter: r, roller: i, onError: a } = e, o = t.id, s = async (e) => {
		let t;
		try {
			t = await e;
		} catch (e) {
			t = e instanceof Error ? e.message : String(e);
		}
		return a(t), t;
	};
	return {
		rename: async (e) => {
			let n = e.trim();
			return n === "" || n === t.name ? null : s(r.renameCharacter(o, n));
		},
		choosePortrait: async () => {
			let e = await r.importAsset();
			return e.ok ? e.asset ? s(r.setCharacterPortrait(o, e.asset.sha256)) : null : (a(e.error), e.error);
		},
		removePortrait: async () => s(r.setCharacterPortrait(o, null)),
		remove: async () => s(r.removeCharacter(o)),
		applyHpValue: async (e) => {
			let i = fa(e, Di(n.hpMax.total, t.hp));
			if (e.trim() === "") return null;
			if (!i) {
				let e = "Informe um número inteiro válido de pontos de vida.";
				return a(e), e;
			}
			return i.delta === 0 ? null : i.delta < 0 ? s(r.changeHitPoints(o, "damage", Math.abs(i.delta))) : s(r.changeHitPoints(o, "healing", i.delta));
		},
		applyTempHp: async (e) => {
			let n = e.trim();
			if (n === "") return null;
			let i = /^[+-]?\d+$/.test(n) ? Number(n) : NaN, c = /^[+-]/.test(n) ? Math.max(0, t.hp.temp + i) : i;
			if (!Number.isSafeInteger(i) || !Number.isSafeInteger(c) || c < 0) {
				let e = "Informe um número inteiro válido de pontos de vida temporários.";
				return a(e), e;
			}
			return s(r.changeHitPoints(o, "temp", c));
		},
		applyTempMaxStub: () => s(r.setTempMaxHpStub(o, 0)),
		setExhaustion: async (e) => {
			let t = Math.max(0, Math.min(6, Math.round(e)));
			return s(r.setExhaustion(o, t));
		},
		setHeroicInspiration: async (e) => s(r.setHeroicInspiration(o, e)),
		toggleCondition: async (e, t) => xi(e) ? s(r.toggleCondition(o, e, t)) : null,
		setDeathSaves: async (e, t) => {
			let n = Math.max(0, Math.min(3, e)), i = Math.max(0, Math.min(3, t));
			return s(r.setDeathSaves(o, {
				successes: n,
				failures: i,
				stable: n >= 3,
				dead: i >= 3
			}));
		},
		resetDeathSaves: async () => s(r.setDeathSaves(o, {
			successes: 0,
			failures: 0,
			stable: !1,
			dead: !1
		})),
		rollDeathSave: () => {
			i ? i.roll({ kind: "death_save" }) : s(r.rollDeathSave(o));
		},
		startRest: async (e) => s(r.startRest(o, e)),
		toggleEquip: async (e, t) => s(r.updateInventoryItem(o, e, { equipped: t })),
		toggleAttune: async (e, t) => s(r.updateInventoryItem(o, e, { attuned: t })),
		setQuantity: async (e, t) => s(r.updateInventoryItem(o, e, { quantity: t })),
		readItem: async (e) => s(r.readInventoryItem(o, e)),
		removeItem: async (e) => s(r.removeInventoryItem(o, e)),
		updateCurrency: async (e) => s(r.updateCurrency(o, e)),
		rollAbility: (e) => {
			let i = n.abilities[e].modifier;
			s(r.rollAbilityCheck(t.name, mi[e].long, i));
		},
		rollSave: (e) => {
			i ? i.roll({
				kind: "save",
				ability: e
			}) : s(r.rollSave(o, e));
		},
		rollSkill: (e) => {
			i ? i.roll({
				kind: "skill",
				skill: e
			}) : s(r.rollSkill(o, e));
		},
		rollInitiative: () => {
			i ? i.roll({ kind: "initiative" }) : s(r.rollInitiative(o));
		},
		rollConcentration: () => {
			i ? i.roll({
				kind: "save",
				ability: "con"
			}) : s(r.rollSave(o, "con"));
		}
	};
}
// src/projeto-rpg/tabs/ActionsTab.tsx
function ma({ ctx: e }) {
	let { character: t, sheet: n, view: r, canEdit: i, roller: a, setDetail: o, slots: s } = e, [c, l] = u(""), [d, h] = u(!0), g = c.trim().toLowerCase(), _ = n.attacks.filter((e) => g === "" || e.name.toLowerCase().includes(g)), v = r.state.combat?.combatants.some((e) => r.state.tokens[e.tokenId]?.characterId === t.id) ?? !1, y = Object.values(r.state.tokens).filter((e) => e.mapId === r.state.activeMapId && e.characterId !== t.id).map((e) => ({
		id: e.id,
		name: e.name
	})), b = Di(n.hpMax.total, t.hp), x = n.attackAction ?? {
		attacks: 1,
		pactAttacks: 1
	}, S = s.hitDiceControl !== void 0 || s.resourcesControl !== void 0 || s.heldInspiration !== void 0;
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		"data-tab": "actions",
		children: [
			/* @__PURE__ */ p("div", {
				className: "action-bar",
				children: /* @__PURE__ */ m("div", {
					className: "search-container flex1",
					children: [
						/* @__PURE__ */ p("i", { className: "fas fa-search" }),
						/* @__PURE__ */ p("input", {
							type: "search",
							className: "search uninput",
							placeholder: "Filtrar ataques e ações…",
							value: c,
							onChange: (e) => {
								l(e.target.value);
							}
						}),
						c !== "" && /* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Limpar busca",
							onClick: () => {
								l("");
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
						})
					]
				})
			}),
			i && s.rollToolbar && /* @__PURE__ */ p("div", {
				className: "tidy5e-roll-toolbar-bar tidy5e-embedded-panel",
				children: s.rollToolbar({
					ctx: e,
					targets: y
				})
			}),
			/* @__PURE__ */ p("div", {
				className: "tab-content",
				children: /* @__PURE__ */ m("div", {
					className: "tidy-table-container",
					children: [
						/* @__PURE__ */ m("section", {
							className: "tidy-table",
							"aria-label": "Ataques",
							"data-tidy-section-key": "attacks",
							children: [/* @__PURE__ */ m("header", {
								className: "tidy-table-header-row theme-dark",
								children: [
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
										style: {
											gap: "0.4rem",
											flex: "1 1 0%"
										},
										onClick: () => {
											h((e) => !e);
										},
										children: [
											/* @__PURE__ */ p("i", { className: `fas fa-chevron-${d ? "down" : "right"} font-default-small` }),
											/* @__PURE__ */ p("h3", { children: "Ataques" }),
											/* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: _.length
											}),
											(x.attacks > 1 || x.pactAttacks > 1) && /* @__PURE__ */ m("span", {
												className: "font-default-small color-text-lighter",
												style: { marginLeft: "0.5rem" },
												children: [
													"(",
													x.attacks,
													" ataque",
													x.attacks > 1 ? "s" : "",
													" por ação Attack)"
												]
											})
										]
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "3.75rem",
											flexShrink: 0,
											justifyContent: "center"
										},
										children: "Acerto"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "7.5rem",
											flexShrink: 0,
											justifyContent: "center"
										},
										children: "Dano"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "3.75rem",
											flexShrink: 0,
											justifyContent: "center"
										},
										children: "Alcance"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "10.75rem",
											flexShrink: 0,
											justifyContent: "flex-end"
										},
										children: "Ações"
									})
								]
							}), d && /* @__PURE__ */ p("div", {
								className: "item-table-body",
								children: _.length === 0 ? /* @__PURE__ */ p("div", {
									className: "empty-state-container",
									style: { padding: "0.75rem" },
									children: /* @__PURE__ */ p("span", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhum ataque disponível. Equipe uma arma no Inventário."
									})
								}) : _.map((t) => {
									let n = t.damage.bonus.total, r = `${t.damage.dice}${n === 0 ? "" : Si(n)} ${Ci(t.damage.type).toLowerCase()}`, i = t.range ? `${t.range.normal}/${t.range.long} ft` : `${t.reach} ft`, s = `attack:${t.instanceId}`, c = e.favorites.has(s);
									return /* @__PURE__ */ m("div", {
										role: "row",
										className: "tidy-table-row flexrow",
										style: {
											padding: "0.35rem 0.5rem",
											gap: "0.4rem"
										},
										children: [
											/* @__PURE__ */ m("div", {
												className: "tidy-table-cell primary flex1 flexrow",
												style: {
													gap: "0.45rem",
													minWidth: 0
												},
												children: [/* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-borderless button-icon-only",
													title: c ? "Remover dos favoritos" : "Fixar nos favoritos",
													onClick: () => {
														e.toggleFavorite(s);
													},
													children: /* @__PURE__ */ p("i", { className: `${c ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
												}), /* @__PURE__ */ m("div", {
													className: "flexcol",
													style: { minWidth: 0 },
													children: [/* @__PURE__ */ p("span", {
														className: "font-label-medium color-text-default",
														style: {
															overflow: "hidden",
															textOverflow: "ellipsis",
															whiteSpace: "nowrap"
														},
														children: t.name
													}), /* @__PURE__ */ m("span", {
														className: "font-default-small color-text-lighter",
														children: [
															!t.proficient && "Sem proficiência · ",
															t.pact && "Arma do pacto · ",
															t.mastery?.available ? `Maestria: ${Q(t.mastery.property)}` : "",
															t.versatileDice ? ` · Versátil (${t.versatileDice})` : ""
														]
													})]
												})]
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell",
												style: {
													width: "3.75rem",
													flexShrink: 0,
													justifyContent: "center"
												},
												children: /* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-secondary button-small",
													title: "Ver conta do ataque",
													onClick: () => {
														o({
															title: `Ataque: ${t.name}`,
															stat: t.attack,
															signedTotal: !0
														});
													},
													children: Si(t.attack.total)
												})
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell",
												style: {
													width: "7.5rem",
													flexShrink: 0,
													justifyContent: "center",
													textAlign: "center"
												},
												children: /* @__PURE__ */ m("button", {
													type: "button",
													className: "unbutton font-default-small color-text-default",
													title: "Ver conta do bônus de dano",
													onClick: () => {
														o({
															title: `Dano: ${t.name}`,
															stat: t.damage.bonus,
															signedTotal: !0
														});
													},
													children: [r, t.extraDamage.length > 0 && /* @__PURE__ */ m("span", {
														className: "color-text-lighter",
														children: [" ", t.extraDamage.map((e) => `+${e.dice} ${Ci(e.type).toLowerCase()}`).join(" ")]
													})]
												})
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell font-default-small color-text-lighter",
												style: {
													width: "3.75rem",
													flexShrink: 0,
													justifyContent: "center"
												},
												children: i
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell flexrow",
												style: {
													width: "10.75rem",
													flexShrink: 0,
													justifyContent: "flex-end",
													gap: "0.25rem"
												},
												children: a && /* @__PURE__ */ m(f, { children: [
													/* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-primary button-small",
														"aria-label": "atacar",
														title: "Rolar ataque",
														onClick: () => {
															a.attack(t);
														},
														children: /* @__PURE__ */ p("i", { className: "fas fa-dice-d20" })
													}),
													/* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-secondary button-small",
														title: "Rolar dano",
														onClick: () => {
															a.damage(t.instanceId, !1);
														},
														children: "Dano"
													}),
													/* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-secondary button-small",
														title: "Rolar dano crítico",
														onClick: () => {
															a.damage(t.instanceId, !0);
														},
														children: "Crit"
													})
												] })
											})
										]
									}, t.instanceId);
								})
							})]
						}),
						s.deathSavesPanel?.({
							ctx: e,
							currentHp: b,
							inCombat: v
						}),
						S && /* @__PURE__ */ m("div", {
							className: "tidy5e-embedded-panel",
							children: [
								/* @__PURE__ */ p("h4", {
									className: "font-title-small color-text-gold",
									style: { marginBottom: "0.4rem" },
									children: "Recursos & Dados de Vida"
								}),
								s.hitDiceControl && /* @__PURE__ */ p("div", {
									style: { marginBottom: "0.5rem" },
									children: s.hitDiceControl({ ctx: e })
								}),
								s.resourcesControl?.({ ctx: e }),
								s.heldInspiration?.({ ctx: e })
							]
						}),
						i && s.featureUses && /* @__PURE__ */ p("div", {
							className: "tidy5e-embedded-panel",
							children: s.featureUses({ ctx: e })
						}),
						i && r.state.activeMapId !== null && s.saveEffectForm && /* @__PURE__ */ p("div", {
							className: "tidy5e-embedded-panel",
							children: s.saveEffectForm({
								ctx: e,
								targets: y
							})
						})
					]
				})
			})
		]
	});
}
// src/projeto-rpg/components/QuadronePrimitives.tsx
function ha({ value: e, max: t, variant: n = "hit-points", label: r, title: i, onClick: a }) {
	let o = t > 0 ? Math.max(0, Math.min(100, Math.round(e / t * 100))) : 0;
	return /* @__PURE__ */ p("div", {
		className: `meter progress ${n}`,
		style: { "--bar-percentage": `${o}%` },
		title: i,
		children: a ? /* @__PURE__ */ p("button", {
			type: "button",
			className: "label pointer",
			onClick: a,
			children: r ?? /* @__PURE__ */ m(f, { children: [
				/* @__PURE__ */ p("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ p("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ p("div", {
					className: "max",
					children: t
				})
			] })
		}) : /* @__PURE__ */ p("span", {
			className: "label",
			children: r ?? /* @__PURE__ */ m(f, { children: [
				/* @__PURE__ */ p("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ p("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ p("div", {
					className: "max",
					children: t
				})
			] })
		})
	});
}
function ga({ current: e, max: t, canEdit: n = !1, label: r, onChange: i }) {
	return t <= 0 ? null : /* @__PURE__ */ p("div", {
		className: "pips flexrow",
		role: "group",
		"aria-label": r ?? "Usos",
		style: { gap: "0.2rem" },
		children: Array.from({ length: t }, (a, o) => {
			let s = o < e;
			return /* @__PURE__ */ p("button", {
				type: "button",
				className: `pip unbutton${s ? " filled" : " empty"}`,
				disabled: !n || !i,
				"aria-label": `${r ?? "Uso"} ${o + 1} de ${t}`,
				"aria-pressed": s,
				style: {
					width: "0.65rem",
					height: "0.65rem",
					borderRadius: "50%",
					border: "1px solid var(--t5e-color-gold, #9f9275)",
					background: s ? "var(--t5e-color-gold, #9f9275)" : "transparent"
				},
				onClick: () => {
					i && i(s && o + 1 === e ? o : o + 1);
				}
			}, o);
		})
	});
}
function _a({ checked: e, label: t, disabled: n = !1, onChange: r }) {
	return /* @__PURE__ */ m("label", {
		className: "tidy-switch flexrow",
		style: {
			gap: "0.45rem",
			cursor: n ? "default" : "pointer"
		},
		children: [/* @__PURE__ */ p("input", {
			type: "checkbox",
			checked: e,
			disabled: n,
			onChange: (e) => {
				r(e.target.checked);
			}
		}), t && /* @__PURE__ */ p("span", {
			className: "font-label-medium",
			children: t
		})]
	});
}
function va({ sectionKey: e, title: t, icon: n, count: r, open: i, onToggle: a, onContextMenu: o, headerColumns: s, children: c }) {
	return /* @__PURE__ */ m("section", {
		className: "tidy-table",
		"data-tidy-section-key": e,
		children: [/* @__PURE__ */ m("header", {
			className: "tidy-table-header-row theme-dark",
			onContextMenu: o,
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
				style: {
					gap: "0.4rem",
					flex: "1 1 0%"
				},
				"aria-expanded": i,
				onClick: a,
				children: [
					/* @__PURE__ */ p("i", { className: `fas fa-chevron-${i ? "down" : "right"} font-default-small` }),
					n && /* @__PURE__ */ p("i", { className: n }),
					/* @__PURE__ */ p("h3", { children: t }),
					r !== void 0 && /* @__PURE__ */ p("span", {
						className: "table-header-count",
						children: r
					})
				]
			}), s]
		}), i && /* @__PURE__ */ p("div", {
			className: "item-table-body",
			children: c
		})]
	});
}
function ya({ open: e, children: t }) {
	return e ? /* @__PURE__ */ p("div", {
		className: "item-summary",
		style: {
			padding: "0.45rem 0.75rem 0.6rem 1.75rem",
			borderTop: "1px solid rgba(159, 146, 117, 0.18)",
			background: "rgba(0, 0, 0, 0.14)"
		},
		children: t
	}) : null;
}
function ba({ items: e, size: t = "small" }) {
	return e.length === 0 ? null : /* @__PURE__ */ p("ul", {
		className: "pills",
		children: e.map((e) => /* @__PURE__ */ p("li", {
			className: `pill pill-${t}`,
			children: /* @__PURE__ */ p("span", {
				className: "label font-label-small",
				children: e
			})
		}, e))
	});
}
function xa({ title: e, subtitle: t, badge: n, icon: r = "fas fa-star", onClick: i, onUnpin: a, onContextMenu: o }) {
	return /* @__PURE__ */ m("div", {
		className: "pin-card flexrow",
		style: {
			padding: "0.35rem 0.55rem",
			gap: "0.45rem",
			borderRadius: "5px",
			background: "var(--t5e-component-card-default, rgba(0,0,0,0.2))",
			border: "1px solid rgba(159, 146, 117, 0.3)"
		},
		onContextMenu: o,
		children: [/* @__PURE__ */ m("button", {
			type: "button",
			className: "unbutton flexrow flex1",
			style: {
				gap: "0.45rem",
				textAlign: "left",
				minWidth: 0
			},
			onClick: i,
			children: [
				/* @__PURE__ */ p("i", { className: `${r} color-text-gold` }),
				/* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					style: { minWidth: 0 },
					children: [/* @__PURE__ */ p("span", {
						className: "font-label-medium color-text-default truncate",
						children: e
					}), t && /* @__PURE__ */ p("span", {
						className: "font-default-small color-text-lighter truncate",
						children: t
					})]
				}),
				n && /* @__PURE__ */ p("strong", {
					className: "font-data-medium color-text-gold",
					children: n
				})
			]
		}), a && /* @__PURE__ */ p("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			title: "Desafixar",
			"aria-label": "Desafixar",
			onClick: a,
			children: /* @__PURE__ */ p("i", { className: "fas fa-times font-default-small color-text-lighter" })
		})]
	});
}
function Sa() {
	return /* @__PURE__ */ p("div", {
		className: "filigree-divider",
		"aria-hidden": "true",
		style: {
			height: "1px",
			margin: "0.5rem 0",
			background: "linear-gradient(90deg, transparent, var(--t5e-color-gold, #9f9275), transparent)",
			opacity: .45
		}
	});
}
function Ca({ value: e, placeholder: t, onChange: n, trailing: r }) {
	return /* @__PURE__ */ m("div", {
		className: "action-bar flexrow",
		style: { gap: "0.5rem" },
		children: [/* @__PURE__ */ m("div", {
			className: "search-container flex1",
			children: [
				/* @__PURE__ */ p("i", { className: "fas fa-search" }),
				/* @__PURE__ */ p("input", {
					type: "search",
					className: "search uninput",
					placeholder: t,
					value: e,
					onChange: (e) => {
						n(e.target.value);
					}
				}),
				e !== "" && /* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Limpar busca",
					onClick: () => {
						n("");
					},
					children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
				})
			]
		}), r]
	});
}
function wa(e) {
	let [t, n] = u(0);
	return a(() => {
		let t = e.current;
		if (!t || typeof ResizeObserver > "u") return;
		n(t.getBoundingClientRect().width);
		let r = new ResizeObserver((e) => {
			let t = e[0];
			t && n(t.contentRect.width);
		});
		return r.observe(t), () => {
			r.disconnect();
		};
	}, [e]), t;
}
// src/projeto-rpg/features/sections-and-columns.ts
function Ta(e, t, n = 220) {
	if (t <= 0) return [...e];
	let r = Math.max(0, t - n), i = e.filter((e) => e.required), a = e.filter((e) => !e.required).sort((e, t) => t.priority - e.priority), o = i.reduce((e, t) => e + t.widthPx, 0), s = new Set(i.map((e) => e.key));
	for (let e of a) o + e.widthPx <= r && (s.add(e.key), o += e.widthPx);
	return e.filter((e) => s.has(e.key));
}
function Ea(e, t, n) {
	return n ? ie(e, n, t) : `${e}:${t}`;
}
function Da(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		return t ? JSON.parse(t) : void 0;
	} catch {
		return;
	}
}
function Oa(e, t) {
	try {
		globalThis.localStorage?.setItem(e, JSON.stringify(t));
	} catch {}
}
function ka(e, t) {
	let [n, i] = u(() => ({
		key: e,
		value: t(e),
		dirty: !1
	})), o = n.key === e ? n : {
		key: e,
		value: t(e),
		dirty: !1
	};
	o !== n && i(o), a(() => {
		n.key === e && n.dirty && Oa(e, n.value);
	}, [e, n]);
	let s = r((t) => {
		i((n) => n.key === e ? {
			key: e,
			value: t(n.value),
			dirty: !0
		} : n);
	}, [e]);
	return [o.value, s];
}
var Aa = "tidy5e:projeto-rpg:custom-sections";
function ja(e) {
	let t = Da(e);
	if (!t || typeof t != "object" || Array.isArray(t)) return {
		assignments: {},
		sectionOrder: []
	};
	let n = t;
	return {
		assignments: n.assignments && typeof n.assignments == "object" && !Array.isArray(n.assignments) ? Object.fromEntries(Object.entries(n.assignments).filter(([, e]) => typeof e == "string")) : {},
		sectionOrder: Array.isArray(n.sectionOrder) ? n.sectionOrder.filter((e) => typeof e == "string") : []
	};
}
function Ma(e, t) {
	return ja(Ea(Aa, e, t));
}
function Na(e, t, n) {
	Oa(Ea(Aa, e, n), t);
}
function Pa(e) {
	let { scope: t } = I(), [n, i] = ka(Ea(Aa, e, t), ja), a = r((e, t) => {
		i((n) => {
			let r = { ...n.assignments };
			return t === null || t.trim() === "" ? delete r[e] : Object.defineProperty(r, e, {
				value: t.trim(),
				enumerable: !0,
				configurable: !0,
				writable: !0
			}), {
				...n,
				assignments: r
			};
		});
	}, [i]), o = r((e) => {
		i((t) => ({
			...t,
			sectionOrder: [...e]
		}));
	}, [i]);
	return {
		assignments: n.assignments,
		sectionOrder: n.sectionOrder,
		assignSection: a,
		setSectionOrder: o
	};
}
var Fa = "tidy5e:projeto-rpg:pins";
function Ia(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.id == "string" && typeof t.label == "string" && [
		"attack",
		"item",
		"spell",
		"feature",
		"custom"
	].includes(t.kind ?? "") && (t.subtitle === void 0 || typeof t.subtitle == "string") && (t.badge === void 0 || typeof t.badge == "string");
}
function La(e) {
	let t = Da(e);
	return Array.isArray(t) ? t.filter(Ia) : [];
}
function Ra(e, t) {
	return La(Ea(Fa, e, t));
}
function za(e) {
	let { scope: t } = I(), [n, i] = ka(Ea(Fa, e, t), La);
	return {
		pins: n,
		togglePin: r((e) => {
			i((t) => t.some((t) => t.id === e.id) ? t.filter((t) => t.id !== e.id) : [...t, e]);
		}, [i]),
		reorderPins: r((e) => {
			i(() => [...e]);
		}, [i]),
		isPinned: r((e) => n.some((t) => t.id === e), [n])
	};
}
function Ba(e) {
	let t = I(), [n] = me("sectionExpansionState"), i = Object.hasOwn(n, e) ? n[e] ?? {} : {}, a = r((e, t = !0) => Object.hasOwn(i, e) ? i[e] ?? t : t, [i]), o = r((n) => {
		let r = t.get("sectionExpansionState"), i = Object.hasOwn(r, e) ? r[e] ?? {} : {};
		t.set("sectionExpansionState", {
			...r,
			[e]: n(i)
		});
	}, [t, e]);
	return {
		isExpanded: a,
		toggle: r((e, t = !0) => {
			o((n) => ({
				...n,
				[e]: !(Object.hasOwn(n, e) ? n[e] ?? t : t)
			}));
		}, [o]),
		expandAll: r((e) => {
			o((t) => ({
				...t,
				...Object.fromEntries(e.map((e) => [e, !0]))
			}));
		}, [o]),
		collapseAll: r((e) => {
			o((t) => ({
				...t,
				...Object.fromEntries(e.map((e) => [e, !1]))
			}));
		}, [o])
	};
}
// src/projeto-rpg/tabs/AttributesTab.tsx
function Va({ ctx: e }) {
	let { character: t, sheet: n, sheetView: r, canEdit: i, actions: a, setDetail: o, theme: s } = e, { names: c } = r, { openMenu: l } = Li(), { pins: u, togglePin: d } = za(t.id);
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab active",
		"data-tab": "attributes",
		children: /* @__PURE__ */ p("div", {
			className: "tab-content",
			children: /* @__PURE__ */ m("div", {
				className: "tidy-table-container",
				children: [
					u.length > 0 && /* @__PURE__ */ m("section", {
						className: "tidy-table",
						"data-tidy-section-key": "pins",
						children: [/* @__PURE__ */ p("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ m("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: [/* @__PURE__ */ m("h3", { children: [/* @__PURE__ */ p("i", { className: "fas fa-thumbtack" }), " Fixados na Ficha"] }), /* @__PURE__ */ p("span", {
									className: "table-header-count",
									children: u.length
								})]
							})
						}), /* @__PURE__ */ p("div", {
							className: "item-table-body",
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(auto-fill, minmax(12rem, 1fr))",
								gap: "0.45rem",
								padding: "0.5rem"
							},
							children: u.map((e) => /* @__PURE__ */ p(xa, {
								title: e.label,
								subtitle: e.subtitle,
								badge: e.badge,
								onUnpin: () => {
									d(e);
								},
								onContextMenu: (t) => {
									l(t, Ui({ onRemoveFavorite: () => {
										d(e);
									} }), s);
								}
							}, e.id))
						})]
					}),
					/* @__PURE__ */ m("section", {
						className: "tidy-table",
						"data-tidy-section-key": "abilities-summary",
						children: [/* @__PURE__ */ m("header", {
							className: "tidy-table-header-row theme-dark",
							children: [
								/* @__PURE__ */ p("div", {
									className: "tidy-table-header-cell header-label-cell primary",
									children: /* @__PURE__ */ p("h3", { children: "Atributos & Salvaguardas" })
								}),
								/* @__PURE__ */ p("div", {
									className: "tidy-table-header-cell",
									style: {
										width: "4.5rem",
										justifyContent: "center"
									},
									children: "Valor"
								}),
								/* @__PURE__ */ p("div", {
									className: "tidy-table-header-cell",
									style: {
										width: "5rem",
										justifyContent: "center"
									},
									children: "Teste"
								}),
								/* @__PURE__ */ p("div", {
									className: "tidy-table-header-cell",
									style: {
										width: "5.5rem",
										justifyContent: "center"
									},
									children: "Salvaguarda"
								})
							]
						}), /* @__PURE__ */ p("div", {
							className: "item-table-body",
							children: e.abilities.map((e) => /* @__PURE__ */ m("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.35rem 0.65rem",
									gap: "0.5rem"
								},
								children: [
									/* @__PURE__ */ m("div", {
										className: "flexrow flex1",
										style: { gap: "0.45rem" },
										children: [
											/* @__PURE__ */ p("span", {
												className: "font-label-medium color-text-gold",
												style: { width: "2.2rem" },
												children: e.abbr
											}),
											/* @__PURE__ */ p("span", {
												className: "font-label-medium color-text-default",
												children: e.label
											}),
											e.saveProficient && /* @__PURE__ */ p("span", {
												className: "pill pill-small color-text-gold",
												children: "Proficiente"
											})
										]
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "unbutton font-data-medium",
										style: {
											width: "4.5rem",
											textAlign: "center"
										},
										onClick: () => {
											o({
												title: e.label,
												stat: e.stat,
												signedTotal: !1
											});
										},
										children: e.score
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-secondary button-small",
										style: {
											width: "5rem",
											justifyContent: "center"
										},
										disabled: !i,
										onClick: () => {
											a.rollAbility(e.key);
										},
										children: [e.mod.sign, e.mod.value]
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-secondary button-small",
										style: {
											width: "5.5rem",
											justifyContent: "center"
										},
										disabled: !i,
										onClick: () => {
											a.rollSave(e.key);
										},
										children: [e.save.sign, e.save.value]
									})
								]
							}, e.key))
						})]
					}),
					/* @__PURE__ */ m("section", {
						className: "tidy-table",
						"data-tidy-section-key": "defenses-movement",
						children: [/* @__PURE__ */ p("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ p("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ p("h3", { children: "Deslocamentos, Sentidos & Defesas" })
							})
						}), /* @__PURE__ */ m("div", {
							className: "item-table-body",
							style: {
								padding: "0.6rem",
								display: "flex",
								flexDirection: "column",
								gap: "0.6rem"
							},
							children: [
								/* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Deslocamentos"
								}), /* @__PURE__ */ p(ba, { items: e.speeds.map((e) => `${e.label}: ${e.value} ${e.units}`) })] }),
								n.senses.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Sentidos"
								}), /* @__PURE__ */ p(ba, { items: n.senses.map((e) => `${Ti(e.sense)} ${e.range} ft`) })] }),
								n.defenses.resistances.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Resistências"
								}), /* @__PURE__ */ p(ba, { items: n.defenses.resistances.map((e) => Ci(e.damageType)) })] }),
								(n.defenses.damageImmunities.length > 0 || n.defenses.conditionImmunities.length > 0) && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Imunidades"
								}), /* @__PURE__ */ p(ba, { items: [...n.defenses.damageImmunities.map((e) => Ci(e.damageType)), ...n.defenses.conditionImmunities.map((e) => wi(e.condition))] })] }),
								n.defenses.vulnerabilities.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Vulnerabilidades"
								}), /* @__PURE__ */ p(ba, { items: n.defenses.vulnerabilities.map((e) => Ci(e.damageType)) })] })
							]
						})]
					}),
					/* @__PURE__ */ m("section", {
						className: "tidy-table",
						"data-tidy-section-key": "proficiencies",
						children: [/* @__PURE__ */ p("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ p("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ p("h3", { children: "Proficiências & Maestrias" })
							})
						}), /* @__PURE__ */ m("div", {
							className: "item-table-body",
							style: {
								padding: "0.6rem",
								display: "flex",
								flexDirection: "column",
								gap: "0.6rem"
							},
							children: [
								/* @__PURE__ */ m("div", {
									className: "flexrow",
									style: { gap: "0.5rem" },
									children: [/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-gold",
										children: "Bônus de Proficiência:"
									}), /* @__PURE__ */ p("strong", {
										className: "font-data-medium",
										children: Si(n.proficiencyBonus)
									})]
								}),
								n.proficiencies.armor.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Armaduras"
								}), /* @__PURE__ */ p(ba, { items: n.proficiencies.armor.map((e) => $(e, c)) })] }),
								n.proficiencies.weapons.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Armas"
								}), /* @__PURE__ */ p(ba, { items: n.proficiencies.weapons.map((e) => $(e, c)) })] }),
								n.weaponMasteries.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Maestrias de Armas"
								}), /* @__PURE__ */ p(ba, { items: n.weaponMasteries.map((e) => $(e, c)) })] }),
								n.proficiencies.languages.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Idiomas"
								}), /* @__PURE__ */ p(ba, { items: n.proficiencies.languages.map((e) => $(e, c)) })] })
							]
						})]
					})
				]
			})
		})
	});
}
// src/projeto-rpg/tabs/BastionTab.tsx
var Ha = {
	cramped: "Apertada (4 q.)",
	roomy: "Espaçosa (16 q.)",
	vast: "Vasta (36 q.)"
}, Ua = [
	"Craft",
	"Empower",
	"Harvest",
	"Maintain",
	"Recruit",
	"Research",
	"Trade"
];
function Wa(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		if (!t) return [];
		let n = JSON.parse(t);
		return Array.isArray(n) ? n : [];
	} catch {
		return [];
	}
}
function Ga({ ctx: e }) {
	let { character: t, canEdit: n, theme: i } = e, a = `vtt:tidy5e:bastion:${t.id}`, [o, s] = u(() => Wa(a)), [c, l] = u(""), [d, h] = u("special"), [g, _] = u("roomy"), { openMenu: v } = Li(), y = r((e) => {
		s((t) => {
			let n = e(t);
			try {
				globalThis.localStorage?.setItem(a, JSON.stringify(n));
			} catch {}
			return n;
		});
	}, [a]), b = () => {
		let e = c.trim();
		e && (y((t) => [...t, {
			id: `fac-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
			name: e,
			kind: d,
			size: g,
			order: "Maintain",
			hirelings: +(d === "special"),
			defenders: 0,
			disabled: !1,
			notes: ""
		}]), l(""));
	}, x = o.reduce((e, t) => e + t.defenders, 0), S = o.reduce((e, t) => e + t.hirelings, 0), C = o.filter((e) => e.kind === "special"), w = o.filter((e) => e.kind === "basic"), T = (e, t) => /* @__PURE__ */ m("section", {
		className: "tidy-table",
		children: [/* @__PURE__ */ m("header", {
			className: "tidy-table-header-row theme-dark",
			children: [
				/* @__PURE__ */ m("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [/* @__PURE__ */ p("h3", { children: e }), /* @__PURE__ */ p("span", {
						className: "table-header-count",
						children: t.length
					})]
				}),
				/* @__PURE__ */ p("div", {
					className: "tidy-table-header-cell",
					style: {
						width: "7.5rem",
						justifyContent: "center"
					},
					children: "Tamanho"
				}),
				/* @__PURE__ */ p("div", {
					className: "tidy-table-header-cell",
					style: {
						width: "7rem",
						justifyContent: "center"
					},
					children: "Ordem"
				}),
				/* @__PURE__ */ p("div", {
					className: "tidy-table-header-cell",
					style: {
						width: "6rem",
						justifyContent: "flex-end"
					},
					children: "Ações"
				})
			]
		}), /* @__PURE__ */ p("div", {
			className: "item-table-body",
			children: t.length === 0 ? /* @__PURE__ */ p("div", {
				className: "empty-state-container",
				style: { padding: "0.75rem" },
				children: /* @__PURE__ */ p("span", {
					className: "color-text-lighter font-default-small",
					children: "Nenhuma instalação cadastrada."
				})
			}) : t.map((e) => /* @__PURE__ */ m("div", {
				className: "tidy-table-row flexrow",
				style: {
					padding: "0.4rem 0.6rem",
					gap: "0.45rem",
					opacity: e.disabled ? .55 : 1
				},
				onContextMenu: (t) => {
					v(t, Ki({
						canEdit: n,
						disabled: e.disabled,
						onToggleDisabled: () => {
							y((t) => t.map((t) => t.id === e.id ? {
								...t,
								disabled: !t.disabled
							} : t));
						},
						onDelete: () => {
							y((t) => t.filter((t) => t.id !== e.id));
						}
					}), i);
				},
				children: [
					/* @__PURE__ */ m("div", {
						className: "flexcol flex1",
						style: { minWidth: 0 },
						children: [/* @__PURE__ */ p("strong", {
							className: "font-label-medium color-text-default",
							children: e.name
						}), /* @__PURE__ */ m("span", {
							className: "font-default-small color-text-lighter",
							children: [
								"Defensores: ",
								e.defenders,
								" · Ajudantes: ",
								e.hirelings,
								e.disabled ? " · Desativada" : ""
							]
						})]
					}),
					/* @__PURE__ */ p("span", {
						className: "font-default-small color-text-lighter",
						style: {
							width: "7.5rem",
							textAlign: "center"
						},
						children: Ha[e.size]
					}),
					/* @__PURE__ */ p("div", {
						style: {
							width: "7rem",
							textAlign: "center"
						},
						children: n ? /* @__PURE__ */ p("select", {
							"aria-label": `Ordem de ${e.name}`,
							value: e.order,
							onChange: (t) => {
								let n = t.target.value;
								y((t) => t.map((t) => t.id === e.id ? {
									...t,
									order: n
								} : t));
							},
							style: {
								background: "rgba(0,0,0,0.25)",
								border: "1px solid rgba(159, 146, 117, 0.35)",
								borderRadius: "4px",
								padding: "0.15rem 0.3rem",
								fontSize: "0.75rem"
							},
							children: Ua.map((e) => /* @__PURE__ */ p("option", {
								value: e,
								children: e
							}, e))
						}) : /* @__PURE__ */ p("span", {
							className: "pill pill-small",
							children: e.order
						})
					}),
					/* @__PURE__ */ p("div", {
						className: "flexrow",
						style: {
							width: "6rem",
							justifyContent: "flex-end",
							gap: "0.2rem"
						},
						children: n && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							title: "Adicionar defensor",
							onClick: () => {
								y((t) => t.map((t) => t.id === e.id ? {
									...t,
									defenders: t.defenders + 1
								} : t));
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-shield-halved color-text-gold" })
						}), /* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							title: "Remover instalação",
							onClick: () => {
								y((t) => t.filter((t) => t.id !== e.id));
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
						})] })
					})
				]
			}, e.id))
		})]
	});
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab active",
		"data-tab": "bastion",
		children: /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: [/* @__PURE__ */ m("div", {
				className: "tidy5e-embedded-panel flexrow",
				style: {
					gap: "1rem",
					flexWrap: "wrap",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ m("div", {
					className: "flexrow",
					style: { gap: "0.75rem" },
					children: [
						/* @__PURE__ */ m("span", {
							className: "pill pill-medium color-text-gold",
							children: [
								/* @__PURE__ */ p("i", { className: "fas fa-chess-rook" }),
								" Instalações: ",
								o.length
							]
						}),
						/* @__PURE__ */ m("span", {
							className: "pill pill-medium",
							children: [
								/* @__PURE__ */ p("i", { className: "fas fa-shield-halved" }),
								" Defensores: ",
								x
							]
						}),
						/* @__PURE__ */ m("span", {
							className: "pill pill-medium",
							children: [
								/* @__PURE__ */ p("i", { className: "fas fa-users" }),
								" Ajudantes: ",
								S
							]
						})
					]
				}), n && /* @__PURE__ */ m("div", {
					className: "flexrow",
					style: { gap: "0.4rem" },
					children: [
						/* @__PURE__ */ p("input", {
							type: "text",
							placeholder: "Nova instalação (ex.: Biblioteca Arcana)…",
							value: c,
							onChange: (e) => {
								l(e.target.value);
							},
							onKeyDown: (e) => {
								e.key === "Enter" && b();
							},
							style: {
								minWidth: "13rem",
								background: "rgba(0,0,0,0.25)",
								border: "1px solid rgba(159, 146, 117, 0.35)",
								borderRadius: "4px",
								padding: "0.25rem 0.5rem"
							}
						}),
						/* @__PURE__ */ m("select", {
							value: d,
							onChange: (e) => {
								h(e.target.value === "basic" ? "basic" : "special");
							},
							style: {
								background: "rgba(0,0,0,0.25)",
								border: "1px solid rgba(159, 146, 117, 0.35)",
								borderRadius: "4px",
								padding: "0.25rem 0.4rem"
							},
							children: [/* @__PURE__ */ p("option", {
								value: "special",
								children: "Especial"
							}), /* @__PURE__ */ p("option", {
								value: "basic",
								children: "Básica"
							})]
						}),
						/* @__PURE__ */ m("select", {
							value: g,
							onChange: (e) => {
								_(e.target.value);
							},
							style: {
								background: "rgba(0,0,0,0.25)",
								border: "1px solid rgba(159, 146, 117, 0.35)",
								borderRadius: "4px",
								padding: "0.25rem 0.4rem"
							},
							children: [
								/* @__PURE__ */ p("option", {
									value: "cramped",
									children: "Apertada"
								}),
								/* @__PURE__ */ p("option", {
									value: "roomy",
									children: "Espaçosa"
								}),
								/* @__PURE__ */ p("option", {
									value: "vast",
									children: "Vasta"
								})
							]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-primary button-small",
							onClick: b,
							children: [/* @__PURE__ */ p("i", { className: "fas fa-plus" }), " Adicionar"]
						})
					]
				})]
			}), /* @__PURE__ */ m("div", {
				className: "tidy-table-container",
				children: [T("Instalações Especiais", C), T("Instalações Básicas", w)]
			})]
		})
	});
}
// src/projeto-rpg/tabs/BiographyTab.tsx
var Ka = [
	{
		field: "alignment",
		label: "Alinhamento"
	},
	{
		field: "gender",
		label: "Gênero"
	},
	{
		field: "age",
		label: "Idade"
	},
	{
		field: "height",
		label: "Altura"
	},
	{
		field: "weight",
		label: "Peso"
	},
	{
		field: "eyes",
		label: "Olhos"
	},
	{
		field: "skin",
		label: "Pele"
	},
	{
		field: "hair",
		label: "Cabelo"
	},
	{
		field: "faith",
		label: "Fé"
	}
], qa = [
	{
		field: "trait",
		icon: "fa-puzzle-piece",
		label: "Traços de Personalidade"
	},
	{
		field: "ideal",
		icon: "fa-seedling",
		label: "Ideais"
	},
	{
		field: "bond",
		icon: "fa-link",
		label: "Vínculos"
	},
	{
		field: "flaw",
		icon: "fa-heart-crack",
		label: "Defeitos"
	}
], Ja = [{
	field: "appearance",
	icon: "fa-image-portrait",
	label: "Aparência"
}, {
	field: "biography",
	icon: "fa-book-user",
	label: "Biografia"
}];
function Ya({ ctx: e }) {
	let { bioStub: t, setBioStubField: n, unlocked: r, setUnlocked: i, canEdit: a } = e, [o, s] = u(/* @__PURE__ */ new Set()), c = (e) => {
		s((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, l = (e) => {
		let i = !o.has(e.field), s = t[e.field];
		return /* @__PURE__ */ m("article", {
			className: "biography-editor-container collapsible-editor",
			children: [/* @__PURE__ */ p("div", {
				className: "biography-editor-title",
				children: /* @__PURE__ */ p("h3", {
					className: "font-title-small flexrow",
					children: /* @__PURE__ */ m("button", {
						type: "button",
						className: "title unbutton flexrow flex1",
						style: {
							gap: "0.4rem",
							alignItems: "center"
						},
						onClick: () => {
							c(e.field);
						},
						children: [
							/* @__PURE__ */ p("i", { className: `fa-solid ${e.icon} flexshrink` }),
							/* @__PURE__ */ p("span", {
								className: "flex1",
								children: e.label
							}),
							/* @__PURE__ */ p("i", { className: `fas fa-angle-right fa-fw expand-indicator${i ? " expanded" : ""}` })
						]
					})
				})
			}), i && /* @__PURE__ */ p("div", {
				className: "editor",
				style: { paddingTop: "0.35rem" },
				children: r && a ? /* @__PURE__ */ p("textarea", {
					rows: 3,
					className: "flex1",
					style: {
						width: "100%",
						resize: "vertical",
						background: "rgba(0,0,0,0.2)",
						color: "var(--t5e-color-text-default)",
						border: "1px solid rgba(159, 146, 117, 0.35)",
						borderRadius: "4px",
						padding: "0.4rem 0.5rem",
						fontFamily: "var(--t5e-font-family-longform)"
					},
					placeholder: `Escrever ${e.label.toLowerCase()}…`,
					value: s,
					onChange: (t) => {
						n(e.field, t.target.value);
					}
				}) : /* @__PURE__ */ p("div", {
					className: "user-select-text font-default-longform color-text-lighter",
					children: s === "" ? "—" : s
				})
			})]
		}, e.field);
	};
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab active",
		"data-tab": "biography",
		children: /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: [
				/* @__PURE__ */ m("div", {
					className: "tidy5e-stub-banner",
					children: [/* @__PURE__ */ p("i", { className: "fas fa-flask" }), /* @__PURE__ */ m("span", { children: [/* @__PURE__ */ p("strong", { children: "STUB (local):" }), " Campos de biografia e personalidade ainda não existem no protocolo do servidor; as alterações aqui ficam salvas localmente neste navegador até o suporte ser adicionado."] })]
				}),
				/* @__PURE__ */ p("div", {
					className: "tidy-tab-column flexcol",
					style: {
						gap: "0.75rem",
						marginBottom: "0.75rem"
					},
					children: Ja.map(l)
				}),
				/* @__PURE__ */ m("div", {
					className: "tidy-tab-row flexrow",
					style: {
						gap: "1rem",
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ p("div", {
						className: "tidy-tab-column flexcol flex1",
						style: { gap: "0.75rem" },
						children: qa.map(l)
					}), /* @__PURE__ */ m("div", {
						className: "tidy-tab-column flexcol flex1",
						children: [/* @__PURE__ */ p("div", {
							className: "biography-editor-title title-underlined",
							children: /* @__PURE__ */ m("h3", {
								className: "font-title-small flexrow",
								style: { gap: "0.4rem" },
								children: [/* @__PURE__ */ p("i", { className: "fa-solid fa-address-card flexshrink" }), /* @__PURE__ */ p("span", {
									className: "flex1",
									children: "Características Físicas"
								})]
							})
						}), /* @__PURE__ */ p("ul", {
							className: "biography-entries unlist",
							children: Ka.map(({ field: e, label: i }) => /* @__PURE__ */ m("li", {
								className: "form-group flexrow",
								style: {
									gap: "0.5rem",
									marginBottom: "0.35rem"
								},
								children: [/* @__PURE__ */ p("label", {
									className: "biography-entry-label",
									htmlFor: `bio-${e}`,
									style: { width: "6.5rem" },
									children: i
								}), /* @__PURE__ */ p("div", {
									className: "form-fields flex1",
									children: /* @__PURE__ */ p("input", {
										id: `bio-${e}`,
										type: "text",
										className: "biography-entry-value",
										style: { width: "100%" },
										disabled: !r || !a,
										value: t[e],
										onChange: (t) => {
											n(e, t.target.value);
										}
									})
								})]
							}, e))
						})]
					})]
				}),
				a && !r && /* @__PURE__ */ p("div", {
					className: "sheet-footer flexrow biography-footer",
					style: { marginTop: "0.75rem" },
					children: /* @__PURE__ */ p("div", {
						className: "footer-content-right flexrow",
						children: /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-primary button-small",
							onClick: () => {
								i(!0);
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-feather" }), " Modo Edição"]
						})
					})
				})
			]
		})
	});
}
// src/projeto-rpg/tabs/EffectsTab.tsx
function Xa({ ctx: e }) {
	let { character: t, view: n, canEdit: r, actions: i, slots: a } = e, o = new Set(t.conditions.active.map((e) => e.condition)), s = Ai(n.state);
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab active",
		"data-tab": "effects",
		children: /* @__PURE__ */ p("div", {
			className: "tab-content",
			children: /* @__PURE__ */ m("div", {
				className: "tidy-table-container",
				children: [
					/* @__PURE__ */ m("section", {
						className: "tidy-table",
						"data-tidy-section-key": "conditions",
						children: [/* @__PURE__ */ p("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ p("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ p("h3", { children: "Condições" })
							})
						}), /* @__PURE__ */ m("ul", {
							className: "conditions-list",
							children: [fi.map((e) => {
								let t = o.has(e);
								return /* @__PURE__ */ p("li", {
									className: `condition${t ? " active" : ""}`,
									"data-condition-id": e,
									children: /* @__PURE__ */ m("button", {
										type: "button",
										className: "unbutton flexrow",
										style: {
											width: "100%",
											gap: "0.45rem",
											padding: "0.35rem 0.5rem",
											alignItems: "center"
										},
										disabled: !r,
										"aria-pressed": t,
										onClick: () => {
											i.toggleCondition(e, t);
										},
										children: [/* @__PURE__ */ p("i", { className: `fas ${t ? "fa-circle-check color-text-gold" : "fa-circle color-text-lightest"}` }), /* @__PURE__ */ p("span", {
											className: "font-label-medium",
											children: _i[e]
										})]
									})
								}, e);
							}), /* @__PURE__ */ p("li", {
								className: `condition exhaustion${e.exhaustion > 0 ? " active" : ""}`,
								children: /* @__PURE__ */ m("div", {
									className: "flexrow",
									style: {
										width: "100%",
										gap: "0.35rem",
										padding: "0.35rem 0.5rem",
										alignItems: "center"
									},
									children: [
										/* @__PURE__ */ p("i", { className: `fas fa-heart-pulse ${e.exhaustion > 0 ? "color-text-gold" : "color-text-lightest"}` }),
										/* @__PURE__ */ m("span", {
											className: "font-label-medium flex1",
											children: [
												_i.exhaustion,
												" (",
												e.exhaustion,
												"/",
												6,
												")"
											]
										}),
										r && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("button", {
											type: "button",
											className: "button button-borderless button-icon-only",
											disabled: e.exhaustion <= 0,
											"aria-label": "Diminuir exaustão",
											onClick: () => {
												i.setExhaustion(e.exhaustion - 1);
											},
											children: /* @__PURE__ */ p("i", { className: "fas fa-minus" })
										}), /* @__PURE__ */ p("button", {
											type: "button",
											className: "button button-borderless button-icon-only",
											disabled: e.exhaustion >= 6,
											"aria-label": "Aumentar exaustão",
											onClick: () => {
												i.setExhaustion(e.exhaustion + 1);
											},
											children: /* @__PURE__ */ p("i", { className: "fas fa-plus" })
										})] })
									]
								})
							})]
						})]
					}),
					r && s.length > 0 && a.conditionsControl && /* @__PURE__ */ m("div", {
						className: "tidy5e-embedded-panel",
						children: [/* @__PURE__ */ p("h4", {
							className: "font-title-small color-text-gold",
							style: { marginBottom: "0.35rem" },
							children: "Condições com duração em combate"
						}), a.conditionsControl({
							ctx: e,
							combatants: s
						})]
					}),
					a.adjustments && /* @__PURE__ */ p("div", {
						className: "tidy5e-embedded-panel",
						children: a.adjustments({ ctx: e })
					})
				]
			})
		})
	});
}
// src/projeto-rpg/tabs/FeaturesTab.tsx
function Za({ ctx: e }) {
	let { sheet: t, canEdit: n, setDetail: r, slots: i } = e, [a, o] = u(""), [s, c] = u(/* @__PURE__ */ new Set()), l = a.trim().toLowerCase(), d = t.pending ?? [], h = t.issues ?? [], g = /* @__PURE__ */ new Map();
	for (let e of t.features) {
		if (l !== "" && !e.feature.name.toLowerCase().includes(l) && !e.source.name.toLowerCase().includes(l)) continue;
		let t = g.get(e.source.name) ?? [];
		t.push(e), g.set(e.source.name, t);
	}
	let _ = (e) => {
		c((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	};
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		"data-tab": "features",
		children: [/* @__PURE__ */ p("div", {
			className: "action-bar",
			children: /* @__PURE__ */ m("div", {
				className: "search-container flex1",
				children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
					type: "search",
					className: "search uninput",
					placeholder: "Filtrar características e talentos…",
					value: a,
					onChange: (e) => {
						o(e.target.value);
					}
				})]
			})
		}), /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: [
				!n && (d.length > 0 || h.length > 0) && /* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel",
					children: [d.length > 0 && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("h4", {
						className: "font-title-small color-text-gold",
						children: "Escolhas pendentes"
					}), /* @__PURE__ */ p("ul", {
						className: "unlist",
						children: d.map((e, t) => /* @__PURE__ */ m("li", {
							className: "font-default-small",
							children: [
								e.source.name,
								": ",
								Q(e.choiceId),
								" (",
								e.count,
								")"
							]
						}, t))
					})] }), h.map((e, t) => /* @__PURE__ */ p("p", {
						className: e.severity === "error" ? "error" : "color-text-lighter font-default-small",
						children: e.message
					}, t))]
				}),
				n && i.buildPanel && /* @__PURE__ */ p("div", {
					className: "tidy5e-embedded-panel",
					children: i.buildPanel({ ctx: e })
				}),
				/* @__PURE__ */ p("div", {
					className: "tidy-table-container",
					children: g.size === 0 ? /* @__PURE__ */ p("div", {
						className: "empty-state-container",
						style: { padding: "1rem" },
						children: /* @__PURE__ */ p("span", {
							className: "color-text-lighter font-default-medium",
							children: "Nenhuma característica encontrada."
						})
					}) : [...g.entries()].map(([t, n]) => /* @__PURE__ */ m("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ p("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ m("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: [/* @__PURE__ */ p("h3", { children: t }), /* @__PURE__ */ p("span", {
									className: "table-header-count",
									children: n.length
								})]
							})
						}), /* @__PURE__ */ p("div", {
							className: "item-table-body",
							children: n.map((t, n) => {
								let i = `${t.source.id}:${t.feature.id}:${n}`, a = `feature:${t.source.id}:${t.feature.id}`, o = e.favorites.has(a), c = s.has(i);
								return /* @__PURE__ */ m("div", {
									className: "tidy-table-row flexcol",
									style: {
										padding: "0.35rem 0.6rem",
										gap: "0.35rem"
									},
									children: [/* @__PURE__ */ m("div", {
										className: "flexrow",
										style: {
											gap: "0.4rem",
											width: "100%"
										},
										children: [
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button button-borderless button-icon-only",
												title: o ? "Remover dos favoritos" : "Fixar nos favoritos",
												onClick: () => {
													e.toggleFavorite(a);
												},
												children: /* @__PURE__ */ p("i", { className: `${o ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
											}),
											/* @__PURE__ */ m("button", {
												type: "button",
												className: "unbutton flexrow flex1",
												style: {
													gap: "0.4rem",
													textAlign: "left",
													alignItems: "center"
												},
												onClick: () => {
													_(i);
												},
												children: [/* @__PURE__ */ p("i", { className: `fas fa-chevron-${c ? "down" : "right"} font-default-small color-text-lighter` }), /* @__PURE__ */ p("span", {
													className: "font-label-medium color-text-default",
													children: t.feature.name
												})]
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button button-borderless button-icon-only",
												title: "Abrir descrição no painel de detalhes",
												onClick: () => {
													r({
														title: t.feature.name,
														text: t.feature.description
													});
												},
												children: /* @__PURE__ */ p("i", { className: "fas fa-circle-info color-text-lighter" })
											})
										]
									}), c && /* @__PURE__ */ p("p", {
										className: "font-default-longform color-text-lighter",
										style: {
											margin: 0,
											paddingLeft: "1.75rem",
											whiteSpace: "pre-wrap"
										},
										children: t.feature.description
									})]
								}, i);
							})
						})]
					}, t))
				})
			]
		})]
	});
}
// src/projeto-rpg/sheets/container-currency.ts
function Qa(e, t) {
	if (e[t.key] !== t.original || !/^\d*$/.test(t.text)) return null;
	let n = t.text === "" ? 0 : Number(t.text);
	return !Number.isSafeInteger(n) || n < 0 || n === e[t.key] ? null : {
		...e,
		[t.key]: n
	};
}
// src/projeto-rpg/tabs/InventoryTab.tsx
var $a = [
	{
		kind: "weapon",
		label: "Armas",
		icon: "fas fa-gavel"
	},
	{
		kind: "armor",
		label: "Armaduras & Escudos",
		icon: "fas fa-shield-halved"
	},
	{
		kind: "magic_item",
		label: "Itens Mágicos",
		icon: "fas fa-wand-sparkles"
	},
	{
		kind: "tool",
		label: "Ferramentas",
		icon: "fas fa-hammer"
	},
	{
		kind: "gear",
		label: "Equipamentos",
		icon: "fas fa-backpack"
	},
	{
		kind: "other",
		label: "Outros itens",
		icon: "fas fa-box"
	}
], eo = [
	{
		key: "pp",
		abbr: "PL",
		label: "Platina"
	},
	{
		key: "gp",
		abbr: "PO",
		label: "Ouro"
	},
	{
		key: "ep",
		abbr: "PE",
		label: "Electro"
	},
	{
		key: "sp",
		abbr: "PP",
		label: "Prata"
	},
	{
		key: "cp",
		abbr: "PC",
		label: "Cobre"
	}
], to = (e) => e.kind === "weapon" || e.kind === "armor" || e.kind === "magic_item";
function no({ ctx: e }) {
	let { character: t, sheet: n, canEdit: r, actions: i, slots: a } = e, [o, s] = u(""), [c, l] = u(!1), [d, f] = u(null), [h, g] = u(/* @__PURE__ */ new Set()), _ = t.inventory.currency, [v, y] = u(null), b = o.trim().toLowerCase(), x = n.inventory.filter((e) => b === "" || e.name.toLowerCase().includes(b)), S = n.attunement.used, C = n.attunement.limit, w = (e) => {
		g((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	};
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		role: "region",
		"aria-label": "Inventário",
		"data-tab": "inventory",
		children: [
			/* @__PURE__ */ m("div", {
				className: "action-bar flexrow",
				style: { gap: "0.5rem" },
				children: [/* @__PURE__ */ m("div", {
					className: "search-container flex1",
					children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
						type: "search",
						className: "search uninput",
						placeholder: "Filtrar inventário…",
						value: o,
						onChange: (e) => {
							s(e.target.value);
						}
					})]
				}), r && a.inventoryDrawer && /* @__PURE__ */ m("button", {
					type: "button",
					className: `button button-small ${c ? "button-primary" : "button-secondary"}`,
					onClick: () => {
						l((e) => !e);
					},
					children: [
						/* @__PURE__ */ p("i", { className: `fas fa-${c ? "times" : "plus"}` }),
						" ",
						c ? "Fechar compêndio" : "Adicionar item"
					]
				})]
			}),
			/* @__PURE__ */ m("div", {
				className: "tab-content",
				children: [c && r && a.inventoryDrawer && /* @__PURE__ */ p("div", {
					className: "tidy5e-embedded-panel",
					children: a.inventoryDrawer({ ctx: e })
				}), /* @__PURE__ */ p("div", {
					className: "tidy-table-container",
					children: x.length === 0 ? /* @__PURE__ */ p("div", {
						className: "empty-state-container",
						style: { padding: "1rem" },
						children: /* @__PURE__ */ p("span", {
							className: "color-text-lighter font-default-medium",
							children: n.inventory.length === 0 ? "O inventário está vazio. Use \"Adicionar item\" para buscar no compêndio." : "Nenhum item corresponde à busca."
						})
					}) : $a.map(({ kind: t, label: n, icon: o }) => {
						let s = x.filter((e) => t === "other" ? !$a.some((t) => t.kind !== "other" && t.kind === e.kind) : e.kind === t);
						if (s.length === 0) return null;
						let c = !h.has(t);
						return /* @__PURE__ */ m("section", {
							className: "tidy-table",
							"data-tidy-section-key": t,
							children: [/* @__PURE__ */ m("header", {
								className: "tidy-table-header-row theme-dark",
								children: [
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
										style: {
											gap: "0.4rem",
											flex: "1 1 0%"
										},
										onClick: () => {
											w(t);
										},
										children: [
											/* @__PURE__ */ p("i", { className: `fas fa-chevron-${c ? "down" : "right"} font-default-small` }),
											/* @__PURE__ */ p("i", { className: o }),
											/* @__PURE__ */ p("h3", { children: n }),
											/* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: s.length
											})
										]
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "5rem",
											justifyContent: "center"
										},
										children: "Qtd"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "7rem",
											justifyContent: "flex-end"
										},
										children: "Controles"
									})
								]
							}), c && /* @__PURE__ */ p("div", {
								className: "item-table-body",
								role: "list",
								children: s.map((t) => {
									let n = `item:${t.instanceId}`, o = e.favorites.has(n);
									return /* @__PURE__ */ m("div", {
										role: "listitem",
										className: "tidy-table-row flexcol",
										style: {
											padding: "0.35rem 0.5rem",
											gap: "0.25rem"
										},
										children: [/* @__PURE__ */ m("div", {
											className: "flexrow",
											style: {
												gap: "0.4rem",
												width: "100%"
											},
											children: [
												/* @__PURE__ */ m("div", {
													className: "tidy-table-cell primary flex1 flexrow",
													style: {
														gap: "0.4rem",
														minWidth: 0
													},
													children: [
														/* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: o ? "Remover dos favoritos" : "Fixar nos favoritos",
															onClick: () => {
																e.toggleFavorite(n);
															},
															children: /* @__PURE__ */ p("i", { className: `${o ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
														}),
														/* @__PURE__ */ m("span", {
															className: "font-label-medium color-text-default",
															style: {
																overflow: "hidden",
																textOverflow: "ellipsis",
																whiteSpace: "nowrap"
															},
															children: [t.name, t.scroll?.spell != null && `: ${t.scroll.spell}`]
														}),
														t.scroll?.problem !== void 0 && /* @__PURE__ */ p("span", {
															className: "pill pill-small",
															children: t.scroll.problem
														}),
														t.scroll?.checkDc !== void 0 && /* @__PURE__ */ m("span", {
															className: "font-default-small color-text-lighter",
															children: ["teste CD ", t.scroll.checkDc]
														}),
														t.equipped && /* @__PURE__ */ p("span", {
															className: "pill pill-small color-text-gold",
															children: "Equipado"
														}),
														t.attuned && /* @__PURE__ */ p("span", {
															className: "pill pill-small color-text-gold",
															children: "Sintonizado"
														})
													]
												}),
												/* @__PURE__ */ m("div", {
													className: "tidy-table-cell flexrow",
													style: {
														width: "5rem",
														justifyContent: "center",
														gap: "0.25rem"
													},
													children: [
														r && /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															"aria-label": "Diminuir quantidade",
															disabled: t.quantity <= 1,
															onClick: () => {
																i.setQuantity(t.instanceId, t.quantity - 1);
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-minus" })
														}),
														/* @__PURE__ */ m("span", {
															className: "font-data-medium",
															children: ["× ", t.quantity]
														}),
														r && /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															"aria-label": "Aumentar quantidade",
															onClick: () => {
																i.setQuantity(t.instanceId, t.quantity + 1);
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-plus" })
														})
													]
												}),
												/* @__PURE__ */ m("div", {
													className: "tidy-table-cell flexrow",
													style: {
														width: "7.5rem",
														justifyContent: "flex-end",
														gap: "0.2rem"
													},
													children: [
														r && t.scroll?.spell != null && /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: "Ler pergaminho",
															"aria-label": "ler",
															onClick: () => {
																i.readItem(t.instanceId);
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-scroll color-text-gold" })
														}),
														r && t.use !== void 0 && a.itemUseForm !== void 0 && /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: "Usar item",
															"aria-label": "usar",
															onClick: () => {
																f(d === t.instanceId ? null : t.instanceId);
															},
															children: /* @__PURE__ */ p("i", { className: `fas fa-bolt ${d === t.instanceId ? "color-text-gold" : "color-text-lightest"}` })
														}),
														r && to(t) && /* @__PURE__ */ p("button", {
															type: "button",
															role: "checkbox",
															"aria-checked": t.equipped,
															className: "button button-borderless button-icon-only",
															title: t.equipped ? "Desequipar" : "Equipar",
															"aria-label": "equipado",
															onClick: () => {
																i.toggleEquip(t.instanceId, !t.equipped);
															},
															children: /* @__PURE__ */ p("i", { className: `fas fa-shield-alt ${t.equipped ? "color-text-gold" : "color-text-lightest"}` })
														}),
														r && t.requiresAttunement && /* @__PURE__ */ p("button", {
															type: "button",
															role: "checkbox",
															"aria-checked": t.attuned,
															className: "button button-borderless button-icon-only",
															title: t.attuned ? "Encerrar sintonia" : "Sintonizar",
															"aria-label": "sintonizado",
															onClick: () => {
																i.toggleAttune(t.instanceId, !t.attuned);
															},
															children: /* @__PURE__ */ p("i", { className: `fas fa-sun ${t.attuned ? "color-text-gold" : "color-text-lightest"}` })
														}),
														r && /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: "Remover item",
															"aria-label": "Remover item",
															onClick: () => {
																i.removeItem(t.instanceId);
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
														})
													]
												})
											]
										}), r && ((t.charges !== void 0 || t.spells !== void 0) && a.itemChargesControl !== void 0 || t.use !== void 0 && d === t.instanceId && a.itemUseForm !== void 0) && /* @__PURE__ */ m("div", {
											className: "flexrow",
											style: {
												gap: "0.5rem",
												paddingLeft: "1.75rem",
												flexWrap: "wrap"
											},
											children: [(t.charges !== void 0 || t.spells !== void 0) && a.itemChargesControl?.({
												ctx: e,
												line: t
											}), t.use !== void 0 && d === t.instanceId && a.itemUseForm?.({
												ctx: e,
												line: t,
												onDone: () => {
													f(null);
												}
											})]
										})]
									}, t.instanceId);
								})
							})]
						}, t);
					})
				})]
			}),
			/* @__PURE__ */ m("div", {
				className: "sheet-footer flexrow inventory-footer footer-pinned",
				children: [
					/* @__PURE__ */ p("div", {
						className: "footer-content-left flexrow flexshrink",
						children: /* @__PURE__ */ m("div", {
							className: `attunement-tracker flexshrink pill pill-medium${S > 0 ? " attuned" : ""}${S > C ? " overattuned" : ""}`,
							title: "Itens sintonizados",
							children: [
								/* @__PURE__ */ p("i", { className: `fa-sun ${S > 0 ? "fas highlighted color-icon-theme-highlight" : "far color-text-lighter"}` }),
								/* @__PURE__ */ p("span", {
									className: "value font-data-medium",
									children: S
								}),
								/* @__PURE__ */ p("span", {
									className: "separator",
									children: "/"
								}),
								/* @__PURE__ */ p("span", {
									className: "max font-label-medium",
									children: C
								}),
								/* @__PURE__ */ p("span", {
									className: "font-label-medium color-text-lighter",
									children: "Sinton."
								})
							]
						})
					}),
					/* @__PURE__ */ p("div", {
						className: "currency-container flexrow flex1",
						children: eo.map(({ key: e, abbr: t, label: n }) => /* @__PURE__ */ m("label", {
							className: "input-group",
							title: n,
							children: [
								/* @__PURE__ */ p("i", {
									className: `currency ${e}`,
									"aria-label": n
								}),
								/* @__PURE__ */ p("input", {
									type: "text",
									inputMode: "numeric",
									className: `currency-item uninput currency-${e}`,
									value: v?.key === e ? v.text : _[e],
									disabled: !r,
									onChange: (t) => {
										let n = t.target.value;
										/^\d*$/.test(n) && y((t) => ({
											key: e,
											text: n,
											original: t?.key === e ? t.original : _[e]
										}));
									},
									onBlur: () => {
										if (y(null), !r || v?.key !== e) return;
										let t = Qa(_, v);
										t && i.updateCurrency(t);
									},
									onKeyDown: (e) => {
										e.key === "Enter" && e.currentTarget.blur();
									}
								}),
								/* @__PURE__ */ p("span", {
									className: `denomination ${e}`,
									"data-denom": e,
									children: t
								})
							]
						}, e))
					}),
					r && a.inventoryDrawer && /* @__PURE__ */ p("div", {
						className: "footer-content-right flexrow flexshrink",
						children: /* @__PURE__ */ p("button", {
							type: "button",
							"aria-label": "Adicionar item",
							title: "Adicionar item do compêndio",
							className: "button button-icon-only button-primary item-create flexshrink",
							onClick: () => {
								l((e) => !e);
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-plus" })
						})
					})
				]
			})
		]
	});
}
// src/projeto-rpg/tabs/JournalTab.tsx
function ro(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		if (!t) return [];
		let n = JSON.parse(t);
		return Array.isArray(n) ? n : [];
	} catch {
		return [];
	}
}
function io({ ctx: e }) {
	let { character: t, canEdit: n, theme: i } = e, a = ie("vtt:tidy5e:journal", {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, t.id), [o, s] = u(() => ro(a)), [c, l] = u(() => o[0]?.id ?? null), [d, h] = u(""), { openMenu: g } = Li(), _ = r((e) => {
		s((t) => {
			let n = e(t);
			try {
				globalThis.localStorage?.setItem(a, JSON.stringify(n));
			} catch {}
			return n;
		});
	}, [a]), v = () => {
		let e = {
			id: `jrn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
			title: `Anotação ${o.length + 1}`,
			content: "",
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		_((t) => [e, ...t]), l(e.id);
	}, y = (e) => {
		_((t) => t.filter((t) => t.id !== e)), l((t) => t === e ? null : t);
	}, b = d.trim().toLowerCase(), x = o.filter((e) => b === "" || e.title.toLowerCase().includes(b) || e.content.toLowerCase().includes(b)), S = o.find((e) => e.id === c) ?? x[0] ?? null;
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		"data-tab": "journal",
		children: [/* @__PURE__ */ p(Ca, {
			value: d,
			placeholder: "Buscar no diário…",
			onChange: h,
			trailing: n ? /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-primary button-small",
				onClick: v,
				children: [/* @__PURE__ */ p("i", { className: "fas fa-plus" }), " Nova Anotação"]
			}) : null
		}), /* @__PURE__ */ m("div", {
			className: "tab-content",
			style: {
				display: "flex",
				gap: "0.75rem",
				minHeight: 0
			},
			children: [/* @__PURE__ */ p("div", {
				style: {
					width: "14rem",
					flexShrink: 0,
					overflowY: "auto"
				},
				children: /* @__PURE__ */ m("section", {
					className: "tidy-table",
					children: [/* @__PURE__ */ p("header", {
						className: "tidy-table-header-row theme-dark",
						children: /* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell header-label-cell primary",
							children: [/* @__PURE__ */ p("h3", { children: "Entradas" }), /* @__PURE__ */ p("span", {
								className: "table-header-count",
								children: x.length
							})]
						})
					}), /* @__PURE__ */ p("div", {
						className: "item-table-body",
						children: x.length === 0 ? /* @__PURE__ */ p("div", {
							className: "empty-state-container",
							style: { padding: "0.75rem" },
							children: /* @__PURE__ */ p("span", {
								className: "color-text-lighter font-default-small",
								children: "Nenhuma anotação ainda."
							})
						}) : x.map((e) => {
							let t = S?.id === e.id;
							return /* @__PURE__ */ p("div", {
								className: `tidy-table-row flexrow${t ? " active" : ""}`,
								style: {
									padding: "0.4rem 0.55rem",
									background: t ? "rgba(159, 146, 117, 0.2)" : void 0
								},
								onContextMenu: (t) => {
									g(t, Gi({
										canEdit: n,
										onOpen: () => {
											l(e.id);
										},
										onDelete: () => {
											y(e.id);
										}
									}), i);
								},
								children: /* @__PURE__ */ m("button", {
									type: "button",
									className: "unbutton flex1 truncate font-label-medium",
									style: { textAlign: "left" },
									onClick: () => {
										l(e.id);
									},
									children: [/* @__PURE__ */ p("i", {
										className: "fas fa-book-open color-text-gold",
										style: { marginRight: "0.35rem" }
									}), e.title]
								})
							}, e.id);
						})
					})]
				})
			}), /* @__PURE__ */ p("div", {
				className: "flexcol flex1",
				style: {
					gap: "0.5rem",
					minWidth: 0
				},
				children: S ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("div", {
					className: "flexrow",
					style: { gap: "0.5rem" },
					children: [/* @__PURE__ */ p("input", {
						type: "text",
						className: "flex1 font-title-small",
						disabled: !n,
						value: S.title,
						onChange: (e) => {
							let t = e.target.value;
							_((e) => e.map((e) => e.id === S.id ? {
								...e,
								title: t,
								updatedAt: (/* @__PURE__ */ new Date()).toISOString()
							} : e));
						},
						style: {
							background: "rgba(0,0,0,0.2)",
							border: "1px solid rgba(159, 146, 117, 0.35)",
							borderRadius: "4px",
							padding: "0.35rem 0.55rem"
						}
					}), n && /* @__PURE__ */ p("button", {
						type: "button",
						className: "button button-secondary button-small",
						title: "Excluir anotação",
						onClick: () => {
							y(S.id);
						},
						children: /* @__PURE__ */ p("i", { className: "fas fa-trash" })
					})]
				}), /* @__PURE__ */ p("textarea", {
					rows: 14,
					disabled: !n,
					placeholder: "Escreva notas da campanha, pistas, aliados…",
					value: S.content,
					onChange: (e) => {
						let t = e.target.value;
						_((e) => e.map((e) => e.id === S.id ? {
							...e,
							content: t,
							updatedAt: (/* @__PURE__ */ new Date()).toISOString()
						} : e));
					},
					style: {
						width: "100%",
						flex: "1 1 0%",
						resize: "vertical",
						background: "rgba(0,0,0,0.2)",
						color: "var(--t5e-color-text-default)",
						border: "1px solid rgba(159, 146, 117, 0.35)",
						borderRadius: "4px",
						padding: "0.55rem",
						fontFamily: "var(--t5e-font-family-longform)"
					}
				})] }) : /* @__PURE__ */ p("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ p("span", {
						className: "color-text-lighter font-default-medium",
						children: "Selecione ou crie uma anotação no diário."
					})
				})
			})]
		})]
	});
}
// src/projeto-rpg/tabs/SpellbookTab.tsx
function ao({ ctx: e }) {
	let { sheet: t, sheetView: n, canEdit: r, setDetail: i, slots: a } = e, { names: o } = n, [s, c] = u(""), [l, d] = u(!1), h = s.trim().toLowerCase(), { classes: g, granted: _ } = t.spellcasting, v = g.length > 0 || _.length > 0, y = r && v && (a.concentrationControl !== void 0 || a.spellSlotsControl !== void 0 || a.castSpellForm !== void 0);
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		"data-tab": "spellbook",
		children: [
			/* @__PURE__ */ m("div", {
				className: "action-bar flexrow",
				style: { gap: "0.5rem" },
				children: [/* @__PURE__ */ m("div", {
					className: "search-container flex1",
					children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
						type: "search",
						className: "search uninput",
						placeholder: "Filtrar magias…",
						value: s,
						onChange: (e) => {
							c(e.target.value);
						}
					})]
				}), y && /* @__PURE__ */ m("button", {
					type: "button",
					className: `button button-small ${l ? "button-primary" : "button-secondary"}`,
					onClick: () => {
						d((e) => !e);
					},
					children: [
						/* @__PURE__ */ p("i", { className: `fas fa-${l ? "times" : "wand-sparkles"}` }),
						" ",
						l ? "Fechar espaços" : "Espaços & Conjurar"
					]
				})]
			}),
			/* @__PURE__ */ p("div", {
				className: "tab-content",
				children: v ? /* @__PURE__ */ m("div", {
					className: "tidy-table-container",
					children: [
						l && y && /* @__PURE__ */ m(f, { children: [(a.concentrationControl || a.spellSlotsControl) && /* @__PURE__ */ m("div", {
							className: "tidy5e-embedded-panel",
							children: [a.concentrationControl?.({ ctx: e }), a.spellSlotsControl?.({ ctx: e })]
						}), r && a.castSpellForm && /* @__PURE__ */ p("div", {
							className: "tidy5e-embedded-panel",
							children: a.castSpellForm({ ctx: e })
						})] }),
						g.map((e) => {
							let n = e.cantrips.map((e) => ({
								id: e,
								name: $(e, o)
							})).filter((e) => h === "" || e.name.toLowerCase().includes(h)), r = e.spells.map((e) => ({
								id: e,
								name: $(e, o)
							})).filter((e) => h === "" || e.name.toLowerCase().includes(h));
							return /* @__PURE__ */ m("div", {
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "0.5rem"
								},
								children: [n.length > 0 && /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ m("h3", { children: ["Truques — ", $(e.classId, o)] }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: n.length
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: n.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.35rem 0.65rem" },
											children: [/* @__PURE__ */ m("span", {
												className: "font-label-medium color-text-default flex1",
												children: [/* @__PURE__ */ p("i", {
													className: "fas fa-sparkles color-text-gold",
													style: { marginRight: "0.4rem" }
												}), e.name]
											}), /* @__PURE__ */ p("span", {
												className: "font-default-small color-text-lighter",
												children: "Truque"
											})]
										}, e.id))
									})]
								}), r.length > 0 && /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ m("h3", { children: ["Magias — ", $(e.classId, o)] }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: r.length
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: r.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.35rem 0.65rem" },
											children: [/* @__PURE__ */ m("span", {
												className: "font-label-medium color-text-default flex1",
												children: [/* @__PURE__ */ p("i", {
													className: "fas fa-hat-wizard color-text-gold",
													style: { marginRight: "0.4rem" }
												}), e.name]
											}), t.spellcasting.concentration.includes(e.id) && /* @__PURE__ */ p("span", {
												className: "pill pill-small color-text-gold",
												children: "Concentração"
											})]
										}, e.id))
									})]
								})]
							}, e.classId);
						}),
						_.length > 0 && /* @__PURE__ */ m("section", {
							className: "tidy-table",
							children: [/* @__PURE__ */ p("header", {
								className: "tidy-table-header-row theme-dark",
								children: /* @__PURE__ */ m("div", {
									className: "tidy-table-header-cell header-label-cell primary",
									children: [/* @__PURE__ */ p("h3", { children: "Magias Concedidas" }), /* @__PURE__ */ p("span", {
										className: "table-header-count",
										children: _.length
									})]
								})
							}), /* @__PURE__ */ p("div", {
								className: "item-table-body",
								children: _.filter((e) => h === "" || $(e.spellId, o).toLowerCase().includes(h)).map((e, t) => /* @__PURE__ */ m("div", {
									className: "tidy-table-row flexrow",
									style: { padding: "0.35rem 0.65rem" },
									children: [/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-default flex1",
										children: $(e.spellId, o)
									}), /* @__PURE__ */ p("span", {
										className: "font-default-small color-text-lighter",
										children: e.source.name
									})]
								}, `${e.spellId}-${t}`))
							})]
						})
					]
				}) : /* @__PURE__ */ p("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ p("span", {
						className: "color-text-lighter font-default-medium",
						children: "Este personagem ainda não possui conjuração ou magias concedidas."
					})
				})
			}),
			g.length > 0 && /* @__PURE__ */ p("div", {
				className: `sheet-footer spellbook-footer flexrow${g.length > 1 ? " multiclass" : ""}`,
				children: /* @__PURE__ */ p("div", {
					className: "sheet-footer-left spellcasting-cards flexrow",
					style: {
						gap: "0.5rem",
						flexWrap: "wrap"
					},
					children: g.map((e) => /* @__PURE__ */ m("div", {
						className: "spellcasting-class-card flexrow",
						style: {
							gap: "0.75rem",
							padding: "0.35rem 0.65rem"
						},
						children: [
							/* @__PURE__ */ p("span", {
								className: "font-title-small color-text-gold",
								children: $(e.classId, o)
							}),
							/* @__PURE__ */ p("span", {
								className: "font-label-medium color-text-lighter",
								children: mi[e.ability].short.toUpperCase()
							}),
							/* @__PURE__ */ m("button", {
								type: "button",
								className: "unbutton font-data-medium color-text-default",
								title: "Ver conta do ataque mágico",
								onClick: () => {
									i({
										title: `Ataque mágico (${$(e.classId, o)})`,
										stat: e.attack,
										signedTotal: !0
									});
								},
								children: ["Atq ", Si(e.attack.total)]
							}),
							/* @__PURE__ */ m("button", {
								type: "button",
								className: "unbutton font-data-medium color-text-default",
								title: "Ver conta da CD de magia",
								onClick: () => {
									i({
										title: `CD de magia (${$(e.classId, o)})`,
										stat: e.saveDc,
										signedTotal: !1
									});
								},
								children: ["CD ", e.saveDc.total]
							}),
							/* @__PURE__ */ m("span", {
								className: "font-default-small color-text-lighter",
								children: [e.preparedSpells, " prep."]
							})
						]
					}, e.classId))
				})
			})
		]
	});
}
// src/projeto-rpg/TidyCharacterSheet.tsx
var oo = {};
function so(e, t, n) {
	let [r, i] = u(null);
	return a(() => {
		let r = !0, a = (a) => {
			r && i({
				api: e,
				characterId: t,
				revision: n,
				load: a
			});
		};
		return e.loadCharacterSheet(t).then((e) => a(e.ok ? {
			status: "ready",
			view: e.value
		} : {
			status: "error",
			message: e.error.message
		}), (e) => a({
			status: "error",
			message: e instanceof Error ? e.message : String(e)
		})), () => {
			r = !1;
		};
	}, [
		e,
		t,
		n
	]), r?.api === e && r.characterId === t && r.revision === n ? r.load : { status: "loading" };
}
function co(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return /* @__PURE__ */ new Set();
		let n = JSON.parse(t);
		return Array.isArray(n) ? new Set(n.filter((e) => typeof e == "string")) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function lo(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return ta;
		let n = JSON.parse(t);
		return typeof n != "object" || !n ? ta : {
			...ta,
			...n
		};
	} catch {
		return ta;
	}
}
function uo(e) {
	let t = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	};
	return /* @__PURE__ */ p(fe, {
		scope: t,
		children: /* @__PURE__ */ p(fo, { ...e }, ie("character-sheet", t, e.characterId, e.view.info.role, e.view.state.characters[e.characterId]?.ownerId ?? ""))
	});
}
function fo({ view: e, characterId: t, onClose: n, floating: i = !1, api: s = li, slots: d = oo, rollState: h }) {
	let g = e.state.characters[t], _ = e.info.role === "gm", v = g !== void 0 && (_ || g.ownerId === e.info.playerId), y = so(s, t, c(() => JSON.stringify(g ?? null), [g])), [C, w] = u("actions"), [E, D] = u(!0), [ee, O] = u(!1), [k, A] = u(s.config.defaultTheme), te = si({
		id: t,
		documentName: "Actor",
		type: "character"
	}), [ne, re] = u(te.portraitShape ?? s.config.defaultPortraitShape), [ae, M] = u(!1), [N, oe] = u(!1), [P, se] = u(null), [F, ce] = u(null), le = {
		campaignId: e.state.campaign.id,
		playerId: e.info.playerId
	}, ue = ie("vtt:tidy5e:favorites", le, t), de = ie("vtt:tidy5e:bio", le, t), [fe, I] = u(() => co(ue)), [pe, me] = u(() => lo(de));
	a(() => {
		s.adapter.setUserIsGm(_);
	}, [s, _]);
	let he = c(() => ({
		roller: da(t, s.adapter, ce),
		error: F
	}), [
		t,
		s.adapter,
		F
	]), ge = h ?? he, L = v ? ge.roller : void 0;
	a(() => {
		g || n();
	}, [g, n]);
	let R = o(), _e = l(null);
	b(_e, i, () => {
		P === null ? n() : se(null);
	});
	let z = r((e) => {
		I((t) => {
			let n = new Set(t);
			n.has(e) ? n.delete(e) : n.add(e);
			try {
				window.localStorage.setItem(ue, JSON.stringify([...n]));
			} catch {}
			return n;
		});
	}, [ue]), B = r((e, t) => {
		me((n) => {
			let r = {
				...n,
				[e]: t
			};
			try {
				window.localStorage.setItem(de, JSON.stringify(r));
			} catch {}
			return r;
		});
	}, [de]), ve = y.status === "ready" ? y.view : null, V = ve?.sheet ?? null, H = c(() => {
		if (!g || !ve || !V) return null;
		let n = la(V, g), r = ca(V, g), i = ua(ve, V), a = pa({
			character: g,
			sheet: V,
			adapter: s.adapter,
			roller: L,
			onError: ce
		});
		return {
			api: s,
			adapter: s.adapter,
			slots: d,
			view: e,
			character: g,
			sheetView: ve,
			sheet: V,
			ownerName: e.state.players[g.ownerId]?.displayName ?? "Desconhecido",
			isGm: _,
			canEdit: v,
			unlocked: ee,
			setUnlocked: O,
			theme: k,
			setTheme: A,
			portraitSrc: na(e, t),
			portraitShape: ne,
			setPortraitShape: re,
			showDeathSaves: ae || n.value === 0 && n.max > 0,
			setShowDeathSaves: M,
			hp: n,
			hd: r,
			exhaustion: g.conditions.exhaustion,
			isConcentrating: g.concentration !== null,
			concentrationSave: ea(V.saves.con.total),
			initiative: ea(V.initiative.total),
			proficiencyBonus: ea(V.proficiencyBonus),
			abilities: ra(V),
			skills: ia(V),
			speeds: aa(V),
			senses: oa(V),
			classes: sa(V, ve.names),
			speciesName: i.speciesName,
			backgroundName: i.backgroundName,
			sizeLabel: i.sizeLabel,
			rolls: ge,
			roller: L,
			actions: a,
			detail: P,
			setDetail: se,
			errorBanner: F,
			setErrorBanner: ce,
			favorites: fe,
			toggleFavorite: z,
			bioStub: pe,
			setBioStubField: B
		};
	}, [
		s,
		d,
		g,
		ve,
		V,
		e,
		t,
		_,
		v,
		ee,
		k,
		ne,
		ae,
		ge,
		L,
		P,
		F,
		fe,
		z,
		pe,
		B
	]);
	if (!g) return null;
	let ye = e.state.players[g.ownerId]?.displayName ?? "Desconhecido", be = v && d.abilityScoresEditor !== void 0 && (g.baseScores === null || N), xe = H ? s.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, H)) : [], Se = H ? s.getRegisteredCharacterTabs().filter((e) => x(e.id, e.enabled, H)) : [], Ce = H ? s.getRegisteredCharacterContent().filter((e) => x(e.id, e.enabled, H)) : [], we = Se.find((e) => e.id === C), Te = /* @__PURE__ */ m("div", {
		className: `tidy5e-sheet application quadrone actor character themed ${k}${i ? " floating" : ""}`,
		"data-tidy-sheet-id": t,
		"data-tidy-theme-scope": j(le),
		ref: _e,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !i,
		"aria-labelledby": R,
		children: [
			/* @__PURE__ */ m("div", {
				className: "window-header",
				children: [/* @__PURE__ */ m("div", {
					className: "window-header-left",
					children: [
						/* @__PURE__ */ p("i", { className: "fas fa-scroll color-text-gold" }),
						/* @__PURE__ */ p("h2", {
							id: R,
							className: "window-title",
							children: g.name
						}),
						/* @__PURE__ */ m("span", {
							className: "font-default-small color-text-lighter",
							children: [
								"(",
								ye,
								")"
							]
						})
					]
				}), /* @__PURE__ */ m("div", {
					className: "window-controls",
					children: [
						xe.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							className: "header-control",
							title: e.label,
							"aria-label": e.label,
							onClick: () => {
								S(e.id, e.onClick, H, ce);
							},
							children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", { children: e.label })]
						}, e.id)),
						v && /* @__PURE__ */ m("button", {
							type: "button",
							className: `header-control${ee ? " active" : ""}`,
							title: ee ? "Alternar para Modo Jogo (bloquear edição)" : "Alternar para Modo Edição",
							onClick: () => {
								O((e) => !e);
							},
							children: [/* @__PURE__ */ p("i", { className: `fas fa-${ee ? "lock-open" : "lock"}` }), /* @__PURE__ */ p("span", { children: ee ? "Edição" : "Jogo" })]
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							className: "header-control",
							title: k === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
							onClick: () => {
								A((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
							},
							children: /* @__PURE__ */ p("i", { className: `fas fa-${k === "theme-dark" ? "sun" : "moon"}` })
						}),
						v && /* @__PURE__ */ p("button", {
							type: "button",
							className: "header-control danger",
							title: "Excluir personagem",
							"aria-label": "Excluir personagem",
							onClick: () => {
								window.confirm(`Excluir ${g.name}? Isso não pode ser desfeito.`) && H && H.actions.remove();
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-trash" })
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							className: "header-control",
							"aria-label": "Fechar ficha",
							title: "Fechar ficha (Esc)",
							onClick: n,
							children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
						})
					]
				})]
			}),
			/* @__PURE__ */ m("div", {
				className: "window-content",
				children: [
					F && /* @__PURE__ */ m("div", {
						className: "flexrow",
						role: "alert",
						style: {
							padding: "0.4rem 0.85rem",
							background: "rgba(154, 42, 48, 0.35)",
							borderBottom: "1px solid rgba(255, 120, 120, 0.35)",
							color: "#ffd5d7",
							gap: "0.5rem"
						},
						children: [
							/* @__PURE__ */ p("i", { className: "fas fa-triangle-exclamation" }),
							/* @__PURE__ */ p("span", {
								className: "flex1 font-default-small",
								children: F
							}),
							/* @__PURE__ */ p("button", {
								type: "button",
								className: "unbutton",
								"aria-label": "Dispensar aviso",
								onClick: () => {
									ce(null);
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
							})
						]
					}),
					be && d.abilityScoresEditor && /* @__PURE__ */ p("div", {
						style: {
							padding: "0.75rem 1rem",
							overflowY: "auto"
						},
						children: /* @__PURE__ */ p("div", {
							className: "tidy5e-embedded-panel",
							children: d.abilityScoresEditor({
								character: g,
								isGm: _,
								onDone: () => {
									oe(!1);
								}
							})
						})
					}),
					y.status === "loading" && /* @__PURE__ */ p("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ p("p", {
							className: "color-text-lighter",
							children: "Calculando a ficha…"
						})
					}),
					y.status === "error" && /* @__PURE__ */ p("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ p("p", {
							className: "error",
							children: y.message
						})
					}),
					y.status === "ready" && y.view.sheet === null && !v && /* @__PURE__ */ p("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ p("p", {
							className: "color-text-lighter",
							children: "Os atributos ainda não foram definidos."
						})
					}),
					H && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(Ni, {
						ctx: H,
						activeTab: C,
						onSelectTab: w,
						customTabs: Se,
						sidebarExpanded: E,
						onToggleSidebar: () => {
							D((e) => !e);
						},
						onOpenScoreEditor: () => {
							oe(!0);
						}
					}), /* @__PURE__ */ p("div", {
						className: "sheet-body",
						children: /* @__PURE__ */ m("div", {
							className: "main-content",
							children: [/* @__PURE__ */ p($i, {
								ctx: H,
								expanded: E
							}), /* @__PURE__ */ m("div", {
								className: "tidy-tab-contents",
								children: [
									C === "actions" && /* @__PURE__ */ p(ma, { ctx: H }),
									C === "attributes" && /* @__PURE__ */ p(Va, { ctx: H }),
									C === "inventory" && /* @__PURE__ */ p(no, { ctx: H }),
									C === "spellbook" && /* @__PURE__ */ p(ao, { ctx: H }),
									C === "features" && /* @__PURE__ */ p(Za, { ctx: H }),
									C === "effects" && /* @__PURE__ */ p(Xa, { ctx: H }),
									C === "biography" && /* @__PURE__ */ p(Ya, { ctx: H }),
									C === "journal" && /* @__PURE__ */ p(io, { ctx: H }),
									C === "bastion" && /* @__PURE__ */ p(Ga, { ctx: H }),
									we && /* @__PURE__ */ p("div", {
										className: "tidy-tab active",
										"data-tab": we.id,
										children: /* @__PURE__ */ p("div", {
											className: "tab-content",
											children: /* @__PURE__ */ p(T, {
												id: we.id,
												render: we.render,
												context: H
											})
										})
									}),
									Ce.length > 0 && /* @__PURE__ */ p("div", {
										className: "tidy5e-custom-content",
										children: Ce.map((e) => /* @__PURE__ */ p("div", {
											"data-tidy-custom-content": e.id,
											children: /* @__PURE__ */ p(T, {
												id: e.id,
												render: e.render,
												context: H
											})
										}, e.id))
									})
								]
							})]
						})
					})] })
				]
			}),
			P && /* @__PURE__ */ m("aside", {
				className: "tidy5e-detail-drawer",
				"aria-label": "Detalhes",
				children: [/* @__PURE__ */ m("div", {
					className: "tidy5e-detail-drawer-header",
					children: [/* @__PURE__ */ p("h4", { children: P.title }), /* @__PURE__ */ p("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Fechar detalhes",
						onClick: () => {
							se(null);
						},
						children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
					})]
				}), "text" in P ? /* @__PURE__ */ p("p", {
					className: "font-default-longform",
					style: {
						margin: 0,
						whiteSpace: "pre-wrap"
					},
					children: P.text
				}) : /* @__PURE__ */ m("table", {
					className: "breakdown",
					children: [/* @__PURE__ */ p("tbody", { children: P.stat.parts.map((e, t) => /* @__PURE__ */ m("tr", { children: [/* @__PURE__ */ p("td", { children: e.label }), /* @__PURE__ */ p("td", { children: Si(e.value) })] }, t)) }), /* @__PURE__ */ p("tfoot", { children: /* @__PURE__ */ m("tr", { children: [/* @__PURE__ */ p("td", { children: "Total" }), /* @__PURE__ */ p("td", { children: P.signedTotal ? Si(P.stat.total) : P.stat.total })] }) })]
				})]
			})
		]
	});
	return /* @__PURE__ */ p(Ii, { children: i ? Te : /* @__PURE__ */ p("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && n();
		},
		children: Te
	}) });
}
// src/projeto-rpg/sheets/SheetWindow.tsx
function po({ sheetClass: e, sheetId: t, floating: n = !1, title: r, subtitle: i, iconClass: a = "fas fa-scroll", theme: o, onToggleTheme: s, canEdit: c = !1, unlocked: u = !1, onToggleUnlocked: d, headerControls: f = [], controlContext: h, extraHeaderActions: g, errorBanner: _, onDismissError: v, onClose: y, children: x }) {
	let { scope: C } = I(), w = l(null);
	b(w, n, y);
	let T = /* @__PURE__ */ m("div", {
		className: `tidy5e-sheet application quadrone ${e} themed ${o}${n ? " floating" : ""}`,
		...t ? { "data-tidy-sheet-id": t } : {},
		"data-tidy-theme-scope": C ? j(C) : void 0,
		ref: w,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !n,
		"aria-label": r,
		children: [/* @__PURE__ */ m("div", {
			className: "window-header",
			children: [/* @__PURE__ */ m("div", {
				className: "window-header-left",
				children: [
					/* @__PURE__ */ p("i", { className: `${a} color-text-gold` }),
					/* @__PURE__ */ p("h2", {
						className: "window-title",
						children: r
					}),
					i && /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-lighter",
						children: [
							"(",
							i,
							")"
						]
					})
				]
			}), /* @__PURE__ */ m("div", {
				className: "window-controls",
				children: [
					f.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						className: "header-control",
						title: e.label,
						"aria-label": e.label,
						onClick: () => {
							S(e.id, e.onClick, h);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", { children: e.label })]
					}, e.id)),
					g,
					c && d && /* @__PURE__ */ m("button", {
						type: "button",
						className: `header-control${u ? " active" : ""}`,
						title: u ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						onClick: d,
						children: [/* @__PURE__ */ p("i", { className: `fas fa-${u ? "lock-open" : "lock"}` }), /* @__PURE__ */ p("span", { children: u ? "Edição" : "Jogo" })]
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "header-control",
						title: o === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
						onClick: s,
						children: /* @__PURE__ */ p("i", { className: `fas fa-${o === "theme-dark" ? "sun" : "moon"}` })
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "header-control",
						"aria-label": "Fechar ficha",
						title: "Fechar ficha (Esc)",
						onClick: y,
						children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
					})
				]
			})]
		}), /* @__PURE__ */ m("div", {
			className: "window-content",
			children: [_ && /* @__PURE__ */ m("div", {
				className: "flexrow",
				role: "alert",
				style: {
					padding: "0.4rem 0.85rem",
					background: "rgba(154, 42, 48, 0.35)",
					borderBottom: "1px solid rgba(255, 120, 120, 0.35)",
					color: "#ffd5d7",
					gap: "0.5rem"
				},
				children: [
					/* @__PURE__ */ p("i", { className: "fas fa-triangle-exclamation" }),
					/* @__PURE__ */ p("span", {
						className: "flex1 font-default-small",
						children: _
					}),
					v && /* @__PURE__ */ p("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Dispensar aviso",
						onClick: v,
						children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
					})
				]
			}), x]
		})]
	});
	return /* @__PURE__ */ p(Ri, { children: n ? T : /* @__PURE__ */ p("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && y();
		},
		children: T
	}) });
}
// src/projeto-rpg/sheets/TidyNpcSheet.tsx
var mo = [
	{
		activation: "action",
		title: "Ações",
		icon: "fas fa-dice-d20"
	},
	{
		activation: "bonus_action",
		title: "Ações Bônus",
		icon: "fas fa-bolt"
	},
	{
		activation: "reaction",
		title: "Reações",
		icon: "fas fa-shield-halved"
	},
	{
		activation: "legendary",
		title: "Ações Lendárias",
		icon: "fas fa-crown"
	}
], ho = {
	day: "por dia",
	short_rest: "por descanso curto/longo",
	long_rest: "por descanso longo",
	turn: "por turno",
	round: "por rodada"
};
function go(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function _o(e) {
	return Math.floor((e - 10) / 2);
}
function vo(e, t, n) {
	if ("recharge" in e) {
		let n = t > 0 ? 0 : 1;
		return {
			text: `Recarga ${e.recharge === 6 ? "6" : `${e.recharge}–6`}${n === 0 ? " · gasta" : ""}`,
			available: n
		};
	}
	let r = n && e.lairCount !== void 0 ? e.lairCount : e.count, i = Math.max(0, r - t);
	return {
		text: `${i}/${r} ${ho[e.per] ?? e.per}`,
		available: i
	};
}
function yo(e) {
	return e.persistenceScope ? /* @__PURE__ */ p(fe, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ p(bo, { ...e })
	}) : /* @__PURE__ */ p(bo, { ...e });
}
function bo(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.token?.id,
		e.token?.monsterId,
		e.block?.creature.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(xo, { ...e }) }, n);
}
function xo({ token: e, block: t, isGm: n = !1, floating: r = !1, onClose: i, api: o = li }) {
	let [s, c] = u(null), { scope: l } = I(), [d, h] = u(null), [g, _] = u("statblock"), [v, y] = u(o.config.defaultTheme), [b, S] = u(""), [C, w] = u(null), { openMenu: E } = Li(), D = e?.id ?? t?.creature.id ?? "npc";
	si({
		id: D,
		documentName: "Actor",
		type: "npc"
	});
	let ee = l ? ie("vtt:tidy5e:npc-journal", l, D) : `vtt:tidy5e:npc-journal:${D}`, [O, k] = u(() => {
		try {
			return globalThis.localStorage?.getItem(ee) ?? "";
		} catch {
			return "";
		}
	}), A = e?.monsterId ?? null, te = s?.api === o && s.monsterId === A ? s : null, ne = t === void 0 ? te?.block ?? null : t, re = t === void 0 && A !== null && te === null;
	a(() => {
		if (t !== void 0 || !A) return;
		let e = !0, n = (t, n) => {
			e && (c({
				api: o,
				monsterId: A,
				block: t
			}), h(n));
		};
		return o.loadMonsterBlock(A).then((e) => e.ok ? n(e.value, e.value === null ? "Este monstro não está no compêndio." : null) : n(null, e.error.message), (e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			e = !1;
		};
	}, [
		o,
		A,
		t
	]);
	let j = ne?.creature ?? null, ae = ne?.spells ?? [], M = ne?.defenses, N = e?.id, oe = e?.uses ?? {
		spent: {},
		lair: !1
	}, P = e?.conditions ?? {
		active: [],
		exhaustion: 0
	}, se = new Set(P.active.map((e) => e.condition)), F = e?.hp?.max ?? j?.hp.average ?? 0, ce = e?.hp?.current ?? F, le = e?.hp?.temp ?? 0, ue = F > 0 ? Math.max(0, Math.min(100, Math.round(ce / F * 100))) : 0, de = n && N !== void 0, fe = e?.image ? `vtt-asset://${e.image}` : null, pe = e?.name ?? j?.name ?? "PdM / Monstro", me = {
		sheetKind: "npc",
		token: e,
		block: ne,
		isGm: n
	}, he = o.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, me)), ge = o.getRegisteredNpcTabs().filter((e) => x(e.id, e.enabled, me)), L = ge.find((e) => e.id === g), R = (e) => {
		e.then((e) => {
			h(e);
		}, (e) => h(e instanceof Error ? e.message : String(e)));
	}, _e = () => {
		let e = C?.trim() ?? "";
		if (w(null), !N || e === "") return;
		let t = /^[+-]?\d+$/.test(e) ? Number(e) : NaN, n = /^[+-]/.test(e) ? t : t - ce;
		!Number.isSafeInteger(t) || !Number.isSafeInteger(n) ? h("Informe um número inteiro válido de pontos de vida.") : n !== 0 && R(o.adapter.changeTokenHitPoints(N, n < 0 ? "damage" : "healing", Math.abs(n)));
	}, z = b.trim().toLowerCase(), B = (e, t) => z === "" || e.toLowerCase().includes(z) || (t?.toLowerCase().includes(z) ?? !1), ve = (e) => {
		let t = oe.spent[e.id] ?? 0, n = e.limit ? vo(e.limit, t, oe.lair) : null, r = "activation" in e && e.activation === "legendary";
		return /* @__PURE__ */ m("div", {
			className: "tidy-table-row flexcol",
			style: {
				padding: "0.45rem 0.65rem",
				gap: "0.25rem"
			},
			children: [/* @__PURE__ */ m("div", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					width: "100%"
				},
				children: [
					/* @__PURE__ */ p("strong", {
						className: "font-label-medium color-text-default flex1",
						children: e.name
					}),
					n && /* @__PURE__ */ p("span", {
						className: "pill pill-small color-text-gold",
						children: n.text
					}),
					de && (n || r) && /* @__PURE__ */ m("div", {
						className: "flexrow",
						style: { gap: "0.25rem" },
						children: [/* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-secondary button-small",
							disabled: n !== null && n.available === 0,
							onClick: () => {
								R(o.adapter.monsterUse(N, e.id, "spend"));
							},
							children: "Usar"
						}), t > 0 && /* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-borderless button-small",
							onClick: () => {
								R(o.adapter.monsterUse(N, e.id, "restore"));
							},
							children: "Recuperar"
						})]
					})
				]
			}), e.description && /* @__PURE__ */ p("p", {
				className: "font-default-longform color-text-lighter",
				style: {
					margin: 0,
					whiteSpace: "pre-wrap"
				},
				children: e.description
			})]
		}, e.id);
	}, V = [];
	return j && (V.push(`${j.speed.walk} ft`), j.speed.fly && V.push(`Voo ${j.speed.fly} ft${j.speed.hover ? " (pairar)" : ""}`), j.speed.swim && V.push(`Natação ${j.speed.swim} ft`), j.speed.climb && V.push(`Escalada ${j.speed.climb} ft`), j.speed.burrow && V.push(`Escavação ${j.speed.burrow} ft`)), /* @__PURE__ */ m(po, {
		sheetClass: "actor npc",
		sheetId: D,
		floating: r,
		title: pe,
		subtitle: j ? `ND ${go(j.cr)} · ${j.xp} XP` : void 0,
		iconClass: "fas fa-skull",
		theme: v,
		onToggleTheme: () => {
			y((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: he,
		controlContext: me,
		errorBanner: d,
		onDismissError: () => {
			h(null);
		},
		onClose: i,
		children: [
			re && /* @__PURE__ */ p("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ p("p", {
					className: "color-text-lighter",
					children: "Carregando bloco de criatura…"
				})
			}),
			!re && !j && /* @__PURE__ */ p("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ p("p", {
					className: "color-text-lighter",
					children: "Nenhum dado de criatura disponível."
				})
			}),
			j && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("header", {
				className: "sheet-header flexcol theme-dark",
				children: [/* @__PURE__ */ m("div", {
					className: "sheet-header-content flexrow",
					children: [/* @__PURE__ */ m("div", {
						className: "actor-details-container flexcol",
						children: [/* @__PURE__ */ m("div", {
							className: "actor-context-row flexrow",
							children: [/* @__PURE__ */ m("div", {
								className: "flexcol flex1",
								children: [/* @__PURE__ */ m("div", {
									className: "actor-details-name-row",
									children: [/* @__PURE__ */ p("h1", {
										className: "actor-name flex1",
										children: /* @__PURE__ */ p("span", { children: pe })
									}), de && /* @__PURE__ */ m("div", {
										className: "sheet-header-actions flexrow",
										children: [
											/* @__PURE__ */ m("button", {
												type: "button",
												className: `button button-small ${oe.lair ? "button-primary" : "button-secondary"}`,
												title: "Alternar modo no covil (ajusta usos lendários)",
												onClick: () => {
													R(o.adapter.monsterSetLair(N, !oe.lair));
												},
												children: [/* @__PURE__ */ p("i", { className: "fas fa-dungeon" }), " Covil"]
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso curto do monstro",
												"aria-label": "Descanso curto",
												onClick: () => {
													R(o.adapter.monsterRest(N, "short"));
												},
												children: /* @__PURE__ */ p("i", { className: "fas fa-utensils" })
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso longo do monstro",
												"aria-label": "Descanso longo",
												onClick: () => {
													R(o.adapter.monsterRest(N, "long"));
												},
												children: /* @__PURE__ */ p("i", { className: "fas fa-campground" })
											})
										]
									})]
								}), /* @__PURE__ */ p("div", {
									className: "actor-details-subtitle-row",
									children: /* @__PURE__ */ m("div", {
										className: "actor-subtitle flexrow",
										children: [
											/* @__PURE__ */ m("span", {
												className: "font-label-medium color-text-gold",
												children: [
													j.size.map(Ei).join(" / "),
													" · ",
													Q(j.type),
													j.tags && j.tags.length > 0 ? ` (${j.tags.join(", ")})` : ""
												]
											}),
											j.alignment && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ p("span", {
												className: "font-label-medium color-text-lighter",
												children: j.alignment
											})] }),
											/* @__PURE__ */ p("div", { className: "divider-dot" }),
											/* @__PURE__ */ p("span", {
												className: "font-default-medium color-text-default",
												children: V.join(", ")
											}),
											/* @__PURE__ */ p("div", { className: "divider-dot" }),
											/* @__PURE__ */ m("span", {
												className: "font-label-medium color-text-lighter",
												children: ["Perc. Passiva ", j.passivePerception]
											})
										]
									})
								})]
							}), /* @__PURE__ */ p("div", {
								className: "level-container flex0 flexrow",
								children: /* @__PURE__ */ m("div", {
									className: "level-block",
									children: [/* @__PURE__ */ p("span", {
										className: "level bonus font-data-xlarge color-text-default",
										title: "Nível de Desafio",
										children: go(j.cr)
									}), /* @__PURE__ */ m("div", {
										className: "proficiency-bonus flexrow",
										title: "Pontos de Experiência",
										children: [/* @__PURE__ */ p("span", {
											className: "label font-label-medium color-text-gold",
											children: "ND"
										}), /* @__PURE__ */ m("span", {
											className: "value font-data-small color-text-lighter",
											children: [j.xp, " XP"]
										})]
									})]
								})
							})]
						}), /* @__PURE__ */ p("div", {
							className: "abilities-container",
							children: /* @__PURE__ */ m("div", {
								className: "abilities-container-inner",
								children: [
									/* @__PURE__ */ m("div", {
										className: "ac-container flexcol",
										children: [/* @__PURE__ */ m("div", {
											className: "shield",
											title: "Classe de Armadura",
											children: [/* @__PURE__ */ p("span", {
												className: "ac-value color-text-default",
												children: j.ac
											}), /* @__PURE__ */ p("span", {
												className: "ac-label font-label-medium color-text-gold",
												children: "CA"
											})]
										}), /* @__PURE__ */ m("div", {
											className: "ability-labels flexcol",
											children: [
												/* @__PURE__ */ p("span", {
													className: "label font-label-medium color-text-gold",
													children: "Valor"
												}),
												/* @__PURE__ */ p("span", { className: "divider" }),
												/* @__PURE__ */ p("span", {
													className: "label font-label-medium color-text-gold",
													children: "Salv."
												})
											]
										})]
									}),
									ui.map((e) => {
										let t = j.abilities[e], n = _o(t), r = j.saves?.[e] ?? n, i = ea(n), a = ea(r), s = j.saves?.[e] !== void 0;
										return /* @__PURE__ */ m("div", {
											className: `ability ${e}${s ? " has-proficiency" : ""}`,
											children: [
												/* @__PURE__ */ p("div", {
													className: `ability-bonus-container${s ? " proficient" : ""}`,
													children: /* @__PURE__ */ m("button", {
														type: "button",
														className: "button-borderless ability-roll-button",
														title: `Rolar teste de ${mi[e].long}`,
														onClick: () => {
															R(o.adapter.rollAbilityCheck(pe, mi[e].long, n));
														},
														children: [/* @__PURE__ */ p("span", {
															className: "ability-abbr color-text-gold",
															children: mi[e].short
														}), /* @__PURE__ */ m("span", {
															className: "ability-label-container",
															children: [/* @__PURE__ */ p("span", {
																className: "modifier font-label-xlarge color-text-lightest",
																children: i.sign
															}), /* @__PURE__ */ p("span", {
																className: "value bonus font-data-xlarge color-text-default",
																children: i.value
															})]
														})]
													})
												}),
												/* @__PURE__ */ p("div", {
													className: "ability-score-container",
													children: /* @__PURE__ */ p("span", {
														className: "ability-score font-title-small color-text-default",
														children: t
													})
												}),
												/* @__PURE__ */ p("div", {
													className: "ability-save-container",
													children: /* @__PURE__ */ m("button", {
														type: "button",
														className: "button-borderless ability-save flexrow saving-throw",
														title: `Rolar salvaguarda de ${mi[e].long}`,
														onClick: () => {
															R(o.adapter.rollAbilityCheck(pe, `Salvaguarda de ${mi[e].long}`, r));
														},
														children: [/* @__PURE__ */ p("span", {
															className: "modifier font-label-medium color-text-lightest",
															children: a.sign
														}), /* @__PURE__ */ p("span", {
															className: "value save font-data-medium color-text-default",
															children: a.value
														})]
													})
												})
											]
										}, e);
									}),
									/* @__PURE__ */ p("div", {
										className: "ability initiative flexcol",
										children: /* @__PURE__ */ p("div", {
											className: "initiative-score-container",
											children: /* @__PURE__ */ m("button", {
												type: "button",
												className: "ability-roll-button button-borderless",
												title: "Rolar Iniciativa",
												onClick: () => {
													R(o.adapter.rollAbilityCheck(pe, "Iniciativa", j.initiative));
												},
												children: [/* @__PURE__ */ p("span", {
													className: "ability-abbr color-text-gold",
													children: "INI"
												}), /* @__PURE__ */ m("span", {
													className: "ability-label-container initiative-bonus",
													children: [/* @__PURE__ */ p("span", {
														className: "modifier color-text-lightest",
														children: j.initiative < 0 ? "-" : "+"
													}), /* @__PURE__ */ p("span", {
														className: "bonus color-text-default",
														children: Math.abs(j.initiative)
													})]
												})]
											})
										})
									})
								]
							})
						})]
					}), /* @__PURE__ */ m("div", {
						className: "actor-vitals-container",
						children: [/* @__PURE__ */ p("div", {
							className: "actor-image round",
							style: { position: "relative" },
							children: fe ? /* @__PURE__ */ p("img", {
								src: fe,
								alt: pe
							}) : /* @__PURE__ */ p("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ p("i", { className: "fas fa-dragon" })
							})
						}), /* @__PURE__ */ p("div", {
							className: "actor-vitals theme-dark",
							children: /* @__PURE__ */ m("div", {
								className: "hp-row flexrow",
								children: [/* @__PURE__ */ p("div", {
									className: "meter progress hit-points",
									style: { "--bar-percentage": `${ue}%` },
									children: C === null ? /* @__PURE__ */ m("button", {
										type: "button",
										className: "label pointer",
										disabled: !de,
										title: `PV (${j.hp.formula})${de ? " — clique para alterar (-N, +N ou valor)" : ""}`,
										onClick: () => {
											w(String(ce));
										},
										children: [
											/* @__PURE__ */ p("div", {
												className: "value",
												children: ce
											}),
											/* @__PURE__ */ p("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ p("div", {
												className: "max",
												children: F
											})
										]
									}) : /* @__PURE__ */ p("input", {
										type: "text",
										className: "hp-input uninput",
										autoFocus: !0,
										value: C,
										onChange: (e) => {
											w(e.target.value);
										},
										onBlur: _e,
										onKeyDown: (e) => {
											e.key === "Enter" ? _e() : e.key === "Escape" && w(null);
										}
									})
								}), le > 0 && /* @__PURE__ */ m("span", {
									className: "temp-hp font-data-medium color-text-gold",
									children: ["+", le]
								})]
							})
						})]
					})]
				}), /* @__PURE__ */ p("div", {
					className: "tabs-row",
					children: /* @__PURE__ */ m("nav", {
						className: "tidy-tabs actor-tabs",
						role: "tablist",
						"aria-label": "Seções do monstro",
						children: [[
							{
								id: "statblock",
								label: "Estatísticas",
								icon: "fas fa-scroll"
							},
							{
								id: "inventory",
								label: "Equipamento",
								icon: "fas fa-box-open"
							},
							{
								id: "spellbook",
								label: "Magias",
								icon: "fas fa-wand-sparkles"
							},
							{
								id: "effects",
								label: "Efeitos",
								icon: "fas fa-bolt"
							},
							{
								id: "biography",
								label: "Notas",
								icon: "fas fa-book-open"
							},
							{
								id: "journal",
								label: "Diário",
								icon: "fas fa-feather"
							}
						].map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": g === e.id,
							className: `item${g === e.id ? " active" : ""}`,
							onClick: () => {
								_(e.id);
							},
							children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.label
							})]
						}, e.id)), ge.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": g === e.id,
							className: `item${g === e.id ? " active" : ""}`,
							onClick: () => {
								_(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))]
					})
				})]
			}), /* @__PURE__ */ p("div", {
				className: "sheet-body",
				children: /* @__PURE__ */ m("div", {
					className: "main-content",
					children: [/* @__PURE__ */ p("div", {
						className: "sidebar flexcol expanded",
						children: /* @__PURE__ */ m("div", {
							className: "sidebar-tab-contents flexcol",
							style: {
								overflowY: "auto",
								flex: "1 1 0%",
								padding: "0.5rem",
								gap: "0.6rem"
							},
							children: [
								j.skills && Object.keys(j.skills).length > 0 && /* @__PURE__ */ m("div", {
									className: "skills card",
									children: [/* @__PURE__ */ p("div", {
										className: "card-header flexrow",
										children: /* @__PURE__ */ m("h3", { children: [/* @__PURE__ */ p("i", { className: "fas fa-briefcase" }), " Perícias"] })
									}), /* @__PURE__ */ p("ul", {
										className: "skill-list unlist",
										children: Object.entries(j.skills).map(([e, t]) => {
											if (t === void 0) return null;
											let n = hi[e] ?? Q(e);
											return /* @__PURE__ */ m("li", {
												className: "skill-list-item flexrow",
												style: {
													justifyContent: "space-between",
													padding: "0.2rem 0.4rem"
												},
												children: [/* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-borderless flex1",
													style: { justifyContent: "flex-start" },
													onClick: () => {
														R(o.adapter.rollAbilityCheck(pe, n, t));
													},
													onContextMenu: (e) => {
														E(e, Hi({
															label: n,
															canRoll: !0,
															onRollNormal: () => {
																R(o.adapter.rollAbilityCheck(pe, n, t));
															}
														}), v);
													},
													children: n
												}), /* @__PURE__ */ p("strong", {
													className: "font-data-medium",
													children: Si(t)
												})]
											}, e);
										})
									})]
								}),
								M?.senses && M.senses.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label color-text-gold",
										children: "Sentidos"
									}), /* @__PURE__ */ p("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: M.senses.join(", ")
									})]
								}),
								M?.resistances && M.resistances.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label color-text-gold",
										children: "Resistências"
									}), /* @__PURE__ */ p("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: M.resistances.join(", ")
									})]
								}),
								M?.immunities && M.immunities.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label color-text-gold",
										children: "Imunidades a Dano"
									}), /* @__PURE__ */ p("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: M.immunities.join(", ")
									})]
								}),
								M?.conditionImmunities && M.conditionImmunities.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label color-text-gold",
										children: "Imunidades a Condições"
									}), /* @__PURE__ */ p("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: M.conditionImmunities.join(", ")
									})]
								}),
								j.languages && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label color-text-gold",
										children: "Idiomas"
									}), /* @__PURE__ */ m("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: [j.languages, j.telepathy ? ` · Telepatia ${j.telepathy} ft` : ""]
									})]
								})
							]
						})
					}), /* @__PURE__ */ m("div", {
						className: "tidy-tab-contents",
						children: [
							g === "statblock" && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": "statblock",
								children: [/* @__PURE__ */ p("div", {
									className: "action-bar",
									children: /* @__PURE__ */ m("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
											type: "search",
											className: "search uninput",
											placeholder: "Filtrar traços e ações…",
											value: b,
											onChange: (e) => {
												S(e.target.value);
											}
										})]
									})
								}), /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ m("div", {
										className: "tidy-table-container",
										children: [j.traits && j.traits.length > 0 && /* @__PURE__ */ m("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ p("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ p("h3", { children: "Traços" }), /* @__PURE__ */ p("span", {
														className: "table-header-count",
														children: j.traits.length
													})]
												})
											}), /* @__PURE__ */ p("div", {
												className: "item-table-body",
												children: j.traits.filter((e) => B(e.name, e.description)).map(ve)
											})]
										}), mo.map(({ activation: e, title: t, icon: n }) => {
											let r = (j.actions ?? []).filter((t) => (t.activation ?? "action") === e && B(t.name, t.description));
											return r.length === 0 ? null : /* @__PURE__ */ m("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ p("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ m("div", {
														className: "tidy-table-header-cell header-label-cell primary flexrow",
														style: { gap: "0.4rem" },
														children: [
															/* @__PURE__ */ p("i", { className: n }),
															/* @__PURE__ */ p("h3", { children: t }),
															/* @__PURE__ */ p("span", {
																className: "table-header-count",
																children: r.length
															})
														]
													})
												}), /* @__PURE__ */ p("div", {
													className: "item-table-body",
													children: r.map(ve)
												})]
											}, e);
										})]
									})
								})]
							}),
							g === "inventory" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "inventory",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ p("h3", { children: "Equipamento" }), /* @__PURE__ */ p("span", {
													className: "table-header-count",
													children: j.gear?.length ?? 0
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: !j.gear || j.gear.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter font-default-medium",
													children: "Nenhum equipamento listado no bloco."
												})
											}) : j.gear.map((e, t) => /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												children: [/* @__PURE__ */ p("span", {
													className: "font-label-medium color-text-default flex1",
													children: e.name
												}), /* @__PURE__ */ m("span", {
													className: "font-data-medium color-text-lighter",
													children: ["×", e.quantity ?? 1]
												})]
											}, `${e.name}-${t}`))
										})]
									})
								})
							}),
							g === "spellbook" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "spellbook",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ p("h3", { children: "Magias" }), /* @__PURE__ */ p("span", {
													className: "table-header-count",
													children: ae.length
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: ae.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter font-default-medium",
													children: "Esta criatura não possui magias listadas."
												})
											}) : ae.map((e) => /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.4rem 0.65rem",
													gap: "0.5rem"
												},
												children: [/* @__PURE__ */ m("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ p("span", {
														className: "font-label-medium color-text-default",
														children: e.name
													}), /* @__PURE__ */ m("span", {
														className: "font-default-small color-text-lighter",
														children: [
															e.level === 0 ? "Truque" : `${e.level}º círculo`,
															e.concentration ? " · Concentração" : "",
															e.note ? ` · ${e.note}` : ""
														]
													})]
												}), de && /* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-primary button-small",
													onClick: () => {
														R(o.adapter.monsterCast(N, e.spellId, e.action?.id));
													},
													children: "Conjurar"
												})]
											}, `${e.action?.id ?? ""}:${e.spellId}`))
										})]
									})
								})
							}),
							g === "effects" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "effects",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Condições" })
											})
										}), /* @__PURE__ */ m("ul", {
											className: "conditions-list",
											children: [fi.map((e) => {
												let t = se.has(e);
												return /* @__PURE__ */ p("li", {
													className: `condition${t ? " active" : ""}`,
													children: /* @__PURE__ */ m("button", {
														type: "button",
														className: "unbutton flexrow",
														style: {
															width: "100%",
															gap: "0.45rem",
															padding: "0.35rem 0.5rem"
														},
														disabled: !de,
														"aria-pressed": t,
														onClick: () => {
															N && R(o.adapter.toggleTokenCondition(N, e, t));
														},
														children: [/* @__PURE__ */ p("i", { className: `fas ${t ? "fa-circle-check color-text-gold" : "fa-circle color-text-lightest"}` }), /* @__PURE__ */ p("span", {
															className: "font-label-medium",
															children: _i[e]
														})]
													})
												}, e);
											}), /* @__PURE__ */ p("li", {
												className: `condition exhaustion${P.exhaustion > 0 ? " active" : ""}`,
												children: /* @__PURE__ */ m("div", {
													className: "flexrow",
													style: {
														width: "100%",
														gap: "0.35rem",
														padding: "0.35rem 0.5rem"
													},
													children: [
														/* @__PURE__ */ p("i", { className: "fas fa-heart-pulse color-text-gold" }),
														/* @__PURE__ */ m("span", {
															className: "font-label-medium flex1",
															children: [
																"Exaustão (",
																P.exhaustion,
																"/",
																6,
																")"
															]
														}),
														de && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: P.exhaustion <= 0,
															onClick: () => {
																R(o.adapter.setTokenExhaustion(N, P.exhaustion - 1));
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-minus" })
														}), /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: P.exhaustion >= 6,
															onClick: () => {
																R(o.adapter.setTokenExhaustion(N, P.exhaustion + 1));
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-plus" })
														})] })
													]
												})
											})]
										})]
									})
								})
							}),
							g === "biography" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "biography",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: j.notes && j.notes.length > 0 ? /* @__PURE__ */ m("div", {
										className: "tidy5e-embedded-panel",
										children: [/* @__PURE__ */ p("h4", {
											className: "font-title-small color-text-gold",
											children: "Notas do Bloco"
										}), /* @__PURE__ */ p("ul", {
											className: "unlist",
											style: {
												display: "flex",
												flexDirection: "column",
												gap: "0.35rem"
											},
											children: j.notes.map((e, t) => /* @__PURE__ */ p("li", {
												className: "font-default-longform color-text-default",
												children: e
											}, t))
										})]
									}) : /* @__PURE__ */ p("p", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhuma nota adicional para esta criatura."
									})
								})
							}),
							g === "journal" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "journal",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ p("textarea", {
										rows: 14,
										disabled: !n,
										placeholder: "Anotações do mestre sobre este PdM / Monstro…",
										value: O,
										onChange: (e) => {
											let t = e.target.value;
											k(t);
											try {
												globalThis.localStorage?.setItem(ee, t);
											} catch {}
										},
										style: {
											width: "100%",
											resize: "vertical",
											background: "rgba(0,0,0,0.2)",
											color: "var(--t5e-color-text-default)",
											border: "1px solid rgba(159, 146, 117, 0.35)",
											borderRadius: "4px",
											padding: "0.55rem",
											fontFamily: "var(--t5e-font-family-longform)"
										}
									})
								})
							}),
							L && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": L.id,
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ p(T, {
										id: L.id,
										render: L.render,
										context: me
									})
								})
							})
						]
					})]
				})
			})] })
		]
	});
}
// src/projeto-rpg/sheets/item/ItemSubtypeDetails.tsx
var So = {
	weapon: [
		{
			key: "weaponType",
			label: "Categoria da Arma",
			kind: "select",
			options: [
				{
					value: "simpleM",
					label: "Simples Corpo a Corpo"
				},
				{
					value: "simpleR",
					label: "Simples à Distância"
				},
				{
					value: "martialM",
					label: "Marcial Corpo a Corpo"
				},
				{
					value: "martialR",
					label: "Marcial à Distância"
				},
				{
					value: "natural",
					label: "Arma Natural"
				}
			]
		},
		{
			key: "damage",
			label: "Dano Base",
			kind: "text",
			placeholder: "1d8"
		},
		{
			key: "damageType",
			label: "Tipo de Dano",
			kind: "text",
			placeholder: "slashing"
		},
		{
			key: "versatile",
			label: "Dano Versátil",
			kind: "text",
			placeholder: "1d10"
		},
		{
			key: "rangeNormal",
			label: "Alcance Normal (ft)",
			kind: "number"
		},
		{
			key: "rangeLong",
			label: "Alcance Longo (ft)",
			kind: "number"
		},
		{
			key: "mastery",
			label: "Maestria de Arma",
			kind: "text",
			placeholder: "Sap / Vex / Topple"
		},
		{
			key: "magicalBonus",
			label: "Bônus Mágico",
			kind: "number"
		},
		{
			key: "proficient",
			label: "Proficiente",
			kind: "boolean"
		}
	],
	spell: [
		{
			key: "level",
			label: "Círculo (0 = Truque)",
			kind: "number"
		},
		{
			key: "school",
			label: "Escola de Magia",
			kind: "select",
			options: [
				{
					value: "abj",
					label: "Abjuração"
				},
				{
					value: "con",
					label: "Conjuração"
				},
				{
					value: "div",
					label: "Adivinhação"
				},
				{
					value: "enc",
					label: "Encantamento"
				},
				{
					value: "evo",
					label: "Evocação"
				},
				{
					value: "ill",
					label: "Ilusão"
				},
				{
					value: "nec",
					label: "Necromancia"
				},
				{
					value: "trs",
					label: "Transmutação"
				}
			]
		},
		{
			key: "castingTime",
			label: "Tempo de Conjuração",
			kind: "text",
			placeholder: "1 Ação"
		},
		{
			key: "range",
			label: "Alcance",
			kind: "text",
			placeholder: "60 ft"
		},
		{
			key: "duration",
			label: "Duração",
			kind: "text",
			placeholder: "Instantânea"
		},
		{
			key: "components",
			label: "Componentes",
			kind: "text",
			placeholder: "V, S, M"
		},
		{
			key: "materials",
			label: "Componente Material",
			kind: "text"
		},
		{
			key: "concentration",
			label: "Concentração",
			kind: "boolean"
		},
		{
			key: "ritual",
			label: "Ritual",
			kind: "boolean"
		},
		{
			key: "preparationMethod",
			label: "Método de Preparo",
			kind: "select",
			options: [
				{
					value: "spell",
					label: "Preparada"
				},
				{
					value: "always",
					label: "Sempre Preparada"
				},
				{
					value: "pact",
					label: "Magia de Pacto"
				},
				{
					value: "atwill",
					label: "À Vontade"
				},
				{
					value: "innate",
					label: "Inata"
				},
				{
					value: "ritual",
					label: "Apenas Ritual"
				}
			]
		}
	],
	equipment: [
		{
			key: "armorType",
			label: "Tipo de Equipamento",
			kind: "select",
			options: [
				{
					value: "light",
					label: "Armadura Leve"
				},
				{
					value: "medium",
					label: "Armadura Média"
				},
				{
					value: "heavy",
					label: "Armadura Pesada"
				},
				{
					value: "shield",
					label: "Escudo"
				},
				{
					value: "clothing",
					label: "Vestimenta"
				},
				{
					value: "trinket",
					label: "Adorno / Item Maravilhoso"
				}
			]
		},
		{
			key: "baseAc",
			label: "CA Base",
			kind: "number"
		},
		{
			key: "maxDex",
			label: "Máx. Mod. Destreza",
			kind: "number"
		},
		{
			key: "strengthReq",
			label: "Força Mínima",
			kind: "number"
		},
		{
			key: "stealthDisadvantage",
			label: "Desvantagem em Furtividade",
			kind: "boolean"
		},
		{
			key: "magicalBonus",
			label: "Bônus Mágico",
			kind: "number"
		}
	],
	consumable: [
		{
			key: "consumableType",
			label: "Tipo de Consumível",
			kind: "select",
			options: [
				{
					value: "potion",
					label: "Poção"
				},
				{
					value: "scroll",
					label: "Pergaminho"
				},
				{
					value: "wand",
					label: "Varinha"
				},
				{
					value: "ammo",
					label: "Munição"
				},
				{
					value: "poison",
					label: "Veneno"
				},
				{
					value: "food",
					label: "Provisão / Comida"
				}
			]
		},
		{
			key: "usesValue",
			label: "Usos Restantes",
			kind: "number"
		},
		{
			key: "usesMax",
			label: "Usos Máximos",
			kind: "number"
		},
		{
			key: "recovery",
			label: "Recuperação",
			kind: "text",
			placeholder: "Nenhum / Amanhecer"
		},
		{
			key: "autoDestroy",
			label: "Destruir ao Esgotar",
			kind: "boolean"
		}
	],
	feat: [
		{
			key: "featType",
			label: "Categoria",
			kind: "select",
			options: [
				{
					value: "class",
					label: "Característica de Classe"
				},
				{
					value: "species",
					label: "Traço de Espécie"
				},
				{
					value: "background",
					label: "Antecedente"
				},
				{
					value: "origin",
					label: "Talento de Origem"
				},
				{
					value: "general",
					label: "Talento Geral"
				},
				{
					value: "fightingStyle",
					label: "Estilo de Luta"
				},
				{
					value: "epicBoon",
					label: "Dádiva Épica"
				}
			]
		},
		{
			key: "prerequisites",
			label: "Pré-requisitos",
			kind: "text"
		},
		{
			key: "usesMax",
			label: "Usos Máximos",
			kind: "number"
		},
		{
			key: "recovery",
			label: "Recuperação",
			kind: "text",
			placeholder: "Descanso Curto / Longo"
		},
		{
			key: "repeatable",
			label: "Repetível",
			kind: "boolean"
		}
	],
	class: [
		{
			key: "hitDie",
			label: "Dado de Vida",
			kind: "select",
			options: [
				{
					value: "d6",
					label: "d6"
				},
				{
					value: "d8",
					label: "d8"
				},
				{
					value: "d10",
					label: "d10"
				},
				{
					value: "d12",
					label: "d12"
				}
			]
		},
		{
			key: "levels",
			label: "Níveis na Classe",
			kind: "number"
		},
		{
			key: "primaryAbility",
			label: "Atributo Principal",
			kind: "text",
			placeholder: "FOR / DES"
		},
		{
			key: "spellcastingProgression",
			label: "Progressão Mágica",
			kind: "select",
			options: [
				{
					value: "none",
					label: "Nenhuma"
				},
				{
					value: "full",
					label: "Completa"
				},
				{
					value: "half",
					label: "Meia"
				},
				{
					value: "third",
					label: "Um Terço"
				},
				{
					value: "pact",
					label: "Magia de Pacto"
				}
			]
		},
		{
			key: "spellcastingAbility",
			label: "Atributo de Conjuração",
			kind: "text",
			placeholder: "INT / SAB / CAR"
		}
	],
	subclass: [
		{
			key: "classIdentifier",
			label: "Classe Principal",
			kind: "text",
			placeholder: "fighter / wizard"
		},
		{
			key: "spellcastingProgression",
			label: "Progressão Mágica",
			kind: "select",
			options: [
				{
					value: "none",
					label: "Nenhuma"
				},
				{
					value: "third",
					label: "Um Terço"
				},
				{
					value: "half",
					label: "Meia"
				}
			]
		},
		{
			key: "spellcastingAbility",
			label: "Atributo de Conjuração",
			kind: "text"
		}
	],
	species: [
		{
			key: "creatureType",
			label: "Tipo de Criatura",
			kind: "text",
			placeholder: "Humanoid"
		},
		{
			key: "size",
			label: "Tamanho",
			kind: "text",
			placeholder: "Médio ou Pequeno"
		},
		{
			key: "speed",
			label: "Deslocamento Base (ft)",
			kind: "number"
		},
		{
			key: "darkvision",
			label: "Visão no Escuro (ft)",
			kind: "number"
		},
		{
			key: "languages",
			label: "Idiomas",
			kind: "text"
		}
	],
	background: [
		{
			key: "abilityScores",
			label: "Atributos do Antecedente",
			kind: "text",
			placeholder: "FOR, CON, CAR"
		},
		{
			key: "originFeat",
			label: "Talento de Origem",
			kind: "text"
		},
		{
			key: "skills",
			label: "Perícias Concedidas",
			kind: "text"
		},
		{
			key: "tool",
			label: "Ferramenta Concedida",
			kind: "text"
		},
		{
			key: "startingEquipment",
			label: "Equipamento Inicial",
			kind: "text"
		}
	],
	tool: [
		{
			key: "toolType",
			label: "Categoria da Ferramenta",
			kind: "select",
			options: [
				{
					value: "artisan",
					label: "Ferramentas de Artesão"
				},
				{
					value: "game",
					label: "Conjunto de Jogos"
				},
				{
					value: "music",
					label: "Instrumento Musical"
				},
				{
					value: "kit",
					label: "Kit Especializado"
				}
			]
		},
		{
			key: "ability",
			label: "Atributo Padrão",
			kind: "text",
			placeholder: "DES / INT / SAB"
		},
		{
			key: "bonus",
			label: "Bônus Adicional",
			kind: "text"
		}
	],
	loot: [{
		key: "lootType",
		label: "Categoria de Saque",
		kind: "select",
		options: [
			{
				value: "treasure",
				label: "Tesouro"
			},
			{
				value: "gem",
				label: "Gema"
			},
			{
				value: "art",
				label: "Objeto de Arte"
			},
			{
				value: "trade",
				label: "Mercadoria"
			},
			{
				value: "junk",
				label: "Bugiganga"
			}
		]
	}, {
		key: "origin",
		label: "Origem / Procedência",
		kind: "text"
	}],
	facility: [
		{
			key: "facilityType",
			label: "Tipo de Instalação",
			kind: "select",
			options: [{
				value: "special",
				label: "Especial"
			}, {
				value: "basic",
				label: "Básica"
			}]
		},
		{
			key: "facilitySize",
			label: "Tamanho",
			kind: "select",
			options: [
				{
					value: "cramped",
					label: "Apertada (4 q.)"
				},
				{
					value: "roomy",
					label: "Espaçosa (16 q.)"
				},
				{
					value: "vast",
					label: "Vasta (36 q.)"
				}
			]
		},
		{
			key: "minLevel",
			label: "Nível Mínimo",
			kind: "number"
		},
		{
			key: "order",
			label: "Ordem Atual",
			kind: "text",
			placeholder: "Craft / Research / Maintain"
		},
		{
			key: "hirelings",
			label: "Ajudantes",
			kind: "number"
		},
		{
			key: "defenders",
			label: "Defensores",
			kind: "number"
		},
		{
			key: "disabled",
			label: "Desativada",
			kind: "boolean"
		}
	],
	renown: [
		{
			key: "organization",
			label: "Facção / Organização",
			kind: "text"
		},
		{
			key: "renownLevel",
			label: "Pontuação de Renome",
			kind: "number"
		},
		{
			key: "rank",
			label: "Patente / Título",
			kind: "text"
		},
		{
			key: "benefits",
			label: "Benefícios",
			kind: "text"
		}
	]
};
function Co({ subtype: e, details: t, editable: n, onChangeDetail: r }) {
	let i = So[e], a = new Set(i.map((e) => e.key)), o = Object.entries(t).filter(([e, t]) => !a.has(e) && t !== void 0 && t !== ""), s = {
		background: "rgba(0, 0, 0, 0.22)",
		color: "var(--t5e-color-text-default)",
		border: "1px solid rgba(159, 146, 117, 0.35)",
		borderRadius: "4px",
		padding: "0.2rem 0.45rem",
		minWidth: "10rem"
	};
	return /* @__PURE__ */ m("div", {
		className: "item-table-body",
		children: [i.map((e) => {
			let i = t[e.key];
			return /* @__PURE__ */ m("div", {
				className: "tidy-table-row flexrow",
				style: {
					padding: "0.4rem 0.65rem",
					justifyContent: "space-between",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ p("label", {
					className: "font-label-medium color-text-gold",
					htmlFor: `item-detail-${e.key}`,
					children: e.label
				}), n && r ? e.kind === "boolean" ? /* @__PURE__ */ p("input", {
					id: `item-detail-${e.key}`,
					type: "checkbox",
					checked: !!i,
					onChange: (t) => {
						r(e.key, t.target.checked);
					}
				}) : e.kind === "select" && e.options ? /* @__PURE__ */ m("select", {
					id: `item-detail-${e.key}`,
					style: s,
					value: typeof i == "string" ? i : "",
					onChange: (t) => {
						r(e.key, t.target.value);
					},
					children: [/* @__PURE__ */ p("option", {
						value: "",
						children: "—"
					}), e.options.map((e) => /* @__PURE__ */ p("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				}) : e.kind === "number" ? /* @__PURE__ */ p("input", {
					id: `item-detail-${e.key}`,
					type: "number",
					style: s,
					value: typeof i == "number" || typeof i == "string" ? i : "",
					onChange: (t) => {
						let n = Number(t.target.value);
						r(e.key, Number.isFinite(n) ? n : 0);
					}
				}) : /* @__PURE__ */ p("input", {
					id: `item-detail-${e.key}`,
					type: "text",
					style: s,
					placeholder: e.placeholder,
					value: i === void 0 ? "" : String(i),
					onChange: (t) => {
						r(e.key, t.target.value);
					}
				}) : /* @__PURE__ */ p("span", {
					className: "font-data-medium color-text-default",
					children: e.kind === "boolean" ? i ? "Sim" : "Não" : e.kind === "select" && e.options ? e.options.find((e) => e.value === i)?.label ?? (i ? String(i) : "—") : i !== void 0 && i !== "" ? String(i) : "—"
				})]
			}, e.key);
		}), o.map(([e, t]) => /* @__PURE__ */ m("div", {
			className: "tidy-table-row flexrow",
			style: {
				padding: "0.4rem 0.65rem",
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ p("span", {
				className: "font-label-medium color-text-lighter",
				children: e
			}), /* @__PURE__ */ p("span", {
				className: "font-data-medium color-text-default",
				children: typeof t == "boolean" ? t ? "Sim" : "Não" : String(t)
			})]
		}, e))]
	});
}
// src/projeto-rpg/sheets/TidyItemSheet.tsx
var wo = {
	background: {
		label: "Antecedente",
		icon: "fas fa-scroll",
		hasAdvancement: !0
	},
	class: {
		label: "Classe",
		icon: "fas fa-shield-halved",
		hasAdvancement: !0
	},
	consumable: {
		label: "Consumível",
		icon: "fas fa-flask"
	},
	equipment: {
		label: "Equipamento",
		icon: "fas fa-vest"
	},
	facility: {
		label: "Instalação (Bastião)",
		icon: "fas fa-chess-rook"
	},
	feat: {
		label: "Talento / Característica",
		icon: "fas fa-star"
	},
	loot: {
		label: "Tesouro / Saque",
		icon: "fas fa-coins"
	},
	renown: {
		label: "Renome",
		icon: "fas fa-award"
	},
	species: {
		label: "Espécie",
		icon: "fas fa-dna",
		hasAdvancement: !0
	},
	spell: {
		label: "Magia",
		icon: "fas fa-wand-sparkles"
	},
	subclass: {
		label: "Subclasse",
		icon: "fas fa-chess-knight",
		hasAdvancement: !0
	},
	tool: {
		label: "Ferramenta",
		icon: "fas fa-hammer"
	},
	weapon: {
		label: "Arma",
		icon: "fas fa-sword"
	}
};
function To(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.item.id,
		e.item.subtype,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(Eo, { ...e }) }, n);
}
function Eo({ item: e, canEdit: t = !1, onChange: n, onUseActivity: r, onClose: i, api: a = li }) {
	let [o, s] = u("description"), [c, l] = u(a.config.defaultTheme), [d, f] = u(!1), h = t && n !== void 0 && d, { openMenu: g } = Li();
	si({
		id: e.id,
		documentName: "Item",
		type: e.subtype
	});
	let _ = wo[e.subtype], v = !!(_.hasAdvancement || e.advancements && e.advancements.length > 0), y = {
		sheetKind: "item",
		item: e,
		canEdit: t,
		unlocked: h
	}, b = a.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, y)), S = a.getRegisteredItemTabs().filter((e) => x(e.id, e.enabled, y)), C = S.find((e) => e.id === o);
	return /* @__PURE__ */ m(po, {
		sheetClass: `item ${e.subtype}`,
		sheetId: e.id,
		title: e.name,
		subtitle: _.label,
		iconClass: _.icon,
		theme: c,
		onToggleTheme: () => {
			l((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		canEdit: t && n !== void 0,
		unlocked: h,
		onToggleUnlocked: () => {
			f((e) => !e);
		},
		headerControls: b,
		controlContext: y,
		onClose: i,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ p("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					style: { gap: "0.25rem" },
					children: [h && n ? /* @__PURE__ */ p("input", {
						type: "text",
						className: "actor-name h1 uninput",
						"aria-label": "Nome do item",
						value: e.name,
						onChange: (e) => {
							n({ name: e.target.value });
						}
					}) : /* @__PURE__ */ p("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ p("span", { children: e.name })
					}), /* @__PURE__ */ m("div", {
						className: "actor-subtitle flexrow",
						style: {
							gap: "0.4rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ p("span", {
								className: "pill pill-small color-text-gold",
								children: _.label
							}),
							e.subtitle && /* @__PURE__ */ p("span", {
								className: "font-label-medium color-text-lighter",
								children: e.subtitle
							}),
							e.rarity && /* @__PURE__ */ p("span", {
								className: "pill pill-small",
								children: Q(e.rarity)
							}),
							e.attunement && e.attunement !== "none" && /* @__PURE__ */ p("span", {
								className: "pill pill-small color-text-gold",
								children: e.attunement === "attuned" ? "Sintonizado" : "Requer Sintonia"
							}),
							e.equipped && /* @__PURE__ */ p("span", {
								className: "pill pill-small color-text-gold",
								children: "Equipado"
							})
						]
					})]
				})
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
					className: "tidy-tabs",
					role: "tablist",
					"aria-label": "Seções do item",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "description",
							className: `item${o === "description" ? " active" : ""}`,
							onClick: () => {
								s("description");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-book-open" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "details",
							className: `item${o === "details" ? " active" : ""}`,
							onClick: () => {
								s("details");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-sliders" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "activities",
							className: `item${o === "activities" ? " active" : ""}`,
							onClick: () => {
								s("activities");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-dice-d20" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Atividades"
							})]
						}),
						v && /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "advancement",
							className: `item${o === "advancement" ? " active" : ""}`,
							onClick: () => {
								s("advancement");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-arrow-up-right-dots" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Progressão"
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "effects",
							className: `item${o === "effects" ? " active" : ""}`,
							onClick: () => {
								s("effects");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-bolt" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Efeitos"
							})]
						}),
						S.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === e.id,
							className: `item${o === e.id ? " active" : ""}`,
							onClick: () => {
								s(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ p("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ m("div", {
				className: "main-content",
				children: [/* @__PURE__ */ m("aside", {
					className: "sidebar flexcol expanded",
					style: {
						padding: "0.75rem",
						gap: "0.75rem"
					},
					children: [
						/* @__PURE__ */ p("div", {
							className: "actor-image square",
							style: {
								minHeight: "7rem",
								overflow: "hidden",
								borderRadius: "6px"
							},
							children: e.image ? /* @__PURE__ */ p("img", {
								src: e.image,
								alt: e.name,
								style: {
									width: "100%",
									height: "100%",
									objectFit: "cover"
								}
							}) : /* @__PURE__ */ p("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ p("i", { className: _.icon })
							})
						}),
						/* @__PURE__ */ m("div", {
							className: "flexcol",
							style: { gap: "0.4rem" },
							children: [
								e.quantity !== void 0 && /* @__PURE__ */ m("div", {
									className: "flexrow",
									style: { justifyContent: "space-between" },
									children: [/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-lighter",
										children: "Quantidade"
									}), /* @__PURE__ */ p("strong", {
										className: "font-data-medium",
										children: e.quantity
									})]
								}),
								e.weight !== void 0 && /* @__PURE__ */ m("div", {
									className: "flexrow",
									style: { justifyContent: "space-between" },
									children: [/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-lighter",
										children: "Peso"
									}), /* @__PURE__ */ m("strong", {
										className: "font-data-medium",
										children: [e.weight, " lb"]
									})]
								}),
								e.price && /* @__PURE__ */ m("div", {
									className: "flexrow",
									style: { justifyContent: "space-between" },
									children: [/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-lighter",
										children: "Valor"
									}), /* @__PURE__ */ m("strong", {
										className: "font-data-medium",
										children: [
											e.price.value,
											" ",
											e.price.denomination.toUpperCase()
										]
									})]
								})
							]
						}),
						e.properties && e.properties.length > 0 && /* @__PURE__ */ m("div", {
							className: "list-entry",
							children: [/* @__PURE__ */ p("h4", {
								className: "font-weight-label color-text-gold",
								style: { marginBottom: "0.3rem" },
								children: "Propriedades"
							}), /* @__PURE__ */ p("ul", {
								className: "pills",
								children: e.properties.map((e) => /* @__PURE__ */ p("li", {
									className: "pill pill-small",
									children: Q(e)
								}, e))
							})]
						})
					]
				}), /* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						o === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição"
									}), h && n ? /* @__PURE__ */ p("textarea", {
										rows: 8,
										style: {
											width: "100%",
											resize: "vertical",
											background: "rgba(0,0,0,0.2)",
											color: "var(--t5e-color-text-default)",
											border: "1px solid rgba(159, 146, 117, 0.35)",
											borderRadius: "4px",
											padding: "0.5rem",
											fontFamily: "var(--t5e-font-family-longform)"
										},
										value: e.description ?? "",
										onChange: (e) => {
											n({ description: e.target.value });
										}
									}) : /* @__PURE__ */ p("div", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição cadastrada."
									})] }),
									(h || e.unidentifiedDescription && e.unidentifiedDescription.trim() !== "") && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição Não-Identificada"
									}), h && n ? /* @__PURE__ */ p("textarea", {
										rows: 3,
										style: {
											width: "100%",
											resize: "vertical",
											background: "rgba(0,0,0,0.2)",
											color: "var(--t5e-color-text-default)",
											border: "1px solid rgba(159, 146, 117, 0.35)",
											borderRadius: "4px",
											padding: "0.5rem",
											fontFamily: "var(--t5e-font-family-longform)"
										},
										value: e.unidentifiedDescription ?? "",
										onChange: (e) => {
											n({ unidentifiedDescription: e.target.value });
										}
									}) : /* @__PURE__ */ p("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.unidentifiedDescription
									})] }),
									(h || e.chatDescription && e.chatDescription.trim() !== "") && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição de Chat"
									}), h && n ? /* @__PURE__ */ p("textarea", {
										rows: 2,
										style: {
											width: "100%",
											resize: "vertical",
											background: "rgba(0,0,0,0.2)",
											color: "var(--t5e-color-text-default)",
											border: "1px solid rgba(159, 146, 117, 0.35)",
											borderRadius: "4px",
											padding: "0.5rem",
											fontFamily: "var(--t5e-font-family-longform)"
										},
										value: e.chatDescription ?? "",
										onChange: (e) => {
											n({ chatDescription: e.target.value });
										}
									}) : /* @__PURE__ */ p("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.chatDescription
									})] })
								]
							})
						}),
						o === "details" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "details",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ m("h3", { children: ["Detalhes — ", _.label] })
										})
									}), /* @__PURE__ */ p(Co, {
										subtype: e.subtype,
										details: e.details ?? {},
										editable: h && t && n !== void 0,
										onChangeDetail: t && n ? (t, r) => {
											n({ details: {
												...e.details ?? {},
												[t]: r
											} });
										} : void 0
									})]
								})
							})
						}),
						o === "activities" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "activities",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Atividades" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.activities?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: !e.activities || e.activities.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhuma atividade configurada neste item."
											})
										}) : e.activities.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexcol",
											style: {
												padding: "0.45rem 0.65rem",
												gap: "0.25rem"
											},
											onContextMenu: (n) => {
												g(n, Vi({
													canEdit: t,
													onUse: r ? () => r(e.id) : void 0
												}), c);
											},
											children: [/* @__PURE__ */ m("div", {
												className: "flexrow",
												style: {
													gap: "0.5rem",
													width: "100%"
												},
												children: [
													/* @__PURE__ */ p("strong", {
														className: "font-label-medium color-text-default flex1",
														children: e.name
													}),
													/* @__PURE__ */ p("span", {
														className: "pill pill-small",
														children: Q(e.type)
													}),
													e.activation && /* @__PURE__ */ p("span", {
														className: "pill pill-small",
														children: e.activation
													}),
													e.damage && /* @__PURE__ */ p("span", {
														className: "font-data-small color-text-gold",
														children: e.damage
													}),
													e.save && /* @__PURE__ */ p("span", {
														className: "font-data-small color-text-lighter",
														children: e.save
													}),
													r && /* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-primary button-small",
														onClick: () => {
															r(e.id);
														},
														children: "Usar"
													})
												]
											}), e.description && /* @__PURE__ */ p("p", {
												className: "font-default-small color-text-lighter",
												style: { margin: 0 },
												children: e.description
											})]
										}, e.id))
									})]
								})
							})
						}),
						o === "advancement" && v && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "advancement",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Progressão por Nível" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.advancements?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: !e.advancements || e.advancements.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhuma etapa de progressão listada."
											})
										}) : [...e.advancements].sort((e, t) => e.level - t.level).map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.5rem"
											},
											children: [
												/* @__PURE__ */ m("span", {
													className: "pill pill-small color-text-gold",
													children: ["Nv. ", e.level]
												}),
												/* @__PURE__ */ m("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ p("strong", {
														className: "font-label-medium color-text-default",
														children: e.title
													}), e.summary && /* @__PURE__ */ p("span", {
														className: "font-default-small color-text-lighter",
														children: e.summary
													})]
												}),
												/* @__PURE__ */ p("span", {
													className: "font-default-small color-text-lighter",
													children: Q(e.type)
												})
											]
										}, e.id))
									})]
								})
							})
						}),
						o === "effects" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "effects",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Efeitos" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.effects?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: !e.effects || e.effects.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhum efeito ativo associado a este item."
											})
										}) : e.effects.map((r) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.5rem"
											},
											onContextMenu: (i) => {
												g(i, Bi({
													canEdit: t,
													disabled: r.disabled,
													onToggle: t && n ? () => {
														n({ effects: (e.effects ?? []).map((e) => e.id === r.id ? {
															...e,
															disabled: !e.disabled
														} : e) });
													} : void 0,
													onDelete: t && n ? () => {
														n({ effects: (e.effects ?? []).filter((e) => e.id !== r.id) });
													} : void 0
												}), c);
											},
											children: [
												/* @__PURE__ */ p("i", { className: `fas fa-bolt ${r.disabled ? "color-text-lightest" : "color-text-gold"}` }),
												/* @__PURE__ */ m("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ p("strong", {
														className: "font-label-medium color-text-default",
														children: r.name
													}), r.summary && /* @__PURE__ */ p("span", {
														className: "font-default-small color-text-lighter",
														children: r.summary
													})]
												}),
												r.disabled && /* @__PURE__ */ p("span", {
													className: "pill pill-small",
													children: "Desativado"
												})
											]
										}, r.id))
									})]
								})
							})
						}),
						C && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": C.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: C.id,
									render: C.render,
									context: y
								})
							})
						})
					]
				})]
			})
		})]
	});
}
// src/projeto-rpg/features/drag-and-drop.ts
var Do = "application/x-tidy5e-drag";
function Oo(e) {
	return JSON.stringify(e);
}
var ko = 16384;
function Ao(e) {
	if (!e || e.length > ko) return null;
	try {
		let t = JSON.parse(e);
		if (!t || typeof t != "object" || Array.isArray(t)) return null;
		let n = t, r = (e) => typeof e == "string" && e.trim().length > 0;
		switch (n.kind) {
			case "item": return !r(n.docId) || !r(n.itemId) || n.sourceSection !== void 0 && !r(n.sourceSection) ? null : {
				kind: "item",
				docId: n.docId,
				itemId: n.itemId,
				...typeof n.sourceSection == "string" ? { sourceSection: n.sourceSection } : {}
			};
			case "spell": return r(n.docId) && r(n.spellId) ? {
				kind: "spell",
				docId: n.docId,
				spellId: n.spellId
			} : null;
			case "pin": return r(n.docId) && r(n.pinId) ? {
				kind: "pin",
				docId: n.docId,
				pinId: n.pinId
			} : null;
			case "section": return r(n.docId) && r(n.sectionKey) ? {
				kind: "section",
				docId: n.docId,
				sectionKey: n.sectionKey
			} : null;
			case "compendium-item": return r(n.itemId) && r(n.name) ? {
				kind: "compendium-item",
				itemId: n.itemId,
				name: n.name
			} : null;
			case "actor": return r(n.actorId) && r(n.actorType) ? {
				kind: "actor",
				actorId: n.actorId,
				actorType: n.actorType
			} : null;
			default: return null;
		}
	} catch {
		return null;
	}
}
function jo(e) {
	return {
		draggable: !0,
		onDragStart: (t) => {
			t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData(Do, Oo(e)), t.dataTransfer.setData("text/plain", Oo(e));
		}
	};
}
function Mo(e) {
	return {
		onDragOver: (t) => {
			Array.from(t.dataTransfer.types).some((e) => e === "application/x-tidy5e-drag" || e === "text/plain") && (t.preventDefault(), t.dataTransfer.dropEffect = "move", e.onDragStateChange?.(!0));
		},
		onDragLeave: () => {
			e.onDragStateChange?.(!1);
		},
		onDrop: (t) => {
			e.onDragStateChange?.(!1);
			let n = Ao(t.dataTransfer.getData("application/x-tidy5e-drag") || t.dataTransfer.getData("text/plain"));
			n && (!e.accept || e.accept.includes(n.kind)) && (t.preventDefault(), t.stopPropagation(), e.onDrop(n, t));
		}
	};
}
function No(e, t, n) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= e.length || n >= e.length || t === n) return [...e];
	let r = [...e], i = r.splice(t, 1);
	return r.splice(n, 0, ...i), r;
}
// src/projeto-rpg/tooltips/QuadroneTooltips.tsx
function Po({ attunedItems: e, max: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip",
		children: [/* @__PURE__ */ m("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				"Itens Sintonizados (",
				e.length,
				"/",
				t,
				")"
			]
		}), e.length === 0 ? /* @__PURE__ */ p("span", {
			className: "font-default-small color-text-lighter",
			children: "Nenhum item sintonizado."
		}) : /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: e.map((e) => /* @__PURE__ */ m("li", {
				className: "font-default-small",
				children: [/* @__PURE__ */ p("i", {
					className: "fas fa-sun color-text-gold",
					style: { marginRight: "0.35rem" }
				}), e.name]
			}, e.id))
		})]
	});
}
function Fo({ value: e, max: t, units: n, itemCount: r }) {
	let i = t > 0 ? Math.round(e / t * 100) : 0;
	return /* @__PURE__ */ m("div", {
		className: "container-capacity-tooltip",
		children: [
			/* @__PURE__ */ p("h4", {
				className: "font-title-small color-text-gold",
				style: { margin: "0 0 0.3rem" },
				children: "Capacidade do Recipiente"
			}),
			/* @__PURE__ */ m("div", {
				className: "font-default-small",
				children: [
					"Uso: ",
					/* @__PURE__ */ p("strong", { children: e }),
					" / ",
					t,
					" ",
					n,
					" (",
					i,
					"%)"
				]
			}),
			/* @__PURE__ */ m("div", {
				className: "font-default-small color-text-lighter",
				children: ["Itens armazenados: ", r]
			})
		]
	});
}
function Io({ abilityLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ m("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [e, " do Grupo"]
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ m("span", {
					className: "font-data-small",
					children: [
						e.score,
						" (",
						Si(e.mod),
						") · Salv ",
						Si(e.save)
					]
				})]
			}, e.id))
		})]
	});
}
function Lo({ members: e }) {
	return /* @__PURE__ */ m("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ p("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: "Pontos de Vida do Grupo"
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: e.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ m("span", {
					className: "font-data-small",
					children: [
						e.value,
						"/",
						e.max,
						e.temp ? ` (+${e.temp})` : ""
					]
				})]
			}, e.id))
		})]
	});
}
function Ro({ skillLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ p("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: e
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ m("span", {
					className: "font-data-small",
					children: [
						Si(e.total),
						" (Pass. ",
						e.passive,
						")"
					]
				})]
			}, e.id))
		})]
	});
}
function zo({ toolLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ p("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: e
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ p("span", {
					className: "font-default-small color-text-gold",
					children: e.level
				})]
			}, e.id))
		})]
	});
}
function Bo({ traitLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ p("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: e
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), e.value && /* @__PURE__ */ p("span", {
					className: "font-data-small color-text-lighter",
					children: e.value
				})]
			}, e.id))
		})]
	});
}
function Vo({ title: e, items: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip",
		children: [/* @__PURE__ */ m("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				e,
				" (",
				t.length,
				")"
			]
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), e.detail && /* @__PURE__ */ p("span", {
					className: "font-default-small color-text-lighter",
					children: e.detail
				})]
			}, e.id))
		})]
	});
}
function Ho({ title: e, occupants: t, capacity: n }) {
	return /* @__PURE__ */ m("div", {
		className: "occupant-summary-tooltip",
		children: [/* @__PURE__ */ m("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				e,
				" (",
				t.length,
				n === void 0 ? "" : `/${n}`,
				")"
			]
		}), t.length === 0 ? /* @__PURE__ */ p("span", {
			className: "font-default-small color-text-lighter",
			children: "Nenhum ocupante."
		}) : /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), e.role && /* @__PURE__ */ p("span", {
					className: "font-default-small color-text-lighter",
					children: e.role
				})]
			}, e.id))
		})]
	});
}
function Uo({ entries: e, units: t = "lb" }) {
	let n = e.reduce((e, t) => e + t.weight, 0);
	return /* @__PURE__ */ m("div", {
		className: "weight-distribution-tooltip",
		children: [/* @__PURE__ */ m("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				"Distribuição de Peso (",
				n.toFixed(1),
				" ",
				t,
				")"
			]
		}), /* @__PURE__ */ p("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: e.map((e) => /* @__PURE__ */ m("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ p("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ m("span", {
					className: "font-data-small",
					children: [
						e.weight.toFixed(1),
						e.max === void 0 ? "" : `/${e.max}`,
						" ",
						t
					]
				})]
			}, e.id))
		})]
	});
}
// src/projeto-rpg/tooltips/TooltipPortal.tsx
function Wo(e, t, n, r) {
	let i = Math.max(8, Math.min(e.left + (e.width - t.width) / 2, n - t.width - 8)), a = e.top - t.height - 8, o = e.bottom + 8;
	return {
		left: i,
		top: Math.max(8, Math.min(a >= 8 ? a : o, r - t.height - 8))
	};
}
function Go({ content: e, theme: t = "theme-dark", delayMs: n = 220, disabled: i = !1, children: c }) {
	let d = o(), f = l(!1), g = l(!1), [_, v] = u(!1), [y, b] = u({
		left: 0,
		top: 0
	}), x = l(null), S = l(null), C = l(null), w = r(() => {
		C.current !== null && (window.clearTimeout(C.current), C.current = null);
	}, []), T = r(() => {
		i || (w(), C.current = window.setTimeout(() => {
			C.current = null, v(!0);
		}, n));
	}, [
		w,
		n,
		i
	]), E = r(() => {
		w(), v(!1);
	}, [w]);
	return a(() => w, [w]), a(() => {
		i && E();
	}, [i, E]), s(() => {
		if (!_ || i) return;
		let e = x.current, t = S.current;
		if (!e || !t) return;
		let n = () => {
			let n = Wo(e.getBoundingClientRect(), t.getBoundingClientRect(), window.innerWidth, window.innerHeight);
			b((e) => e.left === n.left && e.top === n.top ? e : n);
		};
		n(), window.addEventListener("resize", n), window.addEventListener("scroll", n, !0);
		let r = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(n);
		return r?.observe(e), r?.observe(t), () => {
			window.removeEventListener("resize", n), window.removeEventListener("scroll", n, !0), r?.disconnect();
		};
	}, [_, i]), a(() => {
		if (!_ || i) return;
		let e = (e) => {
			e.key !== "Escape" || e.defaultPrevented || document.querySelector(".floating-context-menu[role=\"menu\"]") || x.current?.contains(document.activeElement) && (e.preventDefault(), E());
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, [
		_,
		i,
		E
	]), /* @__PURE__ */ m("span", {
		ref: x,
		style: {
			display: "inline-flex",
			alignItems: "center"
		},
		"aria-describedby": _ && !i ? d : void 0,
		onMouseEnter: () => {
			f.current = !0, T();
		},
		onMouseLeave: () => {
			f.current = !1, g.current || E();
		},
		onFocus: () => {
			g.current = !0, T();
		},
		onBlur: (e) => {
			e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || (g.current = !1, f.current || E());
		},
		children: [c, _ && !i && typeof document < "u" && h(/* @__PURE__ */ p("div", {
			ref: S,
			id: d,
			role: "tooltip",
			className: `tidy5e-sheet tidy-tooltip themed ${t}`,
			style: {
				position: "fixed",
				left: `${y.left}px`,
				top: `${y.top}px`,
				zIndex: 9998,
				maxWidth: "min(22rem, calc(100vw - 16px))",
				maxHeight: "calc(100vh - 16px)",
				overflow: "hidden",
				padding: "0.55rem 0.75rem",
				borderRadius: "6px",
				pointerEvents: "none",
				background: t === "theme-dark" ? "#1c1e24" : "#f5f1e8",
				border: "1px solid var(--t5e-color-gold, #9f9275)",
				boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
				color: t === "theme-dark" ? "#e5e7ee" : "#1f2023"
			},
			children: e
		}), document.body)]
	});
}
// src/projeto-rpg/sheets/TidyContainerSheet.tsx
var Ko = [
	{
		key: "pp",
		abbr: "PL",
		label: "Platina"
	},
	{
		key: "gp",
		abbr: "PO",
		label: "Ouro"
	},
	{
		key: "ep",
		abbr: "PE",
		label: "Electro"
	},
	{
		key: "sp",
		abbr: "PP",
		label: "Prata"
	},
	{
		key: "cp",
		abbr: "PC",
		label: "Cobre"
	}
];
function qo(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.container.id,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(Jo, { ...e }) }, n);
}
function Jo({ container: e, canEdit: t = !1, onRemoveItem: n, onOpenItem: r, onDropItem: i, onUpdateCurrency: a, onClose: o, api: s = li }) {
	let [c, l] = u("contents"), [d, f] = u(s.config.defaultTheme), [h, g] = u(""), [_, v] = u(null), [y, b] = u(!1), { openMenu: S } = Li();
	si({
		id: e.id,
		documentName: "Item",
		type: "container"
	});
	let C = t && i ? Mo({
		accept: ["item", "compendium-item"],
		onDrop: (e) => {
			i(e);
		},
		onDragStateChange: b
	}) : {}, w = h.trim().toLowerCase(), E = e.items.filter((e) => w === "" || e.name.toLowerCase().includes(w)), D = e.capacity, ee = D && D.max > 0 ? Math.max(0, Math.min(100, Math.round(D.value / D.max * 100))) : 0, O = {
		sheetKind: "container",
		container: e,
		canEdit: t
	}, k = s.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, O)), A = s.getRegisteredContainerTabs().filter((e) => x(e.id, e.enabled, O)), te = A.find((e) => e.id === c);
	return /* @__PURE__ */ m(po, {
		sheetClass: "container item",
		sheetId: e.id,
		title: e.name,
		subtitle: "Recipiente",
		iconClass: "fas fa-backpack",
		theme: d,
		onToggleTheme: () => {
			f((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: k,
		controlContext: O,
		onClose: o,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ p("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					style: { gap: "0.35rem" },
					children: [/* @__PURE__ */ p("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ p("span", { children: e.name })
					}), D && /* @__PURE__ */ p(Go, {
						theme: d,
						content: /* @__PURE__ */ p(Fo, {
							value: D.value,
							max: D.max,
							units: D.units ?? (D.type === "weight" ? "lb" : "itens"),
							itemCount: e.items.length
						}),
						children: /* @__PURE__ */ p("div", {
							className: "meter progress",
							style: {
								"--bar-percentage": `${ee}%`,
								minWidth: "14rem",
								maxWidth: "18rem"
							},
							children: /* @__PURE__ */ m("span", {
								className: "label font-data-small",
								children: [
									D.value,
									" / ",
									D.max,
									" ",
									D.units ?? (D.type === "weight" ? "lb" : "itens")
								]
							})
						})
					})]
				})
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
					className: "tidy-tabs",
					role: "tablist",
					"aria-label": "Seções do recipiente",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": c === "contents",
							className: `item${c === "contents" ? " active" : ""}`,
							onClick: () => {
								l("contents");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-box-open" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: [
									"Conteúdo (",
									e.items.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": c === "details",
							className: `item${c === "details" ? " active" : ""}`,
							onClick: () => {
								l("details");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-sliders" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						A.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": c === e.id,
							className: `item${c === e.id ? " active" : ""}`,
							onClick: () => {
								l(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ p("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ p("div", {
				className: "main-content",
				children: /* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						c === "contents" && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": "contents",
							children: [
								/* @__PURE__ */ p("div", {
									className: "action-bar",
									children: /* @__PURE__ */ m("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
											type: "search",
											className: "search uninput",
											placeholder: "Filtrar conteúdo…",
											value: h,
											onChange: (e) => {
												g(e.target.value);
											}
										})]
									})
								}),
								/* @__PURE__ */ p("div", {
									className: "tab-content",
									...C,
									style: y ? {
										outline: "2px dashed var(--t5e-color-gold, #9f9275)",
										outlineOffset: "-4px"
									} : void 0,
									children: /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ m("header", {
											className: "tidy-table-header-row theme-dark",
											children: [
												/* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ p("h3", { children: "Itens" }), /* @__PURE__ */ p("span", {
														className: "table-header-count",
														children: E.length
													})]
												}),
												/* @__PURE__ */ p("div", {
													className: "tidy-table-header-cell",
													style: {
														width: "4rem",
														justifyContent: "center"
													},
													children: "Qtd"
												}),
												/* @__PURE__ */ p("div", {
													className: "tidy-table-header-cell",
													style: {
														width: "4.5rem",
														justifyContent: "center"
													},
													children: "Peso"
												})
											]
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: E.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter font-default-medium",
													children: "O recipiente está vazio."
												})
											}) : E.map((e) => /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.35rem 0.6rem",
													gap: "0.4rem"
												},
												onContextMenu: (i) => {
													S(i, zi({
														canEdit: t,
														onInspect: r ? () => r(e.id) : void 0,
														onDelete: n ? () => n(e.id) : void 0
													}), d);
												},
												children: [
													/* @__PURE__ */ m("div", {
														className: "flexrow flex1",
														style: {
															gap: "0.4rem",
															minWidth: 0
														},
														children: [r ? /* @__PURE__ */ p("button", {
															type: "button",
															className: "unbutton font-label-medium color-text-default",
															onClick: () => {
																r(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ p("span", {
															className: "font-label-medium color-text-default",
															children: e.name
														}), e.kind && /* @__PURE__ */ p("span", {
															className: "pill pill-small",
															children: Q(e.kind)
														})]
													}),
													/* @__PURE__ */ p("span", {
														className: "font-data-medium",
														style: {
															width: "4rem",
															textAlign: "center"
														},
														children: e.quantity
													}),
													/* @__PURE__ */ p("span", {
														className: "font-default-small color-text-lighter",
														style: {
															width: "4.5rem",
															textAlign: "center"
														},
														children: e.weight === void 0 ? "—" : `${e.weight} lb`
													}),
													t && n && /* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-borderless button-icon-only",
														"aria-label": "Remover item",
														onClick: () => {
															n(e.id);
														},
														children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
													})
												]
											}, e.id))
										})]
									})
								}),
								/* @__PURE__ */ p("div", {
									className: "sheet-footer flexrow inventory-footer footer-pinned",
									children: /* @__PURE__ */ p("div", {
										className: "currency-container flexrow flex1",
										children: Ko.map(({ key: n, abbr: r, label: i }) => /* @__PURE__ */ m("label", {
											className: "input-group",
											title: i,
											children: [
												/* @__PURE__ */ p("i", {
													className: `currency ${n}`,
													"aria-label": i
												}),
												/* @__PURE__ */ p("input", {
													type: "text",
													inputMode: "numeric",
													className: `currency-item uninput currency-${n}`,
													value: _?.key === n ? _.text : e.currency[n],
													disabled: !t || !a,
													onChange: (t) => {
														let r = t.target.value;
														/^\d*$/.test(r) && v((t) => ({
															key: n,
															text: r,
															original: t?.key === n ? t.original : e.currency[n]
														}));
													},
													onBlur: () => {
														if (v(null), !t || !a || _?.key !== n) return;
														let r = Qa(e.currency, _);
														r && a(r);
													}
												}),
												/* @__PURE__ */ p("span", {
													className: `denomination ${n}`,
													children: r
												})
											]
										}, n))
									})
								})
							]
						}),
						c === "details" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "details",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								...C,
								style: y ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: [/* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel flexcol",
									style: { gap: "0.4rem" },
									children: [/* @__PURE__ */ m("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: "Conteúdo sem peso"
										}), /* @__PURE__ */ p("span", {
											className: "font-data-medium",
											children: e.weightlessContents ? "Sim" : "Não"
										})]
									}), D && /* @__PURE__ */ m("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: "Capacidade máxima"
										}), /* @__PURE__ */ m("span", {
											className: "font-data-medium",
											children: [
												D.max,
												" ",
												D.units ?? (D.type === "weight" ? "lb" : "itens")
											]
										})]
									})]
								}), /* @__PURE__ */ p("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição."
								})]
							})
						}),
						te && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": te.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								...C,
								style: y ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: /* @__PURE__ */ p(T, {
									id: te.id,
									render: te.render,
									context: O
								})
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyGroupSheet.tsx
function Yo(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.group.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(Xo, { ...e }) }, n);
}
function Xo({ group: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onClose: i, api: a = li }) {
	let [o, s] = u("members"), [c, l] = u(a.config.defaultTheme), [d, h] = u(null), { openMenu: g } = Li();
	si({
		id: e.id,
		documentName: "Actor",
		type: "group"
	});
	let _ = e.members.filter((e) => e.isCharacter !== !1).map((e) => e.id), v = {
		sheetKind: "group",
		group: e,
		isGm: t
	}, y = a.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, v)), b = a.getRegisteredGroupTabs().filter((e) => x(e.id, e.enabled, v)), S = b.find((e) => e.id === o), C = (e) => {
		t && _.length !== 0 && a.adapter.startGroupRest(_, e).then(h, (e) => h(e instanceof Error ? e.message : String(e)));
	};
	return /* @__PURE__ */ m(po, {
		sheetClass: "actor group",
		sheetId: e.id,
		title: e.name,
		subtitle: `${e.members.length} membro${e.members.length === 1 ? "" : "s"}`,
		iconClass: "fas fa-users",
		theme: c,
		onToggleTheme: () => {
			l((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		errorBanner: d,
		onDismissError: () => {
			h(null);
		},
		onClose: i,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ p("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					children: [/* @__PURE__ */ m("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ p("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ p("span", { children: e.name })
						}), t && _.length > 0 && /* @__PURE__ */ m("div", {
							className: "sheet-header-actions flexrow",
							children: [/* @__PURE__ */ p("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso curto para todo o grupo",
								"aria-label": "Descanso curto do grupo",
								onClick: () => {
									C("short");
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-utensils" })
							}), /* @__PURE__ */ p("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso longo para todo o grupo",
								"aria-label": "Descanso longo do grupo",
								onClick: () => {
									C("long");
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-campground" })
							})]
						})]
					}), /* @__PURE__ */ m("div", {
						className: "actor-subtitle flexrow",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ p("span", {
							className: "font-label-medium color-text-gold",
							children: "Grupo / Equipe"
						}), e.travelPace && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ m("span", {
							className: "font-default-small color-text-lighter",
							children: ["Ritmo: ", e.travelPace]
						})] })]
					})]
				})
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções do grupo",
					children: [[
						{
							id: "members",
							label: `Membros (${e.members.length})`,
							icon: "fas fa-users"
						},
						{
							id: "inventory",
							label: "Inventário",
							icon: "fas fa-box-open"
						},
						{
							id: "bastions",
							label: "Bastiões",
							icon: "fas fa-chess-rook"
						},
						{
							id: "description",
							label: "Descrição",
							icon: "fas fa-book-open"
						}
					].map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							s(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), b.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							s(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ p("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ p("div", {
				className: "main-content",
				children: /* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						o === "members" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "members",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Membros do Grupo" })
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "9rem",
													justifyContent: "center"
												},
												children: /* @__PURE__ */ p(Go, {
													theme: c,
													content: /* @__PURE__ */ p(Lo, { members: e.members.map((e) => ({
														id: e.id,
														name: e.name,
														value: e.hp.value,
														max: e.hp.max,
														temp: e.hp.temp
													})) }),
													children: /* @__PURE__ */ p("span", { children: "PV" })
												})
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "3.5rem",
													justifyContent: "center"
												},
												children: "CA"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "7.5rem",
													justifyContent: "center"
												},
												children: "Passivas"
											})
										]
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter",
												children: "Nenhum membro no grupo."
											})
										}) : e.members.map((e) => {
											let i = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0;
											return /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.45rem 0.65rem",
													gap: "0.5rem"
												},
												onContextMenu: (i) => {
													g(i, qi({
														canEdit: t,
														onOpenSheet: n ? () => n(e.id) : void 0,
														onRemoveMember: r ? () => r(e.id) : void 0
													}), c);
												},
												children: [
													/* @__PURE__ */ m("div", {
														className: "flexcol flex1",
														style: { minWidth: 0 },
														children: [n ? /* @__PURE__ */ p("button", {
															type: "button",
															className: "unbutton font-label-medium color-text-default",
															style: { textAlign: "left" },
															onClick: () => {
																n(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ p("span", {
															className: "font-label-medium color-text-default",
															children: e.name
														}), e.subtitle && /* @__PURE__ */ p("span", {
															className: "font-default-small color-text-lighter",
															children: e.subtitle
														})]
													}),
													/* @__PURE__ */ p("div", {
														style: { width: "9rem" },
														children: /* @__PURE__ */ p("div", {
															className: "meter progress hit-points",
															style: { "--bar-percentage": `${i}%` },
															children: /* @__PURE__ */ m("span", {
																className: "label font-data-small",
																children: [
																	e.hp.value,
																	"/",
																	e.hp.max,
																	e.hp.temp ? ` (+${e.hp.temp})` : ""
																]
															})
														})
													}),
													/* @__PURE__ */ p("span", {
														className: "font-data-medium",
														style: {
															width: "3.5rem",
															textAlign: "center"
														},
														children: e.ac ?? "—"
													}),
													/* @__PURE__ */ m("span", {
														className: "font-default-small color-text-lighter",
														style: {
															width: "7.5rem",
															textAlign: "center"
														},
														children: [
															"P:",
															e.passivePerception ?? "—",
															" · I:",
															e.passiveInvestigation ?? "—",
															" · N:",
															e.passiveInsight ?? "—"
														]
													})
												]
											}, e.id);
										})
									})]
								})
							})
						}),
						o === "inventory" && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Inventário Compartilhado" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.inventory.length
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: e.inventory.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter",
												children: "Nenhum item no estoque do grupo."
											})
										}) : e.inventory.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ p("span", {
												className: "font-label-medium color-text-default flex1",
												children: e.name
											}), /* @__PURE__ */ m("span", {
												className: "font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})
							}), /* @__PURE__ */ m("div", {
								className: "sheet-footer flexrow inventory-footer footer-pinned",
								style: {
									padding: "0.4rem 1rem",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-gold",
										children: "Tesouro:"
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.pp, " PL"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.gp, " PO"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.ep, " PE"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.sp, " PP"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.cp, " PC"]
									})
								]
							})]
						}),
						o === "bastions" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "bastions",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: !e.bastions || e.bastions.length === 0 ? /* @__PURE__ */ p("p", {
									className: "color-text-lighter font-default-medium",
									children: "Nenhum bastião registrado para este grupo."
								}) : /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ p("h3", { children: "Bastiões" })
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: e.bastions.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexcol",
											style: { padding: "0.45rem 0.65rem" },
											children: [/* @__PURE__ */ m("div", {
												className: "flexrow",
												style: { justifyContent: "space-between" },
												children: [/* @__PURE__ */ p("strong", {
													className: "font-label-medium",
													children: e.name
												}), e.ownerName && /* @__PURE__ */ p("span", {
													className: "font-default-small color-text-lighter",
													children: e.ownerName
												})]
											}), e.summary && /* @__PURE__ */ p("span", {
												className: "font-default-small color-text-lighter",
												children: e.summary
											})]
										}, e.id))
									})]
								})
							})
						}),
						o === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do grupo."
								})
							})
						}),
						S && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": S.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: S.id,
									render: S.render,
									context: v
								})
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyEncounterSheet.tsx
function Zo(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function Qo(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.encounter.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p($o, { ...e }) }, n);
}
function $o({ encounter: e, isGm: t = !1, onStartCombat: n, onOpenMember: r, onRollMemberInitiative: i, onRemoveMember: a, onClose: o, api: s = li }) {
	let [c, l] = u("members"), [d, f] = u(s.config.defaultTheme), { openMenu: h } = Li();
	si({
		id: e.id,
		documentName: "Actor",
		type: "encounter"
	});
	let g = e.members.reduce((e, t) => e + t.quantity, 0), _ = e.members.reduce((e, t) => e + t.xp * t.quantity, 0), v = {
		sheetKind: "encounter",
		encounter: e,
		isGm: t
	}, y = s.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, v)), b = s.getRegisteredEncounterTabs().filter((e) => x(e.id, e.enabled, v)), S = b.find((e) => e.id === c);
	return /* @__PURE__ */ m(po, {
		sheetClass: "actor encounter",
		sheetId: e.id,
		title: e.name,
		subtitle: `${g} criatura${g === 1 ? "" : "s"} · ${_} XP`,
		iconClass: "fas fa-swords",
		theme: d,
		onToggleTheme: () => {
			f((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		onClose: o,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ p("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					children: [/* @__PURE__ */ m("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ p("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ p("span", { children: e.name })
						}), t && n && /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-primary button-small",
							onClick: n,
							children: [
								/* @__PURE__ */ p("i", { className: "fas fa-dice-d20" }),
								" ",
								e.inCombat ? "Em Combate" : "Iniciar Combate"
							]
						})]
					}), /* @__PURE__ */ m("div", {
						className: "actor-subtitle flexrow",
						style: { gap: "0.5rem" },
						children: [e.difficulty && /* @__PURE__ */ p("span", {
							className: "pill pill-small color-text-gold",
							children: e.difficulty
						}), /* @__PURE__ */ m("span", {
							className: "font-label-medium color-text-lighter",
							children: [
								g,
								" criaturas · ",
								_,
								" XP total"
							]
						})]
					})]
				})
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções do encontro",
					children: [[
						{
							id: "members",
							label: `Criaturas (${g})`,
							icon: "fas fa-skull"
						},
						{
							id: "combat",
							label: "Combate",
							icon: "fas fa-dice-d20"
						},
						{
							id: "inventory",
							label: "Tesouro",
							icon: "fas fa-coins"
						},
						{
							id: "description",
							label: "Descrição",
							icon: "fas fa-book-open"
						}
					].map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": c === e.id,
						className: `item${c === e.id ? " active" : ""}`,
						onClick: () => {
							l(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), b.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": c === e.id,
						className: `item${c === e.id ? " active" : ""}`,
						onClick: () => {
							l(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ p("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ p("div", {
				className: "main-content",
				children: /* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						c === "members" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "members",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Criaturas" })
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "4rem",
													justifyContent: "center"
												},
												children: "Qtd"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "4rem",
													justifyContent: "center"
												},
												children: "ND"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "5rem",
													justifyContent: "center"
												},
												children: "CA / PV"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "5.5rem",
													justifyContent: "flex-end"
												},
												children: "XP"
											})
										]
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter",
												children: "Nenhuma criatura neste encontro."
											})
										}) : e.members.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.4rem"
											},
											onContextMenu: (n) => {
												h(n, Ji({
													canEdit: t,
													onOpenSheet: r ? () => r(e.id) : void 0,
													onRollInitiative: i ? () => i(e.id) : void 0,
													onRemoveMember: a ? () => a(e.id) : void 0
												}), d);
											},
											children: [
												/* @__PURE__ */ p("div", {
													className: "flex1",
													children: r ? /* @__PURE__ */ p("button", {
														type: "button",
														className: "unbutton font-label-medium color-text-default",
														onClick: () => {
															r(e.id);
														},
														children: e.name
													}) : /* @__PURE__ */ p("span", {
														className: "font-label-medium color-text-default",
														children: e.name
													})
												}),
												/* @__PURE__ */ m("span", {
													className: "font-data-medium",
													style: {
														width: "4rem",
														textAlign: "center"
													},
													children: ["×", e.quantity]
												}),
												/* @__PURE__ */ p("span", {
													className: "font-data-medium color-text-gold",
													style: {
														width: "4rem",
														textAlign: "center"
													},
													children: Zo(e.cr)
												}),
												/* @__PURE__ */ m("span", {
													className: "font-default-small color-text-lighter",
													style: {
														width: "5rem",
														textAlign: "center"
													},
													children: [
														e.ac ?? "—",
														" / ",
														e.hp ? `${e.hp.value}/${e.hp.max}` : "—"
													]
												}),
												/* @__PURE__ */ m("span", {
													className: "font-data-small color-text-lighter",
													style: {
														width: "5.5rem",
														textAlign: "right"
													},
													children: [e.xp * e.quantity, " XP"]
												})
											]
										}, e.id))
									})]
								})
							})
						}),
						c === "combat" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "combat",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ p("h3", { children: "Ordem de Combate" })
										}), /* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell",
											style: {
												width: "5rem",
												justifyContent: "center"
											},
											children: "Iniciativa"
										})]
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: [...e.members].sort((e, t) => (t.initiative ?? -99) - (e.initiative ?? -99)).map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ p("span", {
												className: "font-label-medium flex1",
												children: e.name
											}), /* @__PURE__ */ p("span", {
												className: "font-data-medium color-text-gold",
												style: {
													width: "5rem",
													textAlign: "center"
												},
												children: e.initiative ?? "—"
											})]
										}, e.id))
									})]
								})
							})
						}),
						c === "inventory" && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Saque & Tesouro" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.inventory.length
											})]
										})
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: e.inventory.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter",
												children: "Nenhum item de saque cadastrado."
											})
										}) : e.inventory.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ p("span", {
												className: "font-label-medium flex1",
												children: e.name
											}), /* @__PURE__ */ m("span", {
												className: "font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})
							}), /* @__PURE__ */ m("div", {
								className: "sheet-footer flexrow inventory-footer footer-pinned",
								style: {
									padding: "0.4rem 1rem",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ p("span", {
										className: "font-label-medium color-text-gold",
										children: "Moedas:"
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.pp, " PL"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.gp, " PO"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.ep, " PE"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.sp, " PP"]
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-small",
										children: [e.currency.cp, " PC"]
									})
								]
							})]
						}),
						c === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do encontro."
								})
							})
						}),
						S && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": S.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: S.id,
									render: S.render,
									context: v
								})
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyVehicleSheet.tsx
function es(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.vehicle.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(ts, { ...e }) }, n);
}
function ts({ vehicle: e, isGm: t = !1, onSwitchMemberRole: n, onRemoveMember: r, onClose: i, api: a = li }) {
	let [o, s] = u("statblock"), [c, l] = u(a.config.defaultTheme), { openMenu: d } = Li();
	si({
		id: e.id,
		documentName: "Actor",
		type: "vehicle"
	});
	let h = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0, g = (e.crewAndPassengers ?? []).filter((e) => e.role === "crew"), _ = (e.crewAndPassengers ?? []).filter((e) => e.role === "passenger"), v = {
		sheetKind: "vehicle",
		vehicle: e,
		isGm: t
	}, y = a.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, v)), b = a.getRegisteredVehicleTabs().filter((e) => x(e.id, e.enabled, v)), S = b.find((e) => e.id === o);
	return /* @__PURE__ */ m(po, {
		sheetClass: "actor vehicle",
		sheetId: e.id,
		title: e.name,
		subtitle: e.vehicleType ?? "Veículo",
		iconClass: "fas fa-ship",
		theme: c,
		onToggleTheme: () => {
			l((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		onClose: i,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ m("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "1rem"
				},
				children: [/* @__PURE__ */ m("div", {
					className: "actor-details-container flexcol flex1",
					children: [
						/* @__PURE__ */ p("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: /* @__PURE__ */ p("span", { children: e.name })
						}),
						/* @__PURE__ */ m("div", {
							className: "actor-subtitle flexrow",
							style: {
								gap: "0.5rem",
								flexWrap: "wrap"
							},
							children: [
								e.size && /* @__PURE__ */ p("span", {
									className: "font-label-medium color-text-gold",
									children: Ei(e.size)
								}),
								e.vehicleType && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ p("span", {
									className: "font-label-medium color-text-lighter",
									children: e.vehicleType
								})] }),
								e.speed && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ p("span", {
									className: "font-default-medium",
									children: e.speed
								})] }),
								e.damageThreshold !== void 0 && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ m("span", {
									className: "font-label-medium color-text-gold",
									children: ["Limiar de Dano ", e.damageThreshold]
								})] }),
								e.mishapThreshold !== void 0 && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ m("span", {
									className: "font-label-medium color-text-lighter",
									children: ["Avaria ", e.mishapThreshold]
								})] })
							]
						}),
						e.abilities && /* @__PURE__ */ p("div", {
							className: "abilities-container",
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ m("div", {
								className: "abilities-container-inner",
								children: [/* @__PURE__ */ p("div", {
									className: "ac-container flexcol",
									children: /* @__PURE__ */ m("div", {
										className: "shield",
										children: [/* @__PURE__ */ p("span", {
											className: "ac-value color-text-default",
											children: e.ac
										}), /* @__PURE__ */ p("span", {
											className: "ac-label font-label-medium color-text-gold",
											children: "CA"
										})]
									})
								}), ui.map((t) => {
									let n = e.abilities?.[t] ?? 10, r = ea(Math.floor((n - 10) / 2));
									return /* @__PURE__ */ m("div", {
										className: `ability ${t}`,
										children: [/* @__PURE__ */ m("div", {
											className: "ability-bonus-container",
											children: [/* @__PURE__ */ p("span", {
												className: "ability-abbr color-text-gold",
												children: mi[t].short
											}), /* @__PURE__ */ m("span", {
												className: "ability-label-container",
												children: [/* @__PURE__ */ p("span", {
													className: "modifier font-label-xlarge color-text-lightest",
													children: r.sign
												}), /* @__PURE__ */ p("span", {
													className: "value bonus font-data-xlarge color-text-default",
													children: r.value
												})]
											})]
										}), /* @__PURE__ */ p("div", {
											className: "ability-score-container",
											children: /* @__PURE__ */ p("span", {
												className: "ability-score font-title-small color-text-default",
												children: n
											})
										})]
									}, t);
								})]
							})
						})
					]
				}), /* @__PURE__ */ m("div", {
					className: "actor-vitals-container",
					children: [/* @__PURE__ */ p("div", {
						className: "actor-image round",
						children: e.image ? /* @__PURE__ */ p("img", {
							src: e.image,
							alt: e.name
						}) : /* @__PURE__ */ p("div", {
							className: "portrait-placeholder",
							children: /* @__PURE__ */ p("i", { className: "fas fa-ship" })
						})
					}), /* @__PURE__ */ p("div", {
						className: "actor-vitals theme-dark",
						children: /* @__PURE__ */ p("div", {
							className: "meter progress hit-points",
							style: { "--bar-percentage": `${h}%` },
							children: /* @__PURE__ */ m("span", {
								className: "label font-data-medium",
								children: [
									e.hp.value,
									" / ",
									e.hp.max,
									e.hp.temp ? ` (+${e.hp.temp})` : ""
								]
							})
						})
					})]
				})]
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções do veículo",
					children: [[
						{
							id: "statblock",
							label: "Estações & Ações",
							icon: "fas fa-compass"
						},
						{
							id: "crew",
							label: "Tripulação",
							icon: "fas fa-users"
						},
						{
							id: "cargo",
							label: "Carga",
							icon: "fas fa-boxes-stacked"
						},
						{
							id: "effects",
							label: "Efeitos",
							icon: "fas fa-bolt"
						},
						{
							id: "description",
							label: "Descrição",
							icon: "fas fa-book-open"
						}
					].map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							s(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), b.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							s(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ p("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ p("div", {
				className: "main-content",
				children: /* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						o === "statblock" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "statblock",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("div", {
									className: "tidy-table-container",
									children: [e.traits && e.traits.length > 0 && /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Traços do Veículo" })
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: e.traits.map((e) => /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexcol",
												style: { padding: "0.45rem 0.65rem" },
												children: [/* @__PURE__ */ p("strong", {
													className: "font-label-medium",
													children: e.name
												}), e.description && /* @__PURE__ */ p("p", {
													className: "font-default-small color-text-lighter",
													style: { margin: "0.2rem 0 0" },
													children: e.description
												})]
											}, e.id))
										})]
									}), /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ p("h3", { children: "Estações & Ações" }), /* @__PURE__ */ p("span", {
													className: "table-header-count",
													children: e.actions?.length ?? 0
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: !e.actions || e.actions.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter",
													children: "Nenhuma estação ou ação configurada."
												})
											}) : e.actions.map((e) => /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexcol",
												style: { padding: "0.45rem 0.65rem" },
												children: [/* @__PURE__ */ m("div", {
													className: "flexrow",
													style: { gap: "0.5rem" },
													children: [
														/* @__PURE__ */ p("strong", {
															className: "font-label-medium flex1",
															children: e.name
														}),
														e.crewRequired !== void 0 && /* @__PURE__ */ m("span", {
															className: "pill pill-small",
															children: ["Tripulação: ", e.crewRequired]
														}),
														e.activation && /* @__PURE__ */ p("span", {
															className: "pill pill-small",
															children: e.activation
														})
													]
												}), e.description && /* @__PURE__ */ p("p", {
													className: "font-default-small color-text-lighter",
													style: { margin: "0.2rem 0 0" },
													children: e.description
												})]
											}, e.id))
										})]
									})]
								})
							})
						}),
						o === "crew" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "crew",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("div", {
									className: "tidy-table-container",
									children: [/* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ p(Go, {
													theme: c,
													content: /* @__PURE__ */ p(Ho, {
														title: "Tripulação",
														occupants: g.map((e) => ({
															id: e.id,
															name: e.name,
															role: e.station
														})),
														capacity: e.crewCapacity
													}),
													children: /* @__PURE__ */ p("h3", { children: "Tripulação" })
												}), /* @__PURE__ */ m("span", {
													className: "table-header-count",
													children: [g.length, e.crewCapacity === void 0 ? "" : `/${e.crewCapacity}`]
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: g.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "0.75rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter",
													children: "Nenhum tripulante designado."
												})
											}) : g.map((e) => /* @__PURE__ */ m("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												onContextMenu: (i) => {
													d(i, Yi({
														canEdit: t,
														role: "crew",
														onSwitchRole: n ? () => n(e.id) : void 0,
														onRemove: r ? () => r(e.id) : void 0
													}), c);
												},
												children: [/* @__PURE__ */ p("span", {
													className: "font-label-medium flex1",
													children: e.name
												}), e.station && /* @__PURE__ */ p("span", {
													className: "pill pill-small",
													children: e.station
												})]
											}, e.id))
										})]
									}), /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ p("h3", { children: "Passageiros" }), /* @__PURE__ */ m("span", {
													className: "table-header-count",
													children: [_.length, e.passengerCapacity === void 0 ? "" : `/${e.passengerCapacity}`]
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: _.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "0.75rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter",
													children: "Nenhum passageiro a bordo."
												})
											}) : _.map((e) => /* @__PURE__ */ p("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												children: /* @__PURE__ */ p("span", {
													className: "font-label-medium flex1",
													children: e.name
												})
											}, e.id))
										})]
									})]
								})
							})
						}),
						o === "cargo" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "cargo",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Carga" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.cargo?.length ?? 0
											})]
										}), e.cargoCapacity && /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell",
											children: [
												e.cargoCapacity.value,
												"/",
												e.cargoCapacity.max,
												" ",
												e.cargoCapacity.units ?? "ton"
											]
										})]
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: !e.cargo || e.cargo.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter",
												children: "Porão vazio."
											})
										}) : e.cargo.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ p("span", {
												className: "font-label-medium flex1",
												children: e.name
											}), /* @__PURE__ */ m("span", {
												className: "font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})
							})
						}),
						o === "effects" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "effects",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: !e.conditions || e.conditions.length === 0 ? /* @__PURE__ */ p("p", {
									className: "color-text-lighter font-default-medium",
									children: "Nenhuma condição ativa neste veículo."
								}) : /* @__PURE__ */ p("ul", {
									className: "pills",
									children: e.conditions.map((e) => /* @__PURE__ */ p("li", {
										className: "pill pill-medium",
										children: wi(e)
									}, e))
								})
							})
						}),
						o === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do veículo."
								})
							})
						}),
						S && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": S.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: S.id,
									render: S.render,
									context: v
								})
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyFactionSheet.tsx
function ns(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.faction.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(rs, { ...e }) }, n);
}
function rs({ faction: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onClose: i, api: a = li }) {
	let [o, s] = u("members"), [c, l] = u(a.config.defaultTheme), { openMenu: d } = Li();
	si({
		id: e.id,
		documentName: "Actor",
		type: "faction"
	});
	let f = {
		sheetKind: "faction",
		faction: e,
		isGm: t
	}, h = a.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, f)), g = a.getRegisteredFactionTabs().filter((e) => x(e.id, e.enabled, f)), _ = g.find((e) => e.id === o);
	return /* @__PURE__ */ m(po, {
		sheetClass: "actor group faction",
		sheetId: e.id,
		title: e.name,
		subtitle: "Facção",
		iconClass: "fas fa-flag",
		theme: c,
		onToggleTheme: () => {
			l((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: h,
		controlContext: f,
		onClose: i,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ p("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					children: [/* @__PURE__ */ p("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ p("span", { children: e.name })
					}), e.motto && /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-gold",
						style: { fontStyle: "italic" },
						children: [
							"“",
							e.motto,
							"”"
						]
					})]
				})
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções da facção",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "members",
							className: `item${o === "members" ? " active" : ""}`,
							onClick: () => {
								s("members");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-users" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: [
									"Membros (",
									e.members.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "description",
							className: `item${o === "description" ? " active" : ""}`,
							onClick: () => {
								s("description");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-book-open" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						g.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === e.id,
							className: `item${o === e.id ? " active" : ""}`,
							onClick: () => {
								s(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ p("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ p("div", {
				className: "main-content",
				children: /* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						o === "members" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "members",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Membros" })
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "8rem",
													justifyContent: "center"
												},
												children: "Patente"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "5rem",
													justifyContent: "flex-end"
												},
												children: "Renome"
											})
										]
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter",
												children: "Nenhum membro listado."
											})
										}) : e.members.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											onContextMenu: (i) => {
												d(i, qi({
													canEdit: t,
													onOpenSheet: n ? () => n(e.id) : void 0,
													onRemoveMember: r ? () => r(e.id) : void 0
												}), c);
											},
											children: [
												/* @__PURE__ */ p("div", {
													className: "flex1",
													children: n ? /* @__PURE__ */ p("button", {
														type: "button",
														className: "unbutton font-label-medium color-text-default",
														onClick: () => {
															n(e.id);
														},
														children: e.name
													}) : /* @__PURE__ */ p("span", {
														className: "font-label-medium",
														children: e.name
													})
												}),
												/* @__PURE__ */ p("span", {
													className: "font-default-small color-text-lighter",
													style: {
														width: "8rem",
														textAlign: "center"
													},
													children: e.rank ?? "—"
												}),
												/* @__PURE__ */ p("span", {
													className: "font-data-medium color-text-gold",
													style: {
														width: "5rem",
														textAlign: "right"
													},
													children: e.renown ?? "—"
												})
											]
										}, e.id))
									})]
								})
							})
						}),
						o === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição da facção."
								})
							})
						}),
						_ && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": _.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: _.id,
									render: _.render,
									context: f
								})
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyActorLimitedSheet.tsx
function is(e) {
	let { scope: t } = I(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.actor.id
	]);
	return /* @__PURE__ */ p(as, { ...e }, n);
}
function as({ actor: e, onClose: t, api: n = li }) {
	let [r, i] = u(n.config.defaultTheme);
	return /* @__PURE__ */ p(po, {
		sheetClass: "actor limited",
		sheetId: e.id,
		title: e.name,
		subtitle: e.subtitle ?? "Visualização Limitada",
		iconClass: "fas fa-user",
		theme: r,
		onToggleTheme: () => {
			i((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: t,
		children: /* @__PURE__ */ p("div", {
			className: "sheet-body",
			style: {
				padding: "1rem",
				overflowY: "auto"
			},
			children: /* @__PURE__ */ m("div", {
				className: "flexrow",
				style: {
					gap: "1.25rem",
					alignItems: "flex-start"
				},
				children: [/* @__PURE__ */ p("div", {
					className: "actor-image round",
					style: {
						width: "9rem",
						height: "9rem",
						flexShrink: 0,
						overflow: "hidden",
						borderRadius: "8px"
					},
					children: e.image ? /* @__PURE__ */ p("img", {
						src: e.image,
						alt: e.name,
						style: {
							width: "100%",
							height: "100%",
							objectFit: "cover"
						}
					}) : /* @__PURE__ */ p("div", {
						className: "portrait-placeholder",
						children: /* @__PURE__ */ p("i", { className: "fas fa-user" })
					})
				}), /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					style: { gap: "0.75rem" },
					children: [
						/* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: e.name
						}), e.subtitle && /* @__PURE__ */ p("p", {
							className: "font-label-medium color-text-gold",
							style: { margin: "0.25rem 0 0" },
							children: e.subtitle
						})] }),
						e.appearance && /* @__PURE__ */ m("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ p("h4", {
								className: "font-title-small color-text-gold",
								children: "Aparência"
							}), /* @__PURE__ */ p("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.appearance
							})]
						}),
						/* @__PURE__ */ m("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ p("h4", {
								className: "font-title-small color-text-gold",
								children: "Biografia"
							}), /* @__PURE__ */ p("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.biography && e.biography.trim() !== "" ? e.biography : "Nenhuma informação pública disponível."
							})]
						})
					]
				})]
			})
		})
	});
}
// src/projeto-rpg/applications/Dialogs.tsx
function os({ title: e, subtitle: t, iconClass: n = "fas fa-window-maximize", confirmLabel: r, cancelLabel: i = "Fechar", onConfirm: a, onClose: o, api: s = li, children: c }) {
	let [l, d] = u(s.config.defaultTheme);
	return /* @__PURE__ */ m(po, {
		sheetClass: "dialog",
		title: e,
		subtitle: t,
		iconClass: n,
		theme: l,
		onToggleTheme: () => {
			d((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: o,
		children: [/* @__PURE__ */ p("div", {
			className: "sheet-body",
			style: {
				padding: "1rem",
				overflowY: "auto",
				flex: "1 1 0%"
			},
			children: c
		}), /* @__PURE__ */ m("footer", {
			className: "sheet-footer flexrow",
			style: {
				padding: "0.6rem 1rem",
				justifyContent: "flex-end",
				gap: "0.5rem",
				borderTop: "1px solid rgba(159, 146, 117, 0.25)"
			},
			children: [/* @__PURE__ */ p("button", {
				type: "button",
				className: "button button-secondary button-small",
				onClick: o,
				children: i
			}), a && r && /* @__PURE__ */ p("button", {
				type: "button",
				className: "button button-primary button-small",
				onClick: a,
				children: r
			})]
		})]
	});
}
function ss({ entry: e, canEdit: t = !0, onSave: n, onDelete: r, onClose: i }) {
	let [a, o] = u(e.title), [s, c] = u(e.content);
	return /* @__PURE__ */ p(os, {
		title: a || "Anotação",
		subtitle: "Diário",
		iconClass: "fas fa-book-open",
		confirmLabel: t ? "Salvar" : void 0,
		onConfirm: t ? () => {
			n({
				...e,
				title: a.trim() || "Sem título",
				content: s,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}), i();
		} : void 0,
		onClose: i,
		children: /* @__PURE__ */ m("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [
				/* @__PURE__ */ m("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ p("span", {
						className: "font-label-medium color-text-gold",
						children: "Título"
					}), /* @__PURE__ */ p("input", {
						type: "text",
						disabled: !t,
						value: a,
						onChange: (e) => {
							o(e.target.value);
						},
						style: {
							background: "rgba(0,0,0,0.22)",
							border: "1px solid rgba(159, 146, 117, 0.35)",
							borderRadius: "4px",
							padding: "0.4rem 0.6rem"
						}
					})]
				}),
				/* @__PURE__ */ m("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ p("span", {
						className: "font-label-medium color-text-gold",
						children: "Conteúdo"
					}), /* @__PURE__ */ p("textarea", {
						rows: 14,
						disabled: !t,
						value: s,
						onChange: (e) => {
							c(e.target.value);
						},
						style: {
							width: "100%",
							resize: "vertical",
							background: "rgba(0,0,0,0.22)",
							color: "var(--t5e-color-text-default)",
							border: "1px solid rgba(159, 146, 117, 0.35)",
							borderRadius: "4px",
							padding: "0.55rem",
							fontFamily: "var(--t5e-font-family-longform)"
						}
					})]
				}),
				t && r && /* @__PURE__ */ p("div", { children: /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						r(), i();
					},
					children: [/* @__PURE__ */ p("i", { className: "fas fa-trash" }), " Excluir Anotação"]
				}) })
			]
		})
	});
}
function cs({ itemName: e, currentSection: t, availableSections: n, onSelectSection: r, onClose: i }) {
	let [a, o] = u(t ?? "");
	return /* @__PURE__ */ p(os, {
		title: "Escolher Seção",
		subtitle: e,
		iconClass: "fas fa-folder-open",
		confirmLabel: "Aplicar",
		onConfirm: () => {
			r(a.trim() === "" ? null : a.trim()), i();
		},
		onClose: i,
		children: /* @__PURE__ */ m("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [/* @__PURE__ */ m("label", {
				className: "flexcol",
				style: { gap: "0.25rem" },
				children: [/* @__PURE__ */ p("span", {
					className: "font-label-medium color-text-gold",
					children: "Seção personalizada (vazio = padrão)"
				}), /* @__PURE__ */ p("input", {
					type: "text",
					placeholder: "Ex.: Ações Principais, Poções, Favoritos…",
					value: a,
					onChange: (e) => {
						o(e.target.value);
					},
					style: {
						background: "rgba(0,0,0,0.22)",
						border: "1px solid rgba(159, 146, 117, 0.35)",
						borderRadius: "4px",
						padding: "0.4rem 0.6rem"
					}
				})]
			}), n.length > 0 && /* @__PURE__ */ m("div", {
				className: "flexcol",
				style: { gap: "0.35rem" },
				children: [/* @__PURE__ */ p("span", {
					className: "font-label-small color-text-lighter",
					children: "Seções existentes"
				}), /* @__PURE__ */ m("div", {
					className: "flexrow",
					style: {
						gap: "0.35rem",
						flexWrap: "wrap"
					},
					children: [n.map((e) => /* @__PURE__ */ p("button", {
						type: "button",
						className: `button button-small ${a === e ? "button-primary" : "button-secondary"}`,
						onClick: () => {
							o(e);
						},
						children: e
					}, e)), /* @__PURE__ */ p("button", {
						type: "button",
						className: "button button-borderless button-small",
						onClick: () => {
							o("");
						},
						children: "Padrão"
					})]
				})]
			})]
		})
	});
}
function ls({ className: e, currentFormula: t, derivedValue: n, onSave: r, onClose: i }) {
	let [a, o] = u(t);
	return /* @__PURE__ */ p(os, {
		title: "Máximo de Magias Preparadas",
		subtitle: e,
		iconClass: "fas fa-wand-sparkles",
		confirmLabel: "Salvar",
		onConfirm: () => {
			r(a.trim()), i();
		},
		onClose: i,
		children: /* @__PURE__ */ m("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [/* @__PURE__ */ m("p", {
				className: "font-default-small color-text-lighter",
				style: { margin: 0 },
				children: [
					"Valor calculado pelas regras: ",
					/* @__PURE__ */ p("strong", { children: n }),
					". Informe uma fórmula ou número personalizado (deixe em branco para usar o valor padrão)."
				]
			}), /* @__PURE__ */ p("input", {
				type: "text",
				placeholder: `Padrão (${n})`,
				value: a,
				onChange: (e) => {
					o(e.target.value);
				},
				style: {
					background: "rgba(0,0,0,0.22)",
					border: "1px solid rgba(159, 146, 117, 0.35)",
					borderRadius: "4px",
					padding: "0.4rem 0.6rem"
				}
			})]
		})
	});
}
// src/projeto-rpg/theme/import-service.ts
function us() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 16) : Math.random().toString(36).slice(2, 18);
}
var ds = class e {
	static MIN_SUPPORTED_THEME_VERSION = 1;
	static CURRENT_THEME_VERSION = 3;
	static parseThemeJson(t, n = "Imported Theme") {
		try {
			let r = JSON.parse(t);
			return e.mapThemeData(r, n);
		} catch {
			return;
		}
	}
	static parseBundleJson(t) {
		try {
			let n = JSON.parse(t);
			if (!Array.isArray(n)) return [];
			let r = [];
			for (let t of n) {
				let n = e.mapThemeData(t);
				n && r.push(n);
			}
			return r;
		} catch {
			return [];
		}
	}
	static mapThemeData(e, t = "") {
		if (!Jr(e)) return;
		let n = {
			documentNames: void 0,
			filter: void 0,
			filterMode: "basic",
			id: us(),
			name: t,
			isWorldDefault: !1,
			settings: {},
			sort: 0,
			types: void 0
		};
		if (e.version === 1 && Jr(e.variables)) return {
			...n,
			settings: Qr({ accentColor: e.variables["--t5e-primary-accent-color"] })
		};
		if (e.version === 2) return {
			...n,
			settings: Qr(e)
		};
		if (e.version === 3) return $r(e, n);
	}
	static serializeTheme(t) {
		let n = "settings" in t ? t : {
			filterMode: "basic",
			id: us(),
			name: "",
			isWorldDefault: !1,
			settings: t,
			sort: 1,
			documentNames: void 0,
			filter: void 0,
			types: void 0
		};
		return JSON.stringify({
			version: e.CURRENT_THEME_VERSION,
			...n
		}, null, 2);
	}
	static serializeBundle(t) {
		return JSON.stringify(t.map((t) => ({
			version: e.CURRENT_THEME_VERSION,
			...t
		})), null, 2);
	}
	static async importFromFile(t) {
		let n = await t.text(), r = t.name.replace(/\.[^.]+$/, "");
		return e.parseThemeJson(n, r);
	}
	static async importBundleFromFile(t) {
		let n = await t.text();
		return e.parseBundleJson(n);
	}
	static downloadTheme(t, n = "theme") {
		let r = e.serializeTheme(t);
		fs(`${n}${D.THEME_EXTENSION_WITH_DOT}`, r);
	}
	static downloadBundle(t, n = "themes") {
		let r = e.serializeBundle(t);
		fs(`${n}${D.THEME_BUNDLE_EXTENSION_WITH_DOT}`, r);
	}
};
function fs(e, t) {
	if (typeof document > "u") return;
	let n = new Blob([t], { type: "application/json;charset=utf-8" }), r = URL.createObjectURL(n), i = document.createElement("a");
	i.href = r, i.download = e, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(r);
}
// src/projeto-rpg/applications/SettingsDialogs.tsx
function ps(e) {
	let { scope: t } = I(), n = {
		...e.doc,
		scope: e.doc.scope ?? t
	};
	return /* @__PURE__ */ p(ms, {
		...e,
		doc: n
	}, JSON.stringify([
		n.scope?.campaignId,
		n.scope?.playerId,
		n.id
	]));
}
function ms({ doc: e, sheetTitle: t, onClose: n }) {
	let r = Z.getSheetThemeSettings({ doc: e }), [i, a] = u(r), o = Vr(i.accentColor), s = (e, t) => {
		a((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ p(os, {
		title: "Configurações da Ficha",
		subtitle: t,
		iconClass: "fas fa-palette",
		confirmLabel: "Salvar Tema",
		onConfirm: () => {
			Z.saveSheetThemeSettings(e, i), n();
		},
		onClose: n,
		children: /* @__PURE__ */ m("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel flexcol",
					style: { gap: "0.6rem" },
					children: [/* @__PURE__ */ p("h4", {
						className: "font-title-small color-text-gold",
						children: "Cor de Destaque (Theme 3.0)"
					}), /* @__PURE__ */ m("div", {
						className: "flexrow",
						style: { gap: "0.6rem" },
						children: [
							/* @__PURE__ */ p("input", {
								type: "color",
								"aria-label": "Seletor de cor de destaque",
								value: i.accentColor.startsWith("#") ? i.accentColor : "#741b2b",
								onChange: (e) => {
									s("accentColor", e.target.value);
								},
								style: {
									width: "3rem",
									height: "2rem",
									padding: 0,
									cursor: "pointer"
								}
							}),
							/* @__PURE__ */ p("input", {
								type: "text",
								className: "flex1",
								value: i.accentColor,
								onChange: (e) => {
									s("accentColor", e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.35rem 0.5rem"
								}
							}),
							/* @__PURE__ */ m("span", {
								className: "pill pill-small",
								style: {
									background: o.backgroundColor,
									color: o.foregroundColor
								},
								children: ["APCA Lc ", Math.round(o.contrastLc)]
							})
						]
					})]
				}),
				/* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ p("h4", {
							className: "font-title-small color-text-gold",
							children: "Cabeçalho & Retrato"
						}),
						/* @__PURE__ */ p(_a, {
							checked: i.useHeaderBackground,
							label: "Usar imagem de fundo no cabeçalho",
							onChange: (e) => {
								s("useHeaderBackground", e);
							}
						}),
						/* @__PURE__ */ m("label", {
							className: "flexcol",
							style: { gap: "0.25rem" },
							children: [/* @__PURE__ */ p("span", {
								className: "font-label-small color-text-lighter",
								children: "URL da imagem de cabeçalho"
							}), /* @__PURE__ */ p("input", {
								type: "text",
								placeholder: "vtt-asset://... ou caminho relativo",
								value: i.actorHeaderBackground,
								onChange: (e) => {
									s("actorHeaderBackground", e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.35rem 0.5rem"
								}
							})]
						}),
						/* @__PURE__ */ m("label", {
							className: "flexrow",
							style: {
								justifyContent: "space-between",
								gap: "0.5rem"
							},
							children: [/* @__PURE__ */ p("span", {
								className: "font-label-medium",
								children: "Formato do Retrato"
							}), /* @__PURE__ */ p("select", {
								value: i.portraitShape ?? "round",
								onChange: (e) => {
									s("portraitShape", e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.3rem 0.5rem"
								},
								children: ai.getActorPortraitShapes().map((e) => /* @__PURE__ */ p("option", {
									value: e,
									children: e
								}, e))
							})]
						})
					]
				}),
				/* @__PURE__ */ p("div", { children: /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						Z.clearSheetThemeSettings(e), a(Z.getWorldTheme(e));
					},
					children: [/* @__PURE__ */ p("i", { className: "fas fa-rotate-left" }), " Restaurar Padrão da Mesa"]
				}) })
			]
		})
	});
}
function hs(e) {
	return e.persistenceScope ? /* @__PURE__ */ p(fe, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ p(gs, { ...e })
	}) : /* @__PURE__ */ p(gs, { ...e });
}
function gs({ onClose: e }) {
	let { scope: t } = I();
	return /* @__PURE__ */ p(Ii, { children: /* @__PURE__ */ p(_s, { onClose: e }) }, JSON.stringify([t?.campaignId, t?.playerId]));
}
function _s({ onClose: e }) {
	let t = I(), { scope: n } = t, r = pe(), [i, a] = u("general"), [o, s] = u(() => Object.values(Z.getWorldThemes(n)).sort((e, t) => e.sort - t.sort)), [c, l] = u(""), [d, f] = u("#741b2b"), { openMenu: h } = Li(), g = () => {
		s(Object.values(Z.getWorldThemes(n)).sort((e, t) => e.sort - t.sort));
	};
	return /* @__PURE__ */ p(os, {
		title: "Configurações Globais Tidy 5e",
		subtitle: "Mesa & Preferências",
		iconClass: "fas fa-gears",
		onClose: e,
		children: /* @__PURE__ */ m("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ m("div", {
					className: "flexrow",
					style: { gap: "0.4rem" },
					children: [/* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-small ${i === "general" ? "button-primary" : "button-secondary"}`,
						onClick: () => {
							a("general");
						},
						children: [/* @__PURE__ */ p("i", { className: "fas fa-sliders" }), " Geral"]
					}), /* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-small ${i === "themes" ? "button-primary" : "button-secondary"}`,
						onClick: () => {
							a("themes");
						},
						children: [
							/* @__PURE__ */ p("i", { className: "fas fa-palette" }),
							" Temas da Mesa (",
							o.length,
							")"
						]
					})]
				}),
				i === "general" && /* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ p(_a, {
							checked: r.useContextMenu,
							label: "Ativar menus de contexto com botão direito",
							onChange: (e) => {
								t.set("useContextMenu", e);
							}
						}),
						/* @__PURE__ */ p(_a, {
							checked: r.swapAbilityScoreAndBonus,
							label: "Inverter posição de Valor e Modificador nos atributos",
							onChange: (e) => {
								t.set("swapAbilityScoreAndBonus", e);
							}
						}),
						/* @__PURE__ */ p(_a, {
							checked: r.applyThemeToEmbeddedDocuments,
							label: "Herdar tema da ficha para documentos embutidos (itens/magias)",
							onChange: (e) => {
								t.set("applyThemeToEmbeddedDocuments", e);
							}
						}),
						/* @__PURE__ */ p(_a, {
							checked: r.referenceTooltipCondition,
							label: "Exibir tooltips de referência em condições",
							onChange: (e) => {
								t.set("referenceTooltipCondition", e);
							}
						}),
						/* @__PURE__ */ p(_a, {
							checked: r.actionListIncludeConsumables,
							label: "Incluir consumíveis na aba de Ações",
							onChange: (e) => {
								t.set("actionListIncludeConsumables", e);
							}
						}),
						/* @__PURE__ */ p("div", {
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-secondary button-small",
								onClick: () => {
									t.reset();
								},
								children: [/* @__PURE__ */ p("i", { className: "fas fa-rotate-left" }), " Restaurar Padrões"]
							})
						})
					]
				}),
				i === "themes" && /* @__PURE__ */ m("div", {
					className: "flexcol",
					style: { gap: "0.75rem" },
					children: [/* @__PURE__ */ m("div", {
						className: "tidy5e-embedded-panel flexrow",
						style: {
							gap: "0.5rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ p("input", {
								type: "color",
								value: d,
								onChange: (e) => {
									f(e.target.value);
								},
								style: {
									width: "2.5rem",
									height: "1.85rem",
									padding: 0
								}
							}),
							/* @__PURE__ */ p("input", {
								type: "text",
								className: "flex1",
								placeholder: "Nome do novo tema da mesa…",
								value: c,
								onChange: (e) => {
									l(e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.3rem 0.5rem"
								}
							}),
							/* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: () => {
									let e = c.trim() || `Tema ${o.length + 1}`, t = {
										id: `theme-${Date.now()}`,
										name: e,
										isWorldDefault: o.length === 0,
										sort: o.length,
										filterMode: "basic",
										settings: { accentColor: d }
									};
									Z.upsertWorldTheme(t, n), l(""), g();
								},
								children: [/* @__PURE__ */ p("i", { className: "fas fa-plus" }), " Criar Tema"]
							}),
							/* @__PURE__ */ m("label", {
								className: "button button-secondary button-small",
								style: { cursor: "pointer" },
								children: [
									/* @__PURE__ */ p("i", { className: "fas fa-file-import" }),
									" Importar",
									/* @__PURE__ */ p("input", {
										type: "file",
										accept: ".tidy5e-theme,.tidy5e-themes,.json",
										style: { display: "none" },
										onChange: (e) => {
											let t = e.target.files?.[0];
											t && ds.importFromFile(t).then((e) => {
												e && (Z.upsertWorldTheme(e, n), g());
											});
										}
									})
								]
							})
						]
					}), /* @__PURE__ */ m("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ p("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ p("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ p("h3", { children: "Temas Configurados" })
							})
						}), /* @__PURE__ */ p("div", {
							className: "item-table-body",
							children: o.length === 0 ? /* @__PURE__ */ p("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ p("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhum tema personalizado cadastrado."
								})
							}) : o.map((e) => /* @__PURE__ */ m("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.4rem 0.65rem",
									gap: "0.5rem"
								},
								onContextMenu: (t) => {
									h(t, Xi({
										isWorldDefault: e.isWorldDefault,
										onEdit: () => {},
										onExport: () => {
											ds.downloadTheme(e, e.name || "theme");
										},
										onSetDefault: () => {
											let t = Z.getWorldThemes(n);
											for (let n of Object.values(t)) n.isWorldDefault = n.id === e.id;
											Z.saveWorldThemes(t, n), g();
										},
										onDelete: () => {
											Z.removeWorldTheme(e.id, n), g();
										}
									}), r.colorScheme);
								},
								children: [
									/* @__PURE__ */ p("span", { style: {
										width: "1rem",
										height: "1rem",
										borderRadius: "50%",
										background: e.settings.accentColor ?? "#741b2b",
										border: "1px solid rgba(255,255,255,0.35)"
									} }),
									/* @__PURE__ */ p("span", {
										className: "font-label-medium flex1",
										children: e.name
									}),
									e.isWorldDefault && /* @__PURE__ */ p("span", {
										className: "pill pill-small color-text-gold",
										children: "Padrão"
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Exportar tema",
										onClick: () => {
											ds.downloadTheme(e, e.name || "theme");
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-file-export color-text-lighter" })
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Excluir tema",
										onClick: () => {
											Z.removeWorldTheme(e.id, n), g();
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
									})
								]
							}, e.id))
						})]
					})]
				})
			]
		})
	});
}
// src/projeto-rpg/features/filtering.ts
function vs(e) {
	return e === null || e !== !0 && null;
}
function ys(e) {
	let t = e.search.trim().toLowerCase(), n = e.items.filter((n) => {
		if (t !== "" && !e.getSearchText(n).toLowerCase().includes(t)) return !1;
		for (let t of e.filters) {
			let r = e.filterStates[t.id] ?? null;
			if (r === null) continue;
			let i = t.predicate(n);
			if (r === !0 && !i || r === !1 && i) return !1;
		}
		return !0;
	});
	if (e.sortMode === "manual") {
		if (e.manualOrder && e.manualOrder.length > 0 && e.getId) {
			let t = new Map(e.manualOrder.map((e, t) => [e, t])), r = e.getId;
			return [...n].sort((e, n) => (t.get(r(e)) ?? 2 ** 53 - 1) - (t.get(r(n)) ?? 2 ** 53 - 1));
		}
		return n;
	}
	let r = e.sortOptions.find((t) => t.id === e.sortMode);
	return r ? [...n].sort(r.compare) : n;
}
function bs(e) {
	let [t, n] = u(""), [i, a] = u({}), [o, s] = u(e.initialSort ?? "manual");
	return {
		search: t,
		setSearch: n,
		filterStates: i,
		toggleFilter: r((e) => {
			a((t) => ({
				...t,
				[e]: vs(t[e] ?? null)
			}));
		}, []),
		clearFilters: r(() => {
			n(""), a({});
		}, []),
		activeFilterCount: c(() => Object.values(i).filter((e) => e !== null).length, [i]),
		sortMode: o,
		setSortMode: s,
		visibleItems: c(() => ys({
			items: e.items,
			search: t,
			getSearchText: e.getSearchText,
			filters: e.filters,
			filterStates: i,
			sortMode: o,
			sortOptions: e.sortOptions,
			manualOrder: e.manualOrder,
			getId: e.getId
		}), [
			e.items,
			e.getSearchText,
			e.filters,
			e.sortOptions,
			e.manualOrder,
			e.getId,
			t,
			i,
			o
		])
	};
}
export { ui as ABILITIES, mi as ABILITY_LABEL, ma as ActionsTab, Va as AttributesTab, Po as AttunementSummaryTooltip, Ar as BASE_CARD_COLOR, kr as BASE_THEME_FOREGROUNDS, Ga as BastionTab, Ya as BiographyTab, _i as CONDITION_LABEL, va as CollapsibleSection, Fo as ContainerCapacityTooltip, gi as DAMAGE_LABEL, M as DEFAULT_TIDY_SETTINGS, os as DocumentSheetDialog, ta as EMPTY_BIO_STUB, Xa as EffectsTab, Za as FeaturesTab, Sa as FiligreeDivider, ne as FoundryBridgeAdapter, Io as GroupAbilityTooltip, Lo as GroupMemberHpTooltip, Ro as GroupSkillTooltip, zo as GroupToolTooltip, Bo as GroupTraitTooltip, So as ITEM_SUBTYPE_FIELDS, ya as InlineDrawer, no as InventoryTab, Co as ItemSubtypeDetails, ss as JournalEntryDialog, io as JournalTab, Vo as ListItemsTooltip, pi as MAX_EXHAUSTION_LEVEL, ls as MaxPreparedSpellsDialog, ha as MeterBar, Ho as OccupantSummaryTooltip, ba as PillList, xa as PinCard, ga as PipTracker, ci as ProjetoRpgTidyApi, vi as SENSE_LABEL, yi as SIZE_LABEL, di as SKILLS, hi as SKILL_LABEL, Ca as SearchActionBar, cs as SectionSelectorDialog, po as SheetWindow, ao as SpellbookTab, fi as TABLE_CONDITIONS, Er as TEXT_COLOR_DARK, Tr as TEXT_COLOR_LIGHT, Or as THEME_CLASS_DARK, Dr as THEME_CLASS_LIGHT, Do as TIDY_DRAG_MIME, ds as ThemeImportService, qr as ThemeStylesProvider, is as TidyActorLimitedSheet, uo as TidyCharacterSheet, qo as TidyContainerSheet, Ii as TidyContextMenuProvider, Qo as TidyEncounterSheet, ns as TidyFactionSheet, Yo as TidyGroupSheet, Ni as TidyHeader, To as TidyItemSheet, yo as TidyNpcSheet, fe as TidySettingsScope, ce as TidySettingsStore, ps as TidySheetSettingsDialog, $i as TidySidebar, ai as TidyThemeEngine, _a as TidyToggle, Go as TidyTooltip, es as TidyVehicleSheet, hs as TidyWorldSettingsDialog, Uo as WeightDistributionTooltip, ys as applyTableFiltersAndSort, Oi as availableHitDice, ra as buildAbilities, Vi as buildActivityContextMenu, Bi as buildEffectContextMenu, Ji as buildEncounterMemberContextMenu, Ki as buildFacilityContextMenu, Ui as buildFavoriteContextMenu, qi as buildGroupMemberContextMenu, zi as buildItemContextMenu, Gi as buildJournalContextMenu, Wi as buildSectionContextMenu, oa as buildSenses, Hi as buildSkillRollContextMenu, ia as buildSkills, aa as buildSpeeds, sa as buildSubtitleClasses, Yi as buildVehicleMemberContextMenu, Xi as buildWorldThemeContextMenu, Ur as checkContrastBoth, Ai as combatantOptions, ca as computeHitDiceSummary, la as computeHpSummary, wi as conditionLabel, da as createDefaultRoller, jo as createDragHandlers, Mo as createDropZoneHandlers, pa as createTidyActions, A as createWindowVttBridge, Di as currentHitPoints, vs as cycleTriState, Ci as damageLabel, jr as deriveDarkerAccent, ki as formatVisionSummary, Vr as getColorWithContrast, Hr as getForegroundAtContrast, Q as humanizeId, xi as isTableCondition, Ma as loadCustomSections, Ra as loadSheetPins, $ as nameOf, Ao as parseDragPayload, No as reorderArray, na as resolveCharacterPortrait, ua as resolveHeaderMetadata, Ta as resolveVisibleColumns, Na as saveCustomSections, ie as scopedStorageKey, Ti as senseLabel, Oo as serializeDragPayload, Si as signed, Ei as sizeLabel, ea as splitModifier, li as tidy5eProjetoRpgApi, le as tidySettingsStore, Z as tidyThemeEngine, Pa as useCustomSections, Ba as useExpansionTracker, wa as useResizeWidth, za as useSheetPins, bs as useTableFilterSort, Li as useTidyContextMenu, me as useTidySetting, pe as useTidySettings, I as useTidySettingsStore, si as useTidyTheme };

//# sourceMappingURL=tidy-5e-projeto-rpg.js.map