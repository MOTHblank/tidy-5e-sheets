import { Component as e, Fragment as t, createContext as n, createElement as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d, useSyncExternalStore as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { createPortal as g } from "react-dom";
//#region src/projeto-rpg/sheets/window-escape.ts
var _ = [];
function v(e) {
	let t = _.indexOf(e);
	t >= 0 && _.splice(t, 1), _.push(e);
}
function y(e, t, n) {
	if (t) return t;
	if (n) return [...e].reverse().find((e) => !e.floating);
}
function b(e) {
	if (e.key !== "Escape" || e.defaultPrevented || e.repeat || e.isComposing) return;
	let t = _.filter((e) => e.root.isConnected), n = e.target, r = n instanceof Element ? n : null, i = r?.closest("[data-tidy-window]"), a = y(t, t.find((e) => e.root === i), !r || r === document.body || r === document.documentElement);
	a && (e.preventDefault(), a.close());
}
function x(e, t, n) {
	let r = u(n);
	o(() => {
		r.current = n;
	}, [n]), o(() => {
		let n = e.current;
		if (!n) return;
		let i = {
			root: n,
			floating: t,
			close: () => r.current()
		}, a = (e) => {
			e.target instanceof Element && e.target.closest("[data-tidy-window]") === n && v(i);
		};
		return _.length === 0 && window.addEventListener("keydown", b), _.push(i), n.addEventListener("pointerdown", a), n.addEventListener("focusin", a), () => {
			n.removeEventListener("pointerdown", a), n.removeEventListener("focusin", a);
			let e = _.indexOf(i);
			e >= 0 && _.splice(e, 1), _.length === 0 && window.removeEventListener("keydown", b);
		};
	}, [e, t]);
}
//#endregion
//#region src/projeto-rpg/components/ExtensionBoundary.tsx
function S(e, t, n) {
	try {
		return !t || t(n);
	} catch (t) {
		return console.error("Tidy extension predicate failed:", e, t), !1;
	}
}
function C(e, t, n, r) {
	let i = (t) => {
		console.error("Tidy extension action failed:", e, t), r?.(t instanceof Error ? t.message : String(t));
	};
	try {
		Promise.resolve(t(n)).catch(i);
	} catch (e) {
		i(e);
	}
}
var w = class extends e {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e) {
		console.error("Tidy extension rendering failed:", this.props.id, e);
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ m("p", {
			role: "alert",
			className: "color-text-lighter",
			children: "Não foi possível carregar esta extensão."
		}) : this.props.children;
	}
};
function T({ render: e, context: t }) {
	return /* @__PURE__ */ m(p, { children: e?.(t) ?? null });
}
function E({ id: e, render: t, context: n }) {
	return /* @__PURE__ */ m(w, {
		id: e,
		children: /* @__PURE__ */ m(T, {
			render: t,
			context: n
		})
	}, e);
}
//#endregion
//#region src/constants.ts
var D = "tidy5e-sheet", O = {
	MODULE_ID: D,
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
	ROLL_REQUEST_ABILITY_KEY: `${D}.ability`,
	ROLL_REQUEST_SAVE_KEY: `${D}.save`,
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
}, k = {
	TAB_ID_CHARACTER_ATTRIBUTES: O.TAB_CHARACTER_ATTRIBUTES,
	TAB_ID_CHARACTER_INVENTORY: O.TAB_ACTOR_INVENTORY,
	TAB_ID_CHARACTER_SPELLBOOK: O.TAB_ACTOR_SPELLBOOK,
	TAB_ID_CHARACTER_FEATURES: O.TAB_CHARACTER_FEATURES,
	TAB_ID_CHARACTER_EFFECTS: O.TAB_EFFECTS,
	TAB_ID_CHARACTER_BIOGRAPHY: O.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_CHARACTER_JOURNAL: O.TAB_CHARACTER_JOURNAL,
	TAB_ID_GROUP_MEMBERS: O.TAB_MEMBERS,
	TAB_ID_GROUP_INVENTORY: O.TAB_ACTOR_INVENTORY,
	TAB_ID_GROUP_DESCRIPTION: O.TAB_DESCRIPTION,
	TAB_ID_GROUP_EFFECTS: O.TAB_EFFECTS,
	TAB_ID_NPC_ABILITIES: O.TAB_NPC_ABILITIES,
	TAB_ID_NPC_SPELLBOOK: O.TAB_ACTOR_SPELLBOOK,
	TAB_ID_NPC_EFFECTS: O.TAB_EFFECTS,
	TAB_ID_NPC_BIOGRAPHY: O.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_NPC_JOURNAL: O.TAB_NPC_JOURNAL,
	TAB_ID_VEHICLE_ATTRIBUTES: O.TAB_VEHICLE_ATTRIBUTES,
	TAB_ID_VEHICLE_CARGO_AND_CREW: O.TAB_VEHICLE_CARGO_LEGACY,
	TAB_ID_VEHICLE_EFFECTS: O.TAB_EFFECTS,
	TAB_ID_VEHICLE_DESCRIPTION: O.TAB_VEHICLE_DESCRIPTION_LEGACY,
	TAB_ID_ACTOR_ACTIONS: O.TAB_ACTOR_ACTIONS,
	SHEET_PART_ATTRIBUTE: O.SHEET_PART_ATTRIBUTE,
	SHEET_PARTS: O.SHEET_PARTS
}, A = {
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
}, j = [
	"appearance",
	"biography",
	"trait",
	"ideal",
	"bond",
	"flaw",
	"alignment",
	"gender",
	"age",
	"height",
	"weight",
	"eyes",
	"skin",
	"hair",
	"faith"
], M = [
	"Craft",
	"Empower",
	"Harvest",
	"Maintain",
	"Recruit",
	"Research",
	"Trade"
];
async function N(e) {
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
function P() {
	let e = () => globalThis.vtt, t = (e) => ({
		ok: !1,
		error: {
			code: "NO_HOST",
			message: "window.vtt." + e + " not available"
		}
	});
	return {
		characterSheet(n) {
			return N(async () => {
				let r = e();
				return r?.characterSheet ? r.characterSheet(n) : t("characterSheet");
			});
		},
		monsterBlock(n) {
			return N(async () => {
				let r = e();
				return r?.monsterBlock ? r.monsterBlock(n) : t("monsterBlock");
			});
		},
		sendIntent(n) {
			return N(async () => {
				let r = e();
				return r?.sendIntent ? r.sendIntent(n) : t("sendIntent");
			});
		},
		searchItems(n) {
			return N(async () => {
				let r = e();
				return r?.searchItems ? r.searchItems(n) : t("searchItems");
			});
		},
		importAsset() {
			return N(async () => {
				let n = e();
				return n?.importAsset ? n.importAsset() : t("importAsset");
			});
		},
		getViewerRole() {
			return e()?.getViewerRole?.();
		}
	};
}
//#endregion
//#region src/projeto-rpg/compendium.ts
function F(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function I(e) {
	return F(e) && typeof e.id == "string" && e.id.length > 0 && typeof e.name == "string";
}
function ee(e) {
	return Array.isArray(e) && e.every(I);
}
function te(e) {
	return !F(e) || !I(e) ? !1 : typeof e.kind == "string" && [
		"weapon",
		"armor",
		"tool",
		"gear",
		"magic_item"
	].includes(e.kind) && typeof e.attunement == "boolean" && ee(e.bases) && Array.isArray(e.variants) && e.variants.every((e) => F(e) && I(e) && (e.spells === void 0 || ee(e.spells))) && (e.cost === void 0 || F(e.cost) && typeof e.cost.amount == "number" && Number.isFinite(e.cost.amount) && typeof e.cost.coin == "string" && [
		"pp",
		"gp",
		"ep",
		"sp",
		"cp"
	].includes(e.cost.coin)) && (e.service === void 0 || F(e.service) && (e.service.per === void 0 || e.service.per === "day" || e.service.per === "mile")) && (e.mount === void 0 || F(e.mount) && typeof e.mount.monsterId == "string" && typeof e.mount.monsterName == "string" && typeof e.mount.carryingCapacity == "number" && Number.isFinite(e.mount.carryingCapacity));
}
function ne(e, t) {
	let { quantity: n, variantId: r, baseItemId: i, spellId: a } = t;
	if (!Number.isSafeInteger(n) || n < 1 || n > (e.service ? 1e3 : 9999)) return null;
	if (e.service) return {
		kind: "inventory.pay",
		data: {
			itemId: e.id,
			quantity: n
		}
	};
	let o = e.variants.find((e) => e.id === r);
	if ((e.variants.length ? !o : r !== void 0) || (e.bases.length > 1 ? !e.bases.some((e) => e.id === i) : i !== void 0)) return null;
	let s = o?.spells ?? [];
	return (s.length ? !s.some((e) => e.id === a) : a !== void 0) ? null : {
		kind: "inventory.add",
		data: {
			itemId: e.id,
			quantity: n,
			...r === void 0 ? {} : { variantId: r },
			...i === void 0 ? {} : { baseItemId: i },
			...a === void 0 ? {} : { spellId: a }
		}
	};
}
//#endregion
//#region src/projeto-rpg/FoundryBridgeAdapter.ts
var re = "tidy5e:projeto-rpg:setting:", ie = class {
	bridge;
	isGmFlag = !1;
	pendingInventory = /* @__PURE__ */ new Map();
	localeMap;
	constructor(e = P()) {
		this.bridge = e, this.localeMap = ae(A);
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
			let n = globalThis.localStorage?.getItem(`${re}${e}`);
			return n == null ? t : JSON.parse(n);
		} catch {
			return t;
		}
	}
	setTidySetting(e, t) {
		try {
			globalThis.localStorage?.setItem(`${re}${e}`, JSON.stringify(t));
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
	updateBaseScores(e, t) {
		return this.dispatch({
			kind: "character.update",
			data: {
				characterId: e,
				baseScores: t
			}
		});
	}
	updateBiography(e, t) {
		return this.dispatch({
			kind: "character.biography",
			data: {
				characterId: e,
				edits: t
			}
		});
	}
	updateNpcJournal(e, t, n) {
		return this.dispatch({
			kind: "token.journal",
			data: {
				tokenId: e,
				expectedRevision: t,
				text: n
			}
		});
	}
	createJournalEntry(e, t) {
		return this.dispatch({
			kind: "journal.create",
			data: {
				characterId: e,
				entry: t
			}
		});
	}
	updateJournalEntry(e, t, n, r) {
		return this.dispatch({
			kind: "journal.update",
			data: {
				characterId: e,
				entryId: t,
				expectedRevision: n,
				entry: r
			}
		});
	}
	removeJournalEntry(e, t, n) {
		return this.dispatch({
			kind: "journal.remove",
			data: {
				characterId: e,
				entryId: t,
				expectedRevision: n
			}
		});
	}
	mutateBastion(e) {
		return this.dispatch(e);
	}
	mutateFaction(e) {
		return this.dispatch(e);
	}
	mutateVehicle(e) {
		return this.dispatch(e);
	}
	mutateGroup(e) {
		return this.dispatch(e);
	}
	openContainer(e, t) {
		return this.dispatch({
			kind: "container.open",
			data: {
				characterId: e,
				instanceId: t
			}
		});
	}
	closeContainer(e, t) {
		return this.dispatch({
			kind: "container.close",
			data: {
				characterId: e,
				containerId: t
			}
		});
	}
	moveContainer(e, t, n) {
		return this.dispatch({
			kind: "container.move",
			data: {
				characterId: e,
				containerId: t,
				destinationId: n
			}
		});
	}
	transferContainerItem(e) {
		return this.dispatch({
			kind: "container.transfer",
			data: e
		});
	}
	transferContainerCoins(e) {
		return this.dispatch({
			kind: "container.coins",
			data: e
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
		let e = this.bridge, t = await N(() => e.importAsset());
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
	addMaxHpAdjustment(e, t) {
		return !Number.isSafeInteger(t) || Math.abs(t) > 1e5 ? Promise.resolve("Ajuste de PV máximos inválido.") : t === 0 ? Promise.resolve(null) : this.addAdjustment(e, "Ajuste de PV máximos (Tidy)", [{
			type: "flat_bonus",
			target: "hp_max",
			value: t
		}]);
	}
	setTempMaxHpStub(e, t) {
		return this.addMaxHpAdjustment(e, t);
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
	rollCharacterAbility(e, t, n = "public") {
		return this.dispatch({
			kind: "roll.d20",
			data: {
				characterId: e,
				target: {
					kind: "ability",
					ability: t
				},
				visibility: n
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
		return !Number.isSafeInteger(n) || n < +(t === "max") || n > 1e5 ? Promise.resolve("Quantidade de pontos de vida inválida.") : this.dispatch({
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
	addAdjustment(e, t, n) {
		let r = t.trim();
		return !r || r.length > 100 || n.length < 1 || n.length > 20 || n.some((e) => typeof e != "object" || !e || Array.isArray(e)) ? Promise.resolve("Ajuste inválido: informe um nome e de 1 a 20 efeitos.") : this.dispatch({
			kind: "adjustment.add",
			data: {
				characterId: e,
				name: r,
				effects: n
			}
		});
	}
	removeAdjustment(e, t) {
		return this.dispatch({
			kind: "adjustment.remove",
			data: {
				characterId: e,
				adjustmentId: t
			}
		});
	}
	addEffectStub(e, t) {
		try {
			let n = JSON.parse(e);
			return this.addAdjustment(t, "Efeito (Tidy)", [n]);
		} catch {
			return Promise.resolve("Informe um efeito JSON completo ou use addAdjustment.");
		}
	}
	async searchCompendiumItems(e) {
		let t = this.bridge, n = e.trim();
		if (!n) return {
			ok: !0,
			value: []
		};
		if (!t.searchItems) return {
			ok: !1,
			error: {
				code: "NO_HOST",
				message: "Busca do compêndio indisponível."
			}
		};
		let r = await N(() => t.searchItems(n));
		return r.ok ? !Array.isArray(r.value) || !r.value.every(te) ? {
			ok: !1,
			error: {
				code: "INVALID_ITEMS",
				message: "Resposta inválida do compêndio."
			}
		} : {
			ok: !0,
			value: r.value
		} : r;
	}
	addCompendiumItem(e, t, n) {
		let r = ne(t, n);
		return r ? this.dispatchInventory(e, null, {
			kind: r.kind,
			data: {
				characterId: e,
				...r.data
			}
		}) : Promise.resolve("Seleção ou quantidade inválida.");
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
	openCompendiumStub(e) {
		console.warn("Use CompendiumBrowser or the inventory drawer instead of the Foundry compendium tab:", e);
	}
};
function ae(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = t ? `${t}.${r}` : r;
		typeof i == "string" ? n[e] = i : typeof i == "object" && i && !Array.isArray(i) && ae(i, e, n);
	}
	return n;
}
//#endregion
//#region src/projeto-rpg/persistence-scope.ts
function oe(e, t, ...n) {
	return `${e}:v2:${JSON.stringify([
		t.campaignId,
		t.playerId,
		...n
	])}`;
}
function se(e) {
	return JSON.stringify([e.campaignId, e.playerId]).split("").map((e) => e.charCodeAt(0).toString(16).padStart(4, "0")).join("");
}
//#endregion
//#region src/projeto-rpg/settings/store.ts
var ce = "tidy5e:projeto-rpg:settings:v1", le = {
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
function ue(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function de(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function L(e, t) {
	return ue(e) && Object.values(e).every(t);
}
function fe(e, t) {
	switch (e) {
		case "colorScheme": return t === "theme-light" || t === "theme-dark";
		case "defaultDeathSaveRoll": return t === "normal" || t === "advantage" || t === "disadvantage";
		case "itemIdentificationPermission": return t === "gm" || t === "owner" || t === "all";
		case "inlineActivitiesPosition": return t === "top" || t === "bottom";
		case "characterSheetTabOrganization": return t === "default" || t === "compact";
		case "performanceMode": return typeof t == "number" && Number.isSafeInteger(t);
		case "sectionExpansionState": return L(t, (e) => L(e, (e) => typeof e == "boolean"));
		case "headerControlConfiguration": return L(t, (e) => L(e, (e) => ue(e) && de(e.header) && de(e.menu)));
		case "tabConfiguration": return L(t, (e) => L(e, (e) => ue(e) && L(e.tabs, (e) => ue(e) && typeof e.key == "string" && typeof e.order == "number" && Number.isFinite(e.order) && typeof e.show == "boolean" && typeof e.visibilityLevel == "number" && Number.isFinite(e.visibilityLevel))));
		case "globalCustomSections": return Array.isArray(t) && t.every((e) => ue(e) && typeof e.section == "string" && typeof e.showWhenEmpty == "boolean" && L(e.showWhenEmptyFilters, de));
		default: return Array.isArray(le[e]) ? de(t) : typeof t == "boolean";
	}
}
function pe(e) {
	if (!ue(e)) return {};
	let t = Object.keys(le).filter((t) => Object.hasOwn(e, t) && fe(t, e[t])).map((t) => [t, e[t]]);
	return Object.fromEntries(t);
}
var me = class e {
	static _instance;
	storage;
	state;
	listeners = /* @__PURE__ */ new Set();
	storageKey;
	scope;
	constructor(e, t) {
		this.scope = t ? { ...t } : void 0, this.storageKey = t ? oe(ce, t) : ce;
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
		this.state = { ...le }, this.persist(), this.notify();
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	load() {
		try {
			let e = this.storage?.getItem(this.storageKey);
			if (!e) return { ...le };
			let t = JSON.parse(e);
			return typeof t != "object" || !t ? { ...le } : {
				...le,
				...pe(t)
			};
		} catch {
			return { ...le };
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
}, R = me.getInstance(), he = n(R), z = /* @__PURE__ */ new Map();
function ge({ scope: e, children: t }) {
	let { campaignId: n, playerId: i } = e, a = l(() => {
		let e = oe(ce, {
			campaignId: n,
			playerId: i
		}), t = z.get(e);
		return t || (t = new me(void 0, {
			campaignId: n,
			playerId: i
		}), z.set(e, t)), t;
	}, [n, i]);
	return r(he.Provider, { value: a }, t);
}
function B() {
	return a(he);
}
function V() {
	let e = B();
	return f(e.subscribe, e.getSnapshot, e.getSnapshot);
}
function _e(e) {
	let t = B();
	return [V()[e], (n) => {
		t.set(e, n);
	}];
}
//#endregion
//#region node_modules/chroma-js/src/utils/limit.js
var { min: ve, max: ye } = Math, H = (e, t = 0, n = 1) => ve(ye(t, e), n), U = (e) => {
	e._clipped = !1, e._unclipped = e.slice(0);
	for (let t = 0; t <= 3; t++) t < 3 ? ((e[t] < 0 || e[t] > 255) && (e._clipped = !0), e[t] = H(e[t], 0, 255)) : t === 3 && (e[t] = H(e[t], 0, 1));
	return e;
}, be = {};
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
]) be[`[object ${e}]`] = e.toLowerCase();
function W(e) {
	return be[Object.prototype.toString.call(e)] || "object";
}
//#endregion
//#region node_modules/chroma-js/src/utils/unpack.js
var G = (e, t = null) => e.length >= 3 ? Array.prototype.slice.call(e) : W(e[0]) == "object" && t ? t.split("").filter((t) => e[0][t] !== void 0).map((t) => e[0][t]) : e[0].slice(0), xe = (e) => {
	if (e.length < 2) return null;
	let t = e.length - 1;
	return W(e[t]) == "string" ? e[t].toLowerCase() : null;
}, { PI: Se, min: Ce, max: we } = Math, Te = (e) => Math.round(e * 100) / 100, K = (e) => Math.round(e * 100) / 100, Ee = Se * 2, De = Se / 3, Oe = Se / 180, ke = 180 / Se;
function Ae(e) {
	return [...e.slice(0, 3).reverse(), ...e.slice(3)];
}
//#endregion
//#region node_modules/chroma-js/src/io/input.js
var q = {
	format: {},
	autodetect: []
}, J = class {
	constructor(...e) {
		let t = this;
		if (W(e[0]) === "object" && e[0].constructor && e[0].constructor === this.constructor) return e[0];
		let n = xe(e), r = !1;
		if (!n) {
			r = !0, q.sorted ||= (q.autodetect = q.autodetect.sort((e, t) => t.p - e.p), !0);
			for (let t of q.autodetect) if (n = t.test(...e), n) break;
		}
		if (q.format[n]) t._rgb = U(q.format[n].apply(null, r ? e : e.slice(0, -1)));
		else throw Error("unknown format: " + e);
		t._rgb.length === 3 && t._rgb.push(1);
	}
	toString() {
		return W(this.hex) == "function" ? this.hex() : `[${this._rgb.join(",")}]`;
	}
}, je = "3.2.0", Y = (...e) => new J(...e);
Y.version = je;
//#endregion
//#region node_modules/chroma-js/src/colors/w3cx11.js
var Me = {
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
}, Ne = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, Pe = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/, Fe = (e) => {
	if (e.match(Ne)) {
		(e.length === 4 || e.length === 7) && (e = e.substr(1)), e.length === 3 && (e = e.split(""), e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]);
		let t = parseInt(e, 16);
		return [
			t >> 16,
			t >> 8 & 255,
			t & 255,
			1
		];
	}
	if (e.match(Pe)) {
		(e.length === 5 || e.length === 9) && (e = e.substr(1)), e.length === 4 && (e = e.split(""), e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2] + e[3] + e[3]);
		let t = parseInt(e, 16);
		return [
			t >> 24 & 255,
			t >> 16 & 255,
			t >> 8 & 255,
			Math.round((t & 255) / 255 * 100) / 100
		];
	}
	throw Error(`unknown hex color: ${e}`);
}, { round: Ie } = Math, Le = (...e) => {
	let [t, n, r, i] = G(e, "rgba"), a = xe(e) || "auto";
	i === void 0 && (i = 1), a === "auto" && (a = i < 1 ? "rgba" : "rgb"), t = Ie(t), n = Ie(n), r = Ie(r);
	let o = "000000" + (t << 16 | n << 8 | r).toString(16);
	o = o.substr(o.length - 6);
	let s = "0" + Ie(i * 255).toString(16);
	switch (s = s.substr(s.length - 2), a.toLowerCase()) {
		case "rgba": return `#${o}${s}`;
		case "argb": return `#${s}${o}`;
		default: return `#${o}`;
	}
};
//#endregion
//#region node_modules/chroma-js/src/ops/clipped.js
J.prototype.name = function() {
	let e = Le(this._rgb, "rgb");
	for (let t of Object.keys(Me)) if (Me[t] === e) return t.toLowerCase();
	return e;
}, q.format.named = (e) => {
	if (e = e.toLowerCase(), Me[e]) return Fe(Me[e]);
	throw Error("unknown color name: " + e);
}, q.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && W(e) === "string" && Me[e.toLowerCase()]) return "named";
	}
}), J.prototype.alpha = function(e, t = !1) {
	return e !== void 0 && W(e) === "number" ? t ? (this._rgb[3] = e, this) : new J([
		this._rgb[0],
		this._rgb[1],
		this._rgb[2],
		e
	], "rgb") : this._rgb[3];
}, J.prototype.clipped = function() {
	return this._rgb._clipped || !1;
};
//#endregion
//#region node_modules/chroma-js/src/io/lab/lab-constants.js
var Re = {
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
}, ze = /* @__PURE__ */ new Map([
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
function Be(e) {
	let t = ze.get(String(e).toLowerCase());
	if (!t) throw Error("unknown Lab illuminant " + e);
	Re.labWhitePoint = e, Re.Xn = t[0], Re.Zn = t[1];
}
function Ve() {
	return Re.labWhitePoint;
}
//#endregion
//#region node_modules/chroma-js/src/io/lab/lab2rgb.js
var He = (...e) => {
	e = G(e, "lab");
	let [t, n, r] = e, [i, a, o] = Ue(t, n, r), [s, c, l] = Ge(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, Ue = (e, t, n) => {
	let { kE: r, kK: i, kKE: a, Xn: o, Yn: s, Zn: c } = Re, l = (e + 16) / 116, u = .002 * t + l, d = l - .005 * n, f = u * u * u, p = d * d * d, m = f > r ? f : (116 * u - 16) / i, h = e > a ? ((e + 16) / 116) ** 3 : e / i, g = p > r ? p : (116 * d - 16) / i;
	return [
		m * o,
		h * s,
		g * c
	];
}, We = (e) => {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055) * t;
}, Ge = (e, t, n) => {
	let { MtxAdaptMa: r, MtxAdaptMaI: i, MtxXYZ2RGB: a, RefWhiteRGB: o, Xn: s, Yn: c, Zn: l } = Re, u = s * r.m00 + c * r.m10 + l * r.m20, d = s * r.m01 + c * r.m11 + l * r.m21, f = s * r.m02 + c * r.m12 + l * r.m22, p = o.X * r.m00 + o.Y * r.m10 + o.Z * r.m20, m = o.X * r.m01 + o.Y * r.m11 + o.Z * r.m21, h = o.X * r.m02 + o.Y * r.m12 + o.Z * r.m22, g = (e * r.m00 + t * r.m10 + n * r.m20) * (p / u), _ = (e * r.m01 + t * r.m11 + n * r.m21) * (m / d), v = (e * r.m02 + t * r.m12 + n * r.m22) * (h / f), y = g * i.m00 + _ * i.m10 + v * i.m20, b = g * i.m01 + _ * i.m11 + v * i.m21, x = g * i.m02 + _ * i.m12 + v * i.m22, S = We(y * a.m00 + b * a.m10 + x * a.m20), C = We(y * a.m01 + b * a.m11 + x * a.m21), w = We(y * a.m02 + b * a.m12 + x * a.m22);
	return [
		S * 255,
		C * 255,
		w * 255
	];
}, Ke = (...e) => {
	let [t, n, r, ...i] = G(e, "rgb"), [a, o, s] = Ye(t, n, r), [c, l, u] = qe(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function qe(e, t, n) {
	let { Xn: r, Yn: i, Zn: a, kE: o, kK: s } = Re, c = e / r, l = t / i, u = n / a, d = c > o ? c ** (1 / 3) : (s * c + 16) / 116, f = l > o ? l ** (1 / 3) : (s * l + 16) / 116, p = u > o ? u ** (1 / 3) : (s * u + 16) / 116;
	return [
		116 * f - 16,
		500 * (d - f),
		200 * (f - p)
	];
}
function Je(e) {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4) * t;
}
var Ye = (e, t, n) => {
	e = Je(e / 255), t = Je(t / 255), n = Je(n / 255);
	let { MtxRGB2XYZ: r, MtxAdaptMa: i, MtxAdaptMaI: a, Xn: o, Yn: s, Zn: c, As: l, Bs: u, Cs: d } = Re, f = e * r.m00 + t * r.m10 + n * r.m20, p = e * r.m01 + t * r.m11 + n * r.m21, m = e * r.m02 + t * r.m12 + n * r.m22, h = o * i.m00 + s * i.m10 + c * i.m20, g = o * i.m01 + s * i.m11 + c * i.m21, _ = o * i.m02 + s * i.m12 + c * i.m22, v = f * i.m00 + p * i.m10 + m * i.m20, y = f * i.m01 + p * i.m11 + m * i.m21, b = f * i.m02 + p * i.m12 + m * i.m22;
	return v *= h / l, y *= g / u, b *= _ / d, f = v * a.m00 + y * a.m10 + b * a.m20, p = v * a.m01 + y * a.m11 + b * a.m21, m = v * a.m02 + y * a.m12 + b * a.m22, [
		f,
		p,
		m
	];
};
//#endregion
//#region node_modules/chroma-js/src/ops/get.js
J.prototype.lab = function() {
	return Ke(this._rgb);
}, Object.assign(Y, {
	lab: (...e) => new J(...e, "lab"),
	getLabWhitePoint: Ve,
	setLabWhitePoint: Be
}), q.format.lab = He, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "lab"), W(e) === "array" && e.length === 3) return "lab";
	}
}), J.prototype.darken = function(e = 1) {
	let t = this, n = t.lab();
	return n[0] -= Re.Kn * e, new J(n, "lab").alpha(t.alpha(), !0);
}, J.prototype.brighten = function(e = 1) {
	return this.darken(-e);
}, J.prototype.darker = J.prototype.darken, J.prototype.brighter = J.prototype.brighten, J.prototype.get = function(e) {
	let [t, n] = e.split("."), r = this[t]();
	if (n) {
		let e = t.indexOf(n) - (t.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) return r[e];
		throw Error(`unknown channel ${n} in mode ${t}`);
	}
	return r;
};
//#endregion
//#region node_modules/chroma-js/src/ops/luminance.js
var { pow: Xe } = Math, Ze = 1e-7, Qe = 20;
J.prototype.luminance = function(e, t = "rgb") {
	if (e !== void 0 && W(e) === "number") {
		if (e === 0) return new J([
			0,
			0,
			0,
			this._rgb[3]
		], "rgb");
		if (e === 1) return new J([
			255,
			255,
			255,
			this._rgb[3]
		], "rgb");
		let n = this.luminance(), r = Qe, i = (n, a) => {
			let o = n.interpolate(a, .5, t), s = o.luminance();
			return Math.abs(e - s) < Ze || !r-- ? o : s > e ? i(n, o) : i(o, a);
		};
		return new J([...(n > e ? i(new J([
			0,
			0,
			0
		]), this) : i(this, new J([
			255,
			255,
			255
		]))).rgb(), this._rgb[3]]);
	}
	return $e(...this._rgb.slice(0, 3));
};
var $e = (e, t, n) => (e = et(e), t = et(t), n = et(n), .2126 * e + .7152 * t + .0722 * n), et = (e) => (e /= 255, e <= .03928 ? e / 12.92 : Xe((e + .055) / 1.055, 2.4)), tt = {}, nt = (e, t, n = .5, ...r) => {
	let i = r[0] || "lrgb";
	if (!tt[i] && !r.length && (i = Object.keys(tt)[0]), !tt[i]) throw Error(`interpolation mode ${i} is not defined`);
	return W(e) !== "object" && (e = new J(e)), W(t) !== "object" && (t = new J(t)), tt[i](e, t, n).alpha(e.alpha() + n * (t.alpha() - e.alpha()));
};
//#endregion
//#region node_modules/chroma-js/src/ops/premultiply.js
J.prototype.mix = J.prototype.interpolate = function(e, t = .5, ...n) {
	return nt(this, e, t, ...n);
}, J.prototype.premultiply = function(e = !1) {
	let t = this._rgb, n = t[3];
	return e ? (this._rgb = [
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], this) : new J([
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], "rgb");
};
//#endregion
//#region node_modules/chroma-js/src/io/lch/lch2lab.js
var { sin: rt, cos: it } = Math, at = (...e) => {
	let [t, n, r] = G(e, "lch");
	return isNaN(r) && (r = 0), r *= Oe, [
		t,
		it(r) * n,
		rt(r) * n
	];
}, ot = (...e) => {
	e = G(e, "lch");
	let [t, n, r] = e, [i, a, o] = at(t, n, r), [s, c, l] = He(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, st = (...e) => ot(...Ae(G(e, "hcl"))), { sqrt: ct, atan2: lt, round: ut } = Math, dt = (...e) => {
	let [t, n, r] = G(e, "lab"), i = ct(n * n + r * r), a = (lt(r, n) * ke + 360) % 360;
	return ut(i * 1e4) === 0 && (a = NaN), [
		t,
		i,
		a
	];
}, ft = (...e) => {
	let [t, n, r, ...i] = G(e, "rgb"), [a, o, s] = Ke(t, n, r), [c, l, u] = dt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
J.prototype.lch = function() {
	return ft(this._rgb);
}, J.prototype.hcl = function() {
	return Ae(ft(this._rgb));
}, Object.assign(Y, {
	lch: (...e) => new J(...e, "lch"),
	hcl: (...e) => new J(...e, "hcl")
}), q.format.lch = ot, q.format.hcl = st, ["lch", "hcl"].forEach((e) => q.autodetect.push({
	p: 2,
	test: (...t) => {
		if (t = G(t, e), W(t) === "array" && t.length === 3) return e;
	}
})), J.prototype.saturate = function(e = 1) {
	let t = this, n = t.lch();
	return n[1] += Re.Kn * e, n[1] < 0 && (n[1] = 0), new J(n, "lch").alpha(t.alpha(), !0);
}, J.prototype.desaturate = function(e = 1) {
	return this.saturate(-e);
}, J.prototype.set = function(e, t, n = !1) {
	let [r, i] = e.split("."), a = this[r]();
	if (i) {
		let e = r.indexOf(i) - (r.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) {
			if (W(t) == "string") switch (t.charAt(0)) {
				case "+":
					a[e] += +t;
					break;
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
			else if (W(t) === "number") a[e] = t;
			else throw Error("unsupported value for Color.set");
			let i = new J(a, r);
			return n ? (this._rgb = i._rgb, this) : i;
		}
		throw Error(`unknown channel ${i} in mode ${r}`);
	}
	return a;
}, J.prototype.tint = function(e = .5, ...t) {
	return nt(this, "white", e, ...t);
}, J.prototype.shade = function(e = .5, ...t) {
	return nt(this, "black", e, ...t);
}, tt.rgb = (e, t, n) => {
	let r = e._rgb, i = t._rgb;
	return new J(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "rgb");
};
//#endregion
//#region node_modules/chroma-js/src/interpolator/lrgb.js
var { sqrt: pt, pow: mt } = Math;
tt.lrgb = (e, t, n) => {
	let [r, i, a] = e._rgb, [o, s, c] = t._rgb;
	return new J(pt(mt(r, 2) * (1 - n) + mt(o, 2) * n), pt(mt(i, 2) * (1 - n) + mt(s, 2) * n), pt(mt(a, 2) * (1 - n) + mt(c, 2) * n), "rgb");
}, tt.lab = (e, t, n) => {
	let r = e.lab(), i = t.lab();
	return new J(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "lab");
};
//#endregion
//#region node_modules/chroma-js/src/interpolator/_hsx.js
var ht = (e, t, n, r) => {
	let i, a;
	r === "hsl" ? (i = e.hsl(), a = t.hsl()) : r === "hsv" ? (i = e.hsv(), a = t.hsv()) : r === "hcg" ? (i = e.hcg(), a = t.hcg()) : r === "hsi" ? (i = e.hsi(), a = t.hsi()) : r === "lch" || r === "hcl" ? (r = "hcl", i = e.hcl(), a = t.hcl()) : r === "oklch" && (i = e.oklch().reverse(), a = t.oklch().reverse());
	let o, s, c, l, u, d;
	(r.substr(0, 1) === "h" || r === "oklch") && ([o, c, u] = i, [s, l, d] = a);
	let f, p, m, h;
	return !isNaN(o) && !isNaN(s) ? (h = s > o && s - o > 180 ? s - (o + 360) : s < o && o - s > 180 ? s + 360 - o : s - o, p = o + n * h) : isNaN(o) ? isNaN(s) ? p = NaN : (p = s, (u == 1 || u == 0) && r != "hsv" && (f = l)) : (p = o, (d == 1 || d == 0) && r != "hsv" && (f = c)), f === void 0 && (f = c + n * (l - c)), m = u + n * (d - u), r === "oklch" ? new J([
		m,
		f,
		p
	], r) : new J([
		p,
		f,
		m
	], r);
}, gt = (e, t, n) => ht(e, t, n, "lch");
tt.lch = gt, tt.hcl = gt;
//#endregion
//#region node_modules/chroma-js/src/io/num/num2rgb.js
var _t = (e) => {
	if (W(e) == "number" && e >= 0 && e <= 16777215) return [
		e >> 16,
		e >> 8 & 255,
		e & 255,
		1
	];
	throw Error("unknown num color: " + e);
}, vt = (...e) => {
	let [t, n, r] = G(e, "rgb");
	return (t << 16) + (n << 8) + r;
};
J.prototype.num = function() {
	return vt(this._rgb);
}, Object.assign(Y, { num: (...e) => new J(...e, "num") }), q.format.num = _t, q.autodetect.push({
	p: 5,
	test: (...e) => {
		if (e.length === 1 && W(e[0]) === "number" && e[0] >= 0 && e[0] <= 16777215) return "num";
	}
}), tt.num = (e, t, n) => {
	let r = e.num();
	return new J(r + n * (t.num() - r), "num");
};
//#endregion
//#region node_modules/chroma-js/src/io/hcg/hcg2rgb.js
var { floor: yt } = Math, bt = (...e) => {
	e = G(e, "hcg");
	let [t, n, r] = e, i, a, o;
	r *= 255;
	let s = n * 255;
	if (n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = yt(t), c = t - e, l = r * (1 - n), u = l + s * (1 - c), d = l + s * c, f = l + s;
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
}, xt = (...e) => {
	let [t, n, r] = G(e, "rgb"), i = Ce(t, n, r), a = we(t, n, r), o = a - i, s = o * 100 / 255, c = i / (255 - o) * 100, l;
	return o === 0 ? l = NaN : (t === a && (l = (n - r) / o), n === a && (l = 2 + (r - t) / o), r === a && (l = 4 + (t - n) / o), l *= 60, l < 0 && (l += 360)), [
		l,
		s,
		c
	];
};
J.prototype.hcg = function() {
	return xt(this._rgb);
}, Y.hcg = (...e) => new J(...e, "hcg"), q.format.hcg = bt, q.autodetect.push({
	p: 1,
	test: (...e) => {
		if (e = G(e, "hcg"), W(e) === "array" && e.length === 3) return "hcg";
	}
}), tt.hcg = (e, t, n) => ht(e, t, n, "hcg");
//#endregion
//#region node_modules/chroma-js/src/io/hsi/hsi2rgb.js
var { cos: St } = Math, Ct = (...e) => {
	e = G(e, "hsi");
	let [t, n, r] = e, i, a, o;
	return isNaN(t) && (t = 0), isNaN(n) && (n = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 360, t < 1 / 3 ? (o = (1 - n) / 3, i = (1 + n * St(Ee * t) / St(De - Ee * t)) / 3, a = 1 - (o + i)) : t < 2 / 3 ? (t -= 1 / 3, i = (1 - n) / 3, a = (1 + n * St(Ee * t) / St(De - Ee * t)) / 3, o = 1 - (i + a)) : (t -= 2 / 3, a = (1 - n) / 3, o = (1 + n * St(Ee * t) / St(De - Ee * t)) / 3, i = 1 - (a + o)), i = H(r * i * 3), a = H(r * a * 3), o = H(r * o * 3), [
		i * 255,
		a * 255,
		o * 255,
		e.length > 3 ? e[3] : 1
	];
}, { min: wt, sqrt: Tt, acos: Et } = Math, Dt = (...e) => {
	let [t, n, r] = G(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i, a = wt(t, n, r), o = (t + n + r) / 3, s = o > 0 ? 1 - a / o : 0;
	return s === 0 ? i = NaN : (i = (t - n + (t - r)) / 2, i /= Tt((t - n) * (t - n) + (t - r) * (n - r)), i = Et(i), r > n && (i = Ee - i), i /= Ee), [
		i * 360,
		s,
		o
	];
};
J.prototype.hsi = function() {
	return Dt(this._rgb);
}, Y.hsi = (...e) => new J(...e, "hsi"), q.format.hsi = Ct, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "hsi"), W(e) === "array" && e.length === 3) return "hsi";
	}
}), tt.hsi = (e, t, n) => ht(e, t, n, "hsi");
//#endregion
//#region node_modules/chroma-js/src/io/hsl/hsl2rgb.js
var Ot = (...e) => {
	e = G(e, "hsl");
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
}, kt = (...e) => {
	e = G(e, "rgba");
	let [t, n, r] = e;
	t /= 255, n /= 255, r /= 255;
	let i = Ce(t, n, r), a = we(t, n, r), o = (a + i) / 2, s, c;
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
J.prototype.hsl = function() {
	return kt(this._rgb);
}, Y.hsl = (...e) => new J(...e, "hsl"), q.format.hsl = Ot, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "hsl"), W(e) === "array" && e.length === 3) return "hsl";
	}
}), tt.hsl = (e, t, n) => ht(e, t, n, "hsl");
//#endregion
//#region node_modules/chroma-js/src/io/hsv/hsv2rgb.js
var { floor: At } = Math, jt = (...e) => {
	e = G(e, "hsv");
	let [t, n, r] = e, i, a, o;
	if (r *= 255, n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = At(t), s = t - e, c = r * (1 - n), l = r * (1 - n * s), u = r * (1 - n * (1 - s));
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
}, { min: Mt, max: Nt } = Math, Pt = (...e) => {
	e = G(e, "rgb");
	let [t, n, r] = e, i = Mt(t, n, r), a = Nt(t, n, r), o = a - i, s, c, l;
	return l = a / 255, a === 0 ? (s = NaN, c = 0) : (c = o / a, t === a && (s = (n - r) / o), n === a && (s = 2 + (r - t) / o), r === a && (s = 4 + (t - n) / o), s *= 60, s < 0 && (s += 360)), [
		s,
		c,
		l
	];
};
J.prototype.hsv = function() {
	return Pt(this._rgb);
}, Y.hsv = (...e) => new J(...e, "hsv"), q.format.hsv = jt, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "hsv"), W(e) === "array" && e.length === 3) return "hsv";
	}
}), tt.hsv = (e, t, n) => ht(e, t, n, "hsv");
//#endregion
//#region node_modules/chroma-js/src/utils/multiply-matrices.js
function Ft(e, t) {
	let n = e.length;
	Array.isArray(e[0]) || (e = [e]), Array.isArray(t[0]) || (t = t.map((e) => [e]));
	let r = t[0].length, i = t[0].map((e, n) => t.map((e) => e[n])), a = e.map((e) => i.map((t) => Array.isArray(e) ? e.reduce((e, n, r) => e + n * (t[r] || 0), 0) : t.reduce((t, n) => t + n * e, 0)));
	return n === 1 && (a = a[0]), r === 1 ? a.map((e) => e[0]) : a;
}
//#endregion
//#region node_modules/chroma-js/src/io/oklab/oklab2rgb.js
var It = (...e) => {
	e = G(e, "lab");
	let [t, n, r, ...i] = e, [a, o, s] = Lt([
		t,
		n,
		r
	]), [c, l, u] = Ge(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function Lt(e) {
	return Ft([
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
	], Ft([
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
//#endregion
//#region node_modules/chroma-js/src/io/oklab/rgb2oklab.js
var Rt = (...e) => {
	let [t, n, r, ...i] = G(e, "rgb");
	return [...zt(Ye(t, n, r)), ...i.length > 0 && i[0] < 1 ? [i[0]] : []];
};
function zt(e) {
	return Ft([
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
	], Ft([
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
J.prototype.oklab = function() {
	return Rt(this._rgb);
}, Object.assign(Y, { oklab: (...e) => new J(...e, "oklab") }), q.format.oklab = It, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "oklab"), W(e) === "array" && e.length === 3) return "oklab";
	}
}), tt.oklab = (e, t, n) => {
	let r = e.oklab(), i = t.oklab();
	return new J(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "oklab");
}, tt.oklch = (e, t, n) => ht(e, t, n, "oklch");
//#endregion
//#region node_modules/chroma-js/src/generator/average.js
var { pow: Bt, sqrt: Vt, PI: Ht, cos: Ut, sin: Wt, atan2: Gt } = Math, Kt = (e, t = "lrgb", n = null) => {
	let r = e.length;
	n ||= Array.from(Array(r)).map(() => 1);
	let i = r / n.reduce(function(e, t) {
		return e + t;
	});
	if (n.forEach((e, t) => {
		n[t] *= i;
	}), e = e.map((e) => new J(e)), t === "lrgb") return qt(e, n);
	let a = e.shift(), o = a.get(t), s = [], c = 0, l = 0;
	for (let e = 0; e < o.length; e++) if (o[e] = (o[e] || 0) * n[0], s.push(isNaN(o[e]) ? 0 : n[0]), t.charAt(e) === "h" && !isNaN(o[e])) {
		let t = o[e] / 180 * Ht;
		c += Ut(t) * n[0], l += Wt(t) * n[0];
	}
	let u = a.alpha() * n[0];
	e.forEach((e, r) => {
		let i = e.get(t);
		u += e.alpha() * n[r + 1];
		for (let e = 0; e < o.length; e++) if (!isNaN(i[e])) {
			if (s[e] += n[r + 1], t.charAt(e) === "h") {
				let t = i[e] / 180 * Ht;
				c += Ut(t) * n[r + 1], l += Wt(t) * n[r + 1];
			} else o[e] += i[e] * n[r + 1];
		}
	});
	for (let e = 0; e < o.length; e++) if (t.charAt(e) === "h") {
		let t = Gt(l / s[e], c / s[e]) / Ht * 180;
		for (; t < 0;) t += 360;
		for (; t >= 360;) t -= 360;
		o[e] = t;
	} else o[e] = o[e] / s[e];
	return u /= r, new J(o, t).alpha(u > .99999 ? 1 : u, !0);
}, qt = (e, t) => {
	let n = e.length, r = [
		0,
		0,
		0,
		0
	];
	for (let i = 0; i < e.length; i++) {
		let a = e[i], o = t[i] / n, s = a._rgb;
		r[0] += Bt(s[0], 2) * o, r[1] += Bt(s[1], 2) * o, r[2] += Bt(s[2], 2) * o, r[3] += s[3] * o;
	}
	return r[0] = Vt(r[0]), r[1] = Vt(r[1]), r[2] = Vt(r[2]), r[3] > .9999999 && (r[3] = 1), new J(U(r));
}, { pow: Jt } = Math;
function Yt(e) {
	let t = "rgb", n = Y("#ccc"), r = 0, i = [0, 1], a = [0, 1], o = [], s = [0, 0], c = !1, l = [], u = !1, d = 0, f = 1, p = !1, m = {}, h = !0, g = 1, _ = function(e) {
		if (e ||= ["#fff", "#000"], e && W(e) === "string" && Y.brewer && Y.brewer[e.toLowerCase()] && (e = Y.brewer[e.toLowerCase()]), W(e) === "array") {
			e.length === 1 && (e = [e[0], e[0]]), e = e.slice(0);
			for (let t = 0; t < e.length; t++) e[t] = Y(e[t]);
			o.length = 0;
			for (let t = 0; t < e.length; t++) o.push(t / (e.length - 1));
		}
		return S(), l = e;
	}, v = function(e) {
		if (c != null) {
			let t = c.length - 1, n = 0;
			for (; n < t && e >= c[n];) n++;
			return n - 1;
		}
		return 0;
	}, y = (e) => e, b = (e) => e, x = function(e, r) {
		let i, a;
		if (r ??= !1, isNaN(e) || e === null) return n;
		a = r ? e : c && c.length > 2 ? v(e) / (c.length - 2) : f === d ? 1 : (e - d) / (f - d), a = b(a), r || (a = y(a)), g !== 1 && (a = Jt(a, g)), a = s[0] + a * (1 - s[0] - s[1]), a = H(a, 0, 1);
		let u = Math.floor(a * 1e4);
		if (h && m[u]) i = m[u];
		else {
			if (W(l) === "array") for (let e = 0; e < o.length; e++) {
				let n = o[e];
				if (a <= n || a >= n && e === o.length - 1) {
					i = l[e];
					break;
				}
				if (a > n && a < o[e + 1]) {
					a = (a - n) / (o[e + 1] - n), i = Y.interpolate(l[e], l[e + 1], a, t);
					break;
				}
			}
			else W(l) === "function" && (i = l(a));
			h && (m[u] = i);
		}
		return i;
	};
	var S = () => m = {};
	_(e);
	let C = function(e) {
		let t = Y(x(e));
		return u && t[u] ? t[u]() : t;
	};
	return C.classes = function(e) {
		if (e != null) {
			if (W(e) === "array") c = e, i = [e[0], e[e.length - 1]];
			else {
				let t = Y.analyze(i);
				c = e === 0 ? [t.min, t.max] : Y.limits(t, "e", e);
			}
			return C;
		}
		return c;
	}, C.domain = function(e) {
		if (!arguments.length) return a;
		a = e.slice(0), d = e[0], f = e[e.length - 1], o = [];
		let t = l.length;
		if (e.length === t && d !== f) for (let t of Array.from(e)) o.push((t - d) / (f - d));
		else {
			for (let e = 0; e < t; e++) o.push(e / (t - 1));
			if (e.length > 2) {
				let t = e.map((t, n) => n / (e.length - 1)), n = e.map((e) => (e - d) / (f - d));
				n.every((e, n) => t[n] === e) || (b = (e) => {
					if (e <= 0 || e >= 1) return e;
					let r = 0;
					for (; e >= n[r + 1];) r++;
					let i = (e - n[r]) / (n[r + 1] - n[r]);
					return t[r] + i * (t[r + 1] - t[r]);
				});
			}
		}
		return i = [d, f], C;
	}, C.mode = function(e) {
		return arguments.length ? (t = e, S(), C) : t;
	}, C.range = function(e, t) {
		return _(e, t), C;
	}, C.out = function(e) {
		return u = e, C;
	}, C.spread = function(e) {
		return arguments.length ? (r = e, C) : r;
	}, C.correctLightness = function(e) {
		return e ??= !0, p = e, S(), y = p ? function(e) {
			let t = x(0, !0).lab()[0], n = x(1, !0).lab()[0], r = t > n, i = x(e, !0).lab()[0], a = t + (n - t) * e, o = i - a, s = 0, c = 1, l = 20;
			for (; Math.abs(o) > .01 && l-- > 0;) (function() {
				return r && (o *= -1), o < 0 ? (s = e, e += (c - e) * .5) : (c = e, e += (s - e) * .5), i = x(e, !0).lab()[0], o = i - a;
			})();
			return e;
		} : (e) => e, C;
	}, C.padding = function(e) {
		return e == null ? s : (W(e) === "number" && (e = [e, e]), s = e, C);
	}, C.colors = function(t, n) {
		arguments.length < 2 && (n = "hex");
		let r = [];
		if (arguments.length === 0) r = l.slice(0);
		else if (t === 1) r = [C(.5)];
		else if (t > 1) {
			let e = i[0], n = i[1] - e;
			r = Xt(0, t, !1).map((r) => C(e + r / (t - 1) * n));
		} else {
			e = [];
			let t = [];
			if (c && c.length > 2) for (let e = 1, n = c.length, r = 1 <= n; r ? e < n : e > n; r ? e++ : e--) t.push((c[e - 1] + c[e]) * .5);
			else t = i;
			r = t.map((e) => C(e));
		}
		return Y[n] && (r = r.map((e) => e[n]())), r;
	}, C.cache = function(e) {
		return e == null ? h : (h = e, C);
	}, C.gamma = function(e) {
		return e == null ? g : (g = e, C);
	}, C.nodata = function(e) {
		return e == null ? n : (n = Y(e), C);
	}, C;
}
function Xt(e, t, n) {
	let r = [], i = e < t, a = n ? i ? t + 1 : t - 1 : t;
	for (let t = e; i ? t < a : t > a; i ? t++ : t--) r.push(t);
	return r;
}
//#endregion
//#region node_modules/chroma-js/src/generator/bezier.js
var Zt = function(e) {
	let t = [1, 1];
	for (let n = 1; n < e; n++) {
		let e = [1];
		for (let n = 1; n <= t.length; n++) e[n] = (t[n] || 0) + t[n - 1];
		t = e;
	}
	return t;
}, Qt = function(e) {
	let t, n, r, i;
	if (e = e.map((e) => new J(e)), e.length === 2) [n, r] = e.map((e) => e.lab()), t = function(e) {
		return new J([
			0,
			1,
			2
		].map((t) => n[t] + e * (r[t] - n[t])), "lab");
	};
	else if (e.length === 3) [n, r, i] = e.map((e) => e.lab()), t = function(e) {
		return new J([
			0,
			1,
			2
		].map((t) => (1 - e) * (1 - e) * n[t] + 2 * (1 - e) * e * r[t] + e * e * i[t]), "lab");
	};
	else if (e.length === 4) {
		let a;
		[n, r, i, a] = e.map((e) => e.lab()), t = function(e) {
			return new J([
				0,
				1,
				2
			].map((t) => (1 - e) * (1 - e) * (1 - e) * n[t] + 3 * (1 - e) * (1 - e) * e * r[t] + 3 * (1 - e) * e * e * i[t] + e * e * e * a[t]), "lab");
		};
	} else if (e.length >= 5) {
		let n, r, i;
		n = e.map((e) => e.lab()), i = e.length - 1, r = Zt(i), t = function(e) {
			let t = 1 - e;
			return new J([
				0,
				1,
				2
			].map((a) => n.reduce((n, o, s) => n + r[s] * t ** (i - s) * e ** s * o[a], 0)), "lab");
		};
	} else throw RangeError("No point in running bezier with only one color.");
	return t;
}, $t = (e) => {
	let t = Qt(e);
	return t.scale = () => Yt(t), t;
}, { round: en } = Math;
J.prototype.rgb = function(e = !0) {
	return e === !1 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(en);
}, J.prototype.rgba = function(e = !0) {
	return this._rgb.slice(0, 4).map((t, n) => n < 3 ? e === !1 ? t : en(t) : t);
}, Object.assign(Y, { rgb: (...e) => new J(...e, "rgb") }), q.format.rgb = (...e) => {
	let t = G(e, "rgba");
	return t[3] === void 0 && (t[3] = 1), t;
}, q.autodetect.push({
	p: 3,
	test: (...e) => {
		if (e = G(e, "rgba"), W(e) === "array" && (e.length === 3 || e.length === 4 && W(e[3]) == "number" && e[3] >= 0 && e[3] <= 1)) return "rgb";
	}
});
//#endregion
//#region node_modules/chroma-js/src/generator/blend.js
var tn = (e, t, n) => {
	if (!tn[n]) throw Error("unknown blend mode " + n);
	return tn[n](e, t);
}, nn = (e) => (t, n) => {
	let r = Y(n).rgb(), i = Y(t).rgb();
	return Y.rgb(e(r, i));
}, rn = (e) => (t, n) => {
	let r = [];
	return r[0] = e(t[0], n[0]), r[1] = e(t[1], n[1]), r[2] = e(t[2], n[2]), r;
};
tn.normal = nn(rn((e) => e)), tn.multiply = nn(rn((e, t) => e * t / 255)), tn.screen = nn(rn((e, t) => 255 * (1 - (1 - e / 255) * (1 - t / 255)))), tn.overlay = nn(rn((e, t) => t < 128 ? 2 * e * t / 255 : 255 * (1 - 2 * (1 - e / 255) * (1 - t / 255)))), tn.darken = nn(rn((e, t) => e > t ? t : e)), tn.lighten = nn(rn((e, t) => e > t ? e : t)), tn.dodge = nn(rn((e, t) => e === 255 ? 255 : (e = t / 255 * 255 / (1 - e / 255), e > 255 ? 255 : e))), tn.burn = nn(rn((e, t) => 255 * (1 - (1 - t / 255) / (e / 255))));
//#endregion
//#region node_modules/chroma-js/src/generator/cubehelix.js
var { pow: an, sin: on, cos: sn } = Math;
function cn(e = 300, t = -1.5, n = 1, r = 1, i = [0, 1]) {
	let a = 0, o;
	W(i) === "array" ? o = i[1] - i[0] : (o = 0, i = [i, i]);
	let s = function(s) {
		let c = Ee * ((e + 120) / 360 + t * s), l = an(i[0] + o * s, r), u = (a === 0 ? n : n[0] + s * a) * l * (1 - l) / 2, d = sn(c), f = on(c), p = l + u * (-.14861 * d + 1.78277 * f), m = l + u * (-.29227 * d - .90649 * f), h = l + 1.97294 * d * u;
		return Y(U([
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
		return e == null ? n : (n = e, W(n) === "array" ? (a = n[1] - n[0], a === 0 && (n = n[1])) : a = 0, s);
	}, s.lightness = function(e) {
		return e == null ? i : (W(e) === "array" ? (i = e, o = e[1] - e[0]) : (i = [e, e], o = 0), s);
	}, s.scale = () => Y.scale(s), s.hue(n), s;
}
//#endregion
//#region node_modules/chroma-js/src/generator/random.js
var ln = "0123456789abcdef", { floor: un, random: dn } = Math, fn = (e = dn) => {
	let t = "#";
	for (let n = 0; n < 6; n++) t += ln.charAt(un(e() * 16));
	return new J(t, "hex");
}, { log: pn, pow: mn, floor: hn, abs: gn } = Math;
function _n(e, t = null) {
	let n = {
		min: Number.MAX_VALUE,
		max: Number.MAX_VALUE * -1,
		sum: 0,
		values: [],
		count: 0
	};
	return W(e) === "object" && (e = Object.values(e)), e.forEach((e) => {
		t && W(e) === "object" && (e = e[t]), e != null && !isNaN(e) && (n.values.push(e), n.sum += e, e < n.min && (n.min = e), e > n.max && (n.max = e), n.count += 1);
	}), n.domain = [n.min, n.max], n.limits = (e, t) => vn(n, e, t), n;
}
function vn(e, t = "equal", n = 7) {
	W(e) == "array" && (e = _n(e));
	let { min: r, max: i } = e, a = e.values.sort((e, t) => e - t);
	if (n === 1) return [r, i];
	let o = [];
	if (t.substr(0, 1) === "c" && (o.push(r), o.push(i)), t.substr(0, 1) === "e") {
		o.push(r);
		for (let e = 1; e < n; e++) o.push(r + e / n * (i - r));
		o.push(i);
	} else if (t.substr(0, 1) === "l") {
		if (r <= 0) throw Error("Logarithmic scales are only possible for values > 0");
		let e = Math.LOG10E * pn(r), t = Math.LOG10E * pn(i);
		o.push(r);
		for (let r = 1; r < n; r++) o.push(mn(10, e + r / n * (t - e)));
		o.push(i);
	} else if (t.substr(0, 1) === "q") {
		o.push(r);
		for (let e = 1; e < n; e++) {
			let t = (a.length - 1) * e / n, r = hn(t);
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
				for (let a = 0; a < n; a++) {
					let n = gn(d[a] - t);
					n < r && (r = n, i = a), c[i]++, s[e] = i;
				}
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
//#endregion
//#region node_modules/chroma-js/src/utils/contrast.js
var yn = (e, t) => {
	e = new J(e), t = new J(t);
	let n = e.luminance(), r = t.luminance();
	return n > r ? (n + .05) / (r + .05) : (r + .05) / (n + .05);
}, bn = .027, xn = 5e-4, Sn = .1, Cn = 1.14, wn = .022, Tn = 1.414, En = (e, t) => {
	e = new J(e), t = new J(t), e.alpha() < 1 && (e = nt(t, e, e.alpha(), "rgb"));
	let n = Dn(...e.rgb()), r = Dn(...t.rgb()), i = n >= wn ? n : n + (wn - n) ** +Tn, a = r >= wn ? r : r + (wn - r) ** +Tn, o = a ** .56 - i ** .57, s = a ** .65 - i ** .62, c = Math.abs(a - i) < xn ? 0 : i < a ? o * Cn : s * Cn;
	return (Math.abs(c) < Sn ? 0 : c > 0 ? c - bn : c + bn) * 100;
};
function Dn(e, t, n) {
	return .2126729 * (e / 255) ** 2.4 + .7151522 * (t / 255) ** 2.4 + .072175 * (n / 255) ** 2.4;
}
//#endregion
//#region node_modules/chroma-js/src/utils/delta-e.js
var { sqrt: On, pow: X, min: kn, max: An, atan2: jn, abs: Mn, cos: Nn, sin: Pn, exp: Fn, PI: In } = Math;
function Ln(e, t, n = 1, r = 1, i = 1) {
	var a = function(e) {
		return 360 * e / (2 * In);
	}, o = function(e) {
		return 2 * In * e / 360;
	};
	e = new J(e), t = new J(t);
	let [s, c, l] = Array.from(e.lab()), [u, d, f] = Array.from(t.lab()), p = (s + u) / 2, m = (On(X(c, 2) + X(l, 2)) + On(X(d, 2) + X(f, 2))) / 2, h = .5 * (1 - On(X(m, 7) / (X(m, 7) + X(25, 7)))), g = c * (1 + h), _ = d * (1 + h), v = On(X(g, 2) + X(l, 2)), y = On(X(_, 2) + X(f, 2)), b = (v + y) / 2, x = a(jn(l, g)), S = a(jn(f, _)), C = x >= 0 ? x : x + 360, w = S >= 0 ? S : S + 360, T = Mn(C - w) > 180 ? (C + w + 360) / 2 : (C + w) / 2, E = 1 - .17 * Nn(o(T - 30)) + .24 * Nn(o(2 * T)) + .32 * Nn(o(3 * T + 6)) - .2 * Nn(o(4 * T - 63)), D = w - C;
	D = Mn(D) <= 180 ? D : w <= C ? D + 360 : D - 360, D = 2 * On(v * y) * Pn(o(D) / 2);
	let O = u - s, k = y - v, A = 1 + .015 * X(p - 50, 2) / On(20 + X(p - 50, 2)), j = 1 + .045 * b, M = 1 + .015 * b * E, N = 30 * Fn(-X((T - 275) / 25, 2)), P = -(2 * On(X(b, 7) / (X(b, 7) + X(25, 7)))) * Pn(2 * o(N));
	return An(0, kn(100, On(X(O / (n * A), 2) + X(k / (r * j), 2) + X(D / (i * M), 2) + P * (k / (r * j)) * (D / (i * M)))));
}
//#endregion
//#region node_modules/chroma-js/src/utils/distance.js
function Rn(e, t, n = "lab") {
	e = new J(e), t = new J(t);
	let r = e.get(n), i = t.get(n), a = 0;
	for (let e in r) {
		let t = (r[e] || 0) - (i[e] || 0);
		a += t * t;
	}
	return Math.sqrt(a);
}
//#endregion
//#region node_modules/chroma-js/src/utils/valid.js
var zn = (...e) => {
	try {
		return new J(...e), !0;
	} catch {
		return !1;
	}
}, Bn = {
	cool() {
		return Yt([Y.hsl(180, 1, .9), Y.hsl(250, .7, .4)]);
	},
	hot() {
		return Yt([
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
}, Vn = {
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
}, Hn = Object.keys(Vn), Un = new Map(Hn.map((e) => [e.toLowerCase(), e])), Wn = typeof Proxy == "function" ? new Proxy(Vn, {
	get(e, t) {
		let n = t.toLowerCase();
		if (Un.has(n)) return e[Un.get(n)];
	},
	getOwnPropertyNames() {
		return Object.getOwnPropertyNames(Hn);
	}
}) : Vn, Gn = (...e) => {
	e = G(e, "cmyk");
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
}, { max: Kn } = Math, qn = (...e) => {
	let [t, n, r] = G(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i = 1 - Kn(t, Kn(n, r)), a = i < 1 ? 1 / (1 - i) : 0;
	return [
		(1 - t - i) * a,
		(1 - n - i) * a,
		(1 - r - i) * a,
		i
	];
};
J.prototype.cmyk = function() {
	return qn(this._rgb);
}, Object.assign(Y, { cmyk: (...e) => new J(...e, "cmyk") }), q.format.cmyk = Gn, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "cmyk"), W(e) === "array" && e.length === 4) return "cmyk";
	}
});
//#endregion
//#region node_modules/chroma-js/src/io/css/hsl2css.js
var Jn = (...e) => {
	let t = G(e, "hsla"), n = xe(e) || "lsa";
	return t[0] = Te(t[0] || 0) + "deg", t[1] = Te(t[1] * 100) + "%", t[2] = Te(t[2] * 100) + "%", n === "hsla" || t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "hsla") : t.length = 3, `${n.substr(0, 3)}(${t.join(" ")})`;
}, Yn = (...e) => {
	let t = G(e, "lab"), n = xe(e) || "lab";
	return t[0] = Te(t[0]) + "%", t[1] = Te(t[1]), t[2] = Te(t[2]), n === "laba" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lab(${t.join(" ")})`;
}, Xn = (...e) => {
	let t = G(e, "lch"), n = xe(e) || "lab";
	return t[0] = Te(t[0]) + "%", t[1] = Te(t[1]), t[2] = isNaN(t[2]) ? "none" : Te(t[2]) + "deg", n === "lcha" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lch(${t.join(" ")})`;
}, Zn = (...e) => {
	let t = G(e, "lab");
	return t[0] = Te(t[0] * 100) + "%", t[1] = K(t[1]), t[2] = K(t[2]), t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklab(${t.join(" ")})`;
}, Qn = (...e) => {
	let [t, n, r, ...i] = G(e, "rgb"), [a, o, s] = Rt(t, n, r), [c, l, u] = dt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, $n = (...e) => {
	let t = G(e, "lch");
	return t[0] = Te(t[0] * 100) + "%", t[1] = K(t[1]), t[2] = isNaN(t[2]) ? "none" : Te(t[2]) + "deg", t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklch(${t.join(" ")})`;
}, { round: er } = Math, tr = (...e) => {
	let t = G(e, "rgba"), n = xe(e) || "rgb";
	if (n.substr(0, 3) === "hsl") return Jn(kt(t), n);
	if (n.substr(0, 3) === "lab") {
		let e = Ve();
		Be("d50");
		let r = Yn(Ke(t), n);
		return Be(e), r;
	}
	if (n.substr(0, 3) === "lch") {
		let e = Ve();
		Be("d50");
		let r = Xn(ft(t), n);
		return Be(e), r;
	}
	return n.substr(0, 5) === "oklab" ? Zn(Rt(t)) : n.substr(0, 5) === "oklch" ? $n(Qn(t)) : (t[0] = er(t[0]), t[1] = er(t[1]), t[2] = er(t[2]), (n === "rgba" || t.length > 3 && t[3] < 1) && (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "rgba"), `${n.substr(0, 3)}(${t.slice(0, n === "rgb" ? 3 : 4).join(" ")})`);
}, nr = (...e) => {
	e = G(e, "lch");
	let [t, n, r, ...i] = e, [a, o, s] = at(t, n, r), [c, l, u] = It(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, rr = "((?:-?\\d+)|(?:-?\\d+(?:\\.\\d+)?)%|none)", ir = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%?)|none)", ar = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%)|none)", or = "\\s*", sr = "\\s+", cr = "\\s*,\\s*", lr = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:deg)?)|none)", ur = "\\s*(?:\\/\\s*((?:[01]|[01]?\\.\\d+)|\\d+(?:\\.\\d+)?%))?", dr = RegExp("^rgba?\\(" + or + [
	rr,
	rr,
	rr
].join(sr) + ur + "\\)$"), fr = RegExp("^rgb\\(" + or + [
	rr,
	rr,
	rr
].join(cr) + or + "\\)$"), pr = RegExp("^rgba\\(" + or + [
	rr,
	rr,
	rr,
	ir
].join(cr) + or + "\\)$"), mr = RegExp("^hsla?\\(" + or + [
	lr,
	ar,
	ar
].join(sr) + ur + "\\)$"), hr = RegExp("^hsl?\\(" + or + [
	lr,
	ar,
	ar
].join(cr) + or + "\\)$"), gr = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, _r = RegExp("^lab\\(" + or + [
	ir,
	ir,
	ir
].join(sr) + ur + "\\)$"), vr = RegExp("^lch\\(" + or + [
	ir,
	ir,
	lr
].join(sr) + ur + "\\)$"), yr = RegExp("^oklab\\(" + or + [
	ir,
	ir,
	ir
].join(sr) + ur + "\\)$"), br = RegExp("^oklch\\(" + or + [
	ir,
	ir,
	lr
].join(sr) + ur + "\\)$"), { round: xr } = Math, Sr = (e) => e.map((e, t) => t <= 2 ? H(xr(e), 0, 255) : e), Z = (e, t = 0, n = 100, r = !1) => (typeof e == "string" && e.endsWith("%") && (e = parseFloat(e.substring(0, e.length - 1)) / 100, e = r ? t + (e + 1) * .5 * (n - t) : t + e * (n - t)), +e), Cr = (e, t) => e === "none" ? t : e, wr = (e) => {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t;
	if (q.format.named) try {
		return q.format.named(e);
	} catch {}
	if ((t = e.match(dr)) || (t = e.match(fr))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +Z(Cr(e[t], 0), 0, 255);
		e = Sr(e);
		let n = t[4] === void 0 ? 1 : +Z(t[4], 0, 1);
		return e[3] = n, e;
	}
	if (t = e.match(pr)) {
		let e = t.slice(1, 5);
		for (let t = 0; t < 4; t++) e[t] = +Z(e[t], 0, 255);
		return e;
	}
	if ((t = e.match(mr)) || (t = e.match(hr))) {
		let e = t.slice(1, 4);
		e[0] = +Cr(e[0].replace("deg", ""), 0), e[1] = Z(Cr(e[1], 0), 0, 100) * .01, e[2] = Z(Cr(e[2], 0), 0, 100) * .01;
		let n = Sr(Ot(e));
		return n[3] = t[4] === void 0 ? 1 : +Z(t[4], 0, 1), n;
	}
	if (t = e.match(gr)) {
		let e = t.slice(1, 4);
		e[1] *= .01, e[2] *= .01;
		let n = Ot(e);
		for (let e = 0; e < 3; e++) n[e] = xr(n[e]);
		return n[3] = +t[4], n;
	}
	if (t = e.match(_r)) {
		let e = t.slice(1, 4);
		e[0] = Z(Cr(e[0], 0), 0, 100), e[1] = Z(Cr(e[1], 0), -125, 125, !0), e[2] = Z(Cr(e[2], 0), -125, 125, !0);
		let n = Ve();
		Be("d50");
		let r = Sr(He(e));
		return Be(n), r[3] = t[4] === void 0 ? 1 : +Z(t[4], 0, 1), r;
	}
	if (t = e.match(vr)) {
		let e = t.slice(1, 4);
		e[0] = Z(e[0], 0, 100), e[1] = Z(Cr(e[1], 0), 0, 150, !1), e[2] = +Cr(e[2].replace("deg", ""), 0);
		let n = Ve();
		Be("d50");
		let r = Sr(ot(e));
		return Be(n), r[3] = t[4] === void 0 ? 1 : +Z(t[4], 0, 1), r;
	}
	if (t = e.match(yr)) {
		let e = t.slice(1, 4);
		e[0] = Z(Cr(e[0], 0), 0, 1), e[1] = Z(Cr(e[1], 0), -.4, .4, !0), e[2] = Z(Cr(e[2], 0), -.4, .4, !0);
		let n = Sr(It(e));
		return n[3] = t[4] === void 0 ? 1 : +Z(t[4], 0, 1), n;
	}
	if (t = e.match(br)) {
		let e = t.slice(1, 4);
		e[0] = Z(Cr(e[0], 0), 0, 1), e[1] = Z(Cr(e[1], 0), 0, .4, !1), e[2] = +Cr(e[2].replace("deg", ""), 0);
		let n = Sr(nr(e));
		return n[3] = t[4] === void 0 ? 1 : +Z(t[4], 0, 1), n;
	}
};
wr.test = (e) => dr.test(e) || mr.test(e) || _r.test(e) || vr.test(e) || yr.test(e) || br.test(e) || fr.test(e) || pr.test(e) || hr.test(e) || gr.test(e) || e === "transparent", J.prototype.css = function(e) {
	return tr(this._rgb, e);
}, Y.css = (...e) => new J(...e, "css"), q.format.css = wr, q.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && W(e) === "string" && wr.test(e)) return "css";
	}
}), q.format.gl = (...e) => {
	let t = G(e, "rgba");
	return t[0] *= 255, t[1] *= 255, t[2] *= 255, t;
}, Y.gl = (...e) => new J(...e, "gl"), J.prototype.gl = function() {
	let e = this._rgb;
	return [
		e[0] / 255,
		e[1] / 255,
		e[2] / 255,
		e[3]
	];
}, J.prototype.hex = function(e) {
	return Le(this._rgb, e);
}, Y.hex = (...e) => new J(...e, "hex"), q.format.hex = Fe, q.autodetect.push({
	p: 4,
	test: (e, ...t) => {
		if (!t.length && W(e) === "string" && [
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
//#endregion
//#region node_modules/chroma-js/src/io/temp/temperature2rgb.js
var { log: Tr } = Math, Er = (e) => {
	let t = e / 100, n, r, i;
	return t < 66 ? (n = 255, r = t < 6 ? 0 : -155.25485562709179 - .44596950469579133 * (r = t - 2) + 104.49216199393888 * Tr(r), i = t < 20 ? 0 : -254.76935184120902 + .8274096064007395 * (i = t - 10) + 115.67994401066147 * Tr(i)) : (n = 351.97690566805693 + .114206453784165 * (n = t - 55) - 40.25366309332127 * Tr(n), r = 325.4494125711974 + .07943456536662342 * (r = t - 50) - 28.0852963507957 * Tr(r), i = 255), [
		n,
		r,
		i,
		1
	];
}, { round: Dr } = Math, Or = (...e) => {
	let t = G(e, "rgb"), n = t[0], r = t[2], i = 1e3, a = 4e4, o;
	for (; a - i > .4;) {
		o = (a + i) * .5;
		let e = Er(o);
		e[2] / e[0] >= r / n ? a = o : i = o;
	}
	return Dr(o);
};
//#endregion
//#region node_modules/chroma-js/src/io/temp/index.js
J.prototype.temp = J.prototype.kelvin = J.prototype.temperature = function() {
	return Or(this._rgb);
};
var kr = (...e) => new J(...e, "temp");
//#endregion
//#region node_modules/chroma-js/index.js
Object.assign(Y, {
	temp: kr,
	kelvin: kr,
	temperature: kr
}), q.format.temp = q.format.kelvin = q.format.temperature = Er, J.prototype.oklch = function() {
	return Qn(this._rgb);
}, Object.assign(Y, { oklch: (...e) => new J(...e, "oklch") }), q.format.oklch = nr, q.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = G(e, "oklch"), W(e) === "array" && e.length === 3) return "oklch";
	}
}), Object.assign(Y, {
	analyze: _n,
	average: Kt,
	bezier: $t,
	blend: tn,
	brewer: Wn,
	Color: J,
	colors: Me,
	contrast: yn,
	contrastAPCA: En,
	cubehelix: cn,
	deltaE: Ln,
	distance: Rn,
	input: q,
	interpolate: nt,
	limits: vn,
	mix: nt,
	random: fn,
	scale: Yt,
	scales: Bn,
	valid: zn
});
var Q = Y, Ar = "#ffffff", jr = "#000000", Mr = "theme-light", Nr = "theme-dark", Pr = {
	foreground: "rgb(255, 255, 255)",
	foregroundDiminished: "rgb(178, 178, 178)",
	foregroundDisabled: "rgb(122, 122, 122)",
	foregroundDarker: "rgb(255, 255, 255)",
	foregroundDarkerDiminished: "rgb(178, 178, 178)",
	foregroundDarkerDisabled: "rgb(122, 122, 122)"
}, Fr = {
	[Mr]: "rgb(248, 244, 241)",
	[Nr]: "rgb(40, 42, 48)"
};
function Ir(e) {
	try {
		let [t, n, r] = Q(e).oklch();
		return Q.oklch(t * .85, n * 1.2, Number.isNaN(r) ? 0 : r).css("rgb");
	} catch {
		return e;
	}
}
var Lr = 90, Rr = 75, zr = 60, Br = 45, Vr = 30;
function Hr(e) {
	switch (e) {
		case "body-high-contrast": return Lr;
		case "headline": return Br;
		case "large": return zr;
		case "minimum": return Vr;
		default: return Rr;
	}
}
function Ur(e, t) {
	try {
		let n = Q.contrastAPCA(e, t);
		return Math.abs(n);
	} catch {
		return 0;
	}
}
function Wr(e, t = jr, n = Ar) {
	let r = Ur(n, e), i = Ur(t, e);
	return r >= i ? {
		foregroundColor: n,
		themeClass: Nr,
		contrastLc: r
	} : {
		foregroundColor: t,
		themeClass: Mr,
		contrastLc: i
	};
}
function Gr(e, t, n, r = !1) {
	try {
		let i = Q(e), [a, o, s] = i.lch(), c = (e) => r ? Ur(e.hex(), t) : Ur(t, e.hex()), l = (e) => {
			let t = e ? a : 0, r = e ? 100 : a, l = i, u = c(i);
			for (let i = 0; i < 20; i++) {
				let i = (t + r) / 2, a = Number.isNaN(s) ? Q.lch(i, o, 0) : Q.lch(i, o, s), d = c(a);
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
			m = Number.isNaN(s) ? Q.lch(t, e, 0) : Q.lch(t, e, s);
		}
		return m.css("rgb");
	} catch {
		try {
			return Q(e).css("rgb");
		} catch {
			return e;
		}
	}
}
function Kr(e, t = jr, n = {}) {
	let { level: r = "body", adjustBackgroundColor: i = !0, adjustForegroundColor: a = !1 } = n;
	if (!Q.valid(e)) return {
		backgroundColor: e,
		foregroundColor: t,
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: 0,
		themeClass: Mr,
		passesContrast: !1
	};
	let o = Hr(r), { foregroundColor: s, themeClass: c, contrastLc: l } = Wr(e, t), u = l >= o;
	if (u || !i && !a) return {
		backgroundColor: Q(e).css("rgb"),
		foregroundColor: Q(s).css("rgb"),
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: l,
		themeClass: c,
		passesContrast: u
	};
	let d = e, f = s;
	i && (d = Gr(e, s, o, !1)), a && (f = Gr(s, e, o, !0));
	let p = Ur(f, d);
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
function qr(e, t, n, r) {
	let i = Hr(n);
	try {
		if (!Q.valid(e) || !Q.valid(t)) return t;
		if (Ur(t, e) >= i) return Q(t).css("rgb");
		let n = Gr(t, e, i, !0);
		if (r) {
			let [, e, r] = Q(t).oklch(), [i] = Q(n).oklch();
			n = Q.oklch(i, e, Number.isNaN(r) ? 0 : r).css("rgb");
		}
		return n;
	} catch {
		return t;
	}
}
function Jr(e, t = jr, n = Ar, r = {}) {
	let { level: i = "body" } = r, a = Hr(i);
	if (!Q.valid(e)) return {
		passesWithLightText: !1,
		passesWithDarkText: !1,
		contrastWithLight: 0,
		contrastWithDark: 0,
		minRequired: a
	};
	let o = Ur(n, e), s = Ur(t, e);
	return {
		passesWithLightText: o >= a,
		passesWithDarkText: s >= a,
		contrastWithLight: o,
		contrastWithDark: s,
		minRequired: a
	};
}
//#endregion
//#region src/projeto-rpg/theme/styles-provider.ts
var Yr = {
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
function Xr(e) {
	return e == null || e.trim() === "";
}
function Zr(e) {
	return `url("${e.replaceAll("\"", "\\\"")}")`;
}
var Qr = class {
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
		if (Xr(t.accentColor)) return [];
		let i = Kr(t.accentColor), a = this.getDeclarationKeyRule("accentColor", n, r), o = t.accentColor, s = i.themeClass === "theme-dark" ? Nr : Mr, c = Ir(o), l = Fr[s], u = [
			a,
			{
				property: Yr.themeColor,
				value: o
			},
			{
				property: Yr.themeColorHighlight,
				value: qr(l, t.accentColor, "minimum", !0)
			},
			{
				property: Yr.themeForeground,
				value: qr(o, Pr.foreground, "body")
			},
			{
				property: Yr.themeForegroundDiminished,
				value: qr(o, Pr.foregroundDiminished, "headline")
			},
			{
				property: Yr.themeForegroundDisabled,
				value: qr(o, Pr.foregroundDisabled, "minimum")
			},
			{
				property: Yr.themeForegroundDarker,
				value: qr(c, Pr.foregroundDarker, "body")
			},
			{
				property: Yr.themeForegroundDarkerDiminished,
				value: qr(c, Pr.foregroundDarkerDiminished, "headline")
			},
			{
				property: Yr.themeForegroundDarkerDisabled,
				value: qr(c, Pr.foregroundDarkerDisabled, "minimum")
			}
		];
		return [{
			identifier: `${a.property}: "${a.value}"`,
			selector: e,
			ruleset: u
		}];
	}
	static getHeaderBackgroundColorDeclarations(e, t, n, r) {
		if (Xr(t.headerBackgroundColor)) return [];
		let i = this.getDeclarationKeyRule("headerBackgroundColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: Yr.themeHeaderColor,
				value: t.headerBackgroundColor
			}]
		}];
	}
	static getActorHeaderBackgroundDeclarations(e, t, n, r) {
		if (!t.useHeaderBackground || Xr(t.actorHeaderBackground)) return [];
		let i = this.getDeclarationKeyRule("actorHeaderBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sheet-header-bg",
				value: Zr(t.actorHeaderBackground)
			}]
		}];
	}
	static getItemSidebarBackgroundDeclarations(e, t, n, r) {
		if (Xr(t.itemSidebarBackground)) return [];
		let i = this.getDeclarationKeyRule("itemSidebarBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sidebar-bg",
				value: Zr(t.itemSidebarBackground)
			}]
		}];
	}
	static getHeaderColorDeclarations(e, t, n, r) {
		if (Xr(t.headerColor)) return [];
		let i = this.getDeclarationKeyRule("headerColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: Yr.themeHeaderColor,
				value: t.headerColor
			}]
		}];
	}
	static getRarityColorsDeclarations(e, t, n, r) {
		return Object.entries(t.rarityColors ?? {}).filter(([, e]) => !Xr(e)).map(([t, i]) => {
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
		return Object.entries(t.spellPreparationMethodColors ?? {}).filter(([, e]) => !Xr(e)).map(([t, i]) => {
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
		let r = (e) => Array.from(e).map((e) => /^[a-zA-Z0-9_-]$/.test(e) ? e : "\\" + e.codePointAt(0).toString(16) + " ").join(""), i = n ? "[data-tidy-theme-scope=\"" + se(n) + "\"]" : ":not([data-tidy-theme-scope])";
		return t ? "[id=\"" + r(t) + "\"][id]" + i : e?.sheetElementId ? "[id=\"" + r(e.sheetElementId) + "\"][id]" + i : e ? ".tidy5e-sheet[data-tidy-sheet-id=\"" + r(e.id) + "\"]" + i : ".tidy5e-sheet.application:where(" + i + ")";
	}
};
//#endregion
//#region src/projeto-rpg/theme/validation.ts
function $r(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ei(e) {
	return typeof e == "string" && (e === "" || !/[;{}\\]/.test(e) && Q.valid(e));
}
function ti(e) {
	return typeof e == "string" && !/["\\\u0000-\u001f\u007f]/.test(e);
}
function ni(e) {
	return $r(e) ? Object.fromEntries(Object.entries(e).filter((e) => /^[a-zA-Z0-9_-]+$/.test(e[0]) && ei(e[1]))) : {};
}
function ri(e) {
	if (!$r(e)) return {};
	let t = {};
	for (let n of [
		"accentColor",
		"headerColor",
		"headerBackgroundColor"
	]) ei(e[n]) && (t[n] = e[n]);
	for (let n of ["actorHeaderBackground", "itemSidebarBackground"]) ti(e[n]) && (t[n] = e[n]);
	for (let n of ["useBasicTheme", "useHeaderBackground"]) typeof e[n] == "boolean" && (t[n] = e[n]);
	let n = e.portraitShape;
	return (n === "round" || n === "transparent" || n === "square" || n === "token") && (t.portraitShape = n), $r(e.rarityColors) && (t.rarityColors = ni(e.rarityColors)), $r(e.spellPreparationMethodColors) && (t.spellPreparationMethodColors = ni(e.spellPreparationMethodColors)), t;
}
function ii(e, t) {
	if (!$r(e)) return t;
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
		settings: ri(e.settings)
	};
}
//#endregion
//#region src/projeto-rpg/theme/engine.ts
var ai = "tidy5e:projeto-rpg:world-themes", oi = "tidy5e:projeto-rpg:sheet-theme", si = [
	"common",
	"uncommon",
	"rare",
	"veryrare",
	"legendary",
	"artifact"
], ci = [
	"spell",
	"pact",
	"atwill",
	"innate",
	"ritual",
	"always"
];
function li(e, t, n) {
	return t ? oe(e, t, ...n === void 0 ? [] : [n]) : n === void 0 ? e : `${e}:${n}`;
}
var ui = class e {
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
			let t = globalThis.localStorage?.getItem(li(ai, e));
			if (!t) return {};
			let n = JSON.parse(t);
			return $r(n) ? Object.fromEntries(Object.entries(n).filter(([, e]) => $r(e)).map(([e, t]) => [e, ii(t, {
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
			globalThis.localStorage?.setItem(li(ai, t), JSON.stringify(e));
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
		for (let e of r) if (!e.isWorldDefault && !(e.documentNames && e.documentNames.length > 0 && t.documentName && !e.documentNames.includes(t.documentName)) && !(e.types && e.types.length > 0 && t.type && !e.types.includes(t.type))) return di(a, e.settings);
		return a;
	}
	getRawSheetThemeSettings(e, t) {
		try {
			let n = globalThis.localStorage?.getItem(li(oi, t, e));
			return n ? ri(JSON.parse(n)) : {};
		} catch {
			return {};
		}
	}
	saveSheetThemeSettings(e, t) {
		try {
			globalThis.localStorage?.setItem(li(oi, e.scope, e.id), JSON.stringify(ri(t)));
		} catch {}
		this.applySheetTheme({ doc: e }), this.notify(e.id);
	}
	clearSheetThemeSettings(e) {
		try {
			globalThis.localStorage?.removeItem(li(oi, e.scope, e.id));
		} catch {}
		this.declarationsByScope.delete(li("sheet", e.scope, e.id)), this.flushStylesheet(), this.notify(e.id);
	}
	getSheetThemeSettings(t = {}) {
		let n = t.scope ?? t.doc?.scope, r = t.applyWorldThemeSetting ?? !0 ? this.getWorldTheme(t.doc, n) : e.getDefaultThemeSettings(t.alternateDefaults);
		if (t.doc?.parentId) {
			let e = this.getRawSheetThemeSettings(t.doc.parentId, n);
			r = di(r, e);
		}
		let i = t.settingsOverride ?? (t.doc ? this.getRawSheetThemeSettings(t.doc.id, n) : {});
		return di(r, ri(i));
	}
	applyWorldTheme(e) {
		let t = this.getWorldTheme(void 0, e), n = Qr.create(t, { scope: e });
		this.declarationsByScope.set(li("world", e), n), this.flushStylesheet();
	}
	applySheetTheme(e) {
		let t = this.getSheetThemeSettings(e), n = Qr.create(t, e), r = li("sheet", e.scope ?? e.doc?.scope, e.idOverride ?? e.doc?.id ?? "__world__");
		this.declarationsByScope.set(r, n), this.flushStylesheet();
	}
	buildCssText() {
		let e = [];
		for (let t of si) e.push(`.tidy5e-sheet .rarity.${t} { --t5e-item-color: var(--t5e-color-rarity-${t}); }`);
		for (let t of ci) e.push(`.tidy5e-sheet .method-${t} { --t5e-method-color: var(--t5e-color-spellcasting-${t}); }`);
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
function di(e, t) {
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
var $ = ui.getInstance();
function fi(e) {
	let { scope: t } = B(), n = e?.scope ?? t, r = e ? {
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
	]), [a, s] = d(() => ({
		identity: i,
		settings: $.getSheetThemeSettings({
			doc: r,
			scope: n
		})
	}));
	return o(() => {
		$.ensureInitialized();
		let e = () => {
			r ? $.applySheetTheme({
				doc: r,
				scope: n
			}) : $.applyWorldTheme(n), s({
				identity: i,
				settings: $.getSheetThemeSettings({
					doc: r,
					scope: n
				})
			});
		};
		return e(), $.subscribe((t) => {
			(!t || !r || t === r.id || t === r.parentId) && e();
		});
	}, [i]), a.identity === i ? a.settings : $.getSheetThemeSettings({
		doc: r,
		scope: n
	});
}
//#endregion
//#region src/projeto-rpg/ProjetoRpgTidyApi.ts
var pi = class e {
	static _instance;
	constants = k;
	adapter;
	theme = $;
	settings = R;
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
	constructor(e = P()) {
		this.adapter = new ie(e);
	}
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	static create(t = P()) {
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
		return `[${O.SHEET_PART_ATTRIBUTE}="${e}"]`;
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
		return N(() => this.adapter.getHostBridge().characterSheet(e));
	}
	loadMonsterBlock(e) {
		let t = this.adapter.getHostBridge();
		return t.monsterBlock ? N(() => t.monsterBlock(e)) : Promise.resolve({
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
	registerHandlebarsTabStub(e) {
		console.warn("Handlebars não é suportado; registre uma aba React:", e);
	}
	registerGroupTabStub(e) {
		this.registerGroupTab(e);
	}
}, mi = pi.getInstance(), hi = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
], gi = [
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
], _i = [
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
], vi = 6, yi = {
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
}, bi = {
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
}, xi = {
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
}, Si = {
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
}, Ci = {
	blindsight: "Percepção às Cegas",
	darkvision: "Visão no Escuro",
	tremorsense: "Sentido Sísmico",
	truesight: "Visão Verdadeira"
}, wi = {
	tiny: "Miúdo",
	small: "Pequeno",
	medium: "Médio",
	large: "Grande",
	huge: "Enorme",
	gargantuan: "Imenso"
}, Ti = {
	simple: "Armas simples",
	martial: "Armas marciais",
	light: "Armaduras leves",
	medium: "Armaduras médias",
	heavy: "Armaduras pesadas",
	shield: "Escudos",
	shields: "Escudos"
};
function Ei(e) {
	return _i.includes(e);
}
function Di(e) {
	let t = e.replaceAll("_", " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function Oi(e, t) {
	return t[e] ?? Ti[e] ?? Di(e);
}
function ki(e) {
	return e < 0 ? `−${-e}` : `+${e}`;
}
function Ai(e) {
	return xi[e] ?? Di(e);
}
function ji(e) {
	return Si[e] ?? Di(e);
}
function Mi(e) {
	return Ci[e] ?? Di(e);
}
function Ni(e) {
	return wi[e] ?? Di(e);
}
function Pi(e, t) {
	return Math.max(0, e - t.damage);
}
function Fi(e, t) {
	return e.map(({ die: e, count: n }) => {
		let r = Math.max(0, t[String(e)] ?? 0);
		return {
			die: e,
			count: n,
			available: Math.max(0, n - r)
		};
	});
}
function Ii(e) {
	if (!e) return [];
	if (e.blinded) {
		let t = ["Cego (sentidos visuais desativados)"];
		return e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), t;
	}
	let t = [e.normalRangeFeet === null ? "Visão normal: ilimitada (na luz)" : `Visão normal: ${e.normalRangeFeet} ft`];
	return e.darkvisionFeet > 0 && t.push(`Visão no Escuro: ${e.darkvisionFeet} ft (P&B na escuridão)`), e.magicalDarknessVisionFeet > 0 && t.push(`Escuridão mágica: ${e.magicalDarknessVisionFeet} ft`), e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), e.truesightFeet > 0 && t.push(`Visão Verdadeira: ${e.truesightFeet} ft`), t;
}
function Li(e) {
	return (e.combat?.combatants ?? []).map((t) => ({
		tokenId: t.tokenId,
		name: e.tokens[t.tokenId]?.name ?? "Fora da visão"
	}));
}
//#endregion
//#region src/projeto-rpg/components/character-ability-layout.ts
function Ri(e, t) {
	if (!Number.isFinite(e) || e <= 0) return "";
	let n = t * 3.5 + 20.5, r = t * 4 + 20.5;
	return e < n ? "abilities-size-compact" : e < r ? "abilities-size-small" : "";
}
function zi(e, t, n = !0) {
	let [r, i] = d("");
	return o(() => {
		if (!n) return;
		let r = e.current?.closest(".tidy5e-sheet");
		if (!r) return;
		let a = () => {
			let e = parseFloat(getComputedStyle(r.ownerDocument.documentElement).fontSize) || 16;
			i(Ri(r.getBoundingClientRect().width / e, t));
		};
		if (a(), typeof ResizeObserver > "u") return window.addEventListener("resize", a), () => window.removeEventListener("resize", a);
		let o = new ResizeObserver(a);
		return o.observe(r), () => o.disconnect();
	}, [
		e,
		t,
		n
	]), r;
}
//#endregion
//#region src/projeto-rpg/components/TidyAbilityScore.tsx
function Bi({ ctx: e, ability: t, swap: n, inlineEditable: r, pending: i, sourceSnapshot: a, onScoreChanged: c, onOpenScoreEditor: l }) {
	let { canEdit: f, unlocked: g, actions: _, setDetail: v } = e, y = s(), b = `ability-score-${t.key}-${y}`, x = e.character.baseScores?.scores[t.key] ?? t.score, [S, C] = d(String(x)), [w, T] = d(!1), E = u(null), D = w && r && !i;
	o(() => {
		(!r || i) && (E.current = null, T(!1));
	}, [r, i]);
	let O = f && e.slots.abilityScoresEditor !== void 0, k = D ? " invisible" : "", A = `${t.label}: ${t.score}`, j = () => {
		g && O && !i ? l() : v({
			title: t.label,
			stat: t.stat,
			signedTotal: !1
		});
	}, M = `Rolar teste de ${t.label} (clique direito para ver a conta)`, N = () => _.rollAbility(t.key), P = /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
		className: "ability-abbr color-text-gold",
		children: t.abbr
	}), /* @__PURE__ */ m("span", {
		className: "ability-label-container",
		children: /* @__PURE__ */ m("span", {
			className: "value bonus font-data-xlarge color-text-default",
			"data-tidy-sheet-part": "ability-value",
			children: t.score
		})
	})] }), F = /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
		className: "font-title-small color-text-default",
		children: t.score
	}), t.saveProficient && /* @__PURE__ */ m("span", { className: `ability-proficiency-indicator${g && f ? " config-button-visible" : ""}` })] });
	return /* @__PURE__ */ h("div", {
		className: `ability aux-config ${t.key}${t.saveProficient ? " has-proficiency" : ""}`,
		"data-tidy-sheet-part": "ability-container",
		"aria-busy": i,
		children: [
			/* @__PURE__ */ h("div", {
				className: `ability-bonus-container${t.saveProficient ? " proficient" : ""}`,
				"data-tidy-sheet-part": "ability-mod-container",
				children: [
					n ? r ? /* @__PURE__ */ m("label", {
						className: "button-borderless ability-roll-button modifier-swapped",
						htmlFor: b,
						title: A,
						"data-tidy-sheet-part": "ability-score",
						children: P
					}) : /* @__PURE__ */ m("button", {
						type: "button",
						className: "button-borderless ability-roll-button modifier-swapped",
						"data-tidy-sheet-part": "ability-score",
						title: A,
						onClick: j,
						children: P
					}) : /* @__PURE__ */ h("button", {
						type: "button",
						className: "button-borderless ability-roll-button",
						"data-tidy-sheet-part": "ability-roller",
						title: M,
						disabled: !f,
						onClick: N,
						onContextMenu: (e) => {
							e.preventDefault(), v({
								title: t.label,
								stat: t.stat,
								signedTotal: !1
							});
						},
						children: [/* @__PURE__ */ m("span", {
							className: "ability-abbr color-text-gold",
							children: t.abbr
						}), /* @__PURE__ */ h("span", {
							className: "ability-label-container",
							children: [/* @__PURE__ */ m("span", {
								className: "modifier font-label-xlarge color-text-lightest",
								"data-tidy-sheet-part": "ability-mod",
								children: t.mod.sign
							}), /* @__PURE__ */ m("span", {
								className: "value bonus font-data-xlarge color-text-default",
								"data-tidy-sheet-part": "ability-value",
								children: t.mod.value
							})]
						})]
					}),
					r && /* @__PURE__ */ m("input", {
						id: b,
						type: "text",
						inputMode: "numeric",
						className: `ability-score-input uninput${D ? " editing-score" : ""}`,
						"data-tidy-sheet-part": "ability-score-input",
						"aria-label": `Editar valor base de ${t.label}`,
						title: `Valor base de ${t.label}`,
						disabled: i,
						value: D ? S : String(x),
						onFocus: (e) => {
							E.current = a, C(String(x)), T(!0), e.currentTarget.select();
						},
						onChange: (e) => C(e.target.value),
						onBlur: (e) => {
							let n = E.current;
							E.current = null, T(!1), n !== null && r && !i && c(t.key, e.currentTarget.value, n);
						},
						onKeyDown: (e) => {
							e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), E.current = null, e.currentTarget.blur()) : e.key === "Enter" && (e.preventDefault(), e.currentTarget.blur());
						}
					}),
					D && /* @__PURE__ */ m("span", {
						className: "editing-score-label font-label-medium color-text-default",
						children: "Editar valor base"
					})
				]
			}),
			/* @__PURE__ */ h("div", {
				className: `ability-score-container${n ? " modifier-swapped" : ""}`,
				children: [n ? /* @__PURE__ */ h("button", {
					type: "button",
					className: `button-borderless ability-score modifier-swapped${k}`,
					"data-tidy-sheet-part": "ability-roller",
					title: M,
					disabled: !f || D,
					onClick: N,
					onContextMenu: (e) => {
						e.preventDefault(), v({
							title: t.label,
							stat: t.stat,
							signedTotal: !1
						});
					},
					children: [
						/* @__PURE__ */ m("span", {
							className: "modifier font-default-large color-text-lightest",
							"data-tidy-sheet-part": "ability-mod",
							children: t.mod.sign
						}),
						/* @__PURE__ */ m("span", {
							className: "font-label-large color-text-default",
							"data-tidy-sheet-part": "ability-value",
							children: t.mod.value
						}),
						t.saveProficient && /* @__PURE__ */ m("span", { className: `ability-proficiency-indicator${g && f ? " config-button-visible" : ""}` })
					]
				}) : r ? /* @__PURE__ */ m("label", {
					className: `ability-score${k}`,
					htmlFor: b,
					title: A,
					"data-tidy-sheet-part": "ability-score",
					children: F
				}) : /* @__PURE__ */ m("button", {
					type: "button",
					className: "ability-score unbutton",
					title: A,
					"data-tidy-sheet-part": "ability-score",
					onClick: j,
					children: F
				}), O && /* @__PURE__ */ m("button", {
					type: "button",
					"aria-label": `Editar atributos (${t.label})`,
					title: "Abrir editor de atributos base",
					className: `button button-borderless button-icon-only button-config aux-config-target${k}${g ? "" : " hidden"}`,
					"data-tidy-sheet-part": "ability-configuration-control",
					disabled: i || D,
					onClick: l,
					children: /* @__PURE__ */ m("i", { className: "fas fa-cog" })
				})]
			}),
			/* @__PURE__ */ m("div", {
				className: "ability-save-container",
				children: /* @__PURE__ */ h("button", {
					type: "button",
					"aria-label": `Rolar salvaguarda de ${t.label}`,
					title: `Rolar salvaguarda de ${t.label} (clique direito para ver a conta)`,
					className: `button-borderless ability-save flexrow saving-throw${k}`,
					"data-tidy-sheet-part": "ability-save-roller",
					disabled: !f || D,
					onClick: () => _.rollSave(t.key),
					onContextMenu: (e) => {
						e.preventDefault(), v({
							title: `Salvaguarda de ${t.label}`,
							stat: t.saveStat,
							signedTotal: !0
						});
					},
					children: [
						/* @__PURE__ */ m("span", {
							className: "modifier font-label-medium color-text-lightest",
							children: t.save.sign
						}),
						/* @__PURE__ */ m("span", {
							className: "value save font-data-medium color-text-default",
							children: t.save.value
						}),
						/* @__PURE__ */ m("span", {
							className: "icon",
							children: /* @__PURE__ */ m("i", { className: "fas fa-shield-heart" })
						})
					]
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/TidyActorPortrait.tsx
var Vi = {
	round: {
		label: "Redondo",
		icon: "fa-circle-user"
	},
	transparent: {
		label: "Transparente",
		icon: "fa-user"
	},
	square: {
		label: "Quadrado",
		icon: "fa-square-user"
	},
	token: {
		label: "Token",
		icon: "fa-circle"
	}
};
function Hi(e) {
	return e !== null && (/^data:video\//i.test(e) || /\.(webm|mp4|m4v|ogv|ogg)(?:[?#]|$)/i.test(e));
}
function Ui({ src: e, name: t, shape: n, isVideo: r = Hi(e), dead: i = !1, showDeathSaves: a = !1, onEdit: c, onRemove: l, onShapeChange: f, placeholderIcon: g = "fas fa-user-shield", children: _ }) {
	let v = u(null), y = u(null), b = s(), [x, S] = d(!1), [C, w] = d(null), [T, E] = d(!1), D = e !== null && e !== C, O = c !== void 0 || D, k = c ? "editImage" : D ? "showArtwork" : void 0, A = c ? "Escolher retrato" : `Ver arte de ${t}`;
	o(() => {
		let t = y.current;
		t && r && (i ? t.pause() : e !== C && t.play().catch(() => {}));
	}, [
		i,
		r,
		e,
		C
	]);
	let j = () => {
		v.current?.close(), S(!1);
	};
	o(() => {
		v.current?.close(), S(!1), w(null);
	}, [e, r]);
	let M = () => {
		c ? c() : D && v.current && !v.current.open && (E(!1), v.current.showModal(), S(!0));
	}, N = (e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), M());
	}, P = `pointer${i ? " dead" : ""}`, F = O ? {
		role: "button",
		tabIndex: 0,
		"aria-label": A,
		title: A,
		"data-action": k,
		onClick: M,
		onKeyDown: N
	} : {};
	return /* @__PURE__ */ h(p, { children: [
		/* @__PURE__ */ h("div", {
			className: [
				"actor-image",
				n,
				a && "death-saves-open",
				i && "dead",
				r && n !== "transparent" && "transparent"
			].filter(Boolean).join(" "),
			style: { position: "relative" },
			children: [D && e !== null ? r ? /* @__PURE__ */ m("video", {
				ref: y,
				src: e,
				autoPlay: !i,
				loop: !0,
				muted: !0,
				playsInline: !0,
				disablePictureInPicture: !0,
				className: P,
				...F,
				onError: () => w(e),
				onLoadedData: (e) => {
					i && e.currentTarget.pause();
				},
				children: t
			}) : /* @__PURE__ */ m("img", {
				src: e,
				alt: t,
				className: P,
				...F,
				onError: () => w(e)
			}) : /* @__PURE__ */ m("div", {
				className: `portrait-placeholder${O ? " pointer" : ""}`,
				...F,
				children: /* @__PURE__ */ m("i", {
					className: g,
					"aria-hidden": "true"
				})
			}), i && /* @__PURE__ */ m("div", { className: "dead-overlay" })]
		}),
		_,
		f && /* @__PURE__ */ h("div", {
			className: "portrait-shape-config",
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-borderless button-icon-only button-config",
				title: `Formato do retrato: ${Vi[n].label}`,
				"aria-label": `Formato do retrato: ${Vi[n].label}`,
				children: /* @__PURE__ */ m("i", { className: "fas fa-gear" })
			}), /* @__PURE__ */ h("div", {
				className: "portrait-shape-options",
				role: "group",
				"aria-label": "Formato do retrato",
				children: [ui.getActorPortraitShapes().map((e) => /* @__PURE__ */ m("button", {
					type: "button",
					className: `button button-borderless button-icon-only button-config${e === n ? " active" : ""}`,
					"aria-pressed": e === n,
					"aria-label": Vi[e].label,
					title: Vi[e].label,
					onClick: () => f(e),
					children: /* @__PURE__ */ m("i", { className: `fas ${Vi[e].icon}` })
				}, e)), l && e && /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-borderless button-icon-only button-config",
					"aria-label": "Remover retrato",
					title: "Remover retrato",
					onClick: l,
					children: /* @__PURE__ */ m("i", { className: "fas fa-trash" })
				})]
			})]
		}),
		/* @__PURE__ */ h("dialog", {
			ref: v,
			className: "tidy-portrait-popout",
			"aria-labelledby": b,
			onClose: () => S(!1),
			onCancel: (e) => {
				e.preventDefault(), e.stopPropagation(), j();
			},
			onKeyDown: (e) => {
				e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), j());
			},
			children: [/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("h2", {
					id: b,
					className: "flex1",
					children: t
				}), /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Fechar arte",
					title: "Fechar arte",
					onClick: j,
					children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
				})]
			}), x && e && (T ? /* @__PURE__ */ m("p", {
				role: "alert",
				children: "Não foi possível carregar a arte."
			}) : r ? /* @__PURE__ */ m("video", {
				src: e,
				controls: !0,
				autoPlay: !i,
				loop: !0,
				muted: !0,
				playsInline: !0,
				disablePictureInPicture: !0,
				onError: () => E(!0)
			}) : /* @__PURE__ */ m("img", {
				src: e,
				alt: t,
				onError: () => E(!0)
			}))]
		})
	] });
}
//#endregion
//#region src/projeto-rpg/components/TidyHitDice.tsx
var Wi = "Dados de Vida";
function Gi(e) {
	return e === 6 || e === 8 || e === 10 || e === 12;
}
function Ki({ ctx: e }) {
	let { character: t, sheet: n, view: r, canEdit: i, adapter: a } = e, o = Fi(n.hitDice, t.hitDiceSpent), s = r.state.rest?.kind === "short" && r.state.rest.characterIds.includes(t.id), c = u(!1), [l, f] = d(!1), [g, _] = d(null), v = async (e) => {
		if (!c.current && i && s && Gi(e) && o.some((t) => t.die === e && t.available > 0)) {
			c.current = !0, f(!0), _(null);
			try {
				_(await a.spendHitDie(t.id, e));
			} catch (e) {
				_(e instanceof Error ? e.message : String(e));
			} finally {
				c.current = !1, f(!1);
			}
		}
	};
	return /* @__PURE__ */ h(p, { children: [o.length === 0 ? /* @__PURE__ */ m("p", {
		className: "color-text-lighter",
		children: "Nenhum Dado de Vida."
	}) : /* @__PURE__ */ h("table", {
		className: "breakdown",
		children: [/* @__PURE__ */ m("thead", { children: /* @__PURE__ */ h("tr", { children: [
			/* @__PURE__ */ m("th", { children: "Dado" }),
			/* @__PURE__ */ m("th", { children: "Disponíveis" }),
			/* @__PURE__ */ m("th", { children: "Máximo" }),
			s && i && /* @__PURE__ */ m("th", { children: "Ação" })
		] }) }), /* @__PURE__ */ m("tbody", { children: o.map((e) => /* @__PURE__ */ h("tr", { children: [
			/* @__PURE__ */ h("td", { children: ["d", e.die] }),
			/* @__PURE__ */ m("td", { children: e.available }),
			/* @__PURE__ */ m("td", { children: e.count }),
			s && i && /* @__PURE__ */ m("td", { children: Gi(e.die) && /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-small",
				disabled: l || e.available === 0,
				"aria-label": `Gastar Dado de Vida d${e.die}`,
				onClick: () => {
					v(e.die);
				},
				children: "Gastar"
			}) })
		] }, e.die)) })]
	}), g && /* @__PURE__ */ m("p", {
		role: "alert",
		children: g
	})] });
}
function qi({ ctx: e }) {
	let { hd: t, canEdit: n, unlocked: r, slots: i } = e, a = u(null), o = s(), [c, l] = d(!1), f = () => {
		a.current && !a.current.open && (a.current.showModal(), l(!0));
	}, p = () => {
		a.current?.close(), l(!1);
	};
	return /* @__PURE__ */ h("div", {
		className: "hd-row-container aux-config",
		children: [
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "unbutton hd-row aux-config-target",
				"aria-label": Wi,
				title: Wi,
				"aria-haspopup": "dialog",
				"aria-expanded": c,
				"data-action": "showConfiguration",
				"data-config": "hitDice",
				onClick: f,
				children: /* @__PURE__ */ m("div", {
					className: "meter progress hit-die view-only",
					style: { "--bar-percentage": `${t.pct}%` },
					children: /* @__PURE__ */ h("span", {
						className: "label",
						children: [
							/* @__PURE__ */ m("div", {
								className: "value",
								title: "Dados de Vida disponíveis",
								children: t.current
							}),
							/* @__PURE__ */ m("div", {
								className: "separator color-text-gold",
								children: "/"
							}),
							/* @__PURE__ */ m("div", {
								className: "max",
								title: "Dados de Vida máximos",
								children: t.max
							}),
							/* @__PURE__ */ m("div", {
								className: "hd-label",
								title: Wi,
								children: "DV"
							})
						]
					})
				})
			}),
			r && n && /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-borderless button-icon-only button-config",
				"aria-label": Wi,
				title: Wi,
				"aria-haspopup": "dialog",
				"aria-expanded": c,
				"data-action": "showConfiguration",
				"data-config": "hitDice",
				onClick: f,
				children: /* @__PURE__ */ m("i", { className: "fas fa-cog" })
			}),
			/* @__PURE__ */ h("dialog", {
				ref: a,
				className: "tidy-hit-dice-config",
				"aria-labelledby": o,
				onClose: () => l(!1),
				onCancel: (e) => {
					e.preventDefault(), e.stopPropagation(), p();
				},
				onKeyDown: (e) => {
					e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), p());
				},
				children: [/* @__PURE__ */ h("div", {
					className: "flexrow",
					children: [/* @__PURE__ */ m("h2", {
						id: o,
						className: "flex1",
						children: Wi
					}), /* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Fechar Dados de Vida",
						title: "Fechar",
						onClick: p,
						children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
					})]
				}), c && /* @__PURE__ */ m("div", {
					className: "flexcol",
					children: i.hitDiceControl ? /* @__PURE__ */ m(E, {
						id: "hit-dice-config",
						context: e,
						render: () => i.hitDiceControl?.({ ctx: e })
					}) : /* @__PURE__ */ m(Ki, { ctx: e })
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/TidyHeader.tsx
var Ji = [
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
];
function Yi({ ctx: e, activeTab: n, onSelectTab: r, customTabs: i = [], sidebarExpanded: a, onToggleSidebar: s, onOpenScoreEditor: c }) {
	let { character: l, sheet: f, canEdit: g, unlocked: _, actions: v, setDetail: y } = e, [b] = _e("swapAbilityScoreAndBonus"), x = u(null), S = zi(x, e.abilities.length), C = [...Ji.map((e) => ({
		id: e.id,
		title: e.label,
		iconClass: e.icon
	})), ...i], w = C.some((e) => e.id === n) ? n : C[0]?.id ?? "actions";
	o(() => {
		w !== n && r(w);
	}, [
		w,
		n,
		r
	]);
	let T = l.baseScores, E = JSON.stringify(T), D = g && _ && (T?.method === "point_buy" || T?.method === "manual" && e.isGm), O = u(!1), [k, A] = d(null);
	o(() => {
		k?.accepted && k.before !== E && (O.current = !1, A(null));
	}, [k, E]);
	let j = async (t, n, r) => {
		if (!D || !T || O.current) return;
		let i = T.method;
		if (i !== "manual" && i !== "point_buy" || i === "manual" && !e.isGm) return;
		if (r !== E) {
			e.setErrorBanner("Os atributos mudaram durante a edição. Tente novamente.");
			return;
		}
		let a = /^\d+$/.test(n.trim()) ? Number(n.trim()) : NaN, o = i === "point_buy" ? 8 : 1, s = i === "point_buy" ? 15 : 30;
		if (!Number.isSafeInteger(a) || a < o || a > s) {
			e.setErrorBanner(`Informe um valor inteiro entre ${o} e ${s}.`);
			return;
		}
		if (a === T.scores[t]) return;
		O.current = !0, A({
			before: E,
			accepted: !1
		});
		let c;
		try {
			c = await e.adapter.updateBaseScores(l.id, {
				method: i,
				scores: {
					...T.scores,
					[t]: a
				}
			});
		} catch (e) {
			c = e instanceof Error ? e.message : String(e);
		}
		e.setErrorBanner(c), c === null ? A({
			before: E,
			accepted: !0
		}) : (O.current = !1, A(null));
	}, [M, N] = d(l.name), [P, F] = d(l.name);
	P !== l.name && (F(l.name), N(l.name));
	let [I, ee] = d(!1), [te, ne] = d(String(e.hp.value)), re = u(null), [ie, ae] = d(!1), [oe, se] = d(String(e.hp.temp)), [ce, le] = d(String(e.hp.max)), ue = u(null), de = u(null), [L, fe] = d("temp"), [pe, me] = d(!1), R = () => {
		ne(String(e.hp.value)), ee(!0);
	}, he = (t = "temp") => {
		fe(t === "max" && e.isGm ? "max" : "temp"), se(String(e.hp.temp)), le(String(e.hp.max)), ae(!0);
	};
	o(() => {
		I && (re.current?.focus(), re.current?.select());
	}, [I]), o(() => {
		if (ie) {
			let e = L === "max" ? de.current : ue.current;
			e?.focus(), e?.select();
		}
	}, [ie, L]);
	let z = () => {
		ee(!1), te.trim() !== String(e.hp.value) && v.applyHpValue(te);
	}, ge = () => {
		oe.trim() !== String(e.hp.temp) && v.applyTempHp(oe), ae(!1);
	}, B = l.deathSaves.dead || e.hp.value === 0 && e.hp.max > 0 && l.deathSaves.failures >= 3 && l.deathSaves.successes < 3, V = l.inspiration !== null, ve = l.heroicInspiration === !0;
	return /* @__PURE__ */ h("header", {
		ref: x,
		className: "sheet-header flexcol",
		children: [/* @__PURE__ */ h("div", {
			className: "sheet-header-content flexrow",
			children: [/* @__PURE__ */ h("div", {
				className: "actor-details-container flexcol",
				children: [/* @__PURE__ */ h("div", {
					className: "actor-context-row flexrow",
					children: [/* @__PURE__ */ h("div", {
						className: "flexcol flex1",
						children: [/* @__PURE__ */ h("div", {
							className: "actor-details-name-row",
							"data-tidy-sheet-part": "name-header-row",
							children: [_ && g ? /* @__PURE__ */ m("input", {
								type: "text",
								className: "actor-name flex1 h1",
								"data-tidy-sheet-part": "actor-name",
								"aria-label": "Nome do personagem",
								maxLength: 100,
								value: M,
								onChange: (e) => {
									N(e.target.value);
								},
								onBlur: () => {
									v.rename(M);
								},
								onKeyDown: (e) => {
									e.key === "Enter" ? e.currentTarget.blur() : e.key === "Escape" && (N(l.name), e.currentTarget.blur());
								}
							}) : /* @__PURE__ */ m("h1", {
								className: "actor-name flex1",
								"data-tidy-sheet-part": "actor-name",
								title: l.name,
								children: /* @__PURE__ */ m("a", {
									className: "cursor highlight-on-hover",
									role: "button",
									tabIndex: 0,
									"aria-label": "Copiar nome do personagem",
									onClick: () => {
										(async () => {
											try {
												await navigator.clipboard.writeText(l.name);
											} catch {
												e.setErrorBanner("Não foi possível copiar o nome.");
											}
										})();
									},
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.click());
									},
									children: l.name
								})
							}), g && /* @__PURE__ */ h("div", {
								className: "sheet-header-actions flexrow",
								"data-tidy-sheet-part": "sheet-header-actions-container",
								children: [/* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso curto" : "Descanso curto (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso curto",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										v.startRest("short");
									},
									children: /* @__PURE__ */ m("i", { className: "fas fa-utensils" })
								}), /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso longo" : "Descanso longo (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso longo",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										v.startRest("long");
									},
									children: /* @__PURE__ */ m("i", { className: "fas fa-campground" })
								})]
							})]
						}), /* @__PURE__ */ m("div", {
							className: "actor-details-subtitle-row",
							"data-tidy-sheet-part": "actor-details-row",
							children: /* @__PURE__ */ h("div", {
								className: "actor-subtitle flexrow",
								"data-tidy-sheet-part": "subtitle-row",
								children: [
									e.speeds.map((e) => /* @__PURE__ */ h(t, { children: [/* @__PURE__ */ m("span", {
										className: "speed main-speed",
										children: /* @__PURE__ */ h("button", {
											type: "button",
											className: "unbutton",
											title: "Ver origem do deslocamento",
											onClick: () => {
												e.stat && y({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [
												/* @__PURE__ */ m("span", {
													className: "color-text-gold font-label-medium",
													children: e.label
												}),
												" ",
												/* @__PURE__ */ m("span", {
													className: "color-text-default font-data-medium",
													children: e.value
												}),
												" ",
												/* @__PURE__ */ m("span", {
													className: "color-text-lighter font-label-medium",
													children: e.units
												})
											]
										})
									}), /* @__PURE__ */ m("div", { className: "divider-dot" })] }, e.key)),
									e.senses.map((e) => /* @__PURE__ */ h(t, { children: [/* @__PURE__ */ h("span", {
										className: "sense main-sense hide-under-600",
										children: [
											/* @__PURE__ */ m("span", {
												className: "color-text-gold font-label-medium",
												children: e.label
											}),
											" ",
											/* @__PURE__ */ m("span", {
												className: "color-text-default font-data-medium",
												children: e.value
											}),
											" ",
											/* @__PURE__ */ m("span", {
												className: "color-text-lighter font-label-medium",
												children: e.units
											})
										]
									}), /* @__PURE__ */ m("div", { className: "divider-dot hide-under-600" })] }, e.key)),
									e.sizeLabel && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
										className: "size",
										children: /* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-gold",
											children: e.sizeLabel
										})
									}), /* @__PURE__ */ m("div", { className: "divider-dot" })] }),
									e.speciesName && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
										className: "species hide-under-600",
										children: /* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-gold",
											children: e.speciesName
										})
									}), /* @__PURE__ */ m("div", { className: "divider-dot hide-under-600" })] }),
									e.bioStub.alignment && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
										className: "alignment hide-under-700",
										children: /* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-gold",
											children: e.bioStub.alignment
										})
									}), /* @__PURE__ */ m("div", { className: "divider-dot hide-under-700" })] }),
									e.classes.map((n, r) => /* @__PURE__ */ h(t, { children: [/* @__PURE__ */ h("span", {
										className: "class",
										children: [
											/* @__PURE__ */ m("span", {
												className: "color-text-gold font-label-medium",
												children: n.name
											}),
											" ",
											/* @__PURE__ */ m("span", {
												className: "color-text-default font-data-medium",
												children: n.levels
											}),
											n.spellcasting && /* @__PURE__ */ h(p, { children: [
												/* @__PURE__ */ h("span", {
													className: "color-text-lighter font-label-medium dc",
													children: [n.spellcasting.ability, " CD"]
												}),
												" ",
												/* @__PURE__ */ m("span", {
													className: "color-text-default font-data-medium",
													children: n.spellcasting.dc
												})
											] })
										]
									}), r < e.classes.length - 1 && /* @__PURE__ */ m("div", { className: "divider-dot" })] }, n.classId))
								]
							})
						})]
					}), /* @__PURE__ */ h("div", {
						className: "level-container flex0 flexrow",
						children: [/* @__PURE__ */ m("div", {
							className: `inspiration-badge theme-dark ${V ? "stacked" : "single"}`,
							"data-tidy-sheet-part": "inspiration-tracker-container",
							children: /* @__PURE__ */ m("button", {
								type: "button",
								className: `inspiration button button-borderless button-icon-only ${V ? "stacked" : "single"}${ve || V ? " inspired" : ""}`,
								"aria-label": "Inspiração Heroica",
								"aria-pressed": ve,
								disabled: !g && !V,
								title: ve ? "Inspiração Heroica ativa — clique para gastar/desativar" : l.inspiration ? `${l.inspiration.name} (${l.inspiration.dice}) — clique para ativar Inspiração Heroica` : "Inspiração Heroica — clique para ativar",
								onClick: () => {
									g ? v.setHeroicInspiration(!ve) : l.inspiration && y({
										title: l.inspiration.name,
										text: `Dado guardado: ${l.inspiration.dice} (concedido por ${l.inspiration.giverName}).`
									});
								},
								children: V && /* @__PURE__ */ m("span", {
									className: "inspiration-level theme-dark",
									children: /* @__PURE__ */ m("span", {
										className: "level font-data-small color-text-inverse",
										children: l.inspiration?.dice
									})
								})
							})
						}), /* @__PURE__ */ h("div", {
							className: "level-block",
							children: [/* @__PURE__ */ m("span", {
								className: "level bonus font-data-xlarge color-text-default",
								title: "Nível do personagem",
								children: f.level
							}), /* @__PURE__ */ h("div", {
								className: "proficiency-bonus flexrow",
								title: "Bônus de Proficiência",
								children: [
									/* @__PURE__ */ m("span", {
										className: "label font-label-medium color-text-gold",
										children: "BP"
									}),
									/* @__PURE__ */ m("span", {
										className: "modifier font-label-medium color-text-lightest",
										children: e.proficiencyBonus.sign
									}),
									/* @__PURE__ */ m("span", {
										className: "value font-data-medium color-text-default",
										children: e.proficiencyBonus.value
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ m("div", {
					className: `abilities-container${S ? ` ${S}` : ""}${e.abilities.length > 6 ? " abilities-overflow" : ""}`,
					children: /* @__PURE__ */ h("div", {
						className: "abilities-container-inner",
						children: [
							/* @__PURE__ */ h("div", {
								className: "ac-container flexcol aux-config",
								children: [/* @__PURE__ */ h("div", {
									className: "shield pointer",
									role: "button",
									tabIndex: 0,
									title: "Classe de Armadura — clique para ver a conta",
									onClick: () => {
										y({
											title: "Classe de Armadura",
											stat: f.ac,
											signedTotal: !1
										});
									},
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), y({
											title: "Classe de Armadura",
											stat: f.ac,
											signedTotal: !1
										}));
									},
									children: [/* @__PURE__ */ m("span", {
										className: "ac-value color-text-default",
										children: f.ac.total
									}), /* @__PURE__ */ m("span", {
										className: "ac-label font-label-medium color-text-gold",
										children: "CA"
									})]
								}), /* @__PURE__ */ h("div", {
									className: "ability-labels flexcol",
									children: [
										/* @__PURE__ */ m("span", {
											className: "label font-label-medium color-text-gold",
											children: b ? "Mod." : "Valor"
										}),
										/* @__PURE__ */ m("span", { className: "divider" }),
										/* @__PURE__ */ m("span", {
											className: "label font-label-medium color-text-gold",
											children: "Salv."
										})
									]
								})]
							}),
							e.abilities.map((t) => /* @__PURE__ */ m(Bi, {
								ctx: e,
								ability: t,
								swap: b,
								inlineEditable: D,
								pending: k !== null,
								sourceSnapshot: E,
								onScoreChanged: j,
								onOpenScoreEditor: c
							}, t.key)),
							/* @__PURE__ */ h("div", {
								className: "ability initiative flexcol aux-config",
								children: [/* @__PURE__ */ m("div", {
									className: `initiative-score-container${Number(e.initiative.value) >= 10 ? " double-digit" : ""}`,
									title: "Iniciativa — clique para rolar, clique direito para ver a conta",
									children: /* @__PURE__ */ h("button", {
										type: "button",
										className: "ability-roll-button button-borderless",
										disabled: !g,
										onClick: () => {
											v.rollInitiative();
										},
										onContextMenu: (e) => {
											e.preventDefault(), y({
												title: "Iniciativa",
												stat: f.initiative,
												signedTotal: !0
											});
										},
										children: [/* @__PURE__ */ m("span", {
											className: "ability-abbr color-text-gold",
											children: "INI"
										}), /* @__PURE__ */ h("span", {
											className: "ability-label-container initiative-bonus",
											children: [/* @__PURE__ */ m("span", {
												className: "modifier color-text-lightest",
												children: e.initiative.sign
											}), /* @__PURE__ */ m("span", {
												className: "bonus color-text-default",
												children: e.initiative.value
											})]
										})]
									})
								}), /* @__PURE__ */ h("div", {
									className: "concentration flexcol aux-config",
									children: [/* @__PURE__ */ h("div", {
										className: "flexrow concentration-bonus",
										children: [
											e.isConcentrating ? /* @__PURE__ */ m("i", {
												className: "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse color-text-gold-emphasis",
												title: `Concentrando em ${l.concentration?.name ?? "magia"}`
											}) : /* @__PURE__ */ m("i", { className: "fas fa-head-side-brain color-text-gold" }),
											/* @__PURE__ */ m("span", {
												className: "modifier font-label-medium color-text-lightest",
												children: e.concentrationSave.sign
											}),
											/* @__PURE__ */ m("span", {
												className: "value font-data-medium color-text-default",
												children: e.concentrationSave.value
											})
										]
									}), /* @__PURE__ */ m("button", {
										type: "button",
										className: "unbutton concentration-roll-button",
										disabled: !g,
										title: "Rolar salvaguarda de Concentração (CON)",
										onClick: () => {
											v.rollConcentration();
										},
										children: /* @__PURE__ */ m("span", {
											className: "label font-label-medium color-text-gold",
											children: "Concentração"
										})
									})]
								})]
							})
						]
					})
				})]
			}), /* @__PURE__ */ h("div", {
				className: "actor-vitals-container",
				"data-tidy-sheet-part": "actor-vitals-container",
				children: [/* @__PURE__ */ m(Ui, {
					src: e.portraitSrc,
					name: l.name,
					shape: e.portraitShape,
					dead: B,
					showDeathSaves: e.showDeathSaves,
					onEdit: g && _ ? () => {
						v.choosePortrait();
					} : void 0,
					onRemove: g && _ && l.portrait ? () => {
						v.removePortrait();
					} : void 0,
					onShapeChange: g && _ ? e.setPortraitShape : void 0,
					children: e.showDeathSaves && /* @__PURE__ */ h("div", {
						className: "death-saves-overlay",
						children: [
							/* @__PURE__ */ m("div", {
								className: "failures flexcol",
								"data-tidy-sheet-part": "death-save-failures",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = l.deathSaves.failures >= t + 1;
									return /* @__PURE__ */ m("button", {
										type: "button",
										"aria-label": "Falha na salvaguarda contra a morte",
										title: "Falha na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										"aria-pressed": n,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? Math.max(0, l.deathSaves.failures - 1) : Math.min(3, l.deathSaves.failures + 1);
											v.setDeathSaves(l.deathSaves.successes, e);
										},
										children: /* @__PURE__ */ m("i", { className: "fas fa-skull" })
									}, `fail-${t}`);
								})
							}),
							/* @__PURE__ */ m("button", {
								type: "button",
								"aria-label": "Rolar salvaguarda contra a morte",
								title: "Rolar salvaguarda contra a morte (clique direito para zerar, se mestre)",
								className: "death-save-roll-button button button-borderless button-icon-only",
								"data-tidy-sheet-part": "death-save-roller",
								disabled: !g,
								onClick: () => {
									v.rollDeathSave();
								},
								onContextMenu: (t) => {
									t.preventDefault(), e.isGm && v.resetDeathSaves();
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-dice-d20" })
							}),
							/* @__PURE__ */ m("div", {
								className: "successes flexcol",
								"data-tidy-sheet-part": "death-save-successes",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = l.deathSaves.successes >= t + 1;
									return /* @__PURE__ */ m("button", {
										type: "button",
										"aria-label": "Sucesso na salvaguarda contra a morte",
										title: "Sucesso na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										"aria-pressed": n,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? Math.max(0, l.deathSaves.successes - 1) : Math.min(3, l.deathSaves.successes + 1);
											v.setDeathSaves(e, l.deathSaves.failures);
										},
										children: /* @__PURE__ */ m("i", { className: "fas fa-heart" })
									}, `succ-${t}`);
								})
							})
						]
					})
				}), /* @__PURE__ */ h("div", {
					className: "actor-vitals theme-dark",
					children: [/* @__PURE__ */ h("div", {
						className: "hp-row flexrow aux-config",
						children: [
							/* @__PURE__ */ m("div", {
								className: `meter progress hit-points${e.hp.pct === 0 ? " empty" : ""}`,
								style: { "--bar-percentage": `${e.hp.pct}%` },
								children: I ? /* @__PURE__ */ m("input", {
									ref: re,
									type: "text",
									className: "hp-input",
									"aria-label": "Alterar pontos de vida (aceita +N, -N ou valor)",
									value: te,
									onChange: (e) => {
										ne(e.target.value);
									},
									onBlur: z,
									onKeyDown: (t) => {
										t.key === "Enter" ? (t.preventDefault(), z()) : t.key === "Escape" && (t.preventDefault(), ne(String(e.hp.value)), ee(!1));
									}
								}) : /* @__PURE__ */ h("button", {
									type: "button",
									className: "label pointer",
									disabled: !g,
									title: "Clique para alterar PV (ex.: -5, +10 ou valor exato). Clique direito para PV temporários.",
									onClick: R,
									onContextMenu: (e) => {
										e.preventDefault(), g && he("max");
									},
									children: [
										/* @__PURE__ */ m("div", {
											className: "value",
											"aria-label": "PV atuais",
											children: e.hp.value
										}),
										/* @__PURE__ */ m("div", {
											className: "separator",
											children: "/"
										}),
										/* @__PURE__ */ m("div", {
											className: "max",
											"aria-label": "PV máximos",
											children: e.hp.max
										})
									]
								})
							}),
							!_ && (e.hp.temp > 0 ? /* @__PURE__ */ h("button", {
								type: "button",
								className: "temp-hp label pointer",
								title: "PV temporários — clique para editar",
								disabled: !g,
								onClick: () => he(),
								onContextMenu: (e) => {
									e.preventDefault(), g && he("max");
								},
								children: [/* @__PURE__ */ m("span", {
									className: "modifier font-label-large color-text-lighter",
									children: "+"
								}), /* @__PURE__ */ m("span", {
									className: "value font-data-large color-text-default",
									children: e.hp.temp
								})]
							}) : g ? /* @__PURE__ */ m("button", {
								type: "button",
								"aria-label": "PV temporários",
								title: "Definir PV temporários",
								className: "button button-borderless button-icon-only temp-hp",
								onClick: () => he(),
								onContextMenu: (e) => {
									e.preventDefault(), he("max");
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-hand-holding-heart" })
							}) : null),
							_ && g && /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-borderless button-icon-only button-config aux-config-target editMode",
								"aria-label": "Configurar pontos de vida",
								title: "Configurar pontos de vida",
								onClick: () => he("max"),
								children: /* @__PURE__ */ m("i", { className: "fas fa-cog" })
							}),
							ie && g && /* @__PURE__ */ h("div", {
								className: "hp-overlay-bar flexrow",
								role: "group",
								"aria-label": "Configurar pontos de vida",
								children: [
									e.isGm && g && /* @__PURE__ */ h(p, { children: [
										/* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-gold",
											children: "Max"
										}),
										/* @__PURE__ */ m("input", {
											type: "text",
											ref: de,
											inputMode: "numeric",
											className: "hp-temp-input",
											"aria-label": "PV máximos",
											title: "Cria um ajuste removível na aba Efeitos; não altera a ficha base.",
											value: ce,
											onChange: (e) => {
												le(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), v.applyMaxHp(ce).then((e) => {
													e || ae(!1);
												})) : e.key === "Escape" && (e.preventDefault(), ae(!1));
											}
										}),
										/* @__PURE__ */ m("button", {
											type: "button",
											className: "button-borderless button-icon-only",
											"aria-label": "Aplicar ajuste de PV máximos",
											title: "Aplicar ajuste de PV máximos",
											onClick: () => {
												v.applyMaxHp(ce).then((e) => {
													e || ae(!1);
												});
											},
											children: /* @__PURE__ */ m("i", { className: "fas fa-check" })
										})
									] }),
									/* @__PURE__ */ m("span", {
										className: "font-label-medium color-text-gold",
										children: "Temp"
									}),
									/* @__PURE__ */ m("input", {
										ref: ue,
										type: "text",
										className: "hp-temp-input",
										"aria-label": "PV temporários",
										value: oe,
										onChange: (e) => {
											se(e.target.value);
										},
										onKeyDown: (e) => {
											e.key === "Enter" ? (e.preventDefault(), ge()) : e.key === "Escape" && ae(!1);
										}
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										"aria-label": "Aplicar PV temporários",
										title: "Aplicar",
										className: "button-borderless button-icon-only",
										onClick: ge,
										children: /* @__PURE__ */ m("i", { className: "fas fa-check" })
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										"aria-label": "Fechar",
										className: "button-borderless button-icon-only",
										onClick: () => {
											ae(!1);
										},
										children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
									})
								]
							})
						]
					}), /* @__PURE__ */ m("div", {
						className: "actor-vitals-row",
						children: pe && g && e.api.config.showExhaustionBar ? /* @__PURE__ */ h("div", {
							className: "exhaustion-bar flexrow",
							children: [Array.from({ length: 7 }, (t, n) => /* @__PURE__ */ m("button", {
								type: "button",
								"aria-label": `Exaustão nível ${n}`,
								"aria-pressed": n === e.exhaustion,
								title: `Exaustão nível ${n}`,
								className: `button button-borderless button-icon-only button-config${n === e.exhaustion ? " active" : ""}`,
								onClick: () => {
									v.setExhaustion(n), me(!1);
								},
								children: n
							}, n)), /* @__PURE__ */ m("button", {
								type: "button",
								"aria-label": "Fechar barra de exaustão",
								className: "button button-borderless button-icon-only button-config",
								onClick: () => {
									me(!1);
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
							})]
						}) : /* @__PURE__ */ h(p, { children: [
							/* @__PURE__ */ m(qi, { ctx: e }),
							e.api.config.showExhaustionBar && (g || e.exhaustion > 0) && /* @__PURE__ */ m("div", {
								className: `exhaustion${e.exhaustion > 0 ? " exhausted" : ""}`,
								children: /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-borderless button-icon-only",
									"aria-label": "Exaustão",
									title: `Exaustão: nível ${e.exhaustion}`,
									disabled: !g,
									onClick: () => {
										me(!0);
									},
									children: [/* @__PURE__ */ m("i", { className: "fas fa-heart-pulse" }), /* @__PURE__ */ m("span", {
										className: "value",
										children: e.exhaustion
									})]
								})
							}),
							e.api.config.showDeathSavesToggle && (g || _) && /* @__PURE__ */ m("div", {
								className: `death-saves aux-config${e.showDeathSaves ? " dying" : ""}`,
								children: /* @__PURE__ */ m("button", {
									type: "button",
									className: _ ? "button button-borderless button-icon-only button-config aux-config-target" : `button button-borderless button-icon-only button-death-saves${l.deathSaves.failures >= 3 ? " dead" : ""}`,
									disabled: !g,
									"aria-pressed": e.showDeathSaves,
									"aria-label": e.showDeathSaves ? "Ocultar salvaguardas contra a morte" : "Mostrar salvaguardas contra a morte",
									title: "Alternar salvaguardas contra a morte no retrato (clique direito para zerar, se mestre)",
									onClick: () => {
										e.setShowDeathSaves(!e.showDeathSaves);
									},
									onContextMenu: (t) => {
										t.preventDefault(), g && e.isGm && v.resetDeathSaves();
									},
									children: /* @__PURE__ */ m("i", { className: _ ? "fas fa-cog" : "fas fa-skull" })
								})
							})
						] })
					})]
				})]
			})]
		}), /* @__PURE__ */ h("div", {
			className: "tabs-row",
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: "sidebar-toggle button button-borderless",
				title: a ? "Recolher barra lateral" : "Expandir barra lateral",
				"aria-label": a ? "Recolher barra lateral" : "Expandir barra lateral",
				"aria-expanded": a,
				onClick: s,
				children: a ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("i", { className: "fa-solid fa-caret-left" }), /* @__PURE__ */ m("i", { className: "fa-solid fa-sidebar-flip" })] }) : /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("i", { className: "fa-solid fa-sidebar" }), /* @__PURE__ */ m("i", { className: "fa-solid fa-caret-right" })] })
			}), /* @__PURE__ */ m("div", {
				className: "tidy-tabs actor-tabs",
				role: "tablist",
				"aria-label": "Seções da ficha",
				children: C.map((e, t) => {
					let n = w === e.id, i = [
						"tab-option",
						"item",
						n && "active",
						t === 0 && "first-tab",
						t === C.length - 1 && "no-border-on-last-tab",
						e.iconClass && "icon-start"
					].filter(Boolean).join(" ");
					return /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": n,
						tabIndex: n ? 0 : -1,
						className: i,
						"data-tab": e.id,
						"data-tab-id": e.id,
						title: e.title,
						onClick: () => r(e.id),
						onKeyDown: (e) => {
							let n = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
							if (!n) return;
							e.preventDefault();
							let i = (t + n + C.length) % C.length, a = C[i];
							a && (r(a.id), e.currentTarget.parentElement?.querySelectorAll("[role=\"tab\"]")[i]?.focus());
						},
						children: [e.iconClass && /* @__PURE__ */ m("i", {
							className: `tab-icon ${e.iconClass}`,
							"aria-hidden": "true"
						}), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id);
				})
			})]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/assets/condition-icons.ts
var Xi = {
	blinded: {
		source: "delapouite/blindfold.svg",
		sha: "5c50e053b8a8a29c446126064f33b999ba7711ec",
		paths: ["M295.568 31.755c-88.873 1.013-164.237 83.15-146.14 154.222 3.112 1.68 6.114 3.713 8.976 6.012 94.364-20.635 186.207-37.25 274.717-69.38-4.396-11.362-8.926-26.62-15.104-32.857-38.564-42.043-81.91-58.46-122.448-57.998zm162.787 100.527c-92.984 36.365-188.555 54.132-285.513 75.08 3 4.306 5.436 8.95 6.91 13.865 16.698.56 33.29.95 49.81 1.188 2.315-11.524 9.915-22.267 22.616-27.496l.338-.14.347-.11c4.037-1.292 8.075-1.804 11.944-1.66 3.87.14 7.57.94 10.93 2.268 6.725 2.66 12.12 7.126 16.605 12.01 4.4 4.79 8.038 10.1 11.054 15.06 56.644-.994 112.656-4.228 168.79-10.304-.018-3.805-.042-7.543-.096-11.22-16.977-1.565-36.94-.35-64.217 7.667 22.82-11.948 39.826-19.518 60.78-19.31 1.03.01 2.07.038 3.122.086-.45-10.747-1.432-20.984-3.654-30.824-33.557 19.84-62.436 23.53-105.98 26.362 50.238-10.525 79.007-24.07 102.546-38.356-1.695-4.802-3.77-9.52-6.33-14.166zM132.56 199.17c-.682-.004-1.15.09-1.45.194-4.756 2.414-9.748 9.214-12.018 17.453-2.215 8.037-1.57 16.664.984 21.662 4.615 4.572 14.302 6.43 24.166 4.493 9.68-1.9 17.22-7.725 18.862-10.728.035-5.966-4.99-16.103-12.74-23.406-4.08-3.848-8.656-6.877-12.417-8.417-1.88-.77-3.444-1.11-4.63-1.217-.277-.025-.53-.036-.756-.037zm131.753 11.76c-1.675-.076-3.475.16-5.56.786-8.19 3.47-11.016 8.43-11.85 16.082-.843 7.75 1.63 18.15 6.663 27.836 5.034 9.685 12.528 18.6 20.133 23.953 7.604 5.353 14.49 6.963 20.238 5.017l5.77 17.05c-12.697 4.3-25.788.1-36.37-7.348-10.582-7.45-19.485-18.33-25.744-30.372-3.893-7.49-6.8-15.45-8.108-23.474-16.447-.24-32.96-.625-49.57-1.178-2.164 5.224-5.78 9.34-10.246 12.565 5.82 11.84 12.81 22.992 21.11 33.396l2.597 3.252-.795 4.084c-6.046 31.008-13.87 62.623-36.97 82.58 31.778 52.62 70.812 94.726 150.777 102.636 7.516-26.908 14.15-57.853 60.483-89.71l2.422-1.663 2.937.084c40.79 1.18 61.765-5.75 71.61-18.506 4.322-5.6 7.014-13.152 8.17-22.847l-39.04-.797.366-17.996 39.19.8c-.368-8.815-1.513-18.807-3.42-30.08l-1.745-10.327 36.203-.586c-1.14-6.856-3.99-16.375-8.29-25.238-6.218-12.83-15.555-24.903-19.124-27.382l-2.123-1.477c-50.237 4.848-100.406 7.483-151.02 8.347-7.65 3.924-5.706 2.888-7.813 4.068-4.162-7.43-9.574-17.904-16.11-25.02-3.27-3.56-6.693-6.154-9.968-7.45-1.584-.625-3.133-1.01-4.807-1.086zm-157.125 40.21c-6.954 14.03-14.456 30.194-22.5 46.296-9.06 18.146-18.786 36.2-29.49 51.268-8.14 11.457-16.796 21.348-26.764 27.975 9.864 13.877 17.987 25.48 24.654 35.674 4.344-12.038 9.388-24.587 14.734-37.382 11.19-26.778 23.637-54.487 33.354-79.553 5.43-14.012 9.954-27.268 12.98-38.853-2.502-1.455-4.845-3.25-6.97-5.428zm38.093 9.92c-4.485.71-9.156.97-13.766.61-3.28 12.524-8.04 26.025-13.555 40.255-9.972 25.724-22.472 53.52-33.53 79.986-11.06 26.467-20.645 51.69-24.836 71.397-2.096 9.855-2.788 18.303-2.033 24.456.114.927.3 1.68.463 2.492 3.097-2.28 6.465-4.24 10.29-5.897 10.15-4.394 22.763-7.508 35.332-9.756 12.568-2.247 24.964-3.555 34.462-3.857.97-.03 1.77-.006 2.674-.018-10.392-58.63-2.174-142.745 4.5-199.666z"]
	},
	charmed: {
		source: "lorc/charm.svg",
		sha: "3990a0b0d25da4a6d54b5473954ae4466c0a4b9f",
		paths: ["M146.47 21.594c-19.843.39-40.255 13.992-46.94 38.937-36.28-36.277-90.65-8.066-79 41.595 11.826 50.403 99.55 64.537 114.25 90 0-32.133 66.5-82.522 54.19-135.125-5.728-24.468-23.862-35.773-42.5-35.406zM237 154.47c-35.243.73-68.834 22.932-79.688 69.31C133.202 326.807 263.438 425.5 263.438 488.44c28.8-49.877 200.592-77.563 223.75-176.282 22.82-97.274-83.624-152.5-154.687-81.437-13.49-50.343-55.558-77.08-95.5-76.25z"]
	},
	deafened: {
		source: "delapouite/sound-off.svg",
		sha: "5463b518f13f56d12647e93a6bb36a249c265914",
		paths: ["M210.652 145.922c-35.467.215-70.267 6.618-89.252 14.863-14.085 43.136-16.33 127.919-6.736 180.518-8.452-4.265-18.339-6.543-28.447-6.555-28.719 0-52 17.909-52 40s23.281 40 52 40 52.002-17.909 52.002-40c-6.166-49.187-13.74-115.12-8.225-165.437 37.756-7.722 77.49-17.422 114.688-10.715-4.152 38.294-3.03 82.424 3.377 117.552-8.452-4.265-18.335-6.543-28.444-6.554-28.719 0-52 17.908-52 40 0 22.091 23.281 40 52 40s52-17.909 52-40c-4.618-72.485-18.78-132.767.33-196.436-18.492-5.267-40.012-7.365-61.293-7.236zm5.457 15.635c11.697-.073 23.313.706 34.174 2.558-1.185 5.199-2.232 10.67-3.156 16.336-37.913-5.64-78.578 1.385-114.332 9.656a227.233 227.233 0 0 1 3.277-14.884c19.722-7.718 50.145-13.48 80.037-13.666zm116.62 17.714L307.27 204.73 358.543 256l-51.272 51.271 25.458 25.458L384 281.457l51.271 51.272 25.458-25.458L409.457 256l51.272-51.271-25.458-25.458L384 230.543l-51.271-51.272z"]
	},
	frightened: {
		source: "lorc/terror.svg",
		sha: "f93151337416c95eda692bc365ce795372ab9bf7",
		paths: ["M250.594 20.906c-45.425.318-89.65 20.975-112.78 61.282-22.594 39.374-34.23 82.722-31.314 115.406 1.458 16.34 6.393 29.793 14.72 39.5 8.325 9.706 20.104 16.173 37.53 18.03l11 1.19-3 10.655c-2.337 8.272-3.75 16.256-3.75 24.905 0 27.038 4.292 79.342 18.5 123.563 7.104 22.11 16.715 42.157 28.78 56.093 12.068 13.938 25.855 21.845 43.814 21.845 17.96 0 31.777-7.907 43.844-21.844 12.066-13.935 21.677-33.982 28.78-56.092 14.21-44.22 18.5-96.525 18.5-123.563 0-8.65-1.41-16.635-3.75-24.906l-2.968-10.533 10.875-1.28c17.146-2.04 29.05-8.367 37.47-17.72 8.417-9.352 13.49-22.17 15-38 3.02-31.66-8.958-74.675-34.814-117.03-25.5-41.774-70.927-61.8-116.374-61.5h-.062zM173.406 145.47c24.447 0 44.063 19.58 44.063 44.03 0 24.446-19.617 44.063-44.064 44.063-24.446 0-44.03-19.617-44.03-44.063s19.584-44.03 44.03-44.03zm161.438 0c24.447 0 44.062 19.58 44.062 44.03 0 24.446-19.616 44.063-44.062 44.063-24.447 0-44.03-19.617-44.03-44.063-.002-24.446 19.583-44.03 44.03-44.03zm-162.47 35.093c-6.623 0-11.78 5.188-11.78 11.812s5.157 11.78 11.78 11.78c6.625 0 11.814-5.156 11.814-11.78 0-6.627-5.188-11.813-11.813-11.813zm164.22 0c-6.624 0-11.78 5.188-11.78 11.812-.002 6.624 5.156 11.78 11.78 11.78s11.812-5.156 11.812-11.78c0-6.627-5.187-11.813-11.812-11.813zm-81.406 51.906c38.762 0 68.875 36.01 68.875 78.593 0 19.938-2.457 56.192-11.532 88.687-4.536 16.247-10.655 31.58-19.686 43.563-9.03 11.98-21.96 20.812-37.656 20.812-15.696 0-28.626-8.83-37.657-20.813-9.03-11.98-15.15-27.315-19.686-43.562-9.075-32.495-11.563-68.75-11.563-88.688 0-42.584 30.145-78.593 68.907-78.593zm0 18.686c-17.93 0-34.16 11.453-43.063 29.063h86.094c-8.895-17.61-25.103-29.064-43.033-29.064zm-27.282 173.938c1.45 2.532 2.956 4.878 4.53 6.97 6.78 8.99 13.692 13.373 22.75 13.373 9.06 0 15.943-4.383 22.72-13.375 1.576-2.09 3.08-4.436 4.53-6.968h-54.53z"]
	},
	grappled: {
		source: "lorc/grapple.svg",
		sha: "987dcfce476ea8ba0cfc61d0fa68e181bb0d77d4",
		paths: ["M337.6 24.24l-86 87.96 61.3-21.32c2.2 27.22 4.6 54.42 6.8 81.82l-18.6 1.6c-8.5 8.3-17 16.9-25.5 25.4l25.8 25.8 25.2-25.1 2.4-17.6c29.2 3.8 57.9 7.9 87.1 11.5l-19.7 44.5 94.9-68c-38.3-8-76.6-15.6-114.9-23.3l3.7-18.3 22.9 4.6 16.2-57.25-53.3 19.56 3.3 28.09-18.6 2.2-3.8-32.96c-3-23.07-6.1-46.13-9.2-69.2zm-106 103.96L183.1 211l66-42.7 24.4 7 25.6-25.5-.3-3-67.2-18.6zm117.5 76.1l-19.2 19.2 4.5 11-49.3 73.6 90.3-55.2-17-47.4zM270 220.6c-2.7 43.5-37.2 77.4-79.1 77.3-54.3 0-98.09 45.8-98.08 101.6 0 43.5-31.73 78.7-72.07 82.5v13.1h25.9c37.86-14.2 64.85-51.8 64.85-95.6 0-46.1 35.6-82.9 79.4-82.9 46.9 0 85.9-34.2 95.7-79.5-5.5-5.5-11-11-16.6-16.5z"]
	},
	incapacitated: {
		source: "skoll/knockout.svg",
		sha: "aac54479cf018a736ff6a6d71617c9634ff45030",
		paths: ["M358.5 283.23c-22.89 3.1-52 5.23-88.72 6.48-23.3.79-49.43 1.19-77.68 1.19-35.57 0-67.27-.63-86.89-1.09a208.69 208.69 0 0 0 8.9 58.51c22.42 74.88 81.29 125.55 139.88 125.55a99 99 0 0 0 28.48-4.16c65-19.46 98.09-101.96 76.03-186.48zm-162.38 87.28l-13.58-8.25-6 10.53-15.74-9 6.27-10.93-14-8.5 9.42-15.5 13.58 8.25 6-10.53 15.74 9-6.27 10.93 14 8.5zm98.3-25.82l-13.58-8.25-6 10.53-15.74-9 6.24-10.97-14-8.49 9.45-15.51 13.58 8.25 6-10.53 15.74 9-6.27 10.93 14 8.5zm121.79-227.27l22 18.33 24.32-15.08-10.64 26.57 21.86 18.47-28.55-1.91-10.84 26.5-7-27.75-28.54-2.1 24.17-15.23zm-.22-78.84l2.08 17.88 17.62 3.67-16.36 7.5 2 17.89-12.21-13.24-16.41 7.39L401.53 64l-12.1-13.33 17.65 3.55zm-353.07-.45L81.35 60l26.59-10.58-15.13 24.32 18.28 22-27.78-6.87-15.32 24.19-2-28.54-27.74-7.07 26.52-10.76zm353.07 205.31c-4.56 12.66-25.56 26.15-146.72 30.27-25.88.88-52.47 1.18-77.14 1.18-41.91 0-121.2-1.21-121.2-1.21v-16s79.47 1.21 121.21 1.21c24.14 0 50.12-.29 75.43-1.14 38.77-1.29 69.93-3.69 92.62-7.11 34.07-5.15 39.81-11.23 40.63-12.44-.24-.57-1.22-2.35-4.86-5.23-10.14-8-28.53-16-53.3-23.44a202.41 202.41 0 0 0-16.56-21.22c2 .51 4 1 5.88 1.53 35.17 9.36 60 19.64 73.88 30.56 6.51 5.18 13.58 13.36 10.13 23.04zm-304.81-1.51c1.5-7.33 8.84-26.5 12.41-31.92 56.35 3.86 150.85-15.72 176.38-25.16 15.21 13.25 32.71 35.84 40.61 52.19-57.31 6.52-159.43 6.65-229.43 4.9zm19.4-72.09c-10.08-.6-33.73-2.07-42.65 2 11.87 11.21 75 12.46 128.23 4.92 57.06-8.08 110-21.46 141.07-42.63 12.94-8.82 19.78-21.71 18.54-27.43-6.3-29.16-174.12-39.46-174.12-39.46s178.29 3.69 179.61 39.45c1.42 38.36-82.14 67.8-162.44 80.33-76.27 11.9-149.39 12.73-145.6-18.73 2.2-18.28 51.33-14.87 72.59-12.45-4.22 2.91-11.95 10.56-15.26 14.01zm75.88-19.13a106.28 106.28 0 0 1 42.58 4.6c-12.73 3.12-58.29 9.31-85.16 10 21.21-12.93 38.79-14.14 42.55-14.59z"]
	},
	invisible: {
		source: "delapouite/invisible.svg",
		sha: "cbc0bcb7d081d89e1734d5f090aa94c48bc16903",
		paths: ["M260.7 31.1c5.2.51 9.9 2.45 14.5 4.9l9.1-16.3c-6.4-3.81-13.9-6.07-20.7-7.3-.9 6.24-1.9 12.47-2.9 18.7zm-9.1-18.4c-7.6.51-14.1 2.52-21.1 6l8.3 16.7c5.1-1.88 9.6-3.72 14.6-4l-1.8-18.7zm-38.5 18.7c-5 5.17-9.8 11.69-12.7 17l16.3 9.1c3.1-4.71 5.9-9.09 9.6-12.8-4.3-4.46-9-8.78-13.2-13.3zm88.1 1.9l-14 12.4c3.8 3.98 6.6 8.63 9.3 13.4l16.7-8.5c-3.5-6.29-7.8-12.54-12-17.3zM192.4 67.4c-2.1 6.71-3.3 14.19-3.8 20.2l18.6 1.8c.6-6.22 1.4-10.74 3-16.5zm128.2 2.2c-6 1.86-12 3.42-18.1 4.9 1.1 5.58 2.2 11.79 2.7 16.6l18.7-1c-.8-7.04-1.8-14.28-3.3-20.5zm-113.2 36.6l-18.5 1.9c.4 7 2.6 14.3 4.3 20.1l17.8-5.7c-1.7-5.8-2.9-11-3.6-16.3zm97.2 1.7c-.8 5.7-2.4 11.2-4 16.2l17.5 6.6c2.3-6.7 4.1-14 5-20zm-86.7 29.4s-11.5 5.4-16.1 6.7c0 0 4.8 9.6 6.9 17.1 7.6-2.2 15.5-3.2 23.3-4.5-4.7-6.9-10.5-13.4-14.1-19.3zm75.3 1.7c-4.2 6.3-9.2 12-13.9 17.9 7.8 2.1 16 2.7 23.6 5.5 0 0 4.4-12.9 6.1-17.7-5.7-1.9-15.8-5.7-15.8-5.7zm-108.9 12.7c-6.6 4.4-11.1 8.1-16.1 13.4l13.5 12.9c4.6-4.5 7.8-7.5 12.6-10.5zm143.6 2.8l-10.8 15.2c4.6 3.1 8.7 6.9 12.3 11.1l13.9-12.5c-5.4-5.6-9.4-9.8-15.4-13.8zm-172.1 27.4c-3.5 5.7-6.3 11.8-8.7 18l17.4 6.9c2-5.4 4.5-10.7 7.5-15.6zm199.5 3.2l-16.2 9.2c2.8 5.1 5.4 10.4 7.6 15.8L364 203c-2.4-6.2-5.5-12.1-8.7-17.9zm-214.2 33.8c-1.6 6.2-3 12.7-3.8 19.2l18.4 2.8c.8-5.9 2.2-11.7 3.5-17.5zm229.1 3l-18.1 4.8c1.8 5.7 2.6 11.5 3.8 17.4l18.4-3.1c-1.1-6.4-2.3-12.8-4.1-19.1zm-235.1 35.5c-.5 6.8-.6 12.6-.6 19.3h18.7c.1-6.3.2-12.9.6-18zm241.6 2.9l-18.7 1.5c.5 5.8.8 12 .8 18l18.7-.1c-.1-7-.4-13.2-.8-19.4zm-223 34.6l-18.7 1c.4 6.4 1 12.7 1.7 19.1l18.6-2c-.8-6-1.2-12.1-1.6-18.1zm204.5 2.9c-.2 6-1 12-1.7 18l18.5 2.4c1-6.3 1.4-12.7 1.9-19.1zM139 329.6c.5 6.3 2 12.9 2.9 18.3h20.3v-18.7c-7.7-.2-15.4.1-23.2.4zm41.9-.4c-.1 6.4 0 12.3 0 18.7l19.2-.5c-.5-6.1-.9-12.1-1.2-18.2zm130 0c-.5 6.3-1 12.7-1.5 19l18.7 1.4-.2-20.4zm35.7 0v18.7h23.2c1.3-6.4 2.3-11.6 3.4-18-8.8-.9-17.7-.7-26.6-.7zm-145.3 36.9l-18.6 1.2 1.2 18.7 18.6-1.3zm106.7.7l-1.3 18.6 18.6 1.4 1.4-18.6zm-60.2 11.9v18.7h18.6v-18.7zm-44 24.7l-18.7 1.2 1.3 18.7L205 422zm101.5.7l-1.4 18.6 18.6 1.4 1.4-18.6zm-57.5 12v18.7h18.6v-18.7zm-41.6 24.6l-18.6 1.2 1.2 18.7 18.7-1.3zm96.3.6l-1.4 18.7 18.6 1.4 1.4-18.7zm-54.7 12.2v18.7h18.6v-18.7zM208.7 478l-18.7 1.2c.5 6.8.9 13.6 1.4 20.4h15.7zm91 .6l.8 21h16.4c.4-6.5 1-13.1 1.5-19.6zm-73.9 2.3v18.7h18.6v-18.7zm37.3 0v18.7h18.7v-18.7z"]
	},
	paralyzed: {
		source: "delapouite/frozen-body.svg",
		sha: "d2ac17903b88fd98d8247d3d70f395cee8841b0e",
		paths: ["M380.7 29.4l-244.9.66c-18.2.63-25.1 16.17-25 40.81l-3.2 195.53-25.05 3.6 12.02-30.1-16.72-6.6-12 30.1-20.11-25.5-14.14 11.2 20.03 25.4-32.02 4.6 2.56 17.8 32.16-4.6-12.06 30.2 16.72 6.6 12-30.1 20.1 25.5 14.11-11.2-20.08-25.5 22.18-3.2-2.7 168c1.7 23.9 6 33.4 18 34.7l253.6 3.6c21.8 2.7 28.8-12.5 29.5-35.1l3.8-385.47c.3-19.47 1.2-39.36-28.8-40.93zm-24.4 20.77c26.3 1.35 31.9 39.46 31.6 57.13-5.6 104.2-3.9 209.5-5 314.3-.6 20.4-19.5 44.3-38.7 44.7-61.8 1.3-125.4 2.8-189.9-.8-10.7-.6-30.7-11.6-30.4-33.2l5.4-344.72c-.1-22.23 23.6-34.1 39.5-33.68 67.6 1.77 131.8 1.54 187.5-3.73zm98.4 7.4l-17 5.89 5.4 15.5-16.1-3.1-3.4 17.69 16.1 3.09L429 109l13.6 11.9 10.7-12.4 5.4 15.5 17-5.9-5.4-15.5 16.1 3.1 3.4-17.74-16.1-3.1 10.7-12.4-13.6-11.79-10.7 12.39-5.4-15.49zm-254 10.81c-15.8.12-41.6 10.71-48.8 30.02-16.2 43.3 5.1 132.8 18.6 144.5 4 3.5-3.1-100.9 39.7-159.47 7.5-10.3 1.3-15.13-9.5-15.05zm55.5 84.32c-17.2 0-32.5 18.4-32.5 42.5 0 12.4 4.1 23.4 10.3 31l6.2 7.8-9.9 1.5c-9.4 1.5-15.8 6-21.1 13.1-5.3 7.1-9.2 16.9-11.6 28.4-4.7 20.9-4.8 46.6-4.8 69h25.9l6.3 98h59.7l7.2-98h27.3c-.1-22.1-1.2-47.5-6.3-68.3-2.8-11.3-6.7-21.2-12-28.4-5.1-7.1-11.4-11.6-19.9-13.2l-9.7-1.8 6.4-7.5c6.4-7.8 10.8-18.9 10.8-31.6 0-22.7-13.7-40.4-29.1-42.5h-3.2zm104.3 189.2c-1.8.9-24.5 78.7-35.2 96.4-6.9 11.4 26 3.8 34.7-6.3 11.4-13.5 6.4-82.3.6-90.1h-.1zm95.6 32.2l-17.8 3 2.5 15.2-13.5-9.1-10 15 19.1 12.9-12.8 7.8 9.4 15.4 13.4-8.2 3.8 22.7 17.8-3-2.5-15.2 13.5 9.1 10-15-19.1-12.9 12.8-7.8-9.4-15.4-13.4 8.2-3.8-22.7z"]
	},
	petrified: {
		source: "delapouite/stone-bust.svg",
		sha: "abb7d5050e50336427fc62c6bc5775dd54a83887",
		paths: ["M256 25c14.33 0 27.676 7.905 37.977 22.068C304.277 61.232 311 81.468 311 104c0 22.532-6.723 42.768-17.023 56.932C283.676 175.095 270.329 183 256 183c-14.33 0-27.676-7.905-37.977-22.068C207.723 146.768 201 126.532 201 104c0-22.532 6.722-42.768 17.023-56.932C228.324 32.905 241.671 25 256 25zm40 78h-80v18h31v23h18v-23h31zm4.777 77.732c22.269 3.505 48.815 9.312 84.93 17.334-18.385 31.94-30.507 71.784-36.947 105.024-30.784 3.249-71.261 9.48-92.76-11.819-23.106 21.245-68.115 17.842-92.838 11.424-6.459-33.161-18.556-72.814-36.869-104.629 36.115-8.022 62.661-13.829 84.93-17.334C223.35 193.18 238.89 201 256 201c17.11 0 32.65-7.82 44.777-20.268zM265 224h-18v48h18zm-8.992 91.117c25.254 11.781 65.5 11.202 89.556 7.113-1.059 7.611-1.768 14.623-2.12 20.77H168.556c-.358-6.232-1.08-13.351-2.164-21.084 29 2.217 65.796 6.81 89.615-6.799zM315 361v94h-18v-64h-82v64h-18v-94zm-36 48v46h-46v-46zm69.271 64l14 18H149.73l14-18z"]
	},
	poisoned: {
		source: "lorc/poison-bottle.svg",
		sha: "9bb903b1d30b91bb0a170f03bd09bfa5c0609795",
		paths: ["M181.78 33v51.53h149.407V33H181.78zm14.19 70.22c-.66 2.9-1.554 5.263-2.75 6.936-2.684 3.75-7.033 6.594-19.5 6.594-21.54 0-40.804 5.862-55.157 16.094-14.353 10.232-23.907 25.398-23.907 42.5V426.75c0 32.34 26.255 58.625 58.594 58.625h213.47c32.338 0 58.592-26.286 58.592-58.625V175.344c0-17.102-9.527-32.2-23.593-42.438-14.067-10.237-32.83-16.156-53.44-16.156-16.69 0-23.62-3.488-26.874-7.188-1.41-1.604-2.43-3.698-3.156-6.343h-19.125c1.073 6.658 3.37 13.137 8.25 18.686 8.11 9.223 21.523 13.53 40.906 13.53 16.978 0 32.056 5.008 42.44 12.564 10.38 7.556 15.905 17.1 15.905 27.344V426.75c0 22.355-17.55 39.938-39.906 39.938H153.25c-22.355 0-39.906-17.583-39.906-39.938V175.344c0-10.245 5.455-19.72 16.062-27.28 10.607-7.563 26.22-12.626 44.313-12.626 15.962 0 28.056-5.142 34.686-14.407 3.904-5.455 5.733-11.545 6.625-17.81h-19.06zm66.093 45.405c-30.545 0-50.062 12.865-63.282 32.313-12.295 18.09-18.387 42.315-19.186 66.062 25.033 12.795 39.555 27.632 43.844 44.97.734 2.967 1.173 5.942 1.312 8.905 9.01 5.134 23.22 8.44 37.813 8.438 12.935-.002 26.08-2.538 36.093-6.875.152-3.325.617-6.662 1.47-10 4.486-17.583 19.028-33.2 44.405-45.563-.838-22.46-6.793-46.595-19-64.938-13.2-19.84-32.745-33.312-63.467-33.312zM232.188 223.5c9.157 0 16.593 7.405 16.593 16.563 0 9.157-7.435 16.593-16.593 16.593-9.157 0-16.562-7.436-16.562-16.594 0-9.157 7.405-16.562 16.563-16.562zm55.437 0c9.158 0 16.594 7.405 16.594 16.563 0 9.157-7.438 16.593-16.595 16.593-9.158 0-16.563-7.436-16.563-16.594 0-9.157 7.405-16.562 16.563-16.562zm-28.844 33.594c6.275 13.248 11.25 26.503 13.72 39.75-9.148-3.022-18.29-3.426-27.438 0 3.34-13.25 7.352-26.504 13.72-39.75zm-37.03 63.47c-2.136 6.42-5.285 12.778-9.188 19.03 11.93 7.99 31.58 12.81 50.875 12.594 18.97-.214 36.878-5.57 46.22-12.407-3.55-5.764-6.412-11.8-8.344-18-11.947 4.416-25.424 6.375-38.75 6.376-14.447.002-28.77-2.222-40.813-7.594zm-70.656 17.06c-8.9 11.268-12.694 22.493-10.03 36.313 68.925 5.54 164.194 31.92 226.686 60.75 9.16-11.166 12.518-22.67 9.97-36.78-67.77-6.867-164.135-28.736-226.626-60.282zm216.594 0c-20.79 10.496-45.326 19.907-71.313 28.063 20.298 4.434 40.253 8.04 58.72 10.688 7.782-1.026 15.357-1.853 22.624-2.438 2.66-13.82-1.133-25.045-10.033-36.312zm-203.75 57.532c-7.904 1.084-15.56 2.01-22.875 2.75-2.55 14.11.81 25.615 9.968 36.78 21.375-9.86 46.575-19.447 73.25-27.998-20.87-4.912-41.385-8.868-60.343-11.532z"]
	},
	prone: {
		source: "sbed/falling.svg",
		sha: "072794505be82b64e972072370ee96b0c3222564",
		paths: ["M221.313 16a23.682 23.695 0 0 0-23.688 23.688v106.406a23.682 23.695 0 0 0 2.156 9.72 23.682 23.695 0 0 0 3.157 13.81l41.75 71.626-79 55.438 6.094-48.625a23.682 23.695 0 0 0-8.186-20.97l-66.28-81.937a23.682 23.695 0 0 0-33.314-3.5l-9.188 7.438a23.682 23.695 0 0 0-3.53 33.344l59.78 73.906-11.25 89.937a23.682 23.695 0 0 0 12.47 23.876l37.468 53.47a23.695 23.682 1.57 0 0 2.344 2.812 23.682 23.695 0 0 0 13.594 20.062L262 491.53a23.682 23.695 0 0 0 9.97 2.22 23.682 23.695 0 0 0 23.53-2.063l87.156-60.937a23.682 23.695 0 0 0 5.844-33l-6.78-9.688a23.682 23.695 0 0 0-32.97-5.875l-72.406 50.657-59.063-27.625 120.595-84.626a23.695 23.682 1.57 0 0 5.53-5.5 23.682 23.695 0 0 0 14.626-13.594l37.22-91.53 87.813-44.845a23.694 23.682 1.18 0 0 10.312-31.875L488 122.687a23.694 23.682 1.18 0 0-31.875-10.343l-94.688 48.375a23.694 23.682 1.18 0 0-9.843 9.436 23.682 23.695 0 0 0-8.344 10.47l-27.375 67.31-5.22-7.436a23.682 23.695 0 0 0-3-8.844l-50.81-87.094V39.688A23.682 23.695 0 0 0 233.154 16h-11.843zM77.75 376A59.994 60 0 0 0 16 436a59.994 60 0 1 0 120 0 59.994 60 0 0 0-58.25-60z"]
	},
	restrained: {
		source: "lorc/handcuffs.svg",
		sha: "162a96355babcb7d14db39e6391c9019b18b90d3",
		paths: ["M147.406 20.03c-1.046-.002-2.094.05-3.156.157-4.238.433-8.576 1.774-12.656 4.125-.008.005-.023-.004-.03 0l-29.783 17.22c-7.858 4.534-12.662 12.15-13.874 19.78-1.212 7.63.62 15.126 4.22 21.47.11.197.227.397.343.593l-11.72 40.22c-1.79 1.224-3.467 2.613-5 4.124-5.196 5.117-9.01 11.83-9.844 19.56-.835 7.732 1.923 16.39 8.406 22.876L98.626 194.5c6.633 6.63 15.296 9.602 23.188 9.03 4.63-.333 8.935-1.755 12.78-3.905l7.095 6.688c-2.305 2.97-4.1 6.49-5.157 10.437l-1.624 6.03 18.063 4.845 1.624-6.063c1.06-3.953 2.712-5.37 5.125-6.437 1.205-.533 2.67-.867 4.28-.938 1.61-.07 3.366.126 5.063.594 3.393.938 6.375 2.963 7.968 5.157 1.594 2.195 2.284 4.266 1.282 8l-1.625 6.032 18.063 4.843 1.625-6.032c2.35-8.762.32-17.56-4.22-23.81-4.537-6.253-11.093-10.28-18.124-12.22-3.514-.97-7.204-1.417-10.905-1.25-1.67.075-3.34.28-5 .625l-10.344-9.75c2.06-3.75 3.42-7.944 3.75-12.438.586-7.917-2.42-16.574-9.093-23.25l-24.343-24.312c-4.677-4.68-10.516-7.357-16.313-8.156l6.157-21.095c.177.072.353.15.532.22 7.25 2.806 16.336 2.394 24.28-2.19l29.813-17.186c6.104-3.528 10.526-8.694 12.968-14.345l21.095 5.938c-.88 3.745-1.122 7.688-.5 11.687 1.194 7.683 6.06 15.35 14 19.938l29.813 17.218c3.8 2.195 7.813 3.47 11.78 3.97L255 140.78c-2.735 1.553-5.224 3.477-7.438 5.657-5.195 5.12-8.977 11.833-9.812 19.563-.835 7.73 1.89 16.39 8.375 22.875l4.22 4.22 13.218-13.22-4.22-4.22c-2.893-2.893-3.314-5.032-3.03-7.655.283-2.623 1.867-5.78 4.375-8.25 2.507-2.47 5.77-4.06 8.468-4.344.337-.035.68-.052 1-.062 2.252-.07 4.17.544 6.563 2.937v.032l4.217 4.188 13.188-13.188-4.188-4.218c-4.76-4.763-10.75-7.442-16.656-8.188l-3.25-18.28c4.92-2.895 8.87-7.066 11.658-11.845 3.74-6.412 5.516-14.137 4.03-21.936-1.484-7.8-6.637-15.374-14.812-20.094l-29.78-17.188c-3.93-2.27-8.145-3.506-12.282-3.812-4.137-.306-8.206.305-11.813 1.688-4.304 1.65-8.01 4.21-11.093 7.343l-29.093-8.186c-.762-3.026-1.937-5.915-3.47-8.594-3.684-6.445-9.47-11.856-16.968-14.47-2.81-.98-5.862-1.488-9-1.5zm-.187 18.564c1.063.03 2.05.252 3.03.593 2.614.912 5.225 3.153 6.906 6.094 1.682 2.942 2.312 6.365 1.78 9.126-.528 2.756-1.805 5.11-5.717 7.375-.01.006-.024-.004-.032 0l-29.782 17.19c-3.545 2.044-5.726 1.89-8.187.936-.648-.25-1.318-.603-1.97-1.03l.094-.345-.906-.25c-1.53-1.183-2.977-2.804-4.063-4.718-1.737-3.06-2.425-6.634-2-9.312.425-2.678 1.4-4.598 4.75-6.53v-.032l29.78-17.188h.032c2.02-1.166 3.688-1.72 5.188-1.875.375-.038.74-.04 1.094-.03zM226.5 62.22c.31-.02.618-.024.938 0 1.276.09 2.637.53 4.312 1.5v.03l29.813 17.188c4.04 2.332 5.294 4.686 5.812 7.406.518 2.72-.138 6.105-1.844 9.03-1.705 2.927-4.343 5.174-7 6.095-2.654.92-5.316 1.02-9.25-1.25L219.47 85c-3.544-2.048-4.47-3.985-4.876-6.594-.406-2.608.28-6.09 2.062-9.125 1.783-3.034 4.532-5.435 7.063-6.405.948-.364 1.85-.598 2.78-.656zM98.344 136.624c2.246-.065 4.14.575 6.53 2.97l24.345 24.31c3.296 3.3 3.89 5.896 3.686 8.657-.204 2.762-1.688 5.865-4.094 8.25-2.405 2.386-5.54 3.892-8.343 4.094-2.805.203-5.415-.415-8.626-3.625L87.53 156.97c-2.89-2.895-3.313-5.065-3.03-7.69.283-2.622 1.867-5.778 4.375-8.25 2.508-2.47 5.773-4.06 8.47-4.343.336-.035.678-.053 1-.062zM320 149.875l-62.094 62.094 48.844 48.843 26.938-26.938.343.344c.976-1.104 1.977-2.196 3.033-3.25 27.69-27.693 72.59-27.693 100.28 0 27.205 27.203 27.684 71.022 1.438 98.81-.004.014-.025.02-.03.033-1.03 2.514-1.372 4.965-1.28 7.343.18 4.757 2.415 9.505 5.936 13.063 3.52 3.556 8.17 5.75 12.875 5.936 3.614.144 7.41-.73 11.47-3.625 37.58-42.338 36.114-107.29-4.438-147.842-29.2-29.2-71.177-37.894-108.062-26.563l-5.375 1.656-3.97-3.968L320 149.875zm-11.75 40.688l18.313 18.312-13.22 13.22-18.312-18.314 13.22-13.218zm-186.53 48l-17.876 66.78 36.78 9.844-.124.47c1.445.292 2.9.612 4.344 1 37.828 10.135 60.26 49.015 50.125 86.843-9.962 37.175-47.675 59.485-84.876 50.625-2.695.375-4.986 1.326-7 2.594-4.03 2.533-7.024 6.796-8.344 11.624-1.32 4.828-.908 9.988 1.28 14.156 1.686 3.206 4.35 6.085 8.907 8.156 55.445 11.366 110.96-22.407 125.813-77.78.003-.01-.003-.022 0-.032 10.673-39.878-2.783-80.572-31.03-106.844l-4.126-3.844 1.437-5.437 9.5-35.44-84.81-22.717zm159.655 23.28c-6.083 33.48 3.736 69.08 29.72 95.063 36.204 36.205 91.507 41.554 133.06 15.625-5.342-2.01-10.13-5.214-14.06-9.186-5.135-5.186-8.89-11.79-10.47-19.156-26.67 13.713-60.22 9.406-82.563-12.938-14.735-14.735-21.633-34.33-20.687-53.625l-3 3-6.625 6.625-6.594-6.625-18.78-18.78zm-131.656 4.094l18.06 4.844-6.686 25.033-18.063-4.844 6.69-25.033zm-59.47 17.938c-32.02 11.48-57.93 37.8-67.438 73.28-13.252 49.46 9.77 100.012 53 123.033-.936-5.626-.568-11.36.907-16.75 1.923-7.036 5.783-13.63 11.374-18.688C62.872 428.512 49.82 397.34 58 366.812c5.395-20.134 18.935-35.924 36.125-44.75L90 320.97l-9.03-2.44 2.405-9.03 6.875-25.625z"]
	},
	stunned: {
		source: "delapouite/knocked-out-stars.svg",
		sha: "a79bba43ad048b712d8d2eb74801a27bac18d074",
		paths: ["M116.2 175l5.6 22.8-15.6 17.6 23.4 1.6 11.9 20.3 9-21.8 22.8-5.1-17.9-15.1 2.1-23.4-19.9 12.4zm255.4-91.73l7.6 15.22-7.9 15.01 16.7-2.8 11.6 12.5 2.9-16.8 15.2-7.37-15.1-7.74-2.2-16.88-12 11.95zm-59.4 48.13l-6.9 18.8-18.9 5.1 15.7 12.1-.4 7.9a67.17 246.4 64.14 0 0-68.4 29.6 67.17 246.4 64.14 0 0-.3.1 67.17 246.4 64.14 0 0-148.86 94.5l-12.28-7.2L70 268.5l-17.92 15.9-23.3-5.5 9.75 22-12.61 20.4 23.9-2.5 7.05 8.3a67.17 246.4 64.14 0 0-15.94 45.6 67.17 246.4 64.14 0 0 82.27 12L119 396l-21.49 5.8 17.69 13.5-1.2 22.3 18.4-12.5 20.9 8-6.4-21.4 14.1-17.4-22.3-.7-7-10.7a67.17 246.4 64.14 0 0 72.3-20.4l6.9 18.6 14.6-22.9 27.2-.8-8.3-10.2a67.17 246.4 64.14 0 0 47.5-21.5 67.17 246.4 64.14 0 0 120.4-71.5l8.5 18-13.9 23.5 27.1-3.5 17.9 20.5 5.3-26.7 25-10.8-24-13.2-2.4-27.1-20 18.6-17.4-3.9a67.17 246.4 64.14 0 0 65.7-91.7 67.17 246.4 64.14 0 0-153.7 7l-.2-.9 12.4-15.4-19.8-.5zm-75.4 82.7a51.33 188.2 64.14 0 1 .7-.5 51.33 188.2 64.14 0 1 63.6-26.7v.2l.6-.4a51.33 188.2 64.14 0 1 23.3-7.9l10.9 4.2-2.1-6.7a51.33 188.2 64.14 0 1 95.4 1.5 51.33 188.2 64.14 0 1-58.4 76.2l-2-10.9 10-10.3-14.4-1.6-6.5-12.9-6.1 13.1-14.4 2.4 10.7 9.8-2.1 14.2 12.5-6.8 9.9 4.8a51.33 188.2 64.14 0 1-86.1 50.3 51.33 188.2 64.14 0 1-43.6 19.2l4.3-15-25.3 9.7-22.5-15.1 1.6 27-17 13.3a51.33 188.2 64.14 0 1-89.19-3.3A51.33 188.2 64.14 0 1 236.8 214.1z"]
	},
	unconscious: {
		source: "lorc/coma.svg",
		sha: "d2af3e7b46d26b8e24f76402a0f4b0e25ac384a2",
		paths: ["M264.438 17.094c-65.792 0-122.042 41.78-145.625 93.406-20.03 34.082-31.844 74.992-31.844 118 0 73.852 20.417 140.625 52.81 188.406 32.395 47.78 76.155 76.28 123.845 76.28 47.69.002 91.45-28.5 123.844-76.28 32.393-47.78 52.81-114.555 52.81-188.406 0-41.823-10.428-80.8-28.31-113.53-22.305-53.66-79.854-97.876-147.533-97.876zm0 18.687c72.458 0 132.256 60.305 138.25 117.564H267.063l-6.22-22.625-9-32.782-9 32.78-10.5 38.22-16.843-61.282-9.03-32.78-9 32.78L185 152.97h-58.813c6.22-57.147 65.95-117.19 138.25-117.19zm-57.97 109.657l16.845 61.25 9.03 32.782 9-32.782 10.5-38.25 1 3.593h149.812c-5.967 55.655-64.63 101.032-138.22 101.032-73.752 0-132.567-45.58-138.31-101.406h73.124l1.906-6.875 5.313-19.343zm-71.78 139.407c18.355 18.096 37.527 26.734 55.718 27.53 18.192.798 35.928-6.095 52.125-21.5l12.876 13.563c-19.213 18.273-42.28 27.657-65.844 26.625-23.562-1.03-47.1-12.333-68-32.937l13.126-13.28zm264.75 0l13.125 13.28c-20.898 20.605-44.438 31.907-68 32.938-23.563 1.032-46.63-8.352-65.844-26.625l12.874-13.562c16.198 15.404 33.965 22.297 52.156 21.5 18.19-.797 37.333-9.435 55.688-27.53zM266.53 419.594c26.456-.068 52.92 3.186 79.345 10.03l-4.688 18.095c-49.808-12.902-99.402-12.4-149.375.03l-4.53-18.125c26.343-6.552 52.795-9.964 79.25-10.03z"]
	},
	exhaustion: {
		source: "delapouite/tired-eye.svg",
		sha: "c89afa40ddfb839ee31ec1238f534f29578517c1",
		paths: ["M255.7 136.9c-87.5 0-147.7 38.5-207.05 106.3 67.05-19.8 134.05-31.6 200.55-32.7 2.4 0 4.8-.1 7.2-.1 62.2-.3 124 8.7 185.3 29.3-18.3-18.2-34.6-37.8-53.6-54.8-30.6-27-67.4-48-132.4-48zm34.1 93.1a37.23 37.23 0 0 1 3.1 15 37.23 37.23 0 0 1-1.7 10.9 18.61 18.61 0 0 0-16.9-10.9 18.61 18.61 0 0 0-18.6 18.7 18.61 18.61 0 0 0 10.9 16.9 37.23 37.23 0 0 1-10.9 1.6 37.23 37.23 0 0 1-37.3-37.2 37.23 37.23 0 0 1 3-14.6c-9.9.6-19.8 1.5-29.6 2.5-.8 4-1.2 8-1.2 12.1 0 36.1 29 65 65.1 65 36.1 0 65-28.9 65-65 0-4.3-.4-8.6-1.3-12.7-9.8-1.1-19.8-1.8-29.6-2.3zm49.2 4.7c.4 3.4.6 6.8.6 10.3 0 46.2-37.7 83.9-83.9 83.9s-83.8-37.7-83.8-83.9c0-3.3.2-6.5.6-9.7-42 5.8-84.03 15.5-126.42 28.3 65.52 32.2 137.42 72.7 209.62 72.7 61.2 0 121.5-14 204-70-40.1-15.5-80.3-25.9-120.7-31.6zm126.9 50.2c-15.2 10.1-29.9 18.9-44 26.6-64 74.6-160.7 104.3-267.4 108.7l.9 18.9c110.3-4.6 214-36.4 282.2-117.1-19.2 52.3-61.3 92.6-104.6 134.4l13.2 13.6c53.4-51.6 110-104.8 119.7-185.1z"]
	}
}, Zi = {
	abjuration: {
		source: "lorc/magic-shield.svg",
		sha: "b1e0ad7b47ab15c81ba7a540f9da35084d2134f2",
		paths: ["M57.78 23.135c-1.517 29.085-2.193 55.608-2.266 80.316 6.56-2.716 13.703-4.333 21.228-4.333 31.245 0 56.883 25.64 56.883 56.887 0 31.246-25.777 56.3-56.883 56.3-6.068 0-11.95-1.003-17.488-2.77C71.906 332.82 108.064 376.35 147.668 401.9c20.677 13.34 42.986 21.7 64.268 33.245 17.444 9.463 34.177 21.525 47.42 40.127 13.23-18.597 29.925-30.658 47.324-40.122 21.226-11.545 43.46-19.904 64.064-33.242 39.46-25.543 75.488-69.07 88.135-192.324-5.32 1.708-10.974 2.723-16.907 2.723-31.107 0-56.88-25.058-56.88-56.3 0-31.244 25.634-56.888 56.88-56.888 7.63 0 14.745 1.697 21.23 4.508-.07-24.757-.745-51.334-2.265-80.49-59.488 13-130.78 19.266-201.5 19.888h-.163c-70.718-.62-142.008-6.888-201.496-19.888zm304.124 39.32l-27.117 93.18-17.945-5.22 11.504-39.532-85.116 63.646-11.19-14.97 129.864-97.105zm-205.394 1.01l81.732 59.512-11 15.107-34.338-25.004 34.79 103.514-17.714 5.955-53.47-159.085zm140.486 99.652l129.383 97.95-98.25-.48.09-18.69 42.15.208-84.653-64.087 11.28-14.9zm-122.357 37.71l10.83 15.228-36.206 25.754 104.898-.17.03 18.69-163.577.262 84.024-59.766zm117.79 21l17.806 5.675-49.39 155.008-31.248-96.46 17.777-5.76 13.324 41.124 31.73-99.586z"]
	},
	conjuration: {
		source: "lorc/magic-portal.svg",
		sha: "976248763f32ad14023b16566d57d819f1081032",
		paths: ["M88.418 17.17l-66.12 475.242h18.866l66.12-475.242H88.42zm315.7 0l66.023 475.242h18.87L422.988 17.17h-18.87zm-56.26.24l-132.422.37c-59.343 41.506-78.325 97.982-61.596 168.03-22.324-31.34-32.747-63.248-33.59-98.234l-26.684 191.78c1.05-3.64 2.25-7.31 3.653-11.012l-3.843 12.385-4.934 35.454c.41 37.954 18.614 69.416 40.91 87.406-18.52-6.774-35.355-15.287-49.25-27.445l-9.207 66.152c43.032 20.635 88.614 24.346 120.56 17.78-33.542 18.813-71.344 29.428-125.382 16.886l-2.13 15.3h217.568c73.664-14.515 117.318-55.617 129.045-89.216 3.54 30.568-2.754 60.093-37.473 89.215h73.242l-41.553-299.11c-15.226-35.307-51.106-59.122-74.695-59.718 10.876-3.615 21.615-5.918 32.305-5.78 11.61.15 23.16 3.2 34.76 10.56l-4.207-30.278c-21.365-18.958-46.472-31.023-68.92-35.954 6.54-.477 13.043-.73 19.513-.685 15.23.104 30.273 1.868 45.18 6.21l-4.224-30.398C331.8 45.105 287.813 60.384 263.44 79.407c13.68-23.55 44.533-47.68 84.417-61.998zm-81.323 33.065c-68.785 37.085-71.87 82.26-36.1 122.146-7.626-69.52 80.94-110.016 118.96-59.032-40.867-20.17-77.79 7.84-76.21 47.723 23.234-23.997 98.678-13.267 79.795 36.19-11.3-33.297-56.74-30.094-63.648-13.77-14.75 34.866 64.34 14.582 98.117 66.284-18.85-10.875-47.74.482-39.22 14.59 32.28 53.45 84.53 113.185 13.3 147.025 23.57-38.677 10.786-65.734-21.85-81.43 25.644 66.744-5.1 163.717-103.81 133.19 62.83-11.442 78.355-62.576 57.263-83.425-23.617 60.37-122.14 97.174-181.444 38.453 58.693 22.535 99.285 7.31 120.644-26.39-35.89 21.435-95.375 6.933-113.994-42.977 28.694 29.187 67.102 37.963 91.195 20.356 13.217-9.658 8.303-25.06-8.55-29.402-24.53-6.32-61.988-12.852-76.563-36.588 21.722 6.003 43.444 10.698 65.166-3.375-33.985-22.07-81.546-50.75-50.348-100.278 1.008 35.15 17.23 56.557 53.197 48.254 9.285-2.142 16.8-15.472 8.55-23.373-61.138-58.54-47.58-160.406 65.548-174.168z"]
	},
	divination: {
		source: "lorc/crystal-ball.svg",
		sha: "7c0c8482ab0620171a53fdb3273f081ba37732a3",
		paths: ["M254.563 20.75c-42.96 0-85.918 16.387-118.688 49.156-65.54 65.54-65.852 172.15-.313 237.688 65.54 65.54 172.15 65.226 237.688-.313 65.54-65.538 65.54-171.835 0-237.374-32.77-32.77-75.728-49.156-118.688-49.156zm-.157 18.47c25.68.053 51.363 6.724 74.313 19.968-13.573-3.984-26.266-2.455-34.22 5.5-14.437 14.437-7.796 44.485 14.813 67.093 22.608 22.61 52.625 29.22 67.062 14.782 8.523-8.522 9.706-22.468 4.594-37.125 36.352 57.684 29.586 134.6-20.69 184.875-29.158 29.16-67.353 43.773-105.56 43.813 9.436-2.3 17.762-6.732 24.436-13.406 28.885-28.886 15.64-88.954-29.594-134.19-45.234-45.233-105.302-58.51-134.187-29.624-4.052 4.052-7.266 8.723-9.688 13.875 3.092-33.537 17.473-66.222 43.157-91.905 29.198-29.2 67.384-43.737 105.562-43.656zM386.97 319.28c-.205.206-.39.422-.595.626-72.78 72.78-191.252 73.155-264.03.375-.278-.275-.54-.565-.814-.842-11.987 9.483-18.81 20.384-18.81 32 0 36.523 67.315 66.125 151.343 66.125 84.027 0 152.093-29.6 152.093-66.125 0-11.68-6.97-22.637-19.187-32.157zm39.717 54.564c-22.225 32.29-91.192 55.906-172.625 55.906-81.172 0-149.954-23.46-172.406-55.594-12.638 11.3-19.72 24.052-19.72 37.563.002 46.928 85.546 85.03 192.064 85.03 106.518 0 192.97-38.1 192.97-85.03 0-13.637-7.313-26.498-20.283-37.876z"]
	},
	enchantment: {
		source: "lorc/charm.svg",
		sha: "3990a0b0d25da4a6d54b5473954ae4466c0a4b9f",
		paths: ["M146.47 21.594c-19.843.39-40.255 13.992-46.94 38.937-36.28-36.277-90.65-8.066-79 41.595 11.826 50.403 99.55 64.537 114.25 90 0-32.133 66.5-82.522 54.19-135.125-5.728-24.468-23.862-35.773-42.5-35.406zM237 154.47c-35.243.73-68.834 22.932-79.688 69.31C133.202 326.807 263.438 425.5 263.438 488.44c28.8-49.877 200.592-77.563 223.75-176.282 22.82-97.274-83.624-152.5-154.687-81.437-13.49-50.343-55.558-77.08-95.5-76.25z"]
	},
	evocation: {
		source: "lorc/fireball.svg",
		sha: "6f99a664a5182e402b8cbff3819a4044ce4b5ccc",
		paths: ["M108.28 18.78c-1.2 6.05 1.1 13.32 9.095 19.876 15.883 13.01 36.716-3.12 27.875-19.875h-36.97zm174.564 0c13.572 15.575 25.36 48.026 21.687 77.22-3.915 31.118-22.083 59.048-73.624 67.094v.094c-1.964.284-3.904.743-5.812 1.343 4.17.89 8.657 2.86 13.344 6.22 24.482 17.577 3.918 55.804-26.125 36.47-8.196-5.266-12.213-12.31-13.032-19.19-4.615 11.776-2.376 25.68 12.47 37.126 42.122 32.48 76.872-19.863 48.844-50.437 35.076-12.994 54.042-38.53 60.594-65.97 17.85 2.145 40.616 8.678 58.156 22.22 19.867 15.337 34.025 38.73 29.844 79.25l-.032.405v.406c-.43 27.1 3.257 52.267 13.906 77.314-.175-.088-.355-.164-.53-.25 10.834 28.695-4.215 77.915-32.094 76.375-1.608-.09-3.144-.24-4.625-.47 10.87-3.895 19.736-14.11 20.187-31.47.57-21.935-30.486-31.816-48.688-21.28 1.853-10.077 5.738-19.852 11.125-27.53 2.282-2.24 4.347-4.612 6.188-7.095.204.627.43 1.27.72 1.906 9.98 22.058 34.89 7.416 25.186-11.405-4.35-8.457-11.074-10.648-16.686-9.03 3.504-11.767 3.415-24.225.406-35.72-3.952-15.098-13.013-28.82-26.625-37.03-7.976-4.812-17.48-7.51-27.844-7.44-.69.006-1.394.034-2.092.064-5.57.233-11.385 1.277-17.313 3.186-5.246.927-10.17 3.588-14.03 8.438-23.005 28.896 14.76 74.018 41.967 39.687 8.61-10.862 8.926-21.705 4.813-30.374 1.69.692 3.303 1.508 4.844 2.438 8.787 5.3 15.35 14.822 18.217 25.78 2.87 10.96 1.946 23.044-3.312 33.126-4.384 8.406-11.626 15.654-23.28 20.28-1.272.41-2.53.853-3.783 1.314 18.878 44.79-9.97 58.624-46.03 37.156-6.794 10.808-11.198 22.857-13.25 35.47 9.883-4.887 23.666-6.502 41.687-2.595 28.884 6.263 33.747 41 18.75 61.906.643-2.984 1.033-6.202 1.124-9.686.48-18.44-18.605-29.432-37-29.156-17.28.258-33.966 10.457-33.28 33.75.14 4.844 1.124 9.19 2.748 13.03-4.827-1.217-9.4-2.263-13.593-3.312-20.567-5.145-33.424-9.23-50.25-42.22-11.65-22.837-13.746-44.61-9.657-62.717.35-1.55.75-3.07 1.187-4.564.887-2.386 2.22-4.867 4.063-7.437 14.096-19.637 44.76-3.16 29.25 20.936-1.586 2.468-3.375 4.467-5.282 6.03 10.913-.16 22-6.1 29.69-20.56 13.784-25.93-8.35-51.58-31.5-51.688-1.84-.01-3.696.173-5.532.5-3.696-10.15-11.607-14.724-19.125-14.657-11.395.103-21.84 10.833-15.063 28.814 1.5 3.97 3.765 6.996 6.438 9.187-15.838 24.13-20.18 58.28-6.22 93.376-28.655 4.51-48 1-62.25-6.375-16.074-8.32-26.524-22.114-35.718-38.124-9.194-16.01-16.705-33.956-27.813-48.97-9.438-12.754-22.502-23.363-40.28-26.686v19c10.905 2.694 18.18 9.218 25.28 18.813 9.153 12.37 16.656 29.85 26.594 47.156 9.94 17.305 22.74 34.724 43.376 45.405 19.365 10.023 44.896 13.558 79.28 7.28 17.85 31.407 38.335 40.456 59 45.626 20.14 5.04 40.485 7.83 68.376 28.97 1.97 1.66 3.995 3.258 6.032 4.78.594.49 1.18.965 1.78 1.47l.095-.094c44.505 32.063 102.997 31.564 138.467-3.906 38.87-38.87 35.765-105.384-6.187-150.844-26.624-35.576-33.77-66.875-33.156-105.562h-.03c4.428-45.38-13.045-76.668-37.033-95.188-21.172-16.346-46.585-23.457-67-25.875 1.496-26.37-5.78-52.345-17.717-71.5h-23.22zM88.438 52.688c-3.178 0-6.483.374-9.907 1.188-5.71 1.356-10.715 4.073-15 7.75-.027.024-.064.038-.093.063-2.25 1.463-4.222 3.494-5.75 6.093-.033.058-.092.1-.124.157-2.415 4.2-3.617 9.88-2.907 17.063 2.628 26.407 40.834 27.546 39.313-3.875-.388-8.14-3.673-14.105-8.19-17.813 15.426 4.92 26.523 22.082 16.72 48.063-10.34 27.408-41.76 29.372-55.47 12.313 5.018 20.444 20.162 35.828 46.44 29.656 14.73-3.46 24.825-11.138 31-20.78.233 17.556-5.215 34.5-14.782 47.967-18.347 25.828-50.26 39.48-90.782 19.126v20.375c40.907 16.38 78.436 3.814 100.875-22.155 19.068 10 28.71 30.633 27.782 48.344-.462 8.83-3.42 16.56-8.75 22.25 1.273-11.394-3.145-22.947-14.906-28.064-35.92-15.636-71.766 35.453-29.125 53.906 2.805 1.213 5.5 2.042 8.095 2.563v.03c.085.01.165.024.25.033 3.398.657 6.63.743 9.625.375 14.957-.285 27.384-4.945 36.375-12.844 10.904-9.582 16.36-23.27 17.094-37.283 1.275-24.38-11.26-50.987-35.69-64.78 6.762-12.177 10.956-25.986 12.157-40.313 5.06 2.946 10.495 4.818 15.97 5.656 12.77 1.955 25.603-1.35 36.312-7.844 10.708-6.493 19.516-16.308 23.75-28.437 3.2-9.173 3.47-19.695-.032-30.064-3.167-14.78-14.114-27.622-29.438-27.625-2.21 0-4.495.248-6.875.814-30.3 7.19-32.07 68.89 1.625 70.062-7.1 3.967-15.24 5.71-22.53 4.594-7.578-1.16-14.436-4.948-20.095-13.906-2.58-13.888-8.185-27.66-17.25-40.344-7.554-12.997-20.047-22.31-35.688-22.313zm157.156 57.75c-4.71.03-9.694 2.802-13.156 9.532-9.705 18.82 15.205 33.46 25.187 11.405 5.02-11.105-3.04-20.995-12.03-20.938zm48.437 145.5c-19.927.602-18.62 25.754-.717 27.532 24.093 2.383 23.874-26.494 2.718-27.5-.686-.035-1.356-.052-2-.032z"]
	},
	illusion: {
		source: "lorc/mirror-mirror.svg",
		sha: "43f7baa3378231d9bf02528e74d3a464848d5b49",
		paths: ["M257.688 20.375c-38.528 0-74.835 12.49-107.282 34.813h-54.25V460.5H150.063c32.555 22.454 69.036 35.063 107.625 35.063 38.588 0 75.044-12.61 107.593-35.063h53.908V55.188h-54.219c-32.447-22.323-68.754-34.812-107.283-34.812zM123.155 84.28H392.28V432.157H123.157V84.28zm18.688 18.69v108.718l126.844-108.72H141.844zm200.437 0L141.845 274.78v56.626l231.75-198.687v-29.75H342.28zm31.314 140.093L174.53 413.469h46.532l152.532-128.376v-42.03zm0 66.468l-123.5 103.94h123.5V309.53z"]
	},
	necromancy: {
		source: "lorc/skull-crossed-bones.svg",
		sha: "a87880e8b7e51dad1a9add1d3531d4e737d1db84",
		paths: ["M425.344 22.22c-9.027.085-18.7 5.826-24.344 19.405-11.143 26.803-31.93 59.156-58.563 93.47 10.57 8.694 19.85 18.92 27.5 30.31 35.1-26.57 68.882-46.81 98.125-56.75 44.6-15.16 12.02-69.72-35.343-35.343 26.91-27.842 11.107-51.27-7.376-51.093zm-341.22.03c-18.5.378-37.604 23.962-16.343 49.875C31.523 38.635-.802 85.48 37.095 102.813c28.085 12.844 62.54 35.66 99.062 64.343 8.125-12.5 18.207-23.61 29.78-32.937-26.782-35.743-48.44-69.835-61.78-98.47-4.515-9.69-12.22-13.66-20.03-13.5zm169.5 99.688c-67.104 0-121.31 54.21-121.31 121.312 0 44.676 24.04 83.613 59.905 104.656v56.406h18.718v-47.468c5.203 1.95 10.576 3.552 16.093 4.78v42.688h18.69v-40.03c2.614.167 5.247.25 7.905.25 2.637 0 5.25-.086 7.844-.25v40.03h18.686v-42.687c5.52-1.226 10.89-2.834 16.094-4.78v47.467h18.688V347.97c35.92-21.03 60-60.003 60-104.72 0-67.105-54.208-121.313-121.313-121.313zm-66.874 88.218c19.88 0 36 16.12 36 36s-16.12 36-36 36-36-16.12-36-36 16.12-36 36-36zm133.563 0c19.878 0 36 16.12 36 36s-16.122 36-36 36c-19.88 0-36-16.12-36-36s16.12-36 36-36zm-66.72 52.344l29.938 48.188h-59.874l29.938-48.188zm-107.28 70.563c-40.263 32.472-78.546 58.41-109.22 72.437-37.896 17.334-5.57 64.146 30.688 30.656-30.237 36.854 21.167 69.05 36.376 36.406 15.072-32.352 40.727-71.7 72.438-112.5-11.352-7.506-21.564-16.603-30.28-27zm213.156 1.718c-8.155 9.415-17.542 17.72-27.908 24.69 31.846 39.39 56.82 76.862 69.438 107.217 17.203 41.383 71.774 9.722 31.72-31.718 47.363 34.376 79.94-20.185 35.342-35.345-32.146-10.926-69.758-34.3-108.593-64.844z"]
	},
	transmutation: {
		source: "delapouite/frog-prince.svg",
		sha: "d5a9e5622ef7f16c9a4bfb9cd08b48d42b00e4dc",
		paths: ["M176 22v86c80 32 80 32 160 0V22l-48 48-32-48-32 48zm159.543 108.31c-4.742.195-9.564 1.488-14.205 4.167-38.934 22.48-89.77 21.953-127.79.002-6.09-3.516-12.284-4.611-18.144-3.893a46.38 46.38 0 0 1 9.438 28.09c0 23.15-17.037 42.83-39.176 45.096-12.775 14.92-21.554 31.806-24.387 49.982 44.73-23.79 90.948-35.572 137.065-35.508 46.15.064 92.197 11.986 136.56 35.62-2.69-18.15-11.217-35.044-23.795-49.92-.585.025-1.17.048-1.76.048-24.18 0-43.447-20.7-43.447-45.318 0-10.64 3.601-20.542 9.641-28.363zm-194.148 3.215l-.002.002c-12.67 0-23.278 10.85-23.278 25.15 0 14.298 10.608 25.147 23.278 25.147 12.67 0 23.277-10.85 23.277-25.148s-10.607-25.15-23.276-25.15zm227.953 0v.002c-12.67 0-23.276 10.85-23.276 25.15 0 14.298 10.607 25.147 23.276 25.147 12.67 0 23.277-10.85 23.277-25.148s-10.608-25.15-23.277-25.15zm68.396 93.375c-9.361-.13-18.96 1.646-28.676 4.237 6.926 19.457 8.569 40.725 2.694 62.656-4.26 15.896.934 37.475 11.7 54.758l4.69 7.53-7.02 5.43c-19.764 15.28-36.439 25.107-46.103 35.264-9.664 10.158-13.888 19.59-10.916 40.875.484 12.745 6.068 17.054 13.668 24.97 19.876-14.55 36.01-23.888 68.344-4.095-6.738-18.804 15.937-29.76 46.719-29.779-36.91-15.88-64.98-25.62-86.438-30.377 67.492-72.188 97.182-127.96 66-159.187-10.985-8.794-22.626-12.114-34.662-12.282zm-364.074.118c-12.65.034-24.768 3.161-34.076 12.166-31.182 31.227-1.492 87 66 159.187-21.456 4.756-49.528 14.497-86.438 30.375 30.782.02 53.457 10.978 46.719 29.781 32.332-19.792 48.469-10.455 68.344 4.094 6.233-8.55 16.31-14.826 17.724-24.969 2.972-21.283-1.25-30.717-10.914-40.875-9.664-10.157-26.34-19.982-46.105-35.263l-7.02-5.428 4.692-7.53c10.73-17.227 15.857-39.232 11.699-54.76-5.782-21.571-4.184-42.44 2.537-61.56-10.425-2.871-22-5.249-33.162-5.218zm184.67 9.539c-46.096-.065-92.3 12.827-137.572 38.845a87.269 87.269 0 0 0 2.494 13.31v.003c5.453 20.354.592 42.93-9.485 62.297 15.89 11.634 30.344 20.524 41.479 32.228 10.36 10.89 16.795 25.133 16.955 43.713-1.096 16.308-9.158 39.273-22.348 59.244 24.59-14.237 42.135-15.333 45.291 3.492 14.097-17.783 25.698-20.386 38.985-8.035-3.745-31.452-11.117-52.887-17.258-65.097-14.896-36.567-42.816-61.484-73.742-83.424l11.359-16.014c38.788 27.517 76.799 62.664 89.125 119.567 9.628.705 19.25.65 28.85-.16 12.362-56.81 50.333-91.919 89.084-119.409l11.361 16.016c-31.19 22.127-59.334 47.28-74.13 84.363-6.046 12.357-13.14 33.493-16.794 64.158 13.29-12.35 24.891-9.747 38.988 8.036 3.153-18.825 20.697-17.73 45.288-3.493-13.51-20.455-21.645-44.058-22.42-60.424.415-18.01 6.809-31.872 16.949-42.533 11.135-11.705 25.586-20.595 41.474-32.23-10.064-19.29-14.99-41.737-9.48-62.303a88.607 88.607 0 0 0 2.51-13.266c-44.85-25.79-90.85-38.818-136.961-38.884z"]
	},
	class: {
		source: "caro-asercion/warlord-helmet.svg",
		sha: "2b1d9cb6a2be2267be0218b011aa2a65dd4174fc",
		paths: ["M267.9 330.5h-23.8L232 289.6l-63.8-19.8 1 39.4 41.9 47.3 16.1-14.3L239.4 484 130.2 361.8l19.4-58.2-10.4-125.2 23.1-9.8c18.4 71.3 73.1 96.4 73.1 96.4l20.6-28.9 20.6 28.9s54.7-25.1 73.1-96.4l23.1 9.8-10.4 125.2 19.4 58.2L272.6 484l12.2-141.8 16.1 14.3 41.9-47.3 1-39.4-63.8 19.8zm125.8 64.8L318.9 472l56.8-28 6.1 24 51.6-36zm-275.4 0 74.8 76.7-56.8-28-6.1 24-51.6-36zm266.5-117.7L486 219.3C506 31 432.4 18.7 360.5 58.7c0 0 114.1-27.7 66.1 109.4l-35.8 14.7zm-257.6 0L25.96 219.3C6 31 79.61 18.7 151.5 58.7c0 0-114.14-27.7-66.12 109.4l35.82 14.7zM256 125.9l67.5 41.8s-3.2 35-42.4 64.7L256 180.7l-25.1 51.7c-39.2-29.7-42.4-64.7-42.4-64.7z"]
	},
	subclass: {
		source: "kier-heyl/elf-helmet.svg",
		sha: "4c46ba7d678e307095a90f00057d41a45e2dc33f",
		paths: ["M107.3 26c-4.146 0-8.6 22.976-13.214 42.934l32.187 100.97-39.052-69.726c-2.932 14.342-5.414 28.62-7.002 42.771l43.176 58.246-44.838-36.824c-.435 11.08-.15 22.056 1.078 32.897l45.515 36.597-40.89-13.285c2.558 9.025 5.94 18.077 9.812 27.049l40.819 26.943-30.065-4.312c13.83 26.954 29.823 52.218 38.697 72.506 2.565 5.13 8.023 16.754 10.926 28.168 3.89 15.695-4.529 35.939-21.271 38.322 12.285-14.291 13.245-23.507 11.02-32.535-13.242-.192-19.112 15.916-19.112 15.916s-12.527 23.473 15.717 59.369c28.244 35.895 67.176 33.974 67.176 33.974s-2.243-55.044-1.036-79.96c1.22-25.165 8.354-69.758 8.354-69.758s-19.998.093-42.443-15.8c-28.167-19.942-17.51-32.621-24.663-51.077-14.417-37.201-4.68-95.143-4.68-95.143s-10.858-42.59-17.85-72.822C119.864 76.366 110.398 26 107.3 26zm297.4 0c-3.099 0-12.565 50.366-18.36 75.42-6.993 30.232-17.852 72.822-17.852 72.822s9.738 57.942-4.68 95.143c-7.152 18.456 3.505 31.135-24.662 51.078-22.445 15.892-42.443 15.8-42.443 15.8s7.134 44.592 8.354 69.757c1.207 24.916-1.036 79.962-1.036 79.962s38.932 1.92 67.176-33.976 15.717-59.37 15.717-59.37-5.87-16.107-19.111-15.915c-2.226 9.028-1.266 18.246 11.02 32.537-16.743-2.383-25.162-22.629-21.272-38.324 2.903-11.414 8.361-23.037 10.926-28.168 8.874-20.288 24.868-45.552 38.699-72.506l-30.067 4.312 40.819-26.943c3.872-8.972 7.254-18.024 9.812-27.049l-40.89 13.285 45.515-36.597c1.228-10.84 1.513-21.817 1.078-32.897l-44.838 36.824 43.176-58.246c-1.588-14.15-4.07-28.429-7.002-42.771l-39.052 69.726 32.187-100.968C413.3 48.978 408.846 26 404.7 26zm-148.702.463c-19.388 0-64.1 45.402-88.344 75.728-7.017 8.779-15.795 29.823-15.795 29.823l9.194 37.289s-1.154 8.452-2.604 30.49c-1.091 16.591-1.054 32.803-1.054 32.803l52.677-16.893c4.003-22.545 11.506-52.087 20.246-77.21 7.007-20.141 25.68-58.575 25.68-58.575s19.2 36.655 26.072 56.107c9.115 25.801 15.807 57.482 19.856 79.678l52.678 16.893s.036-16.212-1.055-32.803c-1.45-22.038-2.604-30.49-2.604-30.49l9.194-37.29s-6.09-19.371-12.035-27.349c-24.096-32.334-72.718-78.201-92.106-78.201zm.002 77.09s-10.719 28.18-15.37 50.697c-4.299 20.818-11.898 66.635-11.898 66.635s11.983 11.928 5.682 18.256c-6.301 6.328-17.043-5.705-17.043-5.705l-56.435 17.128 3.337 13.217 53.098 19.854s10.656-12.118 17.043-5.703c6.388 6.414-5.682 23.959-5.682 23.959s3.879 16.06 5.995 24.045c3.45 13.022 10.927 38.908 10.927 38.908l10.344 2.867 10.346-2.867s6.8-24.203 10.047-36.346c2.366-8.85 6.875-26.607 6.875-26.607s-12.07-17.545-5.682-23.96c6.388-6.414 17.043 5.704 17.043 5.704l53.098-19.854 3.337-13.217-56.435-17.128s-10.742 12.033-17.043 5.705c-6.301-6.328 5.682-18.256 5.682-18.256s-7.547-42.316-11.897-65.81C267.12 132.121 256 103.552 256 103.552zm0 136.369c5.02 0 9.088 8.172 9.088 18.254 0 10.081-4.068 18.256-9.088 18.256s-9.09-8.175-9.09-18.256c0-10.082 4.07-18.254 9.09-18.254z"]
	},
	species: {
		source: "delapouite/dwarf-face.svg",
		sha: "ebc0adcbf950ada5c11179479241b3bf089afcfd",
		paths: ["M127.4 14.4c-74.28 104.4-5.3 124.5 37.5 148.1 7.4-16.1 15.9-30.7 27.3-44.4-52-22.1-61.4-70.2-64.8-103.7zm257.2 0c-3.4 33.5-12.8 81.6-64.8 103.7 11.4 13.7 19.9 28.3 27.3 44.4 42.9-23.6 111.7-43.7 37.5-148.1zM256 89.5c-45.3 27.6-62.3 54.4-78.4 94.8 47.9 11.7 108.8 11.7 156.8 0-16.1-40.4-33.1-67.2-78.4-94.8zM148.8 196.1c-5.3 10.3-24.6 74.7-24.8 91.8 4.7-4.9 9.5-9.9 14.2-14.9l6.6 5.8c1.1-25.6 12.6-52.8 25.1-77.5-6.5-1.6-14.5-3.3-21.1-5.2zm214.4 0c-6.2 1.7-15.3 3.9-21.1 5.2 12.4 24.7 24 51.9 25 77.5l6.7-5.8 14.2 14.9c10.5-12.4-19.5-81.5-24.8-91.8zm-173.6 8.8l-7.9 23.8c22.8 6.5 43.6 12.6 69 20l-6.5 17c-5.6-1.6-11.4-3.2-17.1-4.9-2.9 5.8-9.5 9.6-16.7 9.6-10.2 0-18.3-7.2-18.3-16 0-1.3.1-2.5.4-3.7l-16.6-4.7-13.9 41.7 36.1 34.3 14.6-27h86.5l14.7 27 36.1-34.3-13.9-41.7c-5.4 1.5-10.8 3-16.1 4.6.4 1.2.5 2.5.5 3.8 0 8.8-8.1 16-18.4 16-7.3 0-13.9-3.9-16.8-9.7-5.9 1.7-11.7 3.3-17.5 5l-6.6-17c23.2-6.8 44.4-12.9 69.1-20l-8-23.8c-47.7 11.1-84.9 11.1-132.7 0zm-43.2 94.8l-70.42 73.7h47.42l-18.4 48h57.5L147.8 447l37.5-10.9 70.7 61.5 70.7-61.5 37.4 10.9-14.7-25.6h57.5l-18.3-48H436l-70.5-73.7-57.4 49.9-21.9-38.2h-60.7l-21.9 38.2zm91.2 25.7h36.8v18h-36.8z"]
	},
	background: {
		source: "delapouite/trail.svg",
		sha: "616af7c9d1d12234ba6c29db3af8a49b6d83d99f",
		paths: ["M149.9 27.2L34.25 56.74v76.76L157.8 93.85l46.7-44.67-54.6-21.98zm132.8 57c-7.4.18-10.1 1.88.9 7.13C346.9 121.6 441.7 206.8 391.3 216.9 232.2 249 130.4 292.3 48.51 390.8 25.42 418.6 18 494.8 18 494.8h432.6s-139-21.1-147.8-75.7c-14.9-92.2 194.5-102.7 196.5-199.9.9-43.2-88.3-124.99-184.4-132.52-5.6-.44-22.7-2.71-32.2-2.48zm-163.5 40.9l-32.69 10.5v122.2l35.99-10-3.3-122.7z"]
	},
	coin: {
		source: "lorc/crown-coin.svg",
		sha: "ed4695bd9d675cfe9d0fa33d3d00dff0c8aacad8",
		paths: ["M256 68.8c-65.9 0-125.2 18.6-167.65 47.9-42.5 29.3-67.7 68.9-67.7 111.9s25.2 82.5 67.7 111.9C130.7 369.8 190.1 388.4 256 388.4c65.8 0 125.3-18.6 167.8-47.9 42.3-29.4 67.6-68.9 67.6-111.9s-25.3-82.6-67.6-111.9C381.3 87.39 321.9 68.8 256 68.8zm3 21.2l-.2 18.7c-6-.1-12 .2-18 .5l-1.2-18.7c6.5-.35 12.9-.5 19.4-.5zm19 .6c6.4.37 12.9.93 19.3 1.79L295 110.9c-5.9-1-11.3-1.1-17.9-1.7zm-57.6 1.6l2.3 18.6c-6 .6-12 1.7-18 2.7l-3.3-18.4c6.6-1.21 13.5-2.13 19-2.9zm96.1 3.19c6.3 1.28 12.6 2.57 18.8 4.41l-4.8 18c-5.8-1.5-11.8-2.8-17.7-3.9zM187 117.3c-5.9 1.6-12 3.4-17.3 5.1l-6.3-17.7c6-1.9 13.3-4.2 19.3-5.83 1.6 6.03 2.9 12.53 4.3 18.43zm166.7-11.9c6.1 2.1 12.3 4.3 18.2 6.9l-7.4 17.2c-5.5-2.5-11.2-4.4-16.8-6.5zm-208 6.1l7.3 17.1c-6.1 2.8-10.8 4.8-16.2 7.7l-8.7-16.6c6.4-3.5 11.2-5.5 17.6-8.2zm243.6 9.2l.1.1c5.9 3.3 12 6.7 16.8 10l-10.3 15.6c-4.9-3.3-10-6.3-15.2-9.1l-.1-.1c3.1-5.4 5.8-11 8.7-16.5zm-278 8.8c3.3 5.3 6.6 10.5 10.1 15.7-5 3.2-9.7 6.7-14.3 10.4l-11.75-14.5c6.55-7 12.85-10.3 15.95-11.6zM422 142.6c5 4.4 10.1 8.6 14.5 13.7l-13.8 12.6c-4.3-4.3-8.6-8.7-12.7-12zM94.25 167.5c-4.09 4.4-8.02 9.2-11 13.4L68.05 170c4.8-6.1 8.08-10.7 12.9-15.5 3.62 3.9 9.01 8.9 13.3 13zm172.25-8.7c13.4 23.7 25.1 48.6 37.3 73l-37.3-44.1-27.4 32.3-15.7-10.2c14.4-17 28.7-34 43.1-51zm-141.7 11.8c33.8 17 66 40.5 98 61.1l-68.3-28.4 26.4 85.4 85.6 6.3 85.9-6.3-9.4 19.4-76.5 5.6-99.6-7.3zm284.2.1c-17.8 38.5-36.6 76.7-55.1 114.9l25.5-82.4-57.2 23.6-8.5-16.8zm39.9 1.3c3.7 5.7 7.1 12 9.9 17.6l-17 7.8c-2.3-5.3-5.4-10.1-8.3-15zM57.75 187.7l17 7.8c-2.49 5.1-4.18 10.5-5.6 16l-17.97-4.8c1.75-7.9 3.56-12.8 6.57-19zm407.35 21.6c1.1 7.2 2.1 14 2.1 20.7l-18.7-.3c-.4-5.7-.6-11.6-1.7-16.4 6.1-1.3 12.2-2.7 18.3-4zM67.05 227.9c.1 5.8.69 11.5 1.6 16.4l-18.3 3.9c-.89-7-1.66-14.3-1.7-20.7 4.5.1 12.75.3 18.4.4zm379.55 18.5l18.2 3.9c-1.5 6.9-4.1 14.1-6.6 19.6l-17-7.8c2.3-5.5 4.1-10.9 5.4-15.7zM73.55 260.5c2.48 5.2 5.2 10.3 8 14.8l-15.5 10.4c-4.19-6.4-7.08-12-10.1-18 5.4-2.5 11.63-5 17.6-7.2zM432.7 277l15.5 10.5c-3.9 5.7-8.6 11.4-12.5 15.8-4.8-4.6-9-8.6-13.7-12.9v-.1c4.1-4.5 7.8-9.2 10.7-13.3zm-328 24l-11.95 14.3c-5.21-4.3-10.4-9.4-14.5-13.8l13.8-12.6c4.35 4.1 8.65 8.8 12.65 12.1zm-83.15-3.5c1.7 12.9 5.6 25.3 11.5 37.1v-20.3c-4.2-5.4-8-11-11.5-16.8zm468.85 0c-4.4 7.5-9.6 14.7-15.3 21.5v22.7c8.1-14 13.3-28.8 15.3-44.2zm-81.1 4.8l11.7 14.5c-6.1 4.9-9.9 7.7-15.8 11.6l-10.3-15.6c5-3.2 9.7-6.8 14.4-10.5zm-290.5 9.3c4.9 3.4 10.1 6.4 15.3 9.3l-9 16.4c-5.8-3-11.2-6.7-16.7-10.1zm260.8 10.2l8.7 16.6c-5.7 3.1-11.5 5.7-17.5 8.3l-7.4-17.2c5.7-2.3 11.5-5.2 16.2-7.7zM150 328.7c5.4 2.5 11.2 4.3 16.8 6.5l-6 17.7c-6.1-2-12.1-4.6-18.1-7zm-98.25 6.2v27.8c5.1 5.9 10.7 11.7 16.8 17.1v-30.6c-5.9-4.6-11.5-9.3-16.8-14.3zm294.85 1l6.1 17.7c-6.3 2.1-13.1 3.9-18.6 5.5l-4.8-18.1c6.2-1.4 11.9-3.6 17.3-5.1zm109.8 2.5c-5.3 4.7-10.8 9.3-16.7 13.6v31.1c6-5.1 11.6-10.5 16.7-16.1zM184 340.5c5.8 1.5 11.7 2.8 17.6 4l-3.5 18.4c-6.4-1.2-12.6-2.8-18.8-4.4zm127.7 4.4l3.6 18.4c-6.6 1.1-13.4 2.3-19.1 2.9l-2.3-18.5c6.4-1.1 12-2 17.8-2.8zm-92.2 2.5c6 .8 12 1.4 18.1 1.8l-1.3 18.6c-6.4-.4-12.8-1-19.2-1.8zm56.4 1.9l1 18.7c-6.8.5-14.3.8-21.4.5l.1-18.6c6.8 0 13.5-.2 20.3-.6zM87.25 362.1v32.5c6.4 4.5 13.55 8.9 19.45 12.2v-33.7c-6.75-3.4-13.25-7.1-19.45-11zM421 364.4c-6.3 3.8-12.8 7.3-19.6 10.6v33.9c6.9-3.7 13.4-7.6 19.6-11.7zm-295.6 17.4v34.5c6.7 3 13.7 5.9 20.9 8.5v-35.1c-7.1-2.4-14.1-5-20.9-7.9zm257.3 1.6c-6.8 2.7-13.8 5.2-20.9 7.5v35.2c7.2-2.5 14.2-5.2 20.9-8.1zM165 395.3v35.5c6.6 1.9 13.4 3.6 20.3 5.1v-35.8c-6.9-1.4-13.7-3-20.3-4.8zm178.1 1c-6.6 1.7-13.4 3.2-20.3 4.5v35.8c6.9-1.4 13.7-2.9 20.3-4.7zm-139.1 7v36c6.8 1.1 13.8 1.9 20.9 2.6v-36.2c-7.1-.6-14.1-1.4-20.9-2.4zm100.3.5c-7.4 1-14.8 1.8-22.4 2.3v36.2c7.6-.6 15-1.4 22.4-2.4v-36.1zm-60.7 3V443c7 .3 12.5.2 19.5.2V407c-6.5 0-13.8.1-19.5-.2z"]
	},
	weapon: {
		source: "lorc/crossed-sabres.svg",
		sha: "e5250e622ce85de087d54997ba488a8b5f7b4008",
		paths: ["M27.084 18.248C-17.903 146.478 143.15 277.92 314.496 381.074c-4.645 13.767-5.585 27.628-3.394 40.635 4.44 26.355 20.974 48.997 42.86 62.425 21.884 13.428 49.776 17.57 75.645 5.765 25.87-11.804 48.69-38.923 62.737-84.654l-17.865-5.488c-13 42.318-32.806 64.094-52.63 73.14-19.825 9.047-40.69 5.998-58.116-4.693-17.425-10.69-30.75-29.095-34.205-49.6-3.455-20.507 2.232-43.318 24.677-65.218 20.743-20.24 32.068-41.615 30.434-61.24l-18.622 1.552c.74 8.89-4.35 22.76-16.684 37.486C222.057 230.8 73.838 128.622 27.084 18.248zm458.05 0C451.34 98.03 364.527 173.53 270.93 247.166c19.492 15.878 39.56 31.622 59.195 45.012 110.756-84.836 187.878-180.243 155.01-273.93zM127.58 292.146c-1.634 19.626 9.69 41 30.434 61.24 22.445 21.9 28.132 44.712 24.677 65.218-3.455 20.506-16.78 38.91-34.206 49.6-17.425 10.692-38.29 13.74-58.115 4.694-19.825-9.046-39.632-30.822-52.63-73.14l-17.865 5.488c14.046 45.73 36.867 72.85 62.736 84.654 25.87 11.805 53.763 7.663 75.648-5.765 21.885-13.428 38.42-36.07 42.86-62.426 2.19-13.005 1.25-26.863-3.393-40.628 13.986-8.42 27.905-17.022 41.648-25.803l-56.967-39.387c-6.55 5.103-13.063 10.2-19.52 15.293C150.55 316.46 145.46 302.59 146.2 293.7l-18.622-1.554zm18.1 73.614c-26.1 8.6-62.087 36.255-77.104 60.324 4.948 8.63 10.393 15.223 16.05 20.14 25.846-8.953 59.85-37.406 74.733-60.257-3.007-6.6-7.454-13.386-13.68-20.207zm220.863 0c-6.225 6.822-10.67 13.61-13.68 20.21 14.886 22.85 48.89 51.3 74.736 60.255 5.656-4.918 11.1-11.51 16.05-20.14-15.018-24.07-51.004-51.724-77.105-60.325z"]
	},
	armor: {
		source: "lorc/lamellar.svg",
		sha: "309aa79c9080e2d534227e35e6a799e8fa5a5557",
		paths: ["M158.094 75.156c-20.642 13.654-46.023 22.503-69.438 26.03 6.792 48.935 26.14 84.133 45.97 97.845 10.523 7.28 20.357 9.012 30.405 5.564 8.93-3.064 18.63-10.97 27.75-25.594-26.933-30.227-31.606-71.05-34.686-103.844zM355 75.25c-3.08 32.79-7.787 73.58-34.72 103.78 9.117 14.61 18.857 22.5 27.783 25.564 10.047 3.448 19.85 1.715 30.375-5.563 19.8-13.693 39.12-48.822 45.937-97.655-24.495-3.17-47.802-11.35-69.375-26.125zm-98.5 12.97c-31.2 0-58.752 6.99-75.47 17.655.988 5.463 2.15 10.912 3.564 16.25 16.138-6.942 42.334-11.47 71.937-11.47 29.604 0 55.8 4.528 71.94 11.47 1.412-5.338 2.575-10.787 3.56-16.25C315.31 95.203 287.716 88.22 256.5 88.22zM75.406 132.374l-47.72 45.47c29.75 37.184 63.04 56.826 86.47 58.718 1.145.092 2.253.135 3.344.156 1.792-7.583 3.963-15.05 6.5-22.345-21.724-15.023-39.014-43.736-48.594-82zm362.25 0c-9.59 38.26-26.87 66.978-48.594 82-.03.022-.062.04-.093.063 2.54 7.276 4.728 14.72 6.53 22.28 1.11-.02 2.24-.06 3.406-.155 23.434-1.892 56.75-21.525 86.5-58.72l-47.75-45.468zm-245 12.47c4.54 9.7 10.45 18.604 18.25 26.155l5.125 4.97-3.436 6.218c-1.8 3.292-3.672 6.388-5.594 9.312 32.592 11.965 67.862 11.136 98.938-.188-1.88-2.868-3.707-5.902-5.47-9.125l-3.406-6.218 5.094-4.97c7.53-7.29 13.308-15.846 17.78-25.156-43.627 10.534-85.4 8.503-127.28-1zm125.5 61.81c-38.403 15.68-83.03 16.82-123.406.157-7.3 7.37-15.218 12.574-23.656 15.47-9.922 3.404-20.24 3.312-30.063.374-6.907 20.592-10.78 42.597-10.78 64.406 0 7.314.562 14.825 1.656 22.47l122.406-29.907 2.22-.563 2.218.563 122.75 29.97c.886-7.647 1.344-15.173 1.344-22.533 0-21.79-3.89-43.792-10.844-64.375-9.812 2.928-20.122 2.995-30.03-.406-8.5-2.915-16.472-8.172-23.814-15.624zm158.47 8.564c-25.404 24.168-52.068 38.018-76.22 39.968-.427.034-.855.036-1.28.062 1.214 8.075 1.99 16.228 2.28 24.406 22.806 3.78 54.723.098 90-14.344l-14.78-50.093zm-440.188.03l-14.75 50.063c35.268 14.433 67.17 18.12 89.968 14.343.29-8.18 1.076-16.33 2.28-24.406-.425-.026-.852-.028-1.28-.063-24.146-1.95-50.82-15.777-76.22-39.937zm220.093 83.063l-121.06 29.593c1.972 8.128 4.51 16.35 7.5 24.625 33.536-7.734 71.23-11.506 108.5-11.78 2.784-.02 5.564-.018 8.343 0 40.257.264 79.61 4.576 112.28 12.25 2.622-8.343 4.8-16.65 6.47-24.875L256.53 298.312zm-4.905 61.406c-35.09.24-70.5 3.556-101.625 10.405 3.586 8.164 7.618 16.326 12.03 24.438 28.365-2.455 59.055-3.677 89.47-3.782 2.763-.008 5.525-.007 8.28 0 33.542.107 66.446 1.56 95.22 4.158 4.04-8.015 7.635-16.103 10.813-24.188-32.65-7.392-73.185-11.312-114.188-11.03zm-.063 49.81c-26.842.09-53.864 1.036-79.125 2.94 5.517 8.88 11.473 17.652 17.813 26.217 4.832 1.102 13.818 2.332 25.344 3.032 13.2.8 29.062 1.137 44.812 1.06 15.75-.074 31.41-.565 44.22-1.405 10.923-.716 19.234-1.848 23.468-2.72 6.205-8.426 11.88-17.067 17.062-25.81-28.492-2.267-60.905-3.422-93.594-3.314z"]
	},
	gear: {
		source: "delapouite/backpack.svg",
		sha: "7d9092c278b8cd2b98cda08f4999510eaf5fea1f",
		paths: ["M186.438 20.56l-13.184 26.365c6.8-.26 13.626-.488 20.47-.686l3.84-7.68h116.874l3.77 7.54c6.838.187 13.658.408 20.456.66l-13.102-26.2H186.437zm69.56 42.742c-45.757.056-91.452 1.566-135.38 4.363-3.24 50.58-8.4 100.987-.786 145.824 89.297 12.395 180.102 12.985 272.764-.054 7.055-30.988 5.117-84.68-1.04-145.89-43.974-2.893-89.73-4.3-135.558-4.244zm153.783 5.54c6.42 64.12 9.113 119.825-1.135 155.22l-1.61 5.56-5.726.842c-98.8 14.528-195.613 13.81-290.605.002l-6.285-.914-1.246-6.23c-9.89-49.49-4.085-102.785-.664-154.42-4.89.354-9.765.72-14.602 1.107-8.596 58.568-9.39 116.957-.05 175.292 110.24 12.088 222.275 12.205 336.203-.01 8.502-57.83 8.29-116.25-.017-175.313-4.725-.4-9.485-.776-14.262-1.14zM255.966 92.3c32.526-.025 65.067 2.746 97.574 8.39l7.46 1.295v7.572c0 15.554 1.683 35.105-12.69 50.25-9.912 10.444-25.655 17.337-51.31 20.585v18.164h-82v-18.452c-23.992-3.37-39.352-10.175-49.363-20.185C150.807 145.093 151 125.56 151 109.56v-7.594l7.484-1.278c32.444-5.54 64.955-8.362 97.48-8.386zm.012 17.994c-28.96.022-57.913 2.444-86.858 6.996.265 12.28 1.635 22.296 9.243 29.904 5.914 5.914 16.952 11.416 36.637 14.582v-29.22h82v29.51c21.367-3.115 32.66-8.755 38.254-14.65 7.033-7.41 7.696-17.502 7.73-30.124-29-4.63-58.006-7.02-87.007-6.998zM233 150.56v30h46v-30h-46zm209.674 92.42c-.503 3.625-1.042 7.25-1.61 10.87.214 2.352.42 4.706.63 7.06L471 290.213v-22.24l-28.326-24.995zm-373.485.12L41 267.973v22.24l29.318-29.318c.205-2.327.406-4.655.616-6.982-.618-3.605-1.202-7.21-1.745-10.813zm354.634 20.397c-10.29 1.09-20.564 2.076-30.824 2.967v74.095h16v66h-16v80.615c10.318-.633 20.63-1.313 30.928-2.082 9.445-74.01 6.478-147.698-.104-221.596zm-335.576.03C81.725 338.09 78.58 412.1 88.06 485.1c10.324.79 20.638 1.504 30.94 2.145V406.56h-16v-66h16v-74.024c-10.266-.902-20.517-1.903-30.752-3.01zm286.752 4.4c-10.014.76-20.014 1.424-30 1.992v70.64h30v-72.632zm-238 .085v72.547h30v-70.55c-10.015-.568-20.014-1.237-30-1.997zm190 2.825c-47.65 2.173-94.984 2.19-142 .078v19.314c23.95-5.165 47.8-7.652 71.516-7.59 23.638.06 47.145 2.654 70.484 7.626v-19.43zM68.05 288.62L41 315.67v56.89h23.06c.376-27.987 1.88-55.975 3.99-83.94zm375.948.047c2.12 27.872 3.61 55.83 3.957 83.892H471v-56.89l-27.002-27.003zm-187.52 11.95c-23.68-.063-47.487 2.577-71.478 8.052v31.89h16v18.443c17.033 5.346 31.73 8.493 46 9.426v-2.87h18v2.868c14.27-.932 28.967-4.08 46-9.425V340.56h16v-31.866c-23.42-5.267-46.907-8.016-70.523-8.078zM121 358.558v30h22v-23h18v23h22v-30h-62zm208 0v30h22v-23h18v23h22v-30h-62zM201 377.8v28.76h-16v15.857c48.528 10.865 95.713 10.664 142 .045V406.56h-16V377.8c-16.332 4.747-31.283 7.52-46 8.326v11.433h-18v-11.434c-14.717-.806-29.668-3.58-46-8.326zM41 390.56v14h23.14c-.09-4.667-.143-9.334-.163-14H41zm407.012 0c-.027 4.663-.083 9.33-.18 14H471v-14h-22.988zM137 406.56v19.798c6.137 7.214 11.222 9.77 14.934 9.844 3.734.075 8.697-2.122 15.066-9.79V406.56h-6v7h-18v-7h-6zm208 0v19.798c6.137 7.214 11.222 9.77 14.934 9.844 3.734.075 8.697-2.122 15.066-9.79V406.56h-6v7h-18v-7h-6zm-304 16v35.154c5.596 5.51 8.677 8.25 11.846 9.306 2.454.818 7.713 1.15 15.045 1.317-1.544-15.25-2.586-30.51-3.204-45.778H41zm406.27 0c-.628 15.224-1.674 30.483-3.21 45.78 7.358-.168 12.635-.5 15.094-1.32 3.17-1.056 6.25-3.795 11.846-9.306V422.56h-23.73zM185 440.842v49.498c47.55 1.51 94.877 1.446 142-.074V440.9c-46.316 10.03-93.74 10.185-142-.057zm-48 9.123v38.318c10.01.54 20.01 1.008 30 1.408v-39.678c-4.86 2.786-10.01 4.293-15.43 4.184-5.192-.104-10.036-1.624-14.57-4.232zm208 0v39.654c10.01-.403 20.01-.878 30-1.412v-38.194c-4.86 2.786-10.01 4.293-15.43 4.184-5.192-.104-10.036-1.624-14.57-4.232z"]
	},
	tool: {
		source: "lorc/stone-crafting.svg",
		sha: "8e4664a6ee6a6007805508f4337ccee67cc8f35f",
		paths: ["M352.75 39.47l-33.094 83.374 111.156 111.28 58.22-58.28L352.75 39.47zm-160.344 5.218c-98.25 66.974-166.87 161.246-169.47 288.906 62.25-119.817 162.457-225.092 255.22-269.75l-85.75-19.157zM97.75 60.156L68.187 89.72c7.276 6.96 14.53 13.893 21.813 20.843 8.887-10.39 18.37-20.35 28.313-29.907l-20.563-20.5zm353.813 0L425.688 86l28.718 28.75c8.91-8.36 17.822-16.728 26.72-25.094l-29.563-29.5zm-263.938 89.75c-9.44 8.552-18.824 17.596-28.063 27.063 25.263 24.13 50.526 48.323 75.688 72.75l26.188-26.126-73.813-73.688zm153.313 20.72L68 443.155l29.313 29.22c83.48-96.13 175.757-186.498 269.812-275.532l-26.188-26.22zm-28.25 104.155c-8.692 8.42-17.35 16.853-25.97 25.314 55.896 55.38 111.166 112.353 165.157 172.437l29.438-29.374L312.688 274.78z"]
	},
	magic_item: {
		source: "skoll/pentacle.svg",
		sha: "4bb0f966453e4fb216b8944d2097b7cb178ce337",
		paths: ["M486 203.652H310.111L256 37.113l-54.111 166.539H26l142.22 103.623-54.462 167.612L256 371.24l142.242 103.646-54.473-167.612zm-85.995 28.008l-65.335 47.596-15.46-47.596h80.795zM256 127.708l24.658 75.91H231.33zM111.995 231.66h80.795l-15.45 47.596zm55.097 169.713l24.932-76.743 40.194 29.29zm34.041-104.762l21.1-64.951h67.524l21.099 64.95-54.867 39.977zm143.731 104.762l-65.082-47.454 40.194-29.29zm-37.983-264.359l-10.424-32.092a183.269 183.269 0 0 1 114.322 81.21H376.43a155.293 155.293 0 0 0-69.55-49.118zM129 371.328l-10.413 32.049a182.425 182.425 0 0 1-43.918-142.581l26.684 19.435v2.847A153.804 153.804 0 0 0 129 371.284zm177.104 58.108l26.64 19.413a182.447 182.447 0 0 1-153.51 0l26.64-19.413a154.79 154.79 0 0 0 100.23 0zM135.569 186.133h-34.348a183.269 183.269 0 0 1 114.322-81.21l-10.424 32.091a155.293 155.293 0 0 0-69.55 49.119zm303.12 96.955a181.922 181.922 0 0 1-45.276 120.245L383 371.285a153.804 153.804 0 0 0 27.68-88.197v-2.846l26.683-19.446a183.685 183.685 0 0 1 1.325 22.292z"]
	},
	feature: {
		source: "delapouite/round-star.svg",
		sha: "180172c5211140a39bb5d9a18e996f31cad27865",
		paths: ["M256 38.013c-22.458 0-66.472 110.3-84.64 123.502-18.17 13.2-136.674 20.975-143.614 42.334-6.94 21.358 84.362 97.303 91.302 118.662 6.94 21.36-22.286 136.465-4.116 149.665 18.17 13.2 118.61-50.164 141.068-50.164 22.458 0 122.9 63.365 141.068 50.164 18.17-13.2-11.056-128.306-4.116-149.665 6.94-21.36 98.242-97.304 91.302-118.663-6.94-21.36-125.444-29.134-143.613-42.335-18.168-13.2-62.182-123.502-84.64-123.502z"]
	},
	spell: {
		source: "skoll/pentacle.svg",
		sha: "4bb0f966453e4fb216b8944d2097b7cb178ce337",
		paths: ["M486 203.652H310.111L256 37.113l-54.111 166.539H26l142.22 103.623-54.462 167.612L256 371.24l142.242 103.646-54.473-167.612zm-85.995 28.008l-65.335 47.596-15.46-47.596h80.795zM256 127.708l24.658 75.91H231.33zM111.995 231.66h80.795l-15.45 47.596zm55.097 169.713l24.932-76.743 40.194 29.29zm34.041-104.762l21.1-64.951h67.524l21.099 64.95-54.867 39.977zm143.731 104.762l-65.082-47.454 40.194-29.29zm-37.983-264.359l-10.424-32.092a183.269 183.269 0 0 1 114.322 81.21H376.43a155.293 155.293 0 0 0-69.55-49.118zM129 371.328l-10.413 32.049a182.425 182.425 0 0 1-43.918-142.581l26.684 19.435v2.847A153.804 153.804 0 0 0 129 371.284zm177.104 58.108l26.64 19.413a182.447 182.447 0 0 1-153.51 0l26.64-19.413a154.79 154.79 0 0 0 100.23 0zM135.569 186.133h-34.348a183.269 183.269 0 0 1 114.322-81.21l-10.424 32.091a155.293 155.293 0 0 0-69.55 49.119zm303.12 96.955a181.922 181.922 0 0 1-45.276 120.245L383 371.285a153.804 153.804 0 0 0 27.68-88.197v-2.846l26.683-19.446a183.685 183.685 0 0 1 1.325 22.292z"]
	},
	other: {
		source: "skoll/open-treasure-chest.svg",
		sha: "f9737a9ac56b93de25ba0f36504a45426e1274c3",
		paths: ["M410.365 101.005c8.21-22.26 16.21-31.12 20.33-34.45 3.06-2.48 5.73-3.42 7.92-2.81 4 1.13 8.49 7.45 11.88 16.89 10.89 30.34 10 84.28-.93 129.51zm-286 72.92c7.52-31 10.28-66.13 7.77-94.92l-43.6-4.86zm289.46-113l-301.2-33.53c-2.5-.28-5.24 1.46-7.11 3-3.67 3-10.42 10.32-17.66 27.64l308.68 34.34c5.16-13.25 11.02-23.89 17.31-31.43zm-228.78 298.71v-70.72l10.76 1.19 42.24 5.18v70.51zm16-40.34a13 13 0 0 0 5.34 10.29l-2.34 24.42 17 1.74-4-25a9.54 9.54 0 0 0 5-9.15 13.64 13.64 0 0 0-11.06-12.59s.17.1.13.1c-5.95-.68-11.07 3.9-10.07 10.1zm53 64.45l-85-9.84v-86.72l-1.05-.09a8.14 8.14 0 0 1-7.27 6.71 8 8 0 0 1 5.23 8.9 8 8 0 0 1-8 6.66c8.453 4.004 4.341 16.778-4.86 15.1a8 8 0 0 1-8 13.8 8.01 8.01 0 0 1-12.28 10.29v.09a8 8 0 0 1-3.86 8.37l9.13 5.35v14.25l-12 7.13-12-7.12v-14.26l8.15-4.82a8.21 8.21 0 0 1-5.07-5.92.418.418 0 0 1 0-.1 8 8 0 0 1-15.18-5c-6.851 7.214-18.094-2.065-12.31-10.16-8.346 4.519-16.217-6.676-9.14-13-9.17 2.661-14.453-10.083-6.09-14.69a8 8 0 0 1-3.21-15.67c-9.294-1.047-9.548-14.463-.3-15.86-.669-.164-1.264-.473-1.83-.76l-17.24-1.86.6 167.11 309.18 34.49-.6-165.83-107-13.05zm140.06-164l4.72 1.91.91.58 38.72 4.31-23.26-64.77-12.82 37c-.16.46-3.41 9.8-8.27 20.99zm-208.54-39.74l5 5.49 12.75-11.15 21.45-2.28 16.61 15.35 10.51 8.73 18.54-9.29 3.44.5c.12-.67.25-1.34.38-2 3.08-16.1 7.35-30.16 7.53-30.75l13.39-43.91 16.88 42.71 8.42 21.42 10.66-12.39 22.14-25.73 5.78 33.45 3.29 19.1 17.1-9.64 35.09-19.79-18.48-51.4-247.86-27.61c2.51 34.94-1.85 77.32-12.39 112h2.32l7-12.86h40.46zm-111.29 97.39c7.6 2.1 7.9 12.766.43 15.29 7.737.867 9.802 11.153 3 14.94 7.653-.548 11.614 8.947 5.84 14 7.313-2.115 13.168 6.216 8.7 12.38 6.288-3.518 13.657 2.417 11.56 9.31 4.53-4.723 12.506-2.304 13.65 4.14 2.057-5.713 9.48-7.141 13.51-2.6-1.285-6.404 5.23-11.566 11.17-8.85-4.564-5.77.425-14.123 7.67-12.84-6.419-4.541-3.122-14.648 4.74-14.53-7.316-3.503-5.375-14.415 2.7-15.18a8 8 0 0 1-5.38-8l-76.43-8.26c-.41.19-.746.15-1.16.2zm367.54 139.08l-.59-163.86-8.67 7-55.51 46.79.58 162zm-26.23-165.2l-24.11-15.27-4.18-1.69c-5.91 11.52-13.39 23-22.66 27.88-5.44 2.88-12.22 4.34-20.16 4.34-11.13 0-24.75-2.91-37.35-8-10-4-23.3-11-30.26-21.34-4.9-7.29-6.64-17.77-5.31-32.92l-21.78 10.93-19-15.8-11.42-10.53-9.16 1-20.45 17.83-11-11.7h-24.21l-17.61 32-5.7-7.2-4.42 4.85-10.76 16.35-12.29 4.91L97.611 256h-12.2l-2.776 6.005 76.9 8.21a8.15 8.15 0 0 1 2-2.9 8 8 0 0 1 10.31-.46 1.657 1.657 0 0 1-.14-.24c-4.955-8.368 6.459-16.62 12.87-9.375 6.412 7.245-3.167 17.571-10.87 11.635a8 8 0 0 1 1.12 2.89l22.62 2.44 168.54 20.57 51.49-43.38zm-28.34-57.73l-36.88 20.79-7.14-41.47-28 32.51-18.13-46.11s-16.65 54.58-7 69c7.69 11.45 35.42 22.25 54.33 22.25 5 0 9.43-.76 12.67-2.48 13.8-7.31 30.15-54.49 30.15-54.49zm-317.08 270.8v-.2c0-3.77-8.21-6.83-18.33-6.83-10.12 0-18.33 3.06-18.33 6.83 0 3.21 6 5.9 14 6.63v.2c0 3.77 8.21 6.83 18.33 6.83 10.12 0 18.33-3.06 18.33-6.83-.01-3.21-5.98-5.9-14-6.63zm350 6.63c-10.13 0-18.33 3.06-18.33 6.83s8.21 6.83 18.33 6.83c10.12 0 18.33-3.06 18.33-6.83s-8.25-6.8-18.38-6.8zm40-16.28c-10.13 0-18.33 3.06-18.33 6.83s8.21 6.83 18.33 6.83c10.12 0 18.33-3.06 18.33-6.83s-8.22-6.83-18.34-6.83z"]
	}
}, Qi = {
	...Xi,
	...Zi
};
function $i({ name: e, className: t = "" }) {
	if (!Object.hasOwn(Qi, e)) return null;
	let n = Qi[e];
	return /* @__PURE__ */ m("svg", {
		"aria-hidden": "true",
		focusable: "false",
		viewBox: "0 0 512 512",
		className: `tidy-game-icon ${t}`,
		fill: "currentColor",
		children: n.paths.map((e, t) => /* @__PURE__ */ m("path", { d: e }, t))
	});
}
//#endregion
//#region src/projeto-rpg/components/FiligreeCard.tsx
var ea = {
	corner: "M 3 21.7 C 5.383 14.227 9.646 7.066 18.1 3.2 L 12.2 3.2 L 3 12.8 Z M 6.9 15.7 C 5.088 19.235 3.776 23.004 3 26.9 L 2.999 30 L 0 30 L 0 11.5 L 11 0 L 25 0 L 25 3.1 L 22.4 3.1 C 16.737 4.586 11.822 8.112 8.6 13 L 8.6 30 L 6.9 30 Z",
	block: "M 0 0 L 10 0 L 10 3.1 L 0 3.1 L 0 0 Z",
	inline: "M 0 10 L 0 0 L 2.99 0 L 2.989 10 L 0 10 Z M 6.9 10 L 6.9 0 L 8.6 0 L 8.6 10 L 6.9 10 Z"
};
function ta({ className: e, children: t }) {
	return /* @__PURE__ */ h("div", {
		className: `filigree-card ${e}`,
		children: [
			/* @__PURE__ */ m("div", { className: "backdrop" }),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree corner top left",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.corner })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree corner top right",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.corner })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree corner bottom left",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.corner })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree corner bottom right",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.corner })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree block top",
				viewBox: "0 0 10 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.block })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree block bottom",
				viewBox: "0 0 10 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.block })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree inline left",
				viewBox: "0 0 25 10",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.inline })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "filigree inline right",
				viewBox: "0 0 25 10",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", { d: ea.inline })
			}),
			t
		]
	});
}
//#endregion
//#region src/projeto-rpg/context-menu/FloatingContextMenu.tsx
function na(e, t, n, r, i, a) {
	return {
		left: Math.max(8, Math.min(e, i - n - 8)),
		top: Math.max(8, Math.min(t, a - r - 8))
	};
}
var ra = n(null), ia;
function aa({ children: e }) {
	let { useContextMenu: t } = V(), n = u(null), [r, a] = d(null), [s, l] = d({
		left: 0,
		top: 0
	}), f = u(null), p = i(() => {
		ia === p && (ia = void 0), a(null);
	}, []), _ = i((e, r, i = "theme-dark") => {
		if (!t) return;
		let o = r.filter((e) => e.visible !== !1);
		o.length !== 0 && (ia && ia !== p && ia(), ia = p, n.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, e.preventDefault(), e.stopPropagation(), l({
			left: e.clientX,
			top: e.clientY
		}), a({
			x: e.clientX,
			y: e.clientY,
			items: o,
			theme: i
		}));
	}, [t, p]);
	c(() => {
		if (!r || !f.current) return;
		let e = f.current, t = () => {
			let t = e.getBoundingClientRect(), n = na(r.x, r.y, t.width, t.height, window.innerWidth, window.innerHeight);
			l((e) => e.left === n.left && e.top === n.top ? e : n);
		};
		t(), window.addEventListener("resize", t);
		let n = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t);
		return n?.observe(e), () => {
			n?.disconnect(), window.removeEventListener("resize", t);
		};
	}, [r]), o(() => (t || p(), () => {
		ia === p && (ia = void 0);
	}), [t, p]), o(() => {
		if (!r) return;
		let e = (e) => {
			f.current && !f.current.contains(e.target) && p();
		}, t = (e) => {
			if (ia === p) {
				if (e.key === "Escape") e.preventDefault(), e.stopImmediatePropagation(), p(), n.current?.focus();
				else if (e.key === "Tab") p(), n.current?.focus();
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
		window.addEventListener("pointerdown", e, !0), f.current?.querySelector("button[role=\"menuitem\"]:not(:disabled)")?.focus(), window.addEventListener("keydown", t, !0);
		let i = (e) => {
			e.target instanceof Node && f.current?.contains(e.target) || p();
		};
		return window.addEventListener("scroll", i, !0), () => {
			window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", t, !0), window.removeEventListener("scroll", i, !0);
		};
	}, [r, p]);
	let v = [];
	if (r) for (let e of r.items) {
		let t = v[v.length - 1];
		t && t.name === e.group ? t.items.push(e) : v.push({
			name: e.group,
			items: [e]
		});
	}
	return /* @__PURE__ */ h(ra.Provider, {
		value: {
			openMenu: _,
			closeMenu: p
		},
		children: [e, r && typeof document < "u" && g(/* @__PURE__ */ m("div", {
			ref: f,
			className: `tidy5e-sheet floating-context-menu themed ${r.theme}`,
			role: "menu",
			style: {
				position: "fixed",
				left: `${s.left}px`,
				top: `${s.top}px`,
				zIndex: 9999,
				maxWidth: "calc(100vw - 16px)",
				maxHeight: "calc(100vh - 16px)"
			},
			children: /* @__PURE__ */ m("menu", {
				className: "unlist context-items",
				role: "presentation",
				children: v.map((e, t) => /* @__PURE__ */ m("li", {
					className: "context-group",
					role: "none",
					children: /* @__PURE__ */ m("ol", {
						className: "unlist",
						role: "presentation",
						children: e.items.map((e) => /* @__PURE__ */ m("li", {
							role: "none",
							children: /* @__PURE__ */ h("button", {
								type: "button",
								role: "menuitem",
								disabled: e.disabled,
								className: `context-item${e.danger ? " danger" : ""}`,
								tabIndex: -1,
								onClick: () => {
									p(), n.current?.focus(), e.disabled || e.onSelect();
								},
								children: [e.icon && /* @__PURE__ */ m("i", {
									className: e.icon,
									"aria-hidden": "true"
								}), /* @__PURE__ */ m("span", {
									className: "font-label-medium flex1",
									children: e.label
								})]
							})
						}, e.id))
					})
				}, `${e.name ?? "default"}-${t}`))
			})
		}), document.body)]
	});
}
function oa() {
	return a(ra) || {
		openMenu: () => {},
		closeMenu: () => {}
	};
}
function sa({ children: e }) {
	return a(ra) ? /* @__PURE__ */ m(p, { children: e }) : /* @__PURE__ */ m(aa, { children: e });
}
//#endregion
//#region src/projeto-rpg/context-menu/builders.ts
function ca(e) {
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
function la(e) {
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
function ua(e) {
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
	}), e.canEdit && e.onDuplicate && t.push({
		id: "duplicate",
		label: "Duplicar Atividade",
		icon: "fas fa-copy",
		group: "action",
		onSelect: e.onDuplicate
	}), e.canEdit && e.onDelete && t.push({
		id: "delete",
		label: "Remover Atividade",
		icon: "fas fa-trash",
		group: "danger",
		danger: !0,
		onSelect: e.onDelete
	}), t;
}
function da(e) {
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
function fa(e) {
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
function pa(e) {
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
function ma(e) {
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
function ha(e) {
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
function ga(e) {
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
function _a(e) {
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
function va(e) {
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
function ya(e) {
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
//#endregion
//#region src/projeto-rpg/TidySidebar.tsx
function ba(e) {
	switch (e) {
		case "expertise": return {
			icon: "fas fa-angles-up",
			label: "Especialização",
			value: 2
		};
		case "proficient": return {
			icon: "fas fa-circle",
			label: "Proficiente",
			value: 1
		};
		case "half": return {
			icon: "fas fa-circle-half-stroke",
			label: "Meia proficiência",
			value: .5
		};
		default: return {
			icon: "far fa-circle",
			label: "Sem proficiência",
			value: 0
		};
	}
}
function xa({ icon: e, label: t, items: n, pillClass: r = "" }) {
	return n.length === 0 ? null : /* @__PURE__ */ h("div", {
		className: "list-entry",
		children: [/* @__PURE__ */ m("div", {
			className: "list-label flexrow",
			children: /* @__PURE__ */ h("h4", {
				className: "font-weight-label",
				children: [
					/* @__PURE__ */ m("i", { className: e }),
					" ",
					t
				]
			})
		}), /* @__PURE__ */ m("div", {
			className: "list-content",
			children: /* @__PURE__ */ m("div", {
				className: "list-values",
				children: /* @__PURE__ */ m("ul", {
					className: "pills",
					children: n.map((e) => /* @__PURE__ */ m("li", {
						className: `pill pill-medium trait-pill${r ? " " + r : ""}`,
						children: /* @__PURE__ */ m("span", {
							className: "label font-label-medium",
							children: e
						})
					}, e))
				})
			})
		})]
	});
}
function Sa({ ctx: e, showFiligree: t = !1 }) {
	let [n, r] = d(!1), { openMenu: i } = oa(), { sheet: a, sheetView: o, canEdit: s, actions: c, setDetail: l, theme: u } = e, { names: f } = o, { proficiencies: g } = a, _ = n ? e.skills.filter((e) => e.proficiency !== "none") : e.skills, v = /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", {
		className: "use-ability-header flexrow",
		children: /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless skill-expand-button",
			"aria-expanded": !n,
			title: n ? "Mostrar todas as perícias" : "Mostrar só perícias proficientes",
			onClick: () => {
				r((e) => !e);
			},
			children: [
				/* @__PURE__ */ m("i", { className: "fa-solid fa-briefcase" }),
				/* @__PURE__ */ h("h3", {
					className: "font-label-medium",
					children: ["Perícias", /* @__PURE__ */ m("i", { className: `fa-solid fa-angle-right${n ? "" : " expanded"}` })]
				}),
				/* @__PURE__ */ m("span", {
					className: "modifier-label color-text-lightest font-default-medium",
					children: "Mod / Pass."
				})
			]
		})
	}), /* @__PURE__ */ m("ul", {
		className: "skill-list unlist use-ability-list",
		"data-tidy-sheet-part": "skills-list",
		children: _.map((e) => {
			let t = ba(e.proficiency);
			return /* @__PURE__ */ h("li", {
				className: "skill-list-item aux-config",
				"data-key": e.key,
				children: [
					/* @__PURE__ */ m("span", {
						className: "proficiency",
						"data-proficiency": t.value,
						title: t.label,
						"aria-label": t.label,
						children: /* @__PURE__ */ m("i", { className: t.icon })
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-borderless skill-ability font-label-medium color-text-gold-emphasis",
						"aria-label": `Opções de ${e.label}`,
						title: `Opções de ${e.label}`,
						onClick: (t) => i(t, da({
							label: e.label,
							canRoll: s,
							onRollNormal: () => c.rollSkill(e.key),
							onInspect: () => l({
								title: e.label,
								stat: e.stat,
								signedTotal: !0
							})
						}), u),
						children: e.abilityAbbr
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-borderless use-ability-roll-button",
						disabled: !s,
						"aria-label": `Rolar ${e.label}`,
						title: `Rolar ${e.label} (clique direito para ver a conta)`,
						onClick: () => {
							c.rollSkill(e.key);
						},
						onContextMenu: (t) => {
							i(t, da({
								label: e.label,
								canRoll: s,
								onRollNormal: () => {
									c.rollSkill(e.key);
								},
								onInspect: () => {
									l({
										title: e.label,
										stat: e.stat,
										signedTotal: !0
									});
								}
							}), u);
						},
						children: e.label
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "modifier button button-borderless",
						title: "Ver a conta",
						onClick: () => {
							l({
								title: e.label,
								stat: e.stat,
								signedTotal: !0
							});
						},
						children: [/* @__PURE__ */ m("span", {
							className: "color-text-lightest font-label-medium",
							children: e.modifier.sign
						}), /* @__PURE__ */ m("span", {
							className: "font-data-medium",
							children: e.modifier.value
						})]
					}),
					/* @__PURE__ */ m("span", {
						className: "passive color-text-lighter",
						title: `Passiva: ${e.passive}`,
						children: e.passive
					})
				]
			}, e.key);
		})
	})] }), y = /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", {
		className: "use-ability-header flexrow",
		children: /* @__PURE__ */ h("div", {
			className: "button button-borderless skill-expand-button view-only",
			children: [
				/* @__PURE__ */ m("i", { className: "fa-solid fa-hammer" }),
				/* @__PURE__ */ m("h3", {
					className: "font-label-medium",
					children: /* @__PURE__ */ m("span", { children: "Ferramentas" })
				}),
				/* @__PURE__ */ m("span", {
					className: "modifier-label color-text-lightest font-default-medium",
					children: "Mod."
				})
			]
		})
	}), g.tools.length > 0 ? /* @__PURE__ */ m("ul", {
		className: "tool-list unlist use-ability-list",
		children: g.tools.map((e) => /* @__PURE__ */ h("li", {
			className: "skill-list-item",
			children: [/* @__PURE__ */ m("span", {
				className: "proficiency",
				"data-proficiency": e.level === "expertise" ? 2 : 1,
				title: e.level === "expertise" ? "Especialização" : "Proficiente",
				children: /* @__PURE__ */ m("i", { className: e.level === "expertise" ? "fas fa-angles-up" : "fas fa-circle" })
			}), /* @__PURE__ */ m("span", {
				className: "flex1 font-default-medium",
				children: Oi(e.id, f)
			})]
		}, e.id))
	}) : /* @__PURE__ */ m("div", {
		className: "tools-empty",
		children: "Nenhuma ferramenta proficiente."
	})] });
	return /* @__PURE__ */ h(p, { children: [m(t ? ta : "div", {
		className: "skills card",
		children: v
	}), m(t ? ta : "div", {
		className: "tools card",
		children: y
	})] });
}
function Ca({ ctx: e, includeIdentity: t = !1 }) {
	let { sheet: n, sheetView: r } = e, { names: i } = r, { defenses: a, proficiencies: o } = n, s = Ii(n.vision);
	return /* @__PURE__ */ h("div", {
		className: "list traits",
		children: [
			t && /* @__PURE__ */ h(p, { children: [
				n.classes.map((e, t) => /* @__PURE__ */ h("div", {
					className: "list-entry",
					children: [/* @__PURE__ */ m("div", {
						className: "list-label",
						children: t === 0 && /* @__PURE__ */ m("h4", {
							className: "font-weight-label",
							children: "Classe"
						})
					}), /* @__PURE__ */ m("div", {
						className: "list-content",
						children: /* @__PURE__ */ m("div", {
							className: "class-item",
							children: /* @__PURE__ */ m("div", {
								className: "flexrow",
								children: /* @__PURE__ */ h("div", {
									className: "list-values trait-class trait-item",
									children: [
										/* @__PURE__ */ m("span", {
											className: "item-image-link",
											children: /* @__PURE__ */ m($i, {
												name: "class",
												className: "item-image flex0"
											})
										}),
										/* @__PURE__ */ m("span", {
											className: "trait-name font-label-medium",
											children: Oi(e.classId, i)
										}),
										/* @__PURE__ */ m("div", { className: "divider-dot" }),
										/* @__PURE__ */ m("span", {
											className: "trait-class-level color-text-lighter font-label-medium",
											children: "Nível"
										}),
										/* @__PURE__ */ m("span", {
											className: "font-data-medium color-text-default",
											children: e.level
										})
									]
								})
							})
						})
					})]
				}, e.classId)),
				n.speciesId && /* @__PURE__ */ h("div", {
					className: "list-entry",
					children: [/* @__PURE__ */ m("div", {
						className: "list-label",
						children: /* @__PURE__ */ m("h4", {
							className: "font-weight-label",
							children: "Espécie"
						})
					}), /* @__PURE__ */ m("div", {
						className: "list-content",
						children: /* @__PURE__ */ h("div", {
							className: "list-values trait-item",
							children: [/* @__PURE__ */ m("span", {
								className: "item-image-link",
								children: /* @__PURE__ */ m($i, {
									name: "species",
									className: "item-image flex0"
								})
							}), /* @__PURE__ */ m("span", {
								className: "font-weight-label trait-name",
								children: Oi(n.speciesId, i)
							})]
						})
					})]
				}),
				n.backgroundId && /* @__PURE__ */ h("div", {
					className: "list-entry",
					children: [/* @__PURE__ */ m("div", {
						className: "list-label",
						children: /* @__PURE__ */ m("h4", {
							className: "font-weight-label",
							children: "Antecedente"
						})
					}), /* @__PURE__ */ m("div", {
						className: "list-content",
						children: /* @__PURE__ */ h("div", {
							className: "list-values trait-item",
							children: [/* @__PURE__ */ m("span", {
								className: "item-image-link",
								children: /* @__PURE__ */ m($i, {
									name: "background",
									className: "item-image flex0"
								})
							}), /* @__PURE__ */ m("span", {
								className: "font-weight-label",
								children: Oi(n.backgroundId, i)
							})]
						})
					})]
				})
			] }),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-ruler-combined",
				label: "Tamanho",
				items: n.size ? [n.size] : []
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-rabbit-running",
				label: "Deslocamentos",
				items: e.speeds.map((e) => `${e.label}: ${e.value} ${e.units}`)
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-eye",
				label: "Visão",
				items: s
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-eye",
				label: "Sentidos",
				items: n.senses.map((e) => `${Mi(e.sense)} ${e.range} ft`)
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-shield-halved",
				label: "Resistências",
				pillClass: "positive",
				items: a.resistances.map((e) => Ai(e.damageType))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-shield",
				label: "Imunidades a dano",
				pillClass: "positive",
				items: a.damageImmunities.map((e) => Ai(e.damageType))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-shield-virus",
				label: "Imunidades a condições",
				pillClass: "positive",
				items: a.conditionImmunities.map((e) => ji(e.condition))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-heart-crack",
				label: "Vulnerabilidades",
				pillClass: "negative",
				items: a.vulnerabilities.map((e) => Ai(e.damageType))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-shield-quartered",
				label: "Armaduras",
				items: o.armor.map((e) => Oi(e, i))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-swords",
				label: "Armas",
				items: o.weapons.map((e) => Oi(e, i))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-award",
				label: "Maestrias",
				items: n.weaponMasteries.map((e) => Oi(e, i))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-comments",
				label: "Idiomas",
				items: o.languages.map((e) => Oi(e, i))
			}),
			/* @__PURE__ */ m(xa, {
				icon: "fas fa-star",
				label: "Talentos",
				items: n.feats.map((e) => e.source.name)
			})
		]
	});
}
function wa({ ctx: e, expanded: t }) {
	let [n, r] = d("skills"), { openMenu: i } = oa(), { sheet: a, setDetail: o, theme: s } = e, c = a.attacks.filter((t) => e.favorites.has(`attack:${t.instanceId}`)), l = a.inventory.filter((t) => e.favorites.has(`item:${t.instanceId}`)), u = a.features.filter((t) => e.favorites.has(`feature:${t.source.id}:${t.feature.id}`));
	return /* @__PURE__ */ h("div", {
		className: `sidebar flexcol${t ? " expanded" : ""}`,
		"data-tidy-sheet-part": "sidebar-container",
		inert: !t,
		children: [/* @__PURE__ */ m("div", {
			className: "sidebar-header",
			"data-tidy-sheet-part": "sidebar-header",
			children: /* @__PURE__ */ m("div", {
				className: "flexrow",
				children: /* @__PURE__ */ h("div", {
					className: "sidebar-tab-strip button-group wrap flexrow flex1",
					role: "tablist",
					"aria-label": "Barra lateral",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "skills",
							className: `button button-secondary button-toggle${n === "skills" ? " active" : ""}`,
							onClick: () => {
								r("skills");
							},
							children: "Perícias"
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "traits",
							className: `button button-secondary button-toggle${n === "traits" ? " active" : ""}`,
							onClick: () => {
								r("traits");
							},
							children: "Traços"
						}),
						/* @__PURE__ */ m("button", {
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
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "favorites",
							"aria-label": "Favoritos",
							title: "Favoritos",
							className: `button button-secondary button-toggle${n === "favorites" ? " active" : ""}`,
							onClick: () => {
								r("favorites");
							},
							children: "Favoritos"
						})
					]
				})
			})
		}), /* @__PURE__ */ h("div", {
			className: "sidebar-tab-contents flexcol",
			children: [
				(n === "skills" || n === "skills-and-traits") && /* @__PURE__ */ m(p, { children: /* @__PURE__ */ m(Sa, { ctx: e }) }),
				(n === "traits" || n === "skills-and-traits") && /* @__PURE__ */ m(Ca, { ctx: e }),
				n === "favorites" && /* @__PURE__ */ m("div", {
					className: "list favorites",
					style: { padding: "0.25rem 0.5rem" },
					children: c.length === 0 && l.length === 0 && u.length === 0 ? /* @__PURE__ */ m("p", {
						className: "color-text-lighter font-default-small",
						style: { padding: "0.5rem" },
						children: "Clique na estrela em ataques, itens ou características para fixá-los aqui."
					}) : /* @__PURE__ */ h("ul", {
						className: "unlist",
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "0.35rem"
						},
						children: [
							c.map((t) => /* @__PURE__ */ m("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-secondary flex1",
									style: { justifyContent: "space-between" },
									disabled: !e.roller,
									onClick: () => {
										e.roller?.attack(t);
									},
									onContextMenu: (n) => {
										i(n, fa({
											onUse: e.roller ? () => e.roller?.attack(t) : void 0,
											onRemoveFavorite: () => {
												e.toggleFavorite(`attack:${t.instanceId}`);
											}
										}), s);
									},
									children: [/* @__PURE__ */ h("span", { children: [
										/* @__PURE__ */ m("i", { className: "fas fa-sword" }),
										" ",
										t.name
									] }), /* @__PURE__ */ m("strong", { children: ki(t.attack.total) })]
								})
							}, `fav-atk-${t.instanceId}`)),
							l.map((e) => /* @__PURE__ */ m("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ h("span", {
									className: "pill pill-medium flex1",
									children: [
										/* @__PURE__ */ m("i", { className: "fas fa-box-open" }),
										" ",
										e.name,
										" ×",
										e.quantity
									]
								})
							}, `fav-item-${e.instanceId}`)),
							u.map((e, t) => /* @__PURE__ */ m("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-secondary flex1",
									style: { justifyContent: "flex-start" },
									onClick: () => {
										o({
											title: e.feature.name,
											text: e.feature.description
										});
									},
									children: [
										/* @__PURE__ */ m("i", { className: "fas fa-star" }),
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
//#endregion
//#region src/projeto-rpg/adapter.ts
function Ta(e) {
	return {
		sign: e < 0 ? "-" : "+",
		value: String(Math.abs(e))
	};
}
var Ea = {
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
function Da(e, t) {
	let n = e.state.characters[t];
	if (n?.portrait) return `vtt-asset://${n.portrait}`;
	for (let n of Object.values(e.state.tokens)) if (n.characterId === t && n.image) return `vtt-asset://${n.image}`;
	return null;
}
function Oa(e) {
	return hi.map((t) => {
		let n = e.abilities[t], r = e.saves[t];
		return {
			key: t,
			abbr: yi[t].short.toUpperCase(),
			label: yi[t].long,
			score: n.total,
			mod: Ta(n.modifier),
			save: Ta(r.total),
			saveProficient: r.proficient,
			stat: n,
			saveStat: r
		};
	});
}
function ka(e) {
	return [...gi].sort((e, t) => bi[e].localeCompare(bi[t], "pt-BR")).map((t) => {
		let n = e.skills[t];
		return {
			key: t,
			label: bi[t],
			ability: n.ability,
			abilityAbbr: yi[n.ability].short.toUpperCase(),
			proficiency: n.proficiency,
			modifier: Ta(n.total),
			passive: n.passive.total,
			stat: n
		};
	});
}
function Aa(e) {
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
function ja(e) {
	return e.senses.map((e) => ({
		key: e.sense,
		label: Mi(e.sense),
		value: e.range,
		units: "ft"
	}));
}
function Ma(e, t) {
	return e.classes.map((n) => {
		let r = e.spellcasting.classes.find((e) => e.classId === n.classId);
		return {
			classId: n.classId,
			name: Oi(n.classId, t),
			...n.subclassId ? { subclassName: Oi(n.subclassId, t) } : {},
			levels: n.level,
			...r ? { spellcasting: {
				ability: yi[r.ability].short.toUpperCase(),
				dc: r.saveDc.total
			} } : {}
		};
	});
}
function Na(e, t) {
	let n = Fi(e.hitDice, t.hitDiceSpent), r = n.reduce((e, t) => e + t.available, 0), i = n.reduce((e, t) => e + t.count, 0);
	return {
		current: r,
		max: i,
		pct: i > 0 ? Math.round(r / i * 100) : 0
	};
}
function Pa(e, t) {
	let n = e.hpMax.total, r = Pi(n, t.hp), i = n > 0 ? Math.max(0, Math.min(100, Math.round(r / n * 100))) : 0;
	return {
		value: r,
		max: n,
		temp: t.hp.temp,
		pct: i
	};
}
function Fa(e, t) {
	return {
		speciesName: t.speciesId ? Oi(t.speciesId, e.names) : null,
		backgroundName: t.backgroundId ? Oi(t.backgroundId, e.names) : null,
		sizeLabel: t.size ? Ni(t.size) : null
	};
}
function Ia(e, t, n) {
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
function La(e, t) {
	let n = e.trim();
	if (!/^[+-]?\d+$/.test(n)) return null;
	if (n.startsWith("+") || n.startsWith("-")) {
		let e = Number(n);
		return Number.isSafeInteger(e) ? { delta: e } : null;
	}
	let r = Number(n);
	return !Number.isSafeInteger(r) || r < 0 ? null : Number.isSafeInteger(r - t) ? { delta: r - t } : null;
}
function Ra(e) {
	let { character: t, sheet: n, adapter: r, roller: i, onError: a } = e, o = t.id, s = async (e) => {
		let t;
		try {
			t = await e;
		} catch (e) {
			t = e instanceof Error ? e.message : String(e);
		}
		return a(t), t;
	}, c = async (e) => {
		let t = e.trim(), i = /^\d+$/.test(t) ? Number(t) : NaN;
		if (!Number.isSafeInteger(i) || i < 1 || i > 1e5) {
			let e = "Informe um máximo de PV inteiro entre 1 e 100000.";
			return a(e), e;
		}
		return s(r.addMaxHpAdjustment(o, i - n.hpMax.total));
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
			let i = La(e, Pi(n.hpMax.total, t.hp));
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
		applyMaxHp: c,
		applyTempMaxStub: (e = "") => c(e),
		setExhaustion: async (e) => {
			let t = Math.max(0, Math.min(6, Math.round(e)));
			return s(r.setExhaustion(o, t));
		},
		setHeroicInspiration: async (e) => s(r.setHeroicInspiration(o, e)),
		toggleCondition: async (e, t) => Ei(e) ? s(r.toggleCondition(o, e, t)) : null,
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
			i ? i.roll({
				kind: "ability",
				ability: e
			}) : s(r.rollCharacterAbility(o, e));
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
//#endregion
//#region src/projeto-rpg/features/custom-item-sections.ts
function za(e, t) {
	return Object.hasOwn(e, t) && e[t]?.trim() || void 0;
}
function Ba(e, t, n, r) {
	let i = [], a = /* @__PURE__ */ new Map();
	for (let o of e) {
		let e = [];
		for (let i of o.rows) {
			let o = za(n, r(i));
			if (!o) {
				e.push(i);
				continue;
			}
			let s = "custom:" + t + ":" + o, c = a.get(s) ?? {
				key: s,
				title: o,
				rows: []
			};
			c.rows.push(i), a.set(s, c);
		}
		e.length && i.push({
			...o,
			rows: e
		});
	}
	return [...i, ...a.values()];
}
//#endregion
//#region src/projeto-rpg/components/GoldHeaderUnderline.tsx
function Va() {
	return /* @__PURE__ */ h("div", {
		role: "presentation",
		className: "gold-header-underline",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ m("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "14",
				height: "9",
				viewBox: "0 0 14 9",
				fill: "none",
				children: /* @__PURE__ */ m("path", {
					d: "M0.5 4.42259V7.42259C0.5 7.42259 6 4.42297 14 4.42259C22 4.42221 0.5 4.42259 0.5 4.42259Z",
					stroke: "var(--line-color)"
				})
			}),
			/* @__PURE__ */ m("svg", {
				className: "middle",
				xmlns: "http://www.w3.org/2000/svg",
				height: "9",
				viewBox: "0 0 1 9",
				fill: "none",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ m("path", {
					d: "M0 4.42259H1",
					stroke: "var(--line-color)"
				})
			}),
			/* @__PURE__ */ m("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "14",
				height: "9",
				viewBox: "0 0 14 9",
				fill: "none",
				children: /* @__PURE__ */ m("path", {
					d: "M 0.00338251,4.42259 H 13.5 V 1.42242 C 8.5,3.03931 5.2033825,4.42259 0.00338251,4.42259 Z",
					stroke: "var(--line-color)"
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/SheetWindow.tsx
function Ha({ sheetClass: e, itemLayout: t = !1, sheetId: n, floating: r = !1, title: i, subtitle: a, iconClass: o = "fas fa-scroll", theme: s, onToggleTheme: c, canEdit: l = !1, unlocked: d = !1, onToggleUnlocked: f, headerControls: g = [], controlContext: _, extraHeaderActions: v, errorBanner: y, onDismissError: b, onClose: S, children: w }) {
	let { scope: T } = B(), E = u(null);
	x(E, r, S);
	let D = /* @__PURE__ */ h("div", {
		className: `tidy5e-sheet application quadrone ${e}${t ? " item-layout" : ""} themed ${s}${r ? " floating" : ""}`,
		...n ? { "data-tidy-sheet-id": n } : {},
		"data-tidy-theme-scope": T ? se(T) : void 0,
		ref: E,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !r,
		"aria-label": i,
		children: [/* @__PURE__ */ h("div", {
			className: "window-header",
			children: [/* @__PURE__ */ m("div", {
				className: "window-header-left",
				children: t ? /* @__PURE__ */ h("div", {
					className: "header-over-sidebar theme-dark",
					children: [/* @__PURE__ */ m("i", {
						className: `${o} color-text-gold`,
						"aria-hidden": "true"
					}), /* @__PURE__ */ m("span", {
						className: "header-item-type-label truncate",
						title: a,
						children: a
					})]
				}) : /* @__PURE__ */ h(p, { children: [
					/* @__PURE__ */ m("i", { className: `${o} color-text-gold` }),
					/* @__PURE__ */ m("h2", {
						className: "window-title",
						children: i
					}),
					a && /* @__PURE__ */ h("span", {
						className: "font-default-small color-text-lighter",
						children: [
							"(",
							a,
							")"
						]
					})
				] })
			}), /* @__PURE__ */ h("div", {
				className: "window-controls",
				children: [
					g.map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						className: "header-control",
						title: e.label,
						"aria-label": e.label,
						onClick: () => {
							C(e.id, e.onClick, _);
						},
						children: [/* @__PURE__ */ m("i", { className: e.icon }), /* @__PURE__ */ m("span", { children: e.label })]
					}, e.id)),
					v,
					l && f && /* @__PURE__ */ h("button", {
						type: "button",
						className: `header-control${d ? " active" : ""}`,
						title: d ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						onClick: f,
						children: [/* @__PURE__ */ m("i", { className: `fas fa-${d ? "lock-open" : "lock"}` }), /* @__PURE__ */ m("span", { children: d ? "Edição" : "Jogo" })]
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						className: "header-control",
						title: s === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
						onClick: c,
						children: /* @__PURE__ */ m("i", { className: `fas fa-${s === "theme-dark" ? "sun" : "moon"}` })
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						className: "header-control",
						"aria-label": "Fechar ficha",
						title: "Fechar ficha (Esc)",
						onClick: S,
						children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
					})
				]
			})]
		}), /* @__PURE__ */ h("div", {
			className: "window-content",
			children: [y && /* @__PURE__ */ h("div", {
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
					/* @__PURE__ */ m("i", { className: "fas fa-triangle-exclamation" }),
					/* @__PURE__ */ m("span", {
						className: "flex1 font-default-small",
						children: y
					}),
					b && /* @__PURE__ */ m("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Dispensar aviso",
						onClick: b,
						children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
					})
				]
			}), w]
		})]
	});
	return /* @__PURE__ */ m(sa, { children: r ? D : /* @__PURE__ */ m("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && S();
		},
		children: D
	}) });
}
//#endregion
//#region src/projeto-rpg/applications/Dialogs.tsx
function Ua({ title: e, subtitle: t, dialogClass: n = "", iconClass: r = "fas fa-window-maximize", confirmLabel: i, cancelLabel: a = "Fechar", onConfirm: o, onClose: s, api: c = mi, children: l }) {
	let [u, f] = d(c.config.defaultTheme);
	return /* @__PURE__ */ h(Ha, {
		sheetClass: `dialog ${n}`,
		title: e,
		subtitle: t,
		iconClass: r,
		theme: u,
		onToggleTheme: () => {
			f((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: s,
		children: [/* @__PURE__ */ m("div", {
			className: "dialog-content-container flexcol",
			children: l
		}), /* @__PURE__ */ h("footer", {
			className: "button-bar",
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-secondary",
				onClick: s,
				children: a
			}), o && i && /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-primary",
				onClick: o,
				children: i
			})]
		})]
	});
}
function Wa({ entry: e, canEdit: t = !0, onSave: n, onDelete: r, onClose: i }) {
	let [a, o] = d(e.title), [s, c] = d(e.content);
	return /* @__PURE__ */ m(Ua, {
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
		children: /* @__PURE__ */ h("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [
				/* @__PURE__ */ h("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ m("span", {
						className: "font-label-medium color-text-gold",
						children: "Título"
					}), /* @__PURE__ */ m("input", {
						type: "text",
						disabled: !t,
						value: a,
						onChange: (e) => {
							o(e.target.value);
						},
						className: "dialog-text-field"
					})]
				}),
				/* @__PURE__ */ h("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ m("span", {
						className: "font-label-medium color-text-gold",
						children: "Conteúdo"
					}), /* @__PURE__ */ m("textarea", {
						rows: 14,
						disabled: !t,
						value: s,
						onChange: (e) => {
							c(e.target.value);
						},
						className: "dialog-textarea"
					})]
				}),
				t && r && /* @__PURE__ */ m("div", { children: /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						r(), i();
					},
					children: [/* @__PURE__ */ m("i", { className: "fas fa-trash" }), " Excluir Anotação"]
				}) })
			]
		})
	});
}
function Ga({ itemName: e, currentSection: t, availableSections: n, onSelectSection: r, onClose: i }) {
	let [a, o] = d(t ?? ""), [s, c] = d(""), l = (e) => {
		r(e), i();
	};
	return /* @__PURE__ */ h(Ua, {
		dialogClass: "tidy-section-selector-application scrollable-window-content",
		title: "Escolher seção",
		subtitle: e,
		iconClass: "fas fa-folder-open",
		onClose: i,
		children: [
			/* @__PURE__ */ m("h2", { children: "Seções" }),
			/* @__PURE__ */ m("form", {
				onSubmit: (e) => {
					e.preventDefault(), e.stopPropagation(), a.trim() && l(a.trim());
				},
				children: /* @__PURE__ */ h("fieldset", { children: [/* @__PURE__ */ h("legend", { children: ["Criar nova", /* @__PURE__ */ m(Va, {})] }), /* @__PURE__ */ h("div", {
					className: "flexrow button-bar",
					children: [/* @__PURE__ */ m("input", {
						type: "text",
						className: "flex2",
						"aria-label": "Nome da nova seção",
						placeholder: "Nome da seção",
						value: a,
						onFocus: (e) => e.currentTarget.select(),
						onChange: (e) => o(e.target.value)
					}), /* @__PURE__ */ m("button", {
						type: "submit",
						className: "button flex1",
						disabled: !a.trim(),
						children: "Salvar"
					})]
				})] })
			}),
			/* @__PURE__ */ h("fieldset", { children: [
				/* @__PURE__ */ h("legend", { children: ["Seções existentes", /* @__PURE__ */ m(Va, {})] }),
				/* @__PURE__ */ h("search", {
					className: "clearable-input",
					children: [/* @__PURE__ */ h("span", {
						className: "icon-and-input",
						children: [/* @__PURE__ */ m("i", { className: "fa-fw fa-solid fa-magnifying-glass" }), /* @__PURE__ */ m("input", {
							type: "text",
							"aria-label": "Buscar seção",
							value: s,
							onChange: (e) => c(e.target.value)
						})]
					}), s && /* @__PURE__ */ m("button", {
						type: "button",
						className: "unbutton clear-input",
						"aria-label": "Limpar busca",
						onClick: () => c(""),
						children: /* @__PURE__ */ m("i", { className: "fas fa-xmark fa-fw" })
					})]
				}),
				/* @__PURE__ */ h("section", {
					className: "existing-sections",
					children: [/* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-toggle${t ? "" : " button-primary"}`,
						onClick: () => l(null),
						children: [!t && /* @__PURE__ */ m("i", { className: "fa-solid fa-check" }), " Usar padrão"]
					}), n.filter((e) => e.toLocaleLowerCase("pt-BR").includes(s.trim().toLocaleLowerCase("pt-BR"))).map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-toggle${t === e ? " active" : ""}`,
						onClick: () => l(e),
						children: [
							t === e && /* @__PURE__ */ m("i", { className: "fa-solid fa-check" }),
							" ",
							e
						]
					}, e))]
				})
			] })
		]
	});
}
function Ka({ className: e, currentFormula: t, derivedValue: n, onSave: r, onClose: i }) {
	let [a, o] = d(t);
	return /* @__PURE__ */ m(Ua, {
		title: "Máximo de Magias Preparadas",
		subtitle: e,
		iconClass: "fas fa-wand-sparkles",
		confirmLabel: "Salvar",
		onConfirm: () => {
			r(a.trim()), i();
		},
		onClose: i,
		children: /* @__PURE__ */ h("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [/* @__PURE__ */ h("p", {
				className: "font-default-small color-text-lighter",
				style: { margin: 0 },
				children: [
					"Valor calculado pelas regras: ",
					/* @__PURE__ */ m("strong", { children: n }),
					". Informe uma fórmula ou número personalizado (deixe em branco para usar o valor padrão)."
				]
			}), /* @__PURE__ */ m("input", {
				type: "text",
				placeholder: `Padrão (${n})`,
				value: a,
				onChange: (e) => {
					o(e.target.value);
				},
				className: "dialog-text-field"
			})]
		})
	});
}
//#endregion
//#region src/projeto-rpg/components/SectionAssignmentAction.tsx
function qa({ controls: e, id: t, name: n }) {
	let [r, i] = d(!1), a = za(e.customSections.assignments, t), o = [...new Set(Object.values(e.customSections.assignments).map((e) => e.trim()).filter(Boolean))].sort((e, t) => e.localeCompare(t, "pt-BR"));
	return /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("button", {
		type: "button",
		className: "button button-borderless button-icon-only",
		"aria-label": "Escolher seção: " + n,
		title: "Escolher seção",
		onClick: () => i(!0),
		children: /* @__PURE__ */ m("i", { className: "fas fa-folder-open" })
	}), r && typeof document < "u" && g(/* @__PURE__ */ m(Ga, {
		itemName: n,
		currentSection: a,
		availableSections: o,
		onSelectSection: (n) => e.customSections.assignSection(t, n),
		onClose: () => i(!1)
	}), document.body)] });
}
//#endregion
//#region src/projeto-rpg/components/RowActionsColumn.tsx
function Ja({ keys: e, renderers: n }) {
	return /* @__PURE__ */ m(p, { children: e.map((e) => {
		let r = Object.hasOwn(n, e) ? n[e] : void 0;
		return r ? /* @__PURE__ */ m(t, { children: r() }, e) : null;
	}) });
}
//#endregion
//#region src/projeto-rpg/features/row-actions.ts
function Ya(e, t, n = e.map((e) => e.key)) {
	let r = new Map(e.map((e) => [e.key, e]));
	return [...new Set(n)].filter((e) => {
		let n = r.get(e);
		return n !== void 0 && (n.condition?.(t) ?? !0);
	});
}
function Xa(e) {
	return 1.5 * e + .1875;
}
function Za(e, t, n = []) {
	return Xa(e.reduce((e, n) => Math.max(e, t(n).length), Math.max(1, n.length)));
}
var Qa = [
	{ key: "favorite" },
	{
		key: "inspect",
		condition: (e) => e.inspect
	},
	{
		key: "read",
		condition: (e) => e.editable && e.read
	},
	{
		key: "use",
		condition: (e) => e.editable && e.use
	},
	{
		key: "equip",
		condition: (e) => e.editable && e.equip
	},
	{
		key: "attune",
		condition: (e) => e.editable && e.attune
	},
	{
		key: "remove",
		condition: (e) => e.editable
	},
	{ key: "section" }
], $a = [
	{ key: "favorite" },
	{
		key: "attack",
		condition: (e) => e
	},
	{
		key: "damage",
		condition: (e) => e
	},
	{
		key: "critical",
		condition: (e) => e
	},
	{ key: "section" }
], eo = [
	{ key: "favorite" },
	{ key: "inspect" },
	{ key: "section" }
], to = [
	{
		key: "prepare",
		condition: (e) => e.prepare
	},
	{ key: "favorite" },
	{
		key: "cast",
		condition: (e) => e.cast
	},
	{ key: "section" }
];
//#endregion
//#region src/projeto-rpg/features/sections-and-columns.ts
function no(e, t, n = 220) {
	if (t <= 0) return [...e];
	let r = Math.max(0, t - n), i = e.filter((e) => e.required), a = e.filter((e) => !e.required).sort((e, t) => t.priority - e.priority), o = i.reduce((e, t) => e + t.widthPx, 0), s = new Set(i.map((e) => e.key));
	for (let e of a) o + e.widthPx <= r && (s.add(e.key), o += e.widthPx);
	return e.filter((e) => s.has(e.key));
}
function ro(e, t, n) {
	return n ? oe(e, n, t) : `${e}:${t}`;
}
function io(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		return t ? JSON.parse(t) : void 0;
	} catch {
		return;
	}
}
function ao(e, t) {
	try {
		globalThis.localStorage?.setItem(e, JSON.stringify(t));
	} catch {}
}
function oo(e, t) {
	let [n, r] = d(() => ({
		key: e,
		value: t(e),
		dirty: !1
	})), a = n.key === e ? n : {
		key: e,
		value: t(e),
		dirty: !1
	};
	a !== n && r(a), o(() => {
		n.key === e && n.dirty && ao(e, n.value);
	}, [e, n]);
	let s = i((t) => {
		r((n) => n.key === e ? {
			key: e,
			value: t(n.value),
			dirty: !0
		} : n);
	}, [e]);
	return [a.value, s];
}
var so = "tidy5e:projeto-rpg:custom-sections";
function co(e) {
	let t = io(e);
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
function lo(e, t) {
	return co(ro(so, e, t));
}
function uo(e, t, n) {
	ao(ro(so, e, n), t);
}
function fo(e) {
	let { scope: t } = B(), [n, r] = oo(ro(so, e, t), co), a = i((e, t) => {
		r((n) => {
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
	}, [r]), o = i((e) => {
		r((t) => ({
			...t,
			sectionOrder: [...e]
		}));
	}, [r]);
	return {
		assignments: n.assignments,
		sectionOrder: n.sectionOrder,
		assignSection: a,
		setSectionOrder: o
	};
}
var po = "tidy5e:projeto-rpg:pins";
function mo(e) {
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
function ho(e) {
	let t = io(e);
	return Array.isArray(t) ? t.filter(mo) : [];
}
function go(e, t) {
	return ho(ro(po, e, t));
}
function _o(e) {
	let { scope: t } = B(), [n, r] = oo(ro(po, e, t), ho);
	return {
		pins: n,
		togglePin: i((e) => {
			r((t) => t.some((t) => t.id === e.id) ? t.filter((t) => t.id !== e.id) : [...t, e]);
		}, [r]),
		reorderPins: i((e) => {
			r(() => [...e]);
		}, [r]),
		isPinned: i((e) => n.some((t) => t.id === e), [n])
	};
}
function vo(e) {
	let t = B(), [n] = _e("sectionExpansionState"), r = Object.hasOwn(n, e) ? n[e] ?? {} : {}, a = i((e, t = !0) => Object.hasOwn(r, e) ? r[e] ?? t : t, [r]), o = i((n) => {
		let r = t.get("sectionExpansionState"), i = Object.hasOwn(r, e) ? r[e] ?? {} : {};
		t.set("sectionExpansionState", {
			...r,
			[e]: n(i)
		});
	}, [t, e]);
	return {
		isExpanded: a,
		toggle: i((e, t = !0) => {
			o((n) => ({
				...n,
				[e]: !(Object.hasOwn(n, e) ? n[e] ?? t : t)
			}));
		}, [o]),
		expandAll: i((e) => {
			o((t) => ({
				...t,
				...Object.fromEntries(e.map((e) => [e, !0]))
			}));
		}, [o]),
		collapseAll: i((e) => {
			o((t) => ({
				...t,
				...Object.fromEntries(e.map((e) => [e, !1]))
			}));
		}, [o])
	};
}
//#endregion
//#region src/projeto-rpg/features/table-layout.ts
var yo = () => ({
	order: [],
	hidden: []
}), bo = () => ({
	sections: yo(),
	columns: {},
	actions: {}
}), xo = [
	"attack",
	"inventory",
	"spell",
	"feature",
	"container"
];
function So(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Co(e) {
	return Array.isArray(e) ? [...new Set(e.filter((e) => typeof e == "string"))] : [];
}
function wo(e) {
	return So(e) ? {
		order: Co(e.order),
		hidden: Co(e.hidden)
	} : yo();
}
function To(e) {
	if (!So(e)) return bo();
	let t = (e) => Object.fromEntries(So(e) ? xo.filter((t) => Object.hasOwn(e, t)).map((t) => [t, wo(e[t])]) : []);
	return {
		sections: wo(e.sections),
		columns: t(e.columns),
		actions: t(e.actions)
	};
}
function Eo(e) {
	try {
		return To(JSON.parse(globalThis.localStorage?.getItem(e) ?? "null"));
	} catch {
		return bo();
	}
}
function Do(e, t) {
	let { scope: n } = B(), r = "tidy5e:projeto-rpg:table-layout", i = JSON.stringify([e, t]);
	return oo(n ? oe(r, n, i) : r + ":" + i, Eo);
}
function Oo(e, t, n = !1) {
	if (!t) return [...e];
	let r = new Map(t.order.map((e, t) => [e, t]));
	return e.filter((e) => n || !t.hidden.includes(e.key)).sort((e, t) => (r.get(e.key) ?? Infinity) - (r.get(t.key) ?? Infinity));
}
function ko(e, t) {
	return Oo(e.map((e) => ({ key: e })), t, !0).map((e) => e.key);
}
function Ao(e) {
	return e.startsWith("custom:attack:") ? "attack" : e.startsWith("custom:spell:") ? "spell" : e.startsWith("custom:feature:") ? "feature" : e === "attacks" ? "attack" : e.startsWith("spell:") ? "spell" : e.startsWith("feature:") ? "feature" : e.startsWith("containers:") || e.startsWith("container-items:") ? "container" : "inventory";
}
var jo = {
	attack: "Ataques",
	inventory: "Inventário",
	spell: "Magias",
	feature: "Características",
	container: "Recipientes"
}, Mo = {
	attack: [
		{
			key: "roll",
			label: "Acerto"
		},
		{
			key: "formula",
			label: "Dano"
		},
		{
			key: "range",
			label: "Alcance"
		}
	],
	inventory: [{
		key: "quantity",
		label: "Quantidade"
	}, {
		key: "weight",
		label: "Peso"
	}],
	container: [{
		key: "quantity",
		label: "Quantidade"
	}, {
		key: "weight",
		label: "Peso"
	}],
	spell: [
		{
			key: "components",
			label: "Componentes"
		},
		{
			key: "school",
			label: "Escola"
		},
		{
			key: "castingTime",
			label: "Tempo"
		},
		{
			key: "target",
			label: "Alvo"
		},
		{
			key: "range",
			label: "Alcance"
		},
		{
			key: "roll",
			label: "Rolagem"
		}
	],
	feature: []
}, No = {
	section: "Escolher seção",
	favorite: "Favorito",
	inspect: "Inspecionar",
	read: "Ler pergaminho",
	use: "Usar",
	equip: "Equipar",
	attune: "Sintonizar",
	remove: "Remover",
	attack: "Atacar",
	damage: "Rolar dano",
	critical: "Rolar dano crítico",
	cast: "Conjurar",
	prepare: "Preparar magia"
};
//#endregion
//#region src/projeto-rpg/components/FieldToggle.tsx
function Po({ checked: e, disabled: t, label: n, onChange: r }) {
	return /* @__PURE__ */ h("label", {
		className: `field-toggle${t ? " disabled" : ""}`,
		children: [
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "checked-icon",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 448 512",
				children: /* @__PURE__ */ m("path", { d: "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "unchecked-icon",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 384 512",
				children: /* @__PURE__ */ m("path", { d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" })
			}),
			/* @__PURE__ */ m("svg", {
				"aria-hidden": "true",
				className: "thumb",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 512 512",
				children: /* @__PURE__ */ m("path", { d: "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z" })
			}),
			/* @__PURE__ */ m("input", {
				type: "checkbox",
				className: "toggle hidden",
				checked: e,
				disabled: t,
				"aria-label": n,
				onChange: r
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/TableOptions.tsx
var Fo = {
	attack: $a.map(({ key: e }) => ({
		key: e,
		label: No[e] ?? e
	})),
	inventory: Qa.map(({ key: e }) => ({
		key: e,
		label: No[e] ?? e
	})),
	feature: eo.map(({ key: e }) => ({
		key: e,
		label: No[e] ?? e
	})),
	spell: to.map(({ key: e }) => ({
		key: e,
		label: No[e] ?? e
	})),
	container: []
}, Io = {
	actions: [
		"attack",
		"inventory",
		"spell",
		"feature"
	],
	inventory: ["inventory", "container"],
	features: ["feature"],
	spellbook: ["spell"]
};
function Lo({ entries: e, value: t, onChange: n, visibility: r }) {
	let [i, a] = d(null), [o, s] = d(null), c = Oo(e, t, !0), l = c.findIndex((e) => e.key === i), u = (e, r) => {
		if (e < 0 || r < 0 || e >= c.length || r >= c.length || e === r) return;
		let i = c.map((e) => e.key), [a] = i.splice(e, 1);
		a !== void 0 && (i.splice(r, 0, a), n({
			...t,
			order: [...i, ...t.order.filter((e) => !i.includes(e))]
		}));
	};
	return /* @__PURE__ */ h("fieldset", {
		className: "sortable-listbox",
		children: [/* @__PURE__ */ h("div", {
			className: "sortable-listbox-header",
			children: [/* @__PURE__ */ m("span", {
				className: "sortable-listbox-header-label font-label-medium tabs-label",
				children: "Nome"
			}), r && /* @__PURE__ */ m("span", {
				className: "sortable-listbox-header-label font-label-medium visibility-label",
				children: "Mostrar"
			})]
		}), /* @__PURE__ */ h("div", {
			className: "sortable-listbox-body",
			children: [/* @__PURE__ */ h("div", {
				className: "controls",
				children: [/* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-primary button-icon-only",
					"aria-label": "Mover para cima",
					disabled: l <= 0,
					onClick: () => u(l, l - 1),
					children: /* @__PURE__ */ m("i", { className: "fas fa-arrow-up" })
				}), /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-primary button-icon-only",
					"aria-label": "Mover para baixo",
					disabled: l < 0 || l >= c.length - 1,
					onClick: () => u(l, l + 1),
					children: /* @__PURE__ */ m("i", { className: "fas fa-arrow-down" })
				})]
			}), /* @__PURE__ */ m("ul", {
				className: "sortable-listbox-items-list",
				role: "listbox",
				tabIndex: 0,
				"aria-label": "Ordem",
				onKeyDown: (e) => {
					if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
					e.preventDefault();
					let t = e.key === "ArrowUp" ? -1 : 1;
					e.altKey ? u(l, l + t) : a(c[Math.max(0, Math.min(c.length - 1, l + t))]?.key ?? null);
				},
				children: c.map((e) => /* @__PURE__ */ h("li", {
					role: "option",
					"aria-selected": i === e.key,
					draggable: !0,
					className: `listbox-item${i === e.key ? " focused theme-dark" : ""}${t.hidden.includes(e.key) && r ? " marked-as-hidden" : ""}`,
					onClick: () => a(e.key),
					onDragStart: (t) => {
						s(e.key), t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.key);
					},
					onDragEnd: () => s(null),
					onDragOver: (e) => {
						o !== null && e.preventDefault();
					},
					onDrop: (t) => {
						o !== null && (t.preventDefault(), u(c.findIndex((e) => e.key === o), c.findIndex((t) => t.key === e.key)), s(null));
					},
					children: [
						/* @__PURE__ */ m("i", {
							className: "drag-grip fa-solid fa-grip-lines fa-fw",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ m("span", {
							className: "tabs-label flex1",
							children: e.label
						}),
						r && /* @__PURE__ */ m("div", {
							className: "tab-visibility-switch",
							children: /* @__PURE__ */ m(Po, {
								checked: !t.hidden.includes(e.key),
								disabled: !1,
								label: "Mostrar " + e.label,
								onChange: () => n({
									...t,
									hidden: t.hidden.includes(e.key) ? t.hidden.filter((t) => t !== e.key) : [...t.hidden, e.key]
								})
							})
						})
					]
				}, e.key))
			})]
		})]
	});
}
function Ro({ tab: e, sections: t, layout: n, onSave: r, onClose: i }) {
	let [a, o] = d(n);
	return /* @__PURE__ */ h(Ua, {
		title: "Configurar aba",
		iconClass: "fas fa-gear",
		dialogClass: "sheet-tab-configuration",
		confirmLabel: "Salvar",
		cancelLabel: "Cancelar",
		onClose: i,
		onConfirm: () => {
			r(a), i();
		},
		children: [
			/* @__PURE__ */ h("fieldset", {
				className: "section-config-container",
				children: [/* @__PURE__ */ h("legend", { children: ["Seções", /* @__PURE__ */ m(Va, {})] }), /* @__PURE__ */ m(Lo, {
					entries: t,
					value: a.sections,
					visibility: !0,
					onChange: (e) => o((t) => ({
						...t,
						sections: e
					}))
				})]
			}),
			(Io[e] ?? []).map((e) => /* @__PURE__ */ h("fieldset", { children: [
				/* @__PURE__ */ h("legend", { children: [jo[e], /* @__PURE__ */ m(Va, {})] }),
				Mo[e].length > 0 && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("h3", {
					className: "font-title-small",
					children: "Colunas"
				}), /* @__PURE__ */ m(Lo, {
					entries: Mo[e],
					value: a.columns[e] ?? yo(),
					visibility: !0,
					onChange: (t) => o((n) => ({
						...n,
						columns: {
							...n.columns,
							[e]: t
						}
					}))
				})] }),
				Fo[e].length > 0 && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("h3", {
					className: "font-title-small",
					children: "Ordem das ações"
				}), /* @__PURE__ */ m(Lo, {
					entries: Fo[e],
					value: a.actions[e] ?? yo(),
					visibility: !1,
					onChange: (t) => o((n) => ({
						...n,
						actions: {
							...n.actions,
							[e]: t
						}
					}))
				})] })
			] }, e)),
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-secondary",
				onClick: () => o(bo()),
				children: "Restaurar padrões"
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/QuadronePrimitives.tsx
function zo({ value: e, max: t, variant: n = "hit-points", label: r, title: i, onClick: a }) {
	let o = t > 0 ? Math.max(0, Math.min(100, Math.round(e / t * 100))) : 0;
	return /* @__PURE__ */ m("div", {
		className: `meter progress ${n}`,
		style: { "--bar-percentage": `${o}%` },
		title: i,
		children: a ? /* @__PURE__ */ m("button", {
			type: "button",
			className: "label pointer",
			onClick: a,
			children: r ?? /* @__PURE__ */ h(p, { children: [
				/* @__PURE__ */ m("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ m("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ m("div", {
					className: "max",
					children: t
				})
			] })
		}) : /* @__PURE__ */ m("span", {
			className: "label",
			children: r ?? /* @__PURE__ */ h(p, { children: [
				/* @__PURE__ */ m("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ m("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ m("div", {
					className: "max",
					children: t
				})
			] })
		})
	});
}
function Bo({ current: e, max: t, canEdit: n = !1, label: r, onChange: i }) {
	return t <= 0 ? null : /* @__PURE__ */ m("div", {
		className: "pips flexrow",
		role: "group",
		"aria-label": r ?? "Usos",
		style: { gap: "0.2rem" },
		children: Array.from({ length: t }, (a, o) => {
			let s = o < e;
			return /* @__PURE__ */ m("button", {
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
function Vo({ checked: e, label: t, disabled: n = !1, onChange: r }) {
	return /* @__PURE__ */ h("label", {
		className: "tidy-switch flexrow",
		style: {
			gap: "0.45rem",
			cursor: n ? "default" : "pointer"
		},
		children: [/* @__PURE__ */ m("input", {
			type: "checkbox",
			checked: e,
			disabled: n,
			onChange: (e) => {
				r(e.target.checked);
			}
		}), t && /* @__PURE__ */ m("span", {
			className: "font-label-medium",
			children: t
		})]
	});
}
function Ho({ sectionKey: e, title: t, icon: n, count: r, open: i, onToggle: a, onContextMenu: o, headerColumns: s, children: c }) {
	return /* @__PURE__ */ h("section", {
		className: "tidy-table",
		"data-tidy-section-key": e,
		children: [/* @__PURE__ */ h("header", {
			className: "tidy-table-header-row theme-dark",
			onContextMenu: o,
			children: [/* @__PURE__ */ h("button", {
				type: "button",
				className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
				style: {
					gap: "0.4rem",
					flex: "1 1 0%"
				},
				"aria-expanded": i,
				onClick: a,
				children: [
					/* @__PURE__ */ m("i", { className: `fas fa-chevron-${i ? "down" : "right"} font-default-small` }),
					n && /* @__PURE__ */ m("i", { className: n }),
					/* @__PURE__ */ m("h3", { children: t }),
					r !== void 0 && /* @__PURE__ */ m("span", {
						className: "table-header-count",
						children: r
					})
				]
			}), s]
		}), i && /* @__PURE__ */ m("div", {
			className: "item-table-body",
			children: c
		})]
	});
}
function Uo({ open: e, children: t }) {
	return e ? /* @__PURE__ */ m("div", {
		className: "item-summary",
		style: {
			padding: "0.45rem 0.75rem 0.6rem 1.75rem",
			borderTop: "1px solid rgba(159, 146, 117, 0.18)",
			background: "rgba(0, 0, 0, 0.14)"
		},
		children: t
	}) : null;
}
function Wo({ items: e, size: t = "small" }) {
	return e.length === 0 ? null : /* @__PURE__ */ m("ul", {
		className: "pills",
		children: e.map((e) => /* @__PURE__ */ m("li", {
			className: `pill pill-${t}`,
			children: /* @__PURE__ */ m("span", {
				className: "label font-label-small",
				children: e
			})
		}, e))
	});
}
function Go({ title: e, subtitle: t, badge: n, icon: r = "fas fa-star", onClick: i, onUnpin: a, onContextMenu: o }) {
	return /* @__PURE__ */ h("div", {
		className: "pin-card flexrow",
		style: {
			padding: "0.35rem 0.55rem",
			gap: "0.45rem",
			borderRadius: "5px",
			background: "var(--t5e-component-card-default, rgba(0,0,0,0.2))",
			border: "1px solid rgba(159, 146, 117, 0.3)"
		},
		onContextMenu: o,
		children: [/* @__PURE__ */ h("button", {
			type: "button",
			className: "unbutton flexrow flex1",
			style: {
				gap: "0.45rem",
				textAlign: "left",
				minWidth: 0
			},
			onClick: i,
			children: [
				/* @__PURE__ */ m("i", { className: `${r} color-text-gold` }),
				/* @__PURE__ */ h("div", {
					className: "flexcol flex1",
					style: { minWidth: 0 },
					children: [/* @__PURE__ */ m("span", {
						className: "font-label-medium color-text-default truncate",
						children: e
					}), t && /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-lighter truncate",
						children: t
					})]
				}),
				n && /* @__PURE__ */ m("strong", {
					className: "font-data-medium color-text-gold",
					children: n
				})
			]
		}), a && /* @__PURE__ */ m("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			title: "Desafixar",
			"aria-label": "Desafixar",
			onClick: a,
			children: /* @__PURE__ */ m("i", { className: "fas fa-times font-default-small color-text-lighter" })
		})]
	});
}
function Ko() {
	return /* @__PURE__ */ m("div", {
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
function qo({ value: e, placeholder: t, onChange: n, trailing: r }) {
	return /* @__PURE__ */ h("div", {
		className: "action-bar flexrow",
		style: { gap: "0.5rem" },
		children: [/* @__PURE__ */ h("div", {
			className: "search-container flex1",
			children: [
				/* @__PURE__ */ m("i", { className: "fas fa-search" }),
				/* @__PURE__ */ m("input", {
					type: "search",
					className: "search uninput",
					placeholder: t,
					value: e,
					onChange: (e) => {
						n(e.target.value);
					}
				}),
				e !== "" && /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Limpar busca",
					onClick: () => {
						n("");
					},
					children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
				})
			]
		}), r]
	});
}
function Jo(e) {
	let [t, n] = d(0);
	return o(() => {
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
//#endregion
//#region src/projeto-rpg/components/TidyItemTable.tsx
function Yo(e, t, n, r, i = 12.5) {
	if (t <= 0 || n <= 0) return [...e];
	let a = t / n - r, o = /* @__PURE__ */ new Set();
	for (let t of [...e].sort((e, t) => t.priority - e.priority)) a -= t.widthRems, a < i && o.add(t.key);
	return e.filter((e) => !o.has(e.key));
}
function Xo(e, t) {
	let [n, r] = Do(e, t), i = fo(JSON.stringify([e, t])), [a, o] = d(""), [s, c] = d("original"), [l, u] = d(/* @__PURE__ */ new Set());
	return {
		search: a,
		setSearch: o,
		sort: s,
		setSort: c,
		collapsed: l,
		toggle: (e) => u((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		}),
		allCollapsed: (e) => e.length > 0 && e.every((e) => l.has(e)),
		toggleAll: (e) => u((t) => {
			let n = new Set(t), r = e.every((e) => t.has(e));
			for (let t of e) r ? n.delete(t) : n.add(t);
			return n;
		}),
		tab: t,
		layout: n,
		updateLayout: r,
		customSections: i,
		orderSections: (e) => Oo(e, n.sections),
		actionKeys: (e, t) => ko(t, n.actions[e])
	};
}
function Zo(e, t, n) {
	return t === "name" ? [...e].sort((e, t) => n(e).localeCompare(n(t), "pt-BR")) : [...e];
}
function Qo(e, ...t) {
	let n = e.trim().toLocaleLowerCase("pt-BR");
	return !n || t.some((e) => e.toLocaleLowerCase("pt-BR").includes(n));
}
function $o({ controls: e, sectionKeys: t, configSections: n, children: r, placeholder: i = "Buscar…" }) {
	let [a, o] = d(!1), s = t.filter((t) => !e.layout.sections.hidden.includes(t)), c = e.allCollapsed(s);
	return /* @__PURE__ */ h("section", {
		className: "action-bar tidy-shared-action-bar",
		"data-tidy-sheet-part": "action-bar",
		children: [
			/* @__PURE__ */ m("button", {
				type: "button",
				className: `button button-secondary button-icon-only expand-button button-toggle ${c ? "collapsed" : "expanded"}`,
				"aria-label": c ? "Expandir todas as seções" : "Recolher todas as seções",
				title: c ? "Expandir todas as seções" : "Recolher todas as seções",
				disabled: s.length === 0,
				onClick: () => e.toggleAll(s),
				children: /* @__PURE__ */ m("i", {
					className: "expand-button-indicator fas fa-angles-down fa-fw",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ h("search", {
				className: "clearable-input",
				children: [/* @__PURE__ */ h("span", {
					className: "icon-and-input",
					children: [/* @__PURE__ */ m("i", {
						className: "fa-fw fa-solid fa-magnifying-glass",
						"aria-hidden": "true"
					}), /* @__PURE__ */ m("input", {
						type: "text",
						"aria-label": i,
						placeholder: i,
						value: e.search,
						onChange: (t) => e.setSearch(t.target.value)
					})]
				}), e.search && /* @__PURE__ */ m("button", {
					type: "button",
					className: "unbutton clear-input",
					"aria-label": "Limpar busca",
					onClick: () => e.setSearch(""),
					children: /* @__PURE__ */ m("i", { className: "fas fa-xmark fa-fw" })
				})]
			}),
			r,
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-secondary button-icon-only",
				"aria-label": e.sort === "name" ? "Restaurar ordem original" : "Ordenar por nome",
				title: e.sort === "name" ? "Restaurar ordem original" : "Ordenar por nome",
				onClick: () => e.setSort((e) => e === "name" ? "original" : "name"),
				children: /* @__PURE__ */ m("i", {
					className: `fas ${e.sort === "name" ? "fa-arrow-down-a-z" : "fa-arrow-down-1-9"}`,
					"aria-hidden": "true"
				})
			}),
			n && /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-icon-only",
				"aria-label": "Configurar aba",
				title: "Configurar aba",
				onClick: () => o(!0),
				children: /* @__PURE__ */ m("i", { className: "fas fa-gear" })
			}),
			a && n && typeof document < "u" && g(/* @__PURE__ */ m(Ro, {
				tab: e.tab,
				sections: n,
				layout: e.layout,
				onSave: (t) => e.updateLayout(() => t),
				onClose: () => o(!1)
			}), document.body)
		]
	});
}
function es(e) {
	return { "--tidy-table-column-width": e + "rem" };
}
function ts({ sectionKey: e, title: t, rows: n, columns: r = [], actionWidthRems: i = 0, controls: a, renderRow: o, className: s = "", empty: c, headerEnd: l }) {
	let d = u(null), f = Jo(d), p = typeof document > "u" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, g = Yo(Oo(r, a.layout.columns[Ao(e)]), f, p, i), _ = !a.collapsed.has(e);
	return a.layout.sections.hidden.includes(e) ? null : /* @__PURE__ */ h("section", {
		ref: d,
		className: `tidy-table ${s}`,
		"data-tidy-sheet-part": "item-table",
		"data-tidy-section-key": e,
		children: [/* @__PURE__ */ h("header", {
			className: "tidy-table-header-row toggleable theme-dark",
			"data-tidy-sheet-part": "table-header-row",
			children: [
				/* @__PURE__ */ h("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							className: `button button-borderless button-icon-only expand-button${_ ? " expanded" : ""}`,
							"aria-label": _ ? "Recolher seção" : "Expandir seção",
							"aria-expanded": _,
							onClick: () => a.toggle(e),
							children: /* @__PURE__ */ m("i", {
								className: "fas fa-angle-right",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ m("h3", { children: t }),
						/* @__PURE__ */ m("span", {
							className: "table-header-count",
							children: n.length
						}),
						l
					]
				}),
				g.map((e) => /* @__PURE__ */ m("div", {
					className: "tidy-table-header-cell",
					"data-tidy-column-key": e.key,
					style: es(e.widthRems),
					children: e.label
				}, e.key)),
				i > 0 && /* @__PURE__ */ m("div", {
					className: "tidy-table-header-cell header-cell-actions",
					"data-tidy-column-key": "row-actions",
					style: es(i)
				})
			]
		}), _ && /* @__PURE__ */ m("div", {
			className: "item-table-body",
			children: n.length ? n.map((e, t) => o(e, g, t)) : c
		})]
	});
}
function ns({ id: e, kind: t, name: n, icon: r, image: i, subtitle: a, equipped: o, expanded: s, onExpand: c, onUse: l, onOpen: u, onDragStart: d, state: f, columns: p = [], cell: g, actions: _, actionWidthRems: v = 0, summary: y, afterRow: b, className: x = "" }) {
	return /* @__PURE__ */ h("div", {
		className: "tidy-table-row-container",
		"data-item-id": e,
		children: [
			/* @__PURE__ */ h("div", {
				className: `tidy-table-row tidy-table-row-v2${s ? " expanded" : ""}${o ? " equipped" : ""} ${x}`,
				"data-tidy-table-row": "",
				"data-tidy-sheet-part": "item-table-row",
				"data-tidy-item-type": t,
				children: [
					/* @__PURE__ */ m("div", { className: "highlight" }),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "tidy-table-row-use-button",
						"aria-label": l ? `Usar ${n}` : u ? `Abrir ficha: ${n}` : `Ver ${n}`,
						disabled: !l && !u && !c,
						onClick: l ?? u ?? c,
						children: [i ? /* @__PURE__ */ m("img", {
							className: "item-image",
							src: i,
							alt: ""
						}) : /* @__PURE__ */ m($i, {
							name: r,
							className: "item-image"
						}), /* @__PURE__ */ m("span", {
							className: "roll-prompt",
							children: /* @__PURE__ */ m("i", {
								className: l ? "fa-solid fa-dice-d20" : "fa-solid fa-book-open",
								"aria-hidden": "true"
							})
						})]
					}),
					/* @__PURE__ */ m("div", {
						className: "tidy-table-cell primary item-label text-cell",
						children: c ? /* @__PURE__ */ h("button", {
							type: "button",
							className: "unbutton item-name",
							title: n,
							"aria-expanded": s,
							draggable: !!d,
							onDragStart: d,
							onClick: c,
							children: [/* @__PURE__ */ h("span", {
								className: "cell-text",
								children: [/* @__PURE__ */ m("span", {
									className: "cell-name",
									children: n
								}), a && /* @__PURE__ */ m("span", {
									className: "cell-context",
									children: a
								})]
							}), /* @__PURE__ */ m("span", {
								className: `row-detail-expand-indicator ${s ? "expanded" : "collapsed"}`,
								children: /* @__PURE__ */ m("i", { className: "fa-solid fa-angle-right expand-indicator" })
							})]
						}) : /* @__PURE__ */ m("span", {
							className: "item-name",
							children: /* @__PURE__ */ h("span", {
								className: "cell-text",
								children: [/* @__PURE__ */ m("span", {
									className: "cell-name",
									children: n
								}), a && /* @__PURE__ */ m("span", {
									className: "cell-context",
									children: a
								})]
							})
						})
					}),
					f,
					p.map((e) => /* @__PURE__ */ m("div", {
						className: "tidy-table-cell",
						"data-tidy-column-key": e.key,
						style: es(e.widthRems),
						children: g?.(e.key)
					}, e.key)),
					v > 0 && /* @__PURE__ */ m("div", {
						className: "tidy-table-cell tidy-table-actions",
						"data-tidy-column-key": "row-actions",
						style: es(v),
						children: _
					})
				]
			}),
			s && y != null && /* @__PURE__ */ m("div", {
				className: "editor-rendered-content",
				"data-tidy-sheet-part": "item-summary",
				children: /* @__PURE__ */ m("div", {
					className: "user-select-text",
					style: { whiteSpace: "pre-wrap" },
					children: y
				})
			}),
			b
		]
	});
}
function rs({ active: e, toggle: t }) {
	return /* @__PURE__ */ m("button", {
		type: "button",
		className: "button button-borderless button-icon-only",
		"aria-pressed": e,
		"aria-label": e ? "Remover dos favoritos" : "Fixar nos favoritos",
		onClick: t,
		children: /* @__PURE__ */ m("i", { className: `${e ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
	});
}
//#endregion
//#region src/projeto-rpg/spellbook.ts
function is(e, t, n, r, i, a = {}) {
	let o = new Map((e.castable ?? []).map((e) => [e.spellId, e])), s = n.trim().toLocaleLowerCase("pt-BR"), c = (n, r = !1, i) => {
		let s = o.get(n), c = a[n];
		return {
			id: n,
			name: Oi(n, t),
			level: s?.level ?? c?.level ?? (r ? 0 : void 0),
			ritual: (s?.ritual ?? c?.ritual) === !0,
			concentration: s?.concentration ?? c?.concentration ?? e.concentration.includes(n),
			castable: s !== void 0,
			prepared: i
		};
	}, l = [], u = /* @__PURE__ */ new Set(), d = (e, t, n) => {
		for (let e of n) u.add(e.id);
		let a = [...new Map(n.map((e) => [e.id, e])).values()].filter((e) => (!s || e.name.toLocaleLowerCase("pt-BR").includes(s) || t.toLocaleLowerCase("pt-BR").includes(s)) && (r === "all" || (r === "unprepared" ? e.prepared === !1 : e[r] === !0))), o = (e, t) => e.name.localeCompare(t.name, "pt-BR") || e.id.localeCompare(t.id);
		a.sort((e, t) => i === "level" && (e.level ?? Infinity) - (t.level ?? Infinity) || o(e, t)), a.length && l.push({
			key: e,
			title: t,
			rows: a
		});
	};
	for (let n of e.classes) d("class:" + n.classId, Oi(n.classId, t), [...n.cantrips.map((e) => c(e, !0)), ...n.spells.map((e) => c(e, !1, n.preparedSpellIds?.includes(e)))]);
	let f = /* @__PURE__ */ new Map();
	for (let t of e.granted) {
		let e = f.get(t.source.name) ?? [];
		e.push(t.spellId), f.set(t.source.name, e);
	}
	for (let [e, t] of f) d("grant:" + e, "Concedidas — " + e, t.map((e) => c(e)));
	return d("other", "Outras magias", [...o.keys()].filter((e) => !u.has(e)).map((e) => c(e))), l;
}
function as(e, t) {
	return Math.min(new Set(e).size, Math.max(0, t));
}
function os(e, t, n) {
	let r = [...new Set(e)];
	if (n.size !== as(e, t)) return;
	let i = r.filter((e) => n.has(e));
	return i.length === n.size ? i : void 0;
}
function ss(e, t, n, r) {
	if (!e.includes(r) || !n.has(r) && n.size >= as(e, t)) return n;
	let i = new Set(n);
	return i.has(r) ? i.delete(r) : i.add(r), i;
}
function cs(e, t) {
	let n = t.sourceKey ?? e;
	return (n === "spell:class:wizard" || n.startsWith("spell:class:wizard:")) && t.prepared !== void 0;
}
//#endregion
//#region src/projeto-rpg/components/SheetPins.tsx
function ls(e, t, n) {
	let { sheet: r, sheetView: i, favorites: a } = e, o = [];
	if (t === "actions") for (let e of r.attacks) o.push({
		id: "attack:" + e.instanceId,
		kind: "attack",
		name: e.name,
		icon: "weapon",
		value: ki(e.attack.total)
	});
	if (t === "actions" || t === "inventory") for (let e of r.inventory) o.push({
		id: "item:" + e.instanceId,
		kind: "item",
		name: e.name,
		icon: e.kind ?? "other",
		value: e.quantity
	});
	if (t === "actions" || t === "features") for (let e of r.features) o.push({
		id: "feature:" + e.source.id + ":" + e.feature.id,
		kind: "feature",
		name: e.feature.name,
		icon: "feature",
		subtitle: e.source.name
	});
	if (t === "actions" || t === "spellbook") for (let e of is(r.spellcasting, i.names, "", "all", "name", i.spellDetails)) for (let t of e.rows) o.push({
		id: "spell:" + t.id,
		kind: "spell",
		name: t.name,
		icon: "spell",
		subtitle: e.title,
		image: i.spellDetails?.[t.id]?.image ?? void 0
	});
	let s = /* @__PURE__ */ new Map();
	for (let e of o) s.has(e.id) || s.set(e.id, e);
	return [...a].flatMap((e) => {
		let t = s.get(e);
		return t && Qo(n, t.name, t.subtitle ?? "") ? [t] : [];
	});
}
function us({ ctx: e, tab: t, search: n, onCast: r }) {
	let [i, a] = d(null), [o, s] = d(null), { openMenu: c } = oa(), l = ls(e, t, n), { sheet: u, slots: f, canEdit: g, actions: _ } = e, v = u.inventory.find((e) => e.instanceId === i), y = u.inventory.find((e) => e.instanceId === o);
	function b(t) {
		let n = t.id.slice(t.kind.length + 1);
		if (t.kind === "attack") {
			let t = u.attacks.find((e) => e.instanceId === n);
			if (t) return {
				use: g && e.roller ? () => e.roller?.attack(t) : void 0,
				inspect: () => e.setDetail({
					title: t.name,
					stat: t.attack,
					signedTotal: !0
				})
			};
		}
		if (t.kind === "item") {
			let e = u.inventory.find((e) => e.instanceId === n);
			if (e) return {
				use: g && e.scroll?.spell != null ? () => {
					_.readItem(n);
				} : g && e.use !== void 0 && f.itemUseForm ? () => s((e) => e === n ? null : n) : void 0,
				inspect: f.inventoryItemSheet ? () => a(n) : void 0
			};
		}
		if (t.kind === "feature") {
			let n = u.features.find((e) => "feature:" + e.source.id + ":" + e.feature.id === t.id);
			if (n) return { inspect: () => e.setDetail({
				title: n.feature.name,
				text: n.feature.description
			}) };
		}
		if (t.kind === "spell") {
			let i = u.spellcasting.castable?.some((e) => e.spellId === n);
			return {
				use: g && i && u.spellcasting.canCast !== !1 && f.castSpellForm && r ? () => r(n) : void 0,
				inspect: () => e.setDetail({
					title: t.name,
					text: e.sheetView.details?.[n] ?? "Descrição não disponibilizada pelo Host."
				})
			};
		}
		return {};
	}
	return /* @__PURE__ */ h(p, { children: [
		l.length > 0 && /* @__PURE__ */ m("div", {
			className: "sheet-pins",
			"data-tidy-sheet-part": "sheet-pins",
			children: l.map((t) => {
				let { use: n, inspect: r } = b(t), i = () => e.toggleFavorite(t.id), a = n ?? r, o = (t) => c(t, fa({
					onUse: a,
					onRemoveFavorite: i
				}), e.theme);
				return /* @__PURE__ */ h("div", {
					className: `sheet-pin${t.kind === "attack" ? " attribute-pin" : ""}`,
					"data-pin-id": t.id,
					onContextMenu: o,
					children: [
						/* @__PURE__ */ m("div", {
							className: "pin-document-image",
							children: /* @__PURE__ */ h("button", {
								type: "button",
								className: "tidy-table-row-use-button",
								disabled: !a,
								"aria-label": n ? "Usar " + t.name : "Ver " + t.name,
								onClick: a,
								children: [t.image ? /* @__PURE__ */ m("img", {
									className: "item-image",
									src: t.image,
									alt: ""
								}) : /* @__PURE__ */ m($i, {
									name: t.icon,
									className: "item-image"
								}), /* @__PURE__ */ m("span", {
									className: "roll-prompt",
									children: /* @__PURE__ */ m("i", {
										className: n ? "fas fa-dice-d20" : "fas fa-book-open",
										"aria-hidden": "true"
									})
								})]
							})
						}),
						/* @__PURE__ */ h("div", {
							className: "pin-details",
							children: [/* @__PURE__ */ m("div", {
								className: "pin-name-container flexrow",
								title: t.name,
								children: /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-borderless font-label-medium pin-name truncate flex1",
									disabled: !r,
									onClick: r,
									children: t.name
								})
							}), t.value === void 0 ? t.subtitle && /* @__PURE__ */ m("div", {
								className: "pin-context",
								children: /* @__PURE__ */ m("span", {
									className: "subtitle font-default-medium color-text-lighter truncate",
									children: t.subtitle
								})
							}) : /* @__PURE__ */ m("div", {
								className: "pin-counter",
								children: /* @__PURE__ */ m("span", {
									className: "font-data-medium",
									children: t.value
								})
							})]
						}),
						e.unlocked && /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-icon-only button-borderless",
							"aria-label": "Opções de " + t.name,
							onClick: o,
							children: /* @__PURE__ */ m("i", { className: "fas fa-ellipsis-vertical" })
						})
					]
				}, t.id);
			})
		}),
		g && y && f.itemUseForm && /* @__PURE__ */ h("div", {
			className: "tidy5e-embedded-panel",
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-borderless button-icon-only",
				"aria-label": "Fechar uso de item",
				onClick: () => s(null),
				children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
			}), f.itemUseForm({
				ctx: e,
				line: y,
				onDone: () => s(null)
			})]
		}),
		v && f.inventoryItemSheet?.({
			ctx: e,
			line: v,
			onClose: () => a(null)
		})
	] });
}
//#endregion
//#region src/projeto-rpg/spell-casting-row.ts
function ds(e, t) {
	return JSON.stringify([
		e,
		t.sourceKey,
		t.id
	]);
}
function fs(e, t, n, r) {
	return e.castable && t && n && r !== !1;
}
function ps(e, t, n, r, i, a, o) {
	return t.some((t) => !n.includes(t.key) && !r.has(t.key) && t.rows.some((n) => ds(t.key, n) === e && fs(n, i, a, o)));
}
//#endregion
//#region src/projeto-rpg/features/use-inline-spell-casting.ts
function ms(e, t, n) {
	let [r, i] = d(), a = r !== void 0 && ps(r, n, t.layout.sections.hidden, t.collapsed, e.canEdit, !!e.slots.castSpellForm, e.sheet.spellcasting.canCast);
	return o(() => {
		r !== void 0 && !a && i(void 0);
	}, [r, a]), {
		key: a ? r : void 0,
		toggle: (e) => i((t) => t === e ? void 0 : e),
		clear: () => i(void 0)
	};
}
//#endregion
//#region src/projeto-rpg/tabs/FeaturesTab.tsx
function hs(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.sheet.features) {
		let e = "feature:" + t.source.id, r = n.get(e) ?? {
			key: e,
			title: t.source.name,
			rows: []
		};
		r.rows.push(t), n.set(e, r);
	}
	let r = e.sheet.classes.flatMap((e) => e.subclassId ? [e.classId, e.subclassId] : [e.classId]);
	e.sheet.backgroundId && r.push(e.sheet.backgroundId), e.sheet.speciesId && r.push(e.sheet.speciesId);
	let i = (e) => {
		let t = r.indexOf(e.slice(8));
		return t < 0 ? Infinity : t;
	};
	return Ba([...n.values()].sort((e, t) => i(e.key) - i(t.key)), "feature", t.customSections.assignments, (e) => "feature:" + e.source.id + ":" + e.feature.id).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((n) => Qo(t.search, n.feature.name, n.source.name, e.title)), t.sort, (e) => e.feature.name)
	})).filter((e) => e.rows.length);
}
function gs({ ctx: e, controls: t, sections: n }) {
	let [r, i] = d(/* @__PURE__ */ new Set()), a = t.actionKeys("feature", Ya(eo, void 0)), o = Za([void 0], () => a);
	return /* @__PURE__ */ m(p, { children: t.orderSections(n).map((n) => /* @__PURE__ */ m(ts, {
		sectionKey: n.key,
		title: n.title,
		rows: n.rows,
		controls: t,
		actionWidthRems: o,
		renderRow: (n, s, c) => {
			let l = "feature:" + n.source.id + ":" + n.feature.id, u = l + ":" + c, d = r.has(u);
			return /* @__PURE__ */ m(ns, {
				id: u,
				kind: "feat",
				name: n.feature.name,
				icon: "feature",
				subtitle: n.source.name,
				expanded: d,
				onExpand: () => i((e) => {
					let t = new Set(e);
					return t.has(u) ? t.delete(u) : t.add(u), t;
				}),
				actionWidthRems: o,
				summary: n.feature.description,
				actions: /* @__PURE__ */ m(Ja, {
					keys: a,
					renderers: {
						section: () => /* @__PURE__ */ m(qa, {
							controls: t,
							id: l,
							name: n.feature.name
						}),
						favorite: () => /* @__PURE__ */ m(rs, {
							active: e.favorites.has(l),
							toggle: () => e.toggleFavorite(l)
						}),
						inspect: () => /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Abrir descrição no painel de detalhes",
							onClick: () => e.setDetail({
								title: n.feature.name,
								text: n.feature.description
							}),
							children: /* @__PURE__ */ m("i", { className: "fas fa-circle-info" })
						})
					}
				})
			}, u);
		}
	}, n.key)) });
}
function _s({ ctx: e }) {
	let { sheet: t, canEdit: n, slots: r } = e, i = Xo(e.character.id, "features"), a = hs(e, i), o = t.pending ?? [], s = t.issues ?? [];
	return /* @__PURE__ */ h("div", {
		className: "tidy-tab features active",
		"data-tab": "features",
		children: [/* @__PURE__ */ m($o, {
			controls: i,
			sectionKeys: a.map((e) => e.key),
			configSections: hs(e, {
				...i,
				search: ""
			}).map((e) => ({
				key: e.key,
				label: e.title
			})),
			placeholder: "Filtrar características e talentos…"
		}), /* @__PURE__ */ h("div", {
			className: "tab-content",
			children: [
				/* @__PURE__ */ m(us, {
					ctx: e,
					tab: "features",
					search: i.search
				}),
				!n && (o.length > 0 || s.length > 0) && /* @__PURE__ */ h("div", {
					className: "tidy5e-embedded-panel",
					children: [o.length > 0 && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("h4", {
						className: "font-title-small color-text-gold",
						children: "Escolhas pendentes"
					}), /* @__PURE__ */ m("ul", {
						className: "unlist",
						children: o.map((e, t) => /* @__PURE__ */ h("li", {
							className: "font-default-small",
							children: [
								e.source.name,
								": ",
								Di(e.choiceId),
								" (",
								e.count,
								")"
							]
						}, t))
					})] }), s.map((e, t) => /* @__PURE__ */ m("p", {
						className: e.severity === "error" ? "error" : "color-text-lighter font-default-small",
						children: e.message
					}, t))]
				}),
				n && r.buildPanel && /* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel",
					children: r.buildPanel({ ctx: e })
				}),
				/* @__PURE__ */ m("div", {
					className: "tidy-table-container",
					children: a.length ? /* @__PURE__ */ m(gs, {
						ctx: e,
						controls: i,
						sections: a
					}) : /* @__PURE__ */ m("div", {
						className: "features-empty empty-state-container",
						children: "Nenhuma característica encontrada."
					})
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/container-currency.ts
function vs(e, t) {
	if (e[t.key] !== t.original || !/^\d*$/.test(t.text)) return null;
	let n = t.text === "" ? 0 : Number(t.text);
	return !Number.isSafeInteger(n) || n < 0 || n === e[t.key] ? null : {
		...e,
		[t.key]: n
	};
}
//#endregion
//#region src/projeto-rpg/components/ActorInventoryFooter.tsx
var ys = [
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
function bs({ ctx: e, variant: t, draft: n, setDraft: r, onBrowse: i }) {
	let { character: a, sheet: o, canEdit: c, actions: l, unlocked: u } = e, d = s(), f = a.inventory.currency, p = o.attunement.used, g = o.attunement.limit, _ = o.inventory.filter((e) => e.attuned).map((e) => e.name).sort((e, t) => e.localeCompare(t, "pt-BR"));
	return /* @__PURE__ */ h("div", {
		className: `sheet-footer flexrow inventory-footer footer-${t}`,
		children: [
			t === "pinned" && /* @__PURE__ */ m("div", {
				className: "footer-content-left flexrow flexshrink",
				children: /* @__PURE__ */ h("div", {
					className: `attunement-tracker flexshrink${u ? " flexrow" : " pill pill-medium interactive"}${p > 0 ? " attuned" : ""}${p > g ? " overattuned" : ""}`,
					role: "region",
					"aria-label": "Itens sintonizados",
					title: _.join(", ") || "Nenhum item sintonizado",
					tabIndex: 0,
					children: [
						/* @__PURE__ */ m("i", { className: `fa-sun ${p > 0 ? "fas highlighted color-icon-theme-highlight" : "far color-text-lighter"}` }),
						/* @__PURE__ */ m("span", {
							className: "value font-data-medium",
							children: p
						}),
						/* @__PURE__ */ m("span", {
							className: "separator",
							children: "/"
						}),
						/* @__PURE__ */ m("span", {
							className: "max font-label-medium",
							children: g
						}),
						/* @__PURE__ */ m("span", {
							className: "font-label-medium color-text-lighter",
							children: "Sinton."
						})
					]
				})
			}),
			/* @__PURE__ */ m("div", {
				className: "currency-container flexrow flex1",
				children: ys.map(({ key: e, abbr: t, label: i }) => /* @__PURE__ */ h("label", {
					className: "input-group",
					title: i,
					children: [
						/* @__PURE__ */ m($i, {
							name: "coin",
							className: `currency ${e}`
						}),
						/* @__PURE__ */ m("input", {
							type: "text",
							inputMode: "numeric",
							id: d + "-" + e,
							"aria-label": i,
							className: `currency-item uninput currency-${e}`,
							placeholder: "0",
							value: n?.key === e ? n.text : f[e],
							disabled: !c,
							onFocus: (e) => e.currentTarget.select(),
							onChange: (t) => {
								let n = t.target.value;
								/^\d*$/.test(n) && r((t) => ({
									key: e,
									text: n,
									original: t?.key === e ? t.original : f[e]
								}));
							},
							onBlur: () => {
								if (n?.key !== e || (r(null), !c)) return;
								let t = vs(f, n);
								t && l.updateCurrency(t);
							},
							onKeyDown: (e) => {
								e.key === "Enter" && e.currentTarget.blur();
							}
						}),
						/* @__PURE__ */ m("span", {
							className: `denomination ${e}`,
							"data-denom": e,
							children: t
						})
					]
				}, e))
			}),
			t === "pinned" && c && i && /* @__PURE__ */ m("div", {
				className: "footer-content-right flexrow flexshrink",
				children: /* @__PURE__ */ m("button", {
					type: "button",
					"aria-label": "Adicionar item",
					title: "Adicionar item do compêndio",
					className: "button button-icon-only button-primary item-create flexshrink",
					onClick: i,
					children: /* @__PURE__ */ m("i", { className: "fas fa-plus" })
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/EncumbranceBar.tsx
var xs = (e) => e.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
function Ss({ load: e }) {
	let { capacity: t, weight: n, unknownItems: r, status: i } = e, a = t !== void 0 && t > 0 ? Math.min(100, n / t * 100) : void 0;
	return /* @__PURE__ */ h("section", {
		className: "tidy5e-embedded-panel flexcol",
		"aria-label": "Carga transportada",
		style: { gap: "0.35rem" },
		children: [
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				style: {
					justifyContent: "space-between",
					gap: "0.5rem"
				},
				children: [/* @__PURE__ */ m("strong", {
					className: "font-label-medium",
					children: "Carga transportada"
				}), /* @__PURE__ */ h("span", {
					className: i === "overloaded" ? "font-data-medium color-text-warning" : "font-data-medium",
					children: [
						xs(n),
						r > 0 ? "+" : "",
						" / ",
						t === void 0 ? "—" : xs(t),
						" lb"
					]
				})]
			}),
			a !== void 0 && /* @__PURE__ */ m("div", {
				role: "meter",
				"aria-label": r > 0 ? "Carga conhecida" : "Capacidade de carga usada",
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": a,
				"aria-valuetext": `${xs(n)} libras de ${xs(t ?? 0)}${r ? ", total parcial" : ""}`,
				style: {
					background: "rgba(128,128,128,0.2)",
					height: "0.65rem",
					borderRadius: "0.3rem",
					overflow: "hidden"
				},
				children: /* @__PURE__ */ m("div", { style: {
					width: `${a}%`,
					height: "100%",
					background: i === "overloaded" ? "#b54c40" : "var(--t5e-primary-accent-color, #77946b)"
				} })
			}),
			/* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: [
					"Itens: ",
					xs(e.itemWeight),
					" lb · Moedas: ",
					xs(e.coinWeight),
					" lb",
					e.pushDragLift !== void 0 && ` · Empurrar/arrastar/erguer: ${xs(e.pushDragLift)} lb`
				]
			}),
			e.movementPenalty !== void 0 && /* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: [
					"Regra opcional de carga: −",
					e.movementPenalty,
					" ft de deslocamento."
				]
			}),
			i === "overloaded" && /* @__PURE__ */ m("span", {
				role: "status",
				className: "font-label-medium color-text-warning",
				children: "Carga acima da capacidade."
			}),
			r > 0 && /* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: [r, " entrada(s) sem peso conhecido; total parcial."]
			}),
			t === void 0 && /* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: "Tamanho do personagem não definido."
			}),
			e.melded && /* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: "Equipamento e moedas fundidos à forma; não contam como carga."
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/CompendiumBrowser.tsx
function Cs({ label: e, values: t, value: n, onChange: r }) {
	return /* @__PURE__ */ h("label", { children: [e, /* @__PURE__ */ m("select", {
		value: n,
		onChange: (e) => r(e.target.value),
		children: t.map((e) => /* @__PURE__ */ m("option", {
			value: e.id,
			children: e.name
		}, e.id))
	})] });
}
function ws({ ctx: e }) {
	let { adapter: t, character: n, canEdit: r } = e, [i, a] = d(""), [s, c] = d(null), [l, f] = d(null), [g, _] = d(""), [v, y] = d(""), [b, x] = d(""), [S, C] = d("1"), [w, T] = d(!1), E = u(!1), [D, O] = d(null), k = i.trim(), A = l?.variants.find((e) => e.id === g)?.spells ?? [], j = A.find((e) => e.id === b) ?? A[0], M = s?.query === k ? s : null;
	if (o(() => {
		if (!k || l || !r) return;
		let e = !0, n = setTimeout(() => {
			t.searchCompendiumItems(k).then((t) => {
				e && c({
					query: k,
					items: t.ok ? t.value : [],
					error: t.ok ? null : t.error.message
				});
			}, (t) => {
				e && c({
					query: k,
					items: [],
					error: String(t)
				});
			});
		}, 180);
		return () => {
			e = !1, clearTimeout(n);
		};
	}, [
		t,
		k,
		l,
		r
	]), !r) return null;
	let N = (e) => {
		f(e), _(e.variants[0]?.id ?? ""), y(e.bases[0]?.id ?? ""), x(""), C("1"), O(null);
	}, P = async () => {
		if (!l || E.current || !r) return;
		let e = /^\d+$/.test(S) ? Number(S) : NaN;
		if (!Number.isSafeInteger(e) || e < 1 || e > (l.service ? 1e3 : 9999)) O("Quantidade inválida.");
		else {
			E.current = !0, T(!0), O(null);
			try {
				let r = await t.addCompendiumItem(n.id, l, {
					quantity: e,
					...l.variants.length ? { variantId: g } : {},
					...l.bases.length > 1 ? { baseItemId: v } : {},
					...j ? { spellId: j.id } : {}
				});
				O(r), r === null && (f(null), a(""), c(null));
			} catch (e) {
				O(e instanceof Error ? e.message : String(e));
			} finally {
				E.current = !1, T(!1);
			}
		}
	};
	return /* @__PURE__ */ h("section", {
		className: "flexcol",
		"aria-label": "Compêndio de itens",
		style: { gap: "0.5rem" },
		children: [
			/* @__PURE__ */ m("h3", { children: "Compêndio de itens" }),
			l ? /* @__PURE__ */ h("form", {
				className: "flexcol",
				style: { gap: "0.4rem" },
				onSubmit: (e) => {
					e.preventDefault(), P();
				},
				children: [
					/* @__PURE__ */ m("strong", { children: l.name }),
					l.cost && /* @__PURE__ */ h("span", { children: [
						"Preço: ",
						l.cost.amount,
						" ",
						l.cost.coin.toUpperCase()
					] }),
					l.mount && /* @__PURE__ */ h("span", { children: [
						"Montaria: ",
						l.mount.monsterName,
						" · Capacidade: ",
						l.mount.carryingCapacity,
						" lb"
					] }),
					/* @__PURE__ */ h("fieldset", {
						disabled: w,
						className: "flexcol",
						children: [
							!l.service && l.variants.length > 0 && /* @__PURE__ */ m(Cs, {
								label: "Variante",
								values: l.variants,
								value: g,
								onChange: (e) => {
									_(e), x("");
								}
							}),
							!l.service && l.bases.length > 1 && /* @__PURE__ */ m(Cs, {
								label: "Item base",
								values: l.bases,
								value: v,
								onChange: y
							}),
							!l.service && j && /* @__PURE__ */ m(Cs, {
								label: "Magia",
								values: A,
								value: j.id,
								onChange: x
							}),
							/* @__PURE__ */ h("label", { children: [l.service?.per === "day" ? "Dias" : l.service?.per === "mile" ? "Milhas" : "Quantidade", /* @__PURE__ */ m("input", {
								type: "number",
								min: "1",
								max: l.service ? 1e3 : 9999,
								step: "1",
								value: S,
								onChange: (e) => C(e.target.value),
								required: !0
							})] }),
							/* @__PURE__ */ h("div", {
								className: "flexrow",
								children: [/* @__PURE__ */ m("button", {
									type: "submit",
									className: "button button-primary",
									children: w ? "Enviando…" : l.service ? "Pagar serviço" : "Adicionar ao inventário"
								}), /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-secondary",
									onClick: () => {
										f(null), O(null);
									},
									children: "Trocar item"
								})]
							})
						]
					})
				]
			}) : /* @__PURE__ */ h(p, { children: [
				/* @__PURE__ */ h("label", { children: ["Buscar item", /* @__PURE__ */ m("input", {
					type: "search",
					value: i,
					placeholder: "Nome do item",
					onChange: (e) => {
						a(e.target.value), c(null), O(null);
					}
				})] }),
				k && !M && /* @__PURE__ */ m("p", {
					role: "status",
					children: "Buscando…"
				}),
				M?.error && /* @__PURE__ */ m("p", {
					role: "alert",
					children: M.error
				}),
				M && !M.error && M.items.length === 0 && /* @__PURE__ */ m("p", { children: "Nenhum item encontrado." }),
				/* @__PURE__ */ m("ul", { children: M?.items.map((e) => /* @__PURE__ */ h("li", { children: [
					/* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => N(e),
						children: e.name
					}),
					e.cost && /* @__PURE__ */ h("span", { children: [
						" · ",
						e.cost.amount,
						" ",
						e.cost.coin.toUpperCase()
					] }),
					e.attunement && /* @__PURE__ */ m("span", { children: " · Sintonização" })
				] }, e.id)) })
			] }),
			D && /* @__PURE__ */ m("p", {
				role: "alert",
				children: D
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/features/drag-and-drop.ts
var Ts = "application/x-tidy5e-drag";
function Es(e) {
	return JSON.stringify(e);
}
var Ds = 16384;
function Os(e) {
	if (!e || e.length > Ds) return null;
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
function ks(e) {
	return {
		draggable: !0,
		onDragStart: (t) => {
			t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData(Ts, Es(e)), t.dataTransfer.setData("text/plain", Es(e));
		}
	};
}
function As(e) {
	return {
		onDragOver: (t) => {
			Array.from(t.dataTransfer.types).some((e) => e === "application/x-tidy5e-drag" || e === "text/plain") && (t.preventDefault(), t.dataTransfer.dropEffect = "move", e.onDragStateChange?.(!0));
		},
		onDragLeave: () => {
			e.onDragStateChange?.(!1);
		},
		onDrop: (t) => {
			e.onDragStateChange?.(!1);
			let n = Os(t.dataTransfer.getData("application/x-tidy5e-drag") || t.dataTransfer.getData("text/plain"));
			n && (!e.accept || e.accept.includes(n.kind)) && (t.preventDefault(), t.stopPropagation(), e.onDrop(n, t));
		}
	};
}
function js(e, t, n) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= e.length || n >= e.length || t === n) return [...e];
	let r = [...e], i = r.splice(t, 1);
	return r.splice(n, 0, ...i), r;
}
//#endregion
//#region src/projeto-rpg/tooltips/QuadroneTooltips.tsx
function Ms({ attunedItems: e, max: t }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: [
					"Itens Sintonizados (",
					e.length,
					"/",
					t,
					")"
				]
			}),
			/* @__PURE__ */ m("hr", {}),
			e.length === 0 ? /* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: "Nenhum item sintonizado."
			}) : /* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ h("li", {
					className: "font-default-small",
					children: [/* @__PURE__ */ m("i", {
						className: "fas fa-sun color-text-gold",
						style: { marginRight: "0.35rem" }
					}), e.name]
				}, e.id))
			})
		]
	});
}
function Ns({ value: e, max: t, units: n, itemCount: r }) {
	let i = t > 0 ? Math.round(e / t * 100) : 0;
	return /* @__PURE__ */ h("div", {
		className: "container-capacity-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: "Capacidade do Recipiente"
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("div", {
				className: "meter progress capacity",
				style: { "--bar-percentage": `${Math.max(0, Math.min(100, i))}%` },
				children: /* @__PURE__ */ h("span", {
					className: "label font-data-medium",
					children: [
						e,
						" / ",
						t,
						" ",
						n
					]
				})
			}),
			/* @__PURE__ */ h("div", {
				className: "font-default-small color-text-lighter",
				children: [
					"Uso: ",
					i,
					"%"
				]
			}),
			/* @__PURE__ */ h("div", {
				className: "font-default-small color-text-lighter",
				children: ["Itens armazenados: ", r]
			})
		]
	});
}
function Ps({ abilityLabel: e, members: t }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: [e, " do Grupo"]
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ h("span", {
						className: "font-data-small",
						children: [
							e.score,
							" (",
							ki(e.mod),
							") · Salv ",
							ki(e.save)
						]
					})]
				}, e.id))
			})
		]
	});
}
function Fs({ members: e }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: "Pontos de Vida do Grupo"
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ h("span", {
						className: "font-data-small",
						children: [
							e.value,
							"/",
							e.max,
							e.temp ? ` (+${e.temp})` : ""
						]
					})]
				}, e.id))
			})
		]
	});
}
function Is({ skillLabel: e, members: t }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ h("span", {
						className: "font-data-small",
						children: [
							ki(e.total),
							" (Pass. ",
							e.passive,
							")"
						]
					})]
				}, e.id))
			})
		]
	});
}
function Ls({ toolLabel: e, members: t }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-gold",
						children: e.level
					})]
				}, e.id))
			})
		]
	});
}
function Rs({ traitLabel: e, members: t }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), e.value && /* @__PURE__ */ m("span", {
						className: "font-data-small color-text-lighter",
						children: e.value
					})]
				}, e.id))
			})
		]
	});
}
function zs({ title: e, items: t }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: [
					e,
					" (",
					t.length,
					")"
				]
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), e.detail && /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-lighter",
						children: e.detail
					})]
				}, e.id))
			})
		]
	});
}
function Bs({ title: e, occupants: t, capacity: n }) {
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip occupant-summary-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: [
					e,
					" (",
					t.length,
					n === void 0 ? "" : `/${n}`,
					")"
				]
			}),
			/* @__PURE__ */ m("hr", {}),
			t.length === 0 ? /* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: "Nenhum ocupante."
			}) : /* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), e.role && /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-lighter",
						children: e.role
					})]
				}, e.id))
			})
		]
	});
}
function Vs({ entries: e, units: t = "lb" }) {
	let n = e.reduce((e, t) => e + t.weight, 0);
	return /* @__PURE__ */ h("div", {
		className: "document-list-summary-tooltip weight-distribution-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: [
					"Distribuição de Peso (",
					n.toFixed(1),
					" ",
					t,
					")"
				]
			}),
			/* @__PURE__ */ m("hr", {}),
			/* @__PURE__ */ m("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ h("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ m("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ h("span", {
						className: "font-data-small",
						children: [
							e.weight.toFixed(1),
							e.max === void 0 ? "" : `/${e.max}`,
							" ",
							t
						]
					})]
				}, e.id))
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tooltips/TooltipPortal.tsx
function Hs(e, t, n, r) {
	let i = Math.max(8, Math.min(e.left + (e.width - t.width) / 2, n - t.width - 8)), a = e.top - t.height - 8, o = e.bottom + 8;
	return {
		left: i,
		top: Math.max(8, Math.min(a >= 8 ? a : o, r - t.height - 8))
	};
}
function Us({ content: e, theme: t = "theme-dark", delayMs: n = 220, disabled: r = !1, children: a }) {
	let l = s(), f = u(!1), p = u(!1), [_, v] = d(!1), [y, b] = d({
		left: 0,
		top: 0
	}), x = u(null), S = u(null), C = u(null), w = i(() => {
		C.current !== null && (window.clearTimeout(C.current), C.current = null);
	}, []), T = i(() => {
		r || (w(), C.current = window.setTimeout(() => {
			C.current = null, v(!0);
		}, n));
	}, [
		w,
		n,
		r
	]), E = i(() => {
		w(), v(!1);
	}, [w]);
	return o(() => w, [w]), o(() => {
		r && E();
	}, [r, E]), c(() => {
		if (!_ || r) return;
		let e = x.current, t = S.current;
		if (!e || !t) return;
		let n = () => {
			let n = Hs(e.getBoundingClientRect(), t.getBoundingClientRect(), window.innerWidth, window.innerHeight);
			b((e) => e.left === n.left && e.top === n.top ? e : n);
		};
		n(), window.addEventListener("resize", n), window.addEventListener("scroll", n, !0);
		let i = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(n);
		return i?.observe(e), i?.observe(t), () => {
			window.removeEventListener("resize", n), window.removeEventListener("scroll", n, !0), i?.disconnect();
		};
	}, [_, r]), o(() => {
		if (!_ || r) return;
		let e = (e) => {
			e.key !== "Escape" || e.defaultPrevented || document.querySelector(".floating-context-menu[role=\"menu\"]") || x.current?.contains(document.activeElement) && (e.preventDefault(), E());
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, [
		_,
		r,
		E
	]), /* @__PURE__ */ h("span", {
		ref: x,
		style: {
			display: "inline-flex",
			alignItems: "center"
		},
		"aria-describedby": _ && !r ? l : void 0,
		onMouseEnter: () => {
			f.current = !0, T();
		},
		onMouseLeave: () => {
			f.current = !1, p.current || E();
		},
		onFocus: () => {
			p.current = !0, T();
		},
		onBlur: (e) => {
			e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || (p.current = !1, f.current || E());
		},
		children: [a, _ && !r && typeof document < "u" && g(/* @__PURE__ */ m("div", {
			ref: S,
			id: l,
			role: "tooltip",
			className: `tidy5e-sheet application tooltip tidy-tooltip themed ${t}`,
			style: {
				position: "fixed",
				left: `${y.left}px`,
				top: `${y.top}px`,
				zIndex: 9998,
				maxWidth: "min(22rem, calc(100vw - 16px))",
				maxHeight: "calc(100vh - 16px)",
				overflow: "hidden",
				pointerEvents: "none"
			},
			children: e
		}), document.body)]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemArtwork.tsx
function Ws({ image: e, name: t, icon: n, rarity: r }) {
	let i = r ? ` rarity ${r.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : "";
	return /* @__PURE__ */ h("div", { children: [/* @__PURE__ */ h("div", {
		className: `item-image-container${i}`,
		children: [e ? /* @__PURE__ */ m("img", {
			className: "item-image",
			src: e,
			alt: t
		}) : /* @__PURE__ */ m("div", {
			className: "item-image item-artwork-placeholder",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ m("i", {
				className: n,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ m("div", {
			className: "item-image-border",
			"aria-hidden": "true",
			children: /* @__PURE__ */ h("svg", {
				viewBox: "0 0 112 107",
				preserveAspectRatio: "xMidYMid meet",
				fill: "none",
				stroke: "var(--filigree-border-color, var(--t5e-color-gold))",
				children: [
					/* @__PURE__ */ m("path", { d: "M111.5 98.5V7.5L105 1H102" }),
					/* @__PURE__ */ m("path", { d: "M0.5 98.5V7.5L7 1H10" }),
					/* @__PURE__ */ m("path", { d: "M0.500009 8.5L0.500001 99.5L7 106L10 106" }),
					/* @__PURE__ */ m("path", { d: "M111.5 8.5L111.5 99.5L105 106L102 106" }),
					/* @__PURE__ */ m("path", {
						d: "M3 8.5L10 1.5H102L109 8.5V98.5L102 105.5H10L3 98.5V8.5Z",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ m("path", { d: "M101.5 1C105.5 4 110.5 2.5 110.5 2.5C110.5 2.5 109.5 5 109.5 10" }),
					/* @__PURE__ */ m("path", { d: "M10.5 1C6.5 4 1.5 2.5 1.5 2.5C1.5 2.5 2.5 5 2.5 10" }),
					/* @__PURE__ */ m("path", { d: "M101.5 106C105.5 103 110.5 104.5 110.5 104.5C110.5 104.5 109.5 102 109.5 97" }),
					/* @__PURE__ */ m("path", { d: "M10.5 106C6.5 103 1.5 104.5 1.5 104.5C1.5 104.5 2.5 102 2.5 97" })
				]
			})
		})]
	}), r && /* @__PURE__ */ m("div", {
		className: "item-rarity-container",
		children: /* @__PURE__ */ m("div", {
			className: `item-rarity-text${i}`,
			children: Di(r)
		})
	})] });
}
//#endregion
//#region src/projeto-rpg/sheets/TidyContainerSheet.tsx
var Gs = [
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
function Ks(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.container.id,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(qs, { ...e }) }, n);
}
function qs({ container: e, canEdit: t = !1, onRemoveItem: n, onOpenItem: r, onDropItem: i, onUpdateCurrency: a, floating: o = !1, onClose: s, api: c = mi }) {
	let [l, u] = d("contents"), [f, p] = d(c.config.defaultTheme), [g, _] = d(""), [v, y] = d(null), [b, x] = d(!1), { openMenu: C } = oa();
	fi({
		id: e.id,
		documentName: "Item",
		type: "container"
	});
	let w = t && i ? As({
		accept: ["item", "compendium-item"],
		onDrop: (e) => {
			i(e);
		},
		onDragStateChange: x
	}) : {}, T = g.trim().toLowerCase(), D = e.items.filter((e) => T === "" || e.name.toLowerCase().includes(T)), O = e.capacity, k = O && O.max > 0 ? Math.max(0, Math.min(100, Math.round(O.value / O.max * 100))) : 0, A = {
		sheetKind: "container",
		container: e,
		canEdit: t
	}, j = c.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, A)), M = c.getRegisteredContainerTabs().filter((e) => S(e.id, e.enabled, A)), N = M.find((e) => e.id === l);
	return /* @__PURE__ */ h(Ha, {
		floating: o,
		itemLayout: !0,
		sheetClass: "container item",
		sheetId: e.id,
		title: e.name,
		subtitle: "Recipiente",
		iconClass: "fas fa-backpack",
		theme: f,
		onToggleTheme: () => {
			p((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: j,
		controlContext: A,
		onClose: s,
		children: [/* @__PURE__ */ h("aside", {
			className: "sidebar theme-dark",
			children: [
				/* @__PURE__ */ m(Ws, {
					image: e.image,
					name: e.name,
					icon: "fas fa-backpack"
				}),
				/* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h4", { children: "Recipiente" }), /* @__PURE__ */ h("ul", {
					className: "pills stacked",
					children: [/* @__PURE__ */ h("li", {
						className: "pill centered",
						children: [e.items.length, " itens"]
					}), e.weightlessContents && /* @__PURE__ */ m("li", {
						className: "pill centered",
						children: "Conteúdo sem peso"
					})]
				})] }),
				/* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h4", {
					className: "currency-header",
					children: "Moedas"
				}), /* @__PURE__ */ m("div", {
					className: "currencies",
					children: Gs.map(({ key: n, abbr: r, label: i }) => /* @__PURE__ */ h("label", {
						className: "input-group",
						title: i,
						children: [
							/* @__PURE__ */ m($i, {
								name: "coin",
								className: `currency ${n}`
							}),
							/* @__PURE__ */ m("input", {
								type: "text",
								inputMode: "numeric",
								className: `currency-item currency-${n}`,
								value: v?.key === n ? v.text : e.currency[n],
								disabled: !t || !a,
								onChange: (t) => {
									let r = t.target.value;
									/^\d*$/.test(r) && y((t) => ({
										key: n,
										text: r,
										original: t?.key === n ? t.original : e.currency[n]
									}));
								},
								onBlur: () => {
									if (y(null), !t || !a || v?.key !== n) return;
									let r = vs(e.currency, v);
									r && a(r);
								}
							}),
							/* @__PURE__ */ m("span", {
								className: `denomination ${n}`,
								children: r
							})
						]
					}, n))
				})] })
			]
		}), /* @__PURE__ */ h("main", {
			className: "item-content",
			children: [
				/* @__PURE__ */ m("div", {
					className: "item-name-wrapper flexrow",
					children: /* @__PURE__ */ m("h1", {
						className: "document-name",
						title: e.name,
						children: e.name
					})
				}),
				O && /* @__PURE__ */ m("div", {
					className: "item-header-summary",
					children: /* @__PURE__ */ m(Us, {
						theme: f,
						content: /* @__PURE__ */ m(Ns, {
							value: O.value,
							max: O.max,
							units: O.units ?? (O.type === "weight" ? "lb" : "itens"),
							itemCount: e.items.length
						}),
						children: /* @__PURE__ */ h("div", {
							className: "item-capacity",
							children: [/* @__PURE__ */ m("i", { className: "fas fa-scale-unbalanced color-text-gold" }), /* @__PURE__ */ h("span", {
								className: "item-capacity-counter",
								children: [
									/* @__PURE__ */ m("span", {
										className: "font-data-medium",
										children: O.value
									}),
									/* @__PURE__ */ m("span", {
										className: "separator",
										children: "/"
									}),
									/* @__PURE__ */ m("span", {
										className: "font-data-medium",
										children: O.max
									}),
									/* @__PURE__ */ m("span", {
										className: "capacity-units color-text-lighter",
										children: O.units ?? (O.type === "weight" ? "lb" : "itens")
									})
								]
							})]
						})
					})
				}),
				/* @__PURE__ */ h("nav", {
					className: "tidy-tabs item-tabs",
					role: "tablist",
					"aria-label": "Seções do recipiente",
					children: [
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === "contents",
							className: `tab-option item${l === "contents" ? " active" : ""}`,
							onClick: () => {
								u("contents");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-box-open" }), /* @__PURE__ */ h("span", {
								className: "tab-title",
								children: [
									"Conteúdo (",
									e.items.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === "details",
							className: `tab-option item${l === "details" ? " active" : ""}`,
							onClick: () => {
								u("details");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-sliders" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						M.map((e) => /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === e.id,
							className: `tab-option item${l === e.id ? " active" : ""}`,
							onClick: () => {
								u(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				}),
				/* @__PURE__ */ m("hr", { className: "golden-fade" }),
				/* @__PURE__ */ h("div", {
					className: "tidy-tab-contents",
					children: [
						l === "contents" && /* @__PURE__ */ h("div", {
							className: "tidy-tab contents active",
							"data-tab": "contents",
							children: [
								/* @__PURE__ */ m("div", {
									className: "action-bar",
									children: /* @__PURE__ */ h("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ m("i", { className: "fas fa-search" }), /* @__PURE__ */ m("input", {
											type: "search",
											className: "search uninput",
											placeholder: "Filtrar conteúdo…",
											value: g,
											onChange: (e) => {
												_(e.target.value);
											}
										})]
									})
								}),
								/* @__PURE__ */ m("div", {
									className: "tab-content",
									...w,
									style: b ? {
										outline: "2px dashed var(--t5e-color-gold, #9f9275)",
										outlineOffset: "-4px"
									} : void 0,
									children: /* @__PURE__ */ h("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ h("header", {
											className: "tidy-table-header-row theme-dark",
											children: [
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ m("h3", { children: "Itens" }), /* @__PURE__ */ m("span", {
														className: "table-header-count",
														children: D.length
													})]
												}),
												/* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell container-quantity-column",
													children: "Qtd"
												}),
												/* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell container-weight-column",
													children: "Peso"
												}),
												t && n && /* @__PURE__ */ m("div", { className: "tidy-table-header-cell header-cell-actions container-actions-column" })
											]
										}), /* @__PURE__ */ m("div", {
											className: "item-table-body",
											children: D.length === 0 ? /* @__PURE__ */ m("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ m("span", {
													className: "color-text-lighter font-default-medium",
													children: "O recipiente está vazio."
												})
											}) : D.map((e) => /* @__PURE__ */ h("div", {
												className: `tidy-table-row container-item-row${e.equipped ? " equipped" : ""}`,
												onContextMenu: (i) => {
													C(i, ca({
														canEdit: t,
														onInspect: r ? () => r(e.id) : void 0,
														onDelete: n ? () => n(e.id) : void 0
													}), f);
												},
												children: [
													/* @__PURE__ */ h("div", {
														className: "tidy-table-cell primary item-label container-name-cell",
														children: [r ? /* @__PURE__ */ m("button", {
															type: "button",
															className: "button-borderless cell-name font-label-medium color-text-default",
															onClick: () => {
																r(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ m("span", {
															className: "cell-name font-label-medium color-text-default",
															children: e.name
														}), e.kind && /* @__PURE__ */ m("span", {
															className: "pill pill-small",
															children: Di(e.kind)
														})]
													}),
													/* @__PURE__ */ m("span", {
														className: "tidy-table-cell container-quantity-column font-data-medium",
														children: e.quantity
													}),
													/* @__PURE__ */ m("span", {
														className: "tidy-table-cell container-weight-column font-default-small color-text-lighter",
														children: e.weight === void 0 ? "—" : `${e.weight} lb`
													}),
													t && n && /* @__PURE__ */ m("div", {
														className: "tidy-table-cell tidy-table-actions container-actions-column",
														children: /* @__PURE__ */ m("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															"aria-label": "Remover item",
															onClick: () => {
																n(e.id);
															},
															children: /* @__PURE__ */ m("i", { className: "fas fa-trash color-text-lighter" })
														})
													})
												]
											}, e.id))
										})]
									})
								}),
								O && /* @__PURE__ */ m("div", {
									className: "contents-footer",
									children: /* @__PURE__ */ m("div", {
										className: `meter progress capacity${k === 0 ? " empty" : ""}${O.value > O.max ? " exceeded" : ""}`,
										style: { "--bar-percentage": `${k}%` },
										children: /* @__PURE__ */ h("span", {
											className: "label",
											children: [
												O.value,
												" / ",
												O.max,
												" ",
												O.units ?? (O.type === "weight" ? "lb" : "itens")
											]
										})
									})
								})
							]
						}),
						l === "details" && /* @__PURE__ */ m("div", {
							className: "tidy-tab details active",
							"data-tab": "details",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								...w,
								style: b ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: [/* @__PURE__ */ h("div", {
									className: "tidy5e-embedded-panel flexcol",
									style: { gap: "0.4rem" },
									children: [/* @__PURE__ */ h("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-gold",
											children: "Conteúdo sem peso"
										}), /* @__PURE__ */ m("span", {
											className: "font-data-medium",
											children: e.weightlessContents ? "Sim" : "Não"
										})]
									}), O && /* @__PURE__ */ h("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-gold",
											children: "Capacidade máxima"
										}), /* @__PURE__ */ h("span", {
											className: "font-data-medium",
											children: [
												O.max,
												" ",
												O.units ?? (O.type === "weight" ? "lb" : "itens")
											]
										})]
									})]
								}), /* @__PURE__ */ m("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição."
								})]
							})
						}),
						N && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": N.id,
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								...w,
								style: b ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: /* @__PURE__ */ m(E, {
									id: N.id,
									render: N.render,
									context: A
								})
							})
						})
					]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/components/InlineContainerTables.tsx
function Js(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.has(n.id) || t.set(n.id, {
		container: n,
		children: []
	});
	let n = [];
	for (let e of t.values()) {
		let r = e.container.parentId, i = r, a = /* @__PURE__ */ new Set([e.container.id]), o = !1;
		for (; i !== null && t.has(i);) {
			if (a.has(i)) {
				o = !0;
				break;
			}
			a.add(i), i = t.get(i).container.parentId;
		}
		!o && r !== null && t.has(r) ? t.get(r).children.push(e) : n.push(e);
	}
	return n;
}
function Ys(e, t) {
	return e.flatMap((e) => {
		if (Qo(t, e.container.name)) return [e];
		let n = Ys(e.children, t), r = e.container.items.filter((e) => Qo(t, e.name));
		return r.length || n.length ? [{
			container: {
				...e.container,
				items: r
			},
			children: n
		}] : [];
	});
}
var Xs = [{
	key: "quantity",
	label: "Qtd",
	widthRems: 5,
	priority: 2
}, {
	key: "weight",
	label: "Peso (lb)",
	widthRems: 5,
	priority: 1
}], Zs = [
	{
		key: "pp",
		abbr: "PL"
	},
	{
		key: "gp",
		abbr: "PO"
	},
	{
		key: "ep",
		abbr: "PE"
	},
	{
		key: "sp",
		abbr: "PP"
	},
	{
		key: "cp",
		abbr: "PC"
	}
], Qs = [
	{
		key: "weapon",
		label: "Armas"
	},
	{
		key: "armor",
		label: "Armaduras & Escudos"
	},
	{
		key: "magic_item",
		label: "Itens Mágicos"
	},
	{
		key: "tool",
		label: "Ferramentas"
	},
	{
		key: "gear",
		label: "Equipamentos"
	},
	{
		key: "other",
		label: "Outros itens"
	}
];
function $s(e) {
	return Qs.find((t) => t.key === e.kind)?.key ?? "other";
}
function ec(e, t = "root", n = "") {
	return e.length ? [{
		key: "containers:" + t,
		label: n ? n + " — Recipientes" : "Recipientes"
	}, ...e.flatMap((e) => [...Qs.filter((t) => e.container.items.some((e) => $s(e) === t.key)).map((t) => ({
		key: "container-items:" + e.container.id + ":" + t.key,
		label: e.container.name + " — " + t.label
	})), ...ec(e.children, e.container.id, e.container.name)])] : [];
}
function tc(e, t = "root") {
	return e.length ? ["containers:" + t, ...e.flatMap((e) => [...Qs.filter((t) => e.container.items.some((e) => $s(e) === t.key)).map((t) => "container-items:" + e.container.id + ":" + t.key), ...tc(e.children, e.container.id)])] : [];
}
function nc({ ctx: e, controls: n, nodes: r }) {
	let [i, a] = d(/* @__PURE__ */ new Set()), [o, s] = d(null), c = e.sheet.containers?.find((e) => e.id === o), l = n.search.trim() !== "";
	function u(e, r) {
		return e.length ? /* @__PURE__ */ m(ts, {
			sectionKey: "containers:" + r,
			title: "Recipientes",
			rows: Zo(e, n.sort, (e) => e.container.name),
			columns: Xs,
			controls: n,
			renderRow: (e, r) => {
				let o = e.container, c = l || i.has(o.id);
				return /* @__PURE__ */ m(ns, {
					id: o.id,
					kind: "container",
					name: o.name,
					icon: "other",
					subtitle: xs(o.contentWeight) + (o.unknownItems ? "+" : "") + (o.capacity === void 0 ? "" : " / " + xs(o.capacity)) + " lb",
					columns: r,
					cell: (e) => e === "quantity" ? "1" : xs(o.carriedWeight) + (o.carriedUnknown ? "+" : ""),
					expanded: c,
					onExpand: () => a((e) => {
						let t = new Set(e);
						return t.has(o.id) ? t.delete(o.id) : t.add(o.id), t;
					}),
					onOpen: () => s(o.id),
					afterRow: c && /* @__PURE__ */ h("div", {
						className: "inline-content-view full-height",
						"data-item-id": o.id,
						children: [/* @__PURE__ */ h("div", {
							role: "region",
							"aria-label": o.name,
							className: "flex-column extra-small-gap flex-1 inline-container-view",
							"data-tidy-container-id": o.id,
							children: [n.orderSections([...Qs.flatMap((e) => {
								let t = Zo(o.items.filter((t) => $s(t) === e.key), n.sort, (e) => e.name), r = "container-items:" + o.id + ":" + e.key;
								return t.length ? [{
									key: r,
									content: /* @__PURE__ */ m(ts, {
										sectionKey: r,
										title: e.label,
										rows: t,
										controls: n,
										columns: Xs,
										renderRow: (e, t) => /* @__PURE__ */ m(ns, {
											id: e.id,
											kind: e.kind ?? "other",
											icon: $s(e),
											name: e.name,
											columns: t,
											cell: (t) => t === "quantity" ? e.quantity : e.weight === void 0 ? "—" : xs(e.weight)
										}, e.id)
									})
								}] : [];
							}), ...e.children.length ? [{
								key: "containers:" + o.id,
								content: u(e.children, o.id)
							}] : []]).map((e) => /* @__PURE__ */ m(t, { children: e.content }, e.key)), o.items.length === 0 && e.children.length === 0 && /* @__PURE__ */ m("div", {
								className: "empty-container",
								children: /* @__PURE__ */ m("span", {
									className: "empty-container-text",
									children: "Recipiente vazio"
								})
							})]
						}), /* @__PURE__ */ m("div", {
							className: "currency-container flexrow flex1 extra-small-gap align-items-center",
							children: Zs.map(({ key: e, abbr: t }) => /* @__PURE__ */ h("label", {
								className: "input-group",
								children: [
									/* @__PURE__ */ m($i, {
										name: "coin",
										className: "currency " + e
									}),
									/* @__PURE__ */ m("input", {
										type: "text",
										className: "currency-item uninput currency-" + e,
										"aria-label": t,
										value: o.currency[e],
										disabled: !0
									}),
									/* @__PURE__ */ m("span", {
										className: "denomination " + e,
										"data-denom": e,
										children: t
									})
								]
							}, e))
						})]
					})
				}, o.id);
			}
		}) : null;
	}
	return /* @__PURE__ */ h(p, { children: [u(r, "root"), c && /* @__PURE__ */ m(Ks, {
		canEdit: !1,
		onClose: () => s(null),
		container: {
			id: JSON.stringify([e.character.id, c.id]),
			name: c.name,
			description: c.description,
			currency: c.currency,
			weightlessContents: c.weightlessContents,
			...c.capacity === void 0 ? {} : { capacity: {
				type: "weight",
				value: c.contentWeight,
				max: c.capacity,
				units: "lb"
			} },
			items: [...c.items, ...(e.sheet.containers ?? []).filter((e) => e.parentId === c.id).map((e) => ({
				id: e.id,
				name: e.name,
				kind: "container",
				quantity: 1,
				...e.carriedUnknown ? {} : { weight: e.carriedWeight }
			}))]
		}
	}, c.id)] });
}
//#endregion
//#region src/projeto-rpg/tabs/InventoryTab.tsx
var rc = [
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
], ic = (e) => e.kind === "weapon" || e.kind === "armor" || e.kind === "magic_item";
function ac({ ctx: e }) {
	let { sheet: n, canEdit: r, slots: i } = e, a = Xo(e.character.id, "inventory"), [o, s] = d(!1), [c, l] = d("all"), [u, f] = d(null), p = oc(e, a, n.inventory.filter((e) => c === "all" || e[c])), g = c === "all" ? Ys(Js(n.containers ?? []), a.search) : [], _ = [...p.map((e) => e.key), ...tc(g)];
	return /* @__PURE__ */ h("div", {
		className: "tidy-tab inventory active",
		role: "region",
		"aria-label": "Inventário",
		"data-tab": "inventory",
		children: [
			/* @__PURE__ */ h($o, {
				controls: a,
				sectionKeys: _,
				configSections: [...oc(e, {
					...a,
					search: ""
				}).map((e) => ({
					key: e.key,
					label: e.title
				})), ...ec(Js(n.containers ?? []))],
				placeholder: "Filtrar inventário…",
				children: [/* @__PURE__ */ h("div", {
					className: "button-group",
					role: "group",
					"aria-label": "Filtros de inventário",
					children: [/* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "equipped" ? " active" : ""}`,
						"aria-pressed": c === "equipped",
						onClick: () => l((e) => e === "equipped" ? "all" : "equipped"),
						children: "Equipados"
					}), /* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "attuned" ? " active" : ""}`,
						"aria-pressed": c === "attuned",
						onClick: () => l((e) => e === "attuned" ? "all" : "attuned"),
						children: "Sintonizados"
					})]
				}), r && /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-icon-only button-secondary",
					"aria-label": "Adicionar item do compêndio",
					"aria-expanded": o,
					onClick: () => s((e) => !e),
					children: /* @__PURE__ */ m("i", { className: "fas fa-book-atlas" })
				})]
			}),
			/* @__PURE__ */ h("div", {
				className: "tab-content",
				children: [
					/* @__PURE__ */ m(us, {
						ctx: e,
						tab: "inventory",
						search: a.search
					}),
					o && r && /* @__PURE__ */ m("div", {
						className: "tidy5e-embedded-panel",
						children: i.inventoryDrawer ? i.inventoryDrawer({ ctx: e }) : /* @__PURE__ */ m(ws, { ctx: e })
					}),
					n.inventoryLoad && /* @__PURE__ */ m(Ss, { load: n.inventoryLoad }),
					!(o && r && i.inventoryDrawer) && i.inventoryContainers?.({ ctx: e }),
					/* @__PURE__ */ h("div", {
						className: "tidy-table-container",
						children: [a.orderSections([...p.map((t) => ({
							key: t.key,
							content: /* @__PURE__ */ m(sc, {
								ctx: e,
								controls: a,
								sections: [t]
							})
						})), ...g.length ? [{
							key: "containers:root",
							content: /* @__PURE__ */ m(nc, {
								ctx: e,
								controls: a,
								nodes: g
							})
						}] : []]).map((e) => /* @__PURE__ */ m(t, { children: e.content }, e.key)), !_.length && /* @__PURE__ */ m("div", {
							className: "empty-state-container",
							children: n.inventory.length === 0 && !n.containers?.length ? "O inventário está vazio. Use Adicionar item para buscar no compêndio." : "Nenhum item corresponde à busca."
						})]
					}),
					/* @__PURE__ */ m(bs, {
						ctx: e,
						variant: "inline",
						draft: u,
						setDraft: f
					})
				]
			}),
			/* @__PURE__ */ m(bs, {
				ctx: e,
				variant: "pinned",
				draft: u,
				setDraft: f,
				onBrowse: () => s((e) => !e)
			})
		]
	});
}
function oc(e, t, n = e.sheet.inventory) {
	return Ba(rc.map(({ kind: e, label: r }) => ({
		key: "inventory:" + e,
		title: r,
		rows: Zo(n.filter((t) => e === "other" ? !rc.some((e) => e.kind !== "other" && e.kind === t.kind) : t.kind === e), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length), "inventory", t.customSections.assignments, (e) => "item:" + e.instanceId).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((n) => Qo(t.search, n.name, e.title)), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length);
}
function sc({ ctx: e, controls: t, sections: n }) {
	let { character: r, sheet: i, canEdit: a, actions: o, slots: s } = e, c = a && s.inventoryContainers !== void 0 && e.view.state.combat === null && !r.form, [l, u] = d(null), f = i.inventory.find((e) => e.instanceId === l), [g, _] = d(null), [v, y] = d(/* @__PURE__ */ new Set()), b = [{
		key: "quantity",
		label: "Qtd",
		widthRems: 5,
		priority: 2
	}];
	return i.inventoryLoad && b.push({
		key: "weight",
		label: "Peso (lb)",
		widthRems: 5,
		priority: 1
	}), /* @__PURE__ */ h(p, { children: [t.orderSections(n).map((n) => {
		let l = (e) => t.actionKeys("inventory", Ya(Qa, {
			editable: a,
			inspect: s.inventoryItemSheet !== void 0,
			read: e.scroll?.spell != null,
			use: e.use !== void 0 && s.itemUseForm !== void 0,
			equip: ic(e),
			attune: e.requiresAttunement
		})), d = Za(n.rows, l);
		return /* @__PURE__ */ m(ts, {
			sectionKey: n.key,
			title: n.title,
			rows: n.rows,
			columns: b,
			actionWidthRems: d,
			controls: t,
			renderRow: (n, f) => {
				let b = "item:" + n.instanceId, x = c && !n.equipped && !n.attuned && i.pactWeapon?.instanceId !== n.instanceId, S = s.inventoryItemSheet ? () => u(n.instanceId) : void 0, C = a && n.scroll?.spell != null ? () => {
					o.readItem(n.instanceId);
				} : a && n.use !== void 0 && s.itemUseForm ? () => _((e) => e === n.instanceId ? null : n.instanceId) : void 0, w = /* @__PURE__ */ h(p, { children: [
					a && /* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Diminuir quantidade",
						disabled: n.quantity <= 1,
						onClick: () => {
							o.setQuantity(n.instanceId, n.quantity - 1);
						},
						children: /* @__PURE__ */ m("i", { className: "fas fa-minus" })
					}),
					/* @__PURE__ */ h("span", {
						className: "font-data-medium",
						children: ["× ", n.quantity]
					}),
					a && /* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Aumentar quantidade",
						onClick: () => {
							o.setQuantity(n.instanceId, n.quantity + 1);
						},
						children: /* @__PURE__ */ m("i", { className: "fas fa-plus" })
					})
				] }), T = v.has(n.instanceId), E = () => y((e) => {
					let t = new Set(e);
					return t.has(n.instanceId) ? t.delete(n.instanceId) : t.add(n.instanceId), t;
				}), D = n.name + (n.scroll?.spell == null ? "" : ": " + n.scroll.spell), O = [n.scroll?.problem, n.scroll?.checkDc === void 0 ? void 0 : "teste CD " + n.scroll.checkDc].filter(Boolean).join(" · ");
				return /* @__PURE__ */ m(ns, {
					id: n.instanceId,
					kind: n.kind ?? "other",
					name: D,
					icon: n.kind ?? "other",
					subtitle: O,
					equipped: n.equipped,
					onUse: C,
					onOpen: S,
					onExpand: E,
					expanded: T,
					summary: /* @__PURE__ */ h("div", {
						className: "flexrow",
						children: [
							/* @__PURE__ */ m("span", { children: "Quantidade:" }),
							w,
							S && /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								"aria-label": "Abrir ficha do item",
								onClick: S,
								children: /* @__PURE__ */ m("i", { className: "fas fa-edit" })
							}),
							n.totalWeight !== void 0 && /* @__PURE__ */ h("span", { children: [
								"Peso: ",
								xs(n.totalWeight),
								" lb"
							] })
						]
					}),
					onDragStart: x && S ? (e) => {
						e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("application/x-projeto-rpg-inventory", JSON.stringify({
							characterId: r.id,
							instanceId: n.instanceId,
							sourceId: null,
							quantity: n.quantity,
							kind: "item"
						}));
					} : void 0,
					state: n.requiresAttunement ? /* @__PURE__ */ m("i", {
						title: n.attuned ? "Sintonizado" : "Não sintonizado",
						className: `item-state-indicator ${n.attuned ? "fas fa-sun color-icon-theme-highlight highlighted" : "far fa-sun color-text-lightest"}`
					}) : n.equipped ? /* @__PURE__ */ m("i", {
						className: "fa-solid fa-hand-fist equip-icon color-text-lightest item-state-indicator",
						title: "Equipado"
					}) : void 0,
					columns: f,
					actionWidthRems: d,
					cell: (e) => e === "quantity" ? w : /* @__PURE__ */ m("span", {
						className: "font-data-small",
						title: n.unitWeight === void 0 ? "Peso não informado" : `${xs(n.unitWeight)} lb por unidade`,
						children: n.totalWeight === void 0 ? "—" : xs(n.totalWeight)
					}),
					actions: /* @__PURE__ */ m(Ja, {
						keys: l(n),
						renderers: {
							section: () => /* @__PURE__ */ m(qa, {
								controls: t,
								id: b,
								name: n.name
							}),
							favorite: () => /* @__PURE__ */ m(rs, {
								active: e.favorites.has(b),
								toggle: () => e.toggleFavorite(b)
							}),
							inspect: () => /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								"aria-label": "Abrir ficha do item",
								onClick: S,
								children: /* @__PURE__ */ m("i", { className: "fas fa-edit" })
							}),
							read: () => /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								title: "Ler pergaminho",
								"aria-label": "ler",
								onClick: () => {
									o.readItem(n.instanceId);
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-scroll color-text-gold" })
							}),
							use: () => /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								title: "Usar item",
								"aria-label": "usar",
								onClick: () => _((e) => e === n.instanceId ? null : n.instanceId),
								children: /* @__PURE__ */ m("i", { className: `fas fa-bolt ${g === n.instanceId ? "color-text-gold" : "color-text-lightest"}` })
							}),
							equip: () => /* @__PURE__ */ m("button", {
								type: "button",
								role: "checkbox",
								"aria-checked": n.equipped,
								className: "button button-borderless button-icon-only",
								title: n.equipped ? "Desequipar" : "Equipar",
								"aria-label": "equipado",
								onClick: () => {
									o.toggleEquip(n.instanceId, !n.equipped);
								},
								children: /* @__PURE__ */ m("i", { className: `fas fa-shield-alt ${n.equipped ? "color-text-gold" : "color-text-lightest"}` })
							}),
							attune: () => /* @__PURE__ */ m("button", {
								type: "button",
								role: "checkbox",
								"aria-checked": n.attuned,
								className: "button button-borderless button-icon-only",
								title: n.attuned ? "Encerrar sintonia" : "Sintonizar",
								"aria-label": "sintonizado",
								onClick: () => {
									o.toggleAttune(n.instanceId, !n.attuned);
								},
								children: /* @__PURE__ */ m("i", { className: `fas fa-sun ${n.attuned ? "color-text-gold" : "color-text-lightest"}` })
							}),
							remove: () => /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								title: "Remover item",
								"aria-label": "Remover item",
								onClick: () => {
									o.removeItem(n.instanceId);
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-trash color-text-lighter" })
							})
						}
					}),
					afterRow: /* @__PURE__ */ m(p, { children: a && ((n.charges !== void 0 || n.spells !== void 0) && s.itemChargesControl !== void 0 || n.use !== void 0 && g === n.instanceId && s.itemUseForm !== void 0) && /* @__PURE__ */ h("div", {
						className: "tidy5e-embedded-panel inventory-inline-controls flexrow",
						children: [(n.charges !== void 0 || n.spells !== void 0) && s.itemChargesControl?.({
							ctx: e,
							line: n
						}), n.use !== void 0 && g === n.instanceId && s.itemUseForm?.({
							ctx: e,
							line: n,
							onDone: () => {
								_(null);
							}
						})]
					}) })
				}, n.instanceId);
			}
		}, n.key);
	}), f && s.inventoryItemSheet?.({
		ctx: e,
		line: f,
		onClose: () => u(null)
	})] });
}
//#endregion
//#region src/projeto-rpg/components/InlineSpellCasting.tsx
function cc({ spellName: e, onClose: t, children: n }) {
	return /* @__PURE__ */ h("div", {
		className: "tidy5e-embedded-panel",
		"data-tidy-sheet-part": "spell-casting-row",
		role: "group",
		"aria-label": "Opções de conjuração: " + e,
		children: [/* @__PURE__ */ m("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			"aria-label": "Fechar conjuração: " + e,
			onClick: t,
			children: /* @__PURE__ */ m("i", {
				className: "fas fa-times",
				"aria-hidden": "true"
			})
		}), n]
	});
}
//#endregion
//#region src/projeto-rpg/components/SpellSlotTracker.tsx
function lc({ pool: e, canEdit: t, busy: n, onChange: r }) {
	let i = e.available + "/" + e.total;
	return /* @__PURE__ */ h("div", {
		className: "spell-slot-tracker flexrow flexshrink",
		role: "group",
		"aria-label": e.label,
		"aria-busy": n,
		title: e.label + ": " + i + (e.created ? " (" + e.created + " criado(s))" : ""),
		children: [
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "spell-slot-tracker-button button button-borderless button-icon-only flexshrink",
				disabled: !t || n || e.available <= 0,
				"aria-label": "Gastar espaço: " + e.label,
				onClick: () => r("spend"),
				children: /* @__PURE__ */ m("i", {
					className: "fa-solid fa-circle-minus",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ m("span", {
				className: "value" + (e.available <= 0 ? " color-text-lightest" : ""),
				"aria-live": "polite",
				children: e.available
			}),
			/* @__PURE__ */ m("span", {
				className: "separator color-text-lightest",
				children: "/"
			}),
			/* @__PURE__ */ m("span", {
				className: "max color-text-lighter",
				children: e.total
			}),
			/* @__PURE__ */ m("button", {
				type: "button",
				className: "spell-slot-tracker-button button button-borderless button-icon-only flexshrink",
				disabled: !t || n || e.available >= e.total,
				"aria-label": "Recuperar espaço: " + e.label,
				onClick: () => r("restore"),
				children: /* @__PURE__ */ m("i", {
					className: "fa-solid fa-circle-plus",
					"aria-hidden": "true"
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/spell-slots.ts
function uc(e, t) {
	if (!t) return [];
	let n = [];
	for (let r = 1; r <= 9; r++) {
		let i = t.created?.[String(r)] ?? 0, a = (e.slots[r - 1] ?? 0) + i;
		a <= 0 || n.push({
			key: "level:" + r,
			label: "Espaços compartilhados — " + r + "º círculo",
			slot: { level: r },
			level: r,
			total: a,
			created: i,
			available: Math.max(0, a - (t.byLevel[String(r)] ?? 0))
		});
	}
	let r = e.pactSlots;
	return r && r.count > 0 && n.push({
		key: "pact",
		label: "Magia de Pacto — " + r.level + "º círculo",
		slot: "pact",
		level: r.level,
		total: r.count,
		available: Math.max(0, r.count - t.pact),
		created: 0
	}), n;
}
function dc(e, t) {
	return e.map((e) => {
		let n = e.slot === "pact" ? [] : t.filter((t) => t.key.startsWith("spell:class:") && t.key.endsWith(":" + e.level) && t.rows.length > 0 && t.rows.every((t) => t.level === e.level)), r = n.length === 1 ? n[0] : void 0;
		return r ? {
			pool: e,
			sectionKey: r.key
		} : { pool: e };
	});
}
function fc(e, t, n, r) {
	if (!(!r || (n === "spend" ? t.available <= 0 : t.available >= t.total))) return {
		kind: n === "spend" ? "spell_slot.spend" : "spell_slot.restore",
		data: {
			characterId: e,
			slot: t.slot
		}
	};
}
//#endregion
//#region src/projeto-rpg/tabs/SpellbookTab.tsx
var pc = [
	{
		key: "components",
		label: "Componentes",
		widthRems: 5.625,
		priority: 2
	},
	{
		key: "school",
		label: /* @__PURE__ */ m("i", {
			className: "fas fa-cauldron",
			title: "Escola",
			"aria-label": "Escola"
		}),
		widthRems: 2.5,
		priority: 4
	},
	{
		key: "castingTime",
		label: "Tempo",
		widthRems: 4,
		priority: 5
	},
	{
		key: "target",
		label: "Alvo",
		widthRems: 5,
		priority: 1
	},
	{
		key: "range",
		label: "Alcance",
		widthRems: 5,
		priority: 3
	},
	{
		key: "roll",
		label: "Rolagem",
		widthRems: 3.125,
		priority: 6
	}
], mc = [
	"abjuration",
	"conjuration",
	"divination",
	"enchantment",
	"evocation",
	"illusion",
	"necromancy",
	"transmutation"
], hc = {
	abj: "abjuration",
	con: "conjuration",
	div: "divination",
	enc: "enchantment",
	evo: "evocation",
	ill: "illusion",
	nec: "necromancy",
	trs: "transmutation"
};
function gc(e) {
	let t = e.trim().toLowerCase();
	return mc.find((e) => e === t) ?? (Object.hasOwn(hc, t) ? hc[t] : void 0);
}
function _c({ column: e, value: t, concentration: n, ritual: r }) {
	if (e === "school") {
		let e = gc(t);
		return e ? /* @__PURE__ */ m("span", {
			className: "spell-school-icon",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ m($i, { name: e })
		}) : t;
	}
	if (e === "components") {
		let e = /^[VSM]+$/i.test(t);
		return /* @__PURE__ */ h("span", {
			className: "spell-components",
			"aria-label": [
				t,
				n ? "Concentração" : "",
				r ? "Ritual" : ""
			].filter(Boolean).join(" · "),
			children: [
				e ? t.toUpperCase().split("").map((e, t) => /* @__PURE__ */ m("span", {
					className: "spell-component",
					children: e
				}, t)) : /* @__PURE__ */ m("span", { children: t }),
				n && /* @__PURE__ */ m("span", {
					className: "spell-component spell-component-special",
					title: "Concentração",
					children: "C"
				}),
				r && /* @__PURE__ */ m("span", {
					className: "spell-component spell-component-special",
					title: "Ritual",
					children: "R"
				})
			]
		});
	}
	return t;
}
function vc({ ctx: e }) {
	let { sheet: t, sheetView: n, canEdit: r, setDetail: i, slots: a } = e, { names: o } = n, s = Xo(e.character.id, "spellbook"), [c, l] = d("all"), u = s.sort === "name" ? "name" : "level", [f, g] = d(!1), [_, v] = d(!1), [y, b] = d(), x = t.spellcasting, { classes: S, granted: C } = x, w = S.length > 0 || C.length > 0 || !!x.castable?.length, T = r && w && (a.concentrationControl !== void 0 || a.spellSlotsControl !== void 0 || a.castSpellForm !== void 0), E = yc(e, s, c, u), D = ms(e, s, E), O = (e) => {
		g(!1), b(void 0), D.toggle(e);
	}, k = S.some((e) => e.preparedSpellIds !== void 0);
	return /* @__PURE__ */ h("div", {
		className: "tidy-tab spellbook active",
		"data-tab": "spellbook",
		children: [/* @__PURE__ */ h($o, {
			controls: s,
			sectionKeys: E.map((e) => e.key),
			configSections: yc(e, {
				...s,
				search: ""
			}, "all", u).map((e) => ({
				key: e.key,
				label: e.title
			})),
			placeholder: "Filtrar magias…",
			children: [/* @__PURE__ */ h("div", {
				className: "button-group flexrow spellbook-filters",
				role: "group",
				"aria-label": "Filtrar tipo de magia",
				children: [
					/* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "all" ? " active" : ""}`,
						"aria-pressed": c === "all",
						onClick: () => l("all"),
						children: "Todas"
					}),
					x.castable !== void 0 && /* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "ritual" ? " active" : ""}`,
						"aria-pressed": c === "ritual",
						onClick: () => l("ritual"),
						children: "Ritual"
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "concentration" ? " active" : ""}`,
						"aria-pressed": c === "concentration",
						onClick: () => l("concentration"),
						children: "Concentração"
					}),
					k && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "prepared" ? " active" : ""}`,
						"aria-pressed": c === "prepared",
						onClick: () => l("prepared"),
						children: "Preparadas"
					}), /* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === "unprepared" ? " active" : ""}`,
						"aria-pressed": c === "unprepared",
						onClick: () => l("unprepared"),
						children: "Não preparadas"
					})] })
				]
			}), T && /* @__PURE__ */ h("button", {
				type: "button",
				className: `button button-secondary button-toggle spellbook-casting-toggle${f ? " active" : ""}`,
				"aria-expanded": f,
				onClick: () => {
					D.clear(), g((e) => !e), b(void 0);
				},
				children: [
					/* @__PURE__ */ m("i", { className: `fas fa-${f ? "times" : "wand-sparkles"}` }),
					" ",
					/* @__PURE__ */ m("span", { children: f ? "Fechar espaços" : "Espaços & Conjurar" })
				]
			})]
		}), /* @__PURE__ */ h("div", {
			className: "tab-content",
			children: [
				/* @__PURE__ */ m(us, {
					ctx: e,
					tab: "spellbook",
					search: s.search,
					onCast: (e) => {
						D.clear(), b(e), g(!0);
					}
				}),
				f && T && /* @__PURE__ */ h(p, { children: [(a.concentrationControl || a.spellSlotsControl) && /* @__PURE__ */ h("div", {
					className: "tidy5e-embedded-panel",
					children: [a.concentrationControl?.({ ctx: e }), a.spellSlotsControl?.({ ctx: e })]
				}), a.castSpellForm && /* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel",
					children: a.castSpellForm({
						ctx: e,
						...y === void 0 ? {} : { spellId: y }
					})
				}, y ?? "all")] }),
				E.length === 0 && /* @__PURE__ */ m("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ m("span", {
						className: "color-text-lighter font-default-medium",
						children: w ? "Nenhuma magia encontrada." : "Este personagem ainda não possui conjuração ou magias concedidas."
					})
				}),
				/* @__PURE__ */ m(bc, {
					ctx: e,
					controls: s,
					sections: E,
					castingRowKey: D.key,
					onCastRow: O
				}),
				S.length > 0 && /* @__PURE__ */ m("div", {
					className: `sheet-footer spellbook-footer flexrow${S.length > 1 ? " multiclass" : ""}`,
					children: /* @__PURE__ */ m("div", {
						className: `sheet-footer-left spellcasting-cards flexcol${_ ? " collapse-spellcasting-cards compact" : ""}`,
						children: S.map((t) => {
							let n = e.abilities.find((e) => e.key === t.ability), r = n?.label ?? yi[t.ability].short.toUpperCase(), a = t.preparedSpellIds?.length;
							return [!1, !0].map((e) => /* @__PURE__ */ h("div", {
								className: `spellcasting-class-card${e ? " compact" : ""} flexrow${S.length > 1 ? " multiclass" : ""}`,
								"data-ability": t.ability,
								children: [/* @__PURE__ */ m("div", {
									className: "header flexshrink",
									children: /* @__PURE__ */ m("button", {
										type: "button",
										className: "unbutton name font-title-small",
										"aria-expanded": !_,
										onClick: () => v((e) => !e),
										children: Oi(t.classId, o)
									})
								}), /* @__PURE__ */ h("div", {
									className: "info pills flex1",
									children: [
										!e && /* @__PURE__ */ m("div", {
											className: "spellcasting-ability pill pill-medium hide-collapsed",
											children: r
										}),
										/* @__PURE__ */ h("div", {
											className: e ? "" : "pill pill-medium",
											title: r,
											children: [/* @__PURE__ */ m("span", {
												className: "label font-label-medium color-text-lighter",
												children: e ? yi[t.ability].short.toUpperCase() : "Atributo"
											}), n && /* @__PURE__ */ h("span", {
												className: "value",
												children: [/* @__PURE__ */ m("span", {
													className: "sign font-label-medium color-text-lightest",
													children: n.mod.sign
												}), /* @__PURE__ */ m("span", {
													className: "font-data-medium",
													children: n.mod.value
												})]
											})]
										}),
										e && /* @__PURE__ */ m("div", { className: "divider-dot hide-tiny" }),
										/* @__PURE__ */ h("button", {
											type: "button",
											className: e ? "unbutton hide-tiny" : "pill pill-medium interactive",
											title: "Ver conta do ataque mágico",
											onClick: () => i({
												title: `Ataque mágico (${Oi(t.classId, o)})`,
												stat: t.attack,
												signedTotal: !0
											}),
											children: [/* @__PURE__ */ m("span", {
												className: "label font-label-medium color-text-lighter",
												children: "Ataque"
											}), /* @__PURE__ */ m("span", {
												className: "value font-data-medium",
												children: ki(t.attack.total)
											})]
										}),
										e && /* @__PURE__ */ m("div", { className: "divider-dot" }),
										/* @__PURE__ */ h("button", {
											type: "button",
											className: e ? "unbutton" : "pill pill-medium interactive",
											title: "Ver conta da CD de magia",
											onClick: () => i({
												title: `CD de magia (${Oi(t.classId, o)})`,
												stat: t.saveDc,
												signedTotal: !1
											}),
											children: [/* @__PURE__ */ m("span", {
												className: "label font-label-medium color-text-lighter",
												children: "CD"
											}), /* @__PURE__ */ m("span", {
												className: "value font-data-medium",
												children: t.saveDc.total
											})]
										}),
										/* @__PURE__ */ h("div", {
											className: `pill pill-medium hide-collapsed${e ? " prepared hide-tiny" : ""}`,
											children: [e ? /* @__PURE__ */ m("i", {
												className: "fa-solid fa-book",
												"aria-label": "Preparadas"
											}) : /* @__PURE__ */ m("span", {
												className: "label font-label-medium color-text-lighter",
												children: "Preparadas"
											}), /* @__PURE__ */ h("span", {
												className: "value preparations",
												children: [a !== void 0 && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
													className: "count font-data-medium",
													children: a
												}), /* @__PURE__ */ m("span", {
													className: "separator font-default-medium color-text-gold",
													children: "/"
												})] }), /* @__PURE__ */ m("span", {
													className: "max font-label-medium color-text-lighter",
													children: t.preparedSpells
												})]
											})]
										})
									]
								})]
							}, `${t.classId}:${e}`));
						})
					})
				})
			]
		})]
	});
}
function yc(e, t, n = "all", r = t.sort === "name" ? "name" : "level") {
	return Ba(is(e.sheet.spellcasting, e.sheetView.names, "", n, r, e.sheetView.spellDetails).flatMap((e) => {
		if (!e.key.startsWith("class:") || r !== "level") return [e];
		let t = /* @__PURE__ */ new Map();
		for (let n of e.rows) {
			let e = t.get(n.level) ?? [];
			e.push(n), t.set(n.level, e);
		}
		return [...t].map(([t, n]) => ({
			key: e.key + ":" + (t ?? "unknown"),
			title: t === 0 ? "Truques — " + e.title : t === void 0 ? "Magias — " + e.title : t + "º Círculo — " + e.title,
			rows: n
		}));
	}).map((e) => ({
		...e,
		key: "spell:" + e.key,
		rows: e.rows.map((t) => ({
			...t,
			sourceLabel: e.title,
			sourceKey: "spell:" + e.key
		}))
	})), "spell", t.customSections.assignments, (e) => "spell:" + e.id).map((e) => ({
		...e,
		rows: e.rows.filter((n) => Qo(t.search, n.name, n.sourceLabel, e.title)).sort((e, t) => (r === "level" ? (e.level ?? Infinity) - (t.level ?? Infinity) : 0) || e.name.localeCompare(t.name, "pt-BR"))
	})).filter((e) => e.rows.length);
}
function bc(e) {
	let { ctx: t } = e, n = t.sheet.spellcasting.classes.find((e) => e.classId === "wizard"), r = t.character.wizardPreparation;
	if (!n || !r || n.preparedSpellIds === void 0 || !t.canEdit) return /* @__PURE__ */ m("div", {
		className: "tidy-table-container",
		children: /* @__PURE__ */ m(Sc, {
			...e,
			showSlotHeaders: !0
		})
	});
	let i = t.view.state.combat === null && (r.canChange || t.isGm), a = JSON.stringify([
		t.character.id,
		r.revision,
		n.spells,
		n.preparedSpells,
		n.preparedSpellIds,
		i
	]);
	return /* @__PURE__ */ m(xc, {
		...e,
		wizard: n,
		revision: r.revision,
		allowed: i
	}, a);
}
function xc({ wizard: e, revision: t, allowed: n, ...r }) {
	let { ctx: i } = r, [a, o] = d(() => new Set((e.preparedSpellIds ?? []).filter((t) => e.spells.includes(t)))), [s, c] = d(!1), [l, u] = d(!1), [f, g] = d(null), _ = as(e.spells, e.preparedSpells), v = os(e.spells, e.preparedSpells, a), y = {
		selected: a,
		disabled: (e) => !n || s || l || !a.has(e) && a.size >= _,
		toggle: (t) => {
			!n || s || l || o((n) => ss(e.spells, e.preparedSpells, n, t));
		}
	}, b = async () => {
		if (!(!n || s || l || v === void 0)) {
			c(!0), g(null);
			try {
				let e = await i.adapter.dispatch({
					kind: "spell.prepare_wizard",
					data: {
						characterId: i.character.id,
						expectedRevision: t,
						spellIds: v
					}
				});
				e ? g(e) : u(!0);
			} finally {
				c(!1);
			}
		}
	};
	return /* @__PURE__ */ h(p, { children: [
		/* @__PURE__ */ h("div", {
			className: "items-action-bar flexrow",
			role: "group",
			"aria-label": "Preparação do Mago",
			children: [
				/* @__PURE__ */ h("span", {
					className: "font-label-medium",
					children: [
						"Preparação do Mago (",
						a.size,
						"/",
						_,
						")"
					]
				}),
				!n && /* @__PURE__ */ m("span", {
					className: "color-text-lighter",
					children: i.view.state.combat === null ? "Aguarde o próximo descanso longo." : "Preparação indisponível em combate."
				}),
				n && /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-secondary",
					disabled: s || l || v === void 0,
					onClick: () => {
						b();
					},
					children: "Salvar preparação"
				}),
				n && /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-secondary",
					disabled: s || l,
					onClick: () => {
						o(new Set((e.preparedSpellIds ?? []).filter((t) => e.spells.includes(t)))), g(null);
					},
					children: "Cancelar alterações"
				}),
				l && /* @__PURE__ */ m("span", {
					role: "status",
					children: "Preparação enviada ao Host."
				})
			]
		}),
		f && /* @__PURE__ */ m("div", {
			role: "alert",
			children: f
		}),
		/* @__PURE__ */ m("div", {
			className: "tidy-table-container",
			children: /* @__PURE__ */ m(Sc, {
				...r,
				preparation: y,
				showSlotHeaders: !0
			})
		})
	] });
}
function Sc({ ctx: e, controls: t, sections: n, castingRowKey: r, onCastRow: i, preparation: a, showSlotHeaders: o = !1 }) {
	let { sheetView: s, canEdit: c, slots: l } = e, f = e.sheet.spellcasting, [g, _] = d(/* @__PURE__ */ new Set()), [v, y] = d(/* @__PURE__ */ new Set()), [b, x] = d(null), S = u(/* @__PURE__ */ new Set()), C = t.orderSections(n), w = o ? dc(uc(f, e.character.spellSlotsSpent), C) : [], T = async (t, n) => {
		let r = fc(e.character.id, t, n, c);
		if (r && !S.current.has(t.key)) {
			S.current.add(t.key), y((e) => /* @__PURE__ */ new Set([...e, t.key])), x(null);
			try {
				let n = await e.adapter.dispatch(r);
				n && x(t.label + ": " + n);
			} catch (e) {
				x(t.label + ": " + (e instanceof Error ? e.message : String(e)));
			} finally {
				S.current.delete(t.key), y((e) => {
					let n = new Set(e);
					return n.delete(t.key), n;
				});
			}
		}
	}, E = (e) => /* @__PURE__ */ m(lc, {
		pool: e,
		canEdit: c,
		busy: v.has(e.key),
		onChange: (t) => {
			T(e, t);
		}
	}), D = (e, n) => t.actionKeys("spell", Ya(to, {
		cast: fs(n, c, !!l.castSpellForm, f.canCast),
		prepare: !!(a && cs(e.key, n))
	}));
	return /* @__PURE__ */ h(p, { children: [
		b && /* @__PURE__ */ m("div", {
			role: "alert",
			children: b
		}),
		w.filter((e) => e.sectionKey === void 0).map(({ pool: e }) => /* @__PURE__ */ m("section", {
			className: "tidy-table spell-section",
			"data-tidy-sheet-part": "spell-slot-pool",
			"data-slot-pool": e.key,
			children: /* @__PURE__ */ m("header", {
				className: "tidy-table-header-row theme-dark spell-method method-spell",
				children: /* @__PURE__ */ h("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [/* @__PURE__ */ m("h3", { children: e.label }), E(e)]
				})
			})
		}, e.key)),
		C.map((n) => {
			let o = Za(n.rows, (e) => D(n, e)), u = w.find((e) => e.sectionKey === n.key);
			return /* @__PURE__ */ m(ts, {
				sectionKey: n.key,
				title: n.title,
				rows: n.rows,
				headerEnd: u && E(u.pool),
				className: `spell-section${n.key.startsWith("spell:grant:") ? " granted-spells" : ""}`,
				columns: pc,
				controls: t,
				actionWidthRems: o,
				renderRow: (u, d) => {
					let p = ds(n.key, u), h = g.has(p), v = s.spellDetails?.[u.id], y = s.details?.[u.id], b = [
						u.sourceLabel ?? n.title,
						u.ritual ? "Ritual" : "",
						u.concentration ? "Concentração" : "",
						u.prepared === !0 ? "Preparada" : u.prepared === !1 ? "Não preparada" : ""
					].filter(Boolean).join(" · "), x = () => _((e) => {
						let t = new Set(e);
						return t.has(p) ? t.delete(p) : t.add(p), t;
					}), S = fs(u, c, !!l.castSpellForm, f.canCast) ? () => i(p) : void 0, C = !!S && r === p, w = l.castSpellForm;
					return /* @__PURE__ */ m(ns, {
						id: u.id,
						kind: "spell",
						className: "spellbook-entry",
						name: u.name,
						icon: "spell",
						image: v?.image ?? void 0,
						subtitle: b,
						expanded: h,
						onExpand: x,
						onUse: S,
						columns: d,
						actionWidthRems: o,
						cell: (e) => {
							let t = pc.find((t) => t.key === e)?.key;
							return t ? /* @__PURE__ */ m(_c, {
								column: t,
								value: v?.[t] ?? "—",
								concentration: u.concentration,
								ritual: u.ritual
							}) : null;
						},
						summary: y ?? "Descrição não disponibilizada pelo Host.",
						afterRow: C && w ? /* @__PURE__ */ m(cc, {
							spellName: u.name,
							onClose: () => i(p),
							children: w({
								ctx: e,
								spellId: u.id
							})
						}, p) : void 0,
						actions: /* @__PURE__ */ m(Ja, {
							keys: D(n, u),
							renderers: {
								prepare: () => a && /* @__PURE__ */ m("button", {
									type: "button",
									className: "tidy-table-button button button-borderless button-icon-only",
									"aria-label": `Preparar magia: ${u.name}`,
									"aria-pressed": a.selected.has(u.id),
									title: a.selected.has(u.id) ? "Preparada (seleção)" : "Não preparada (seleção)",
									disabled: a.disabled(u.id),
									onClick: () => a.toggle(u.id),
									children: /* @__PURE__ */ m("i", {
										"aria-hidden": "true",
										className: `spell-row-icon method-spell can-prepare fa-solid fa-book ${a.selected.has(u.id) ? "prepared" : "unprepared"}`
									})
								}),
								section: () => /* @__PURE__ */ m(qa, {
									controls: t,
									id: "spell:" + u.id,
									name: u.name
								}),
								favorite: () => /* @__PURE__ */ m(rs, {
									active: e.favorites.has("spell:" + u.id),
									toggle: () => e.toggleFavorite("spell:" + u.id)
								}),
								cast: () => /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-borderless button-icon-only",
									disabled: !S,
									"aria-expanded": C,
									"aria-label": `Opções de conjuração: ${u.name}`,
									onClick: S,
									children: /* @__PURE__ */ m("i", { className: "fas fa-wand-sparkles" })
								})
							}
						})
					}, p);
				}
			}, n.key);
		})
	] });
}
//#endregion
//#region src/projeto-rpg/tabs/ActionsTab.tsx
var Cc = [
	{
		key: "roll",
		label: "Acerto",
		widthRems: 3.125,
		priority: 3
	},
	{
		key: "formula",
		label: "Dano",
		widthRems: 5,
		priority: 2
	},
	{
		key: "range",
		label: "Alcance",
		widthRems: 5,
		priority: 1
	}
];
function wc(e, t) {
	return Ba([{
		key: "attacks",
		title: "Ataques",
		rows: [...e.sheet.attacks]
	}], "attack", t.customSections.assignments, (e) => "attack:" + e.instanceId).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((n) => Qo(t.search, n.name, e.title)), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length);
}
function Tc({ ctx: e, controls: t, section: n }) {
	let { roller: r, setDetail: i, sheet: a } = e, { rows: o } = n, [s, c] = d(/* @__PURE__ */ new Set()), l = t.actionKeys("attack", Ya($a, r !== void 0)), u = Za(o, () => l), f = a.attackAction;
	return /* @__PURE__ */ m(ts, {
		sectionKey: n.key,
		title: /* @__PURE__ */ h(p, { children: [n.title, n.key === "attacks" && f && f.attacks > 1 ? " · " + f.attacks + " por ação" : ""] }),
		rows: o,
		columns: Cc,
		controls: t,
		actionWidthRems: u,
		renderRow: (n, a) => {
			let o = n.damage.bonus.total, d = `${n.damage.dice}${o === 0 ? "" : ki(o)} ${Ai(n.damage.type).toLowerCase()}`, f = n.extraDamage.map((e) => `+${e.dice} ${Ai(e.type).toLowerCase()}`).join(" "), g = n.range ? `${n.range.normal}/${n.range.long} ft` : `${n.reach} ft`, _ = "attack:" + n.instanceId, v = [
				n.proficient ? "" : "Sem proficiência",
				n.pact ? "Arma do pacto" : "",
				n.mastery?.available ? "Maestria: " + Di(n.mastery.property) : "",
				n.versatileDice ? "Versátil (" + n.versatileDice + ")" : ""
			].filter(Boolean).join(" · "), y = s.has(n.instanceId);
			return /* @__PURE__ */ m(ns, {
				id: n.instanceId,
				kind: "weapon",
				name: n.name,
				icon: "weapon",
				subtitle: v,
				onUse: r ? () => r.attack(n) : void 0,
				expanded: y,
				onExpand: () => c((e) => {
					let t = new Set(e);
					return t.has(n.instanceId) ? t.delete(n.instanceId) : t.add(n.instanceId), t;
				}),
				summary: /* @__PURE__ */ h(p, { children: [
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => i({
							title: "Ataque: " + n.name,
							stat: n.attack,
							signedTotal: !0
						}),
						children: ["Acerto ", ki(n.attack.total)]
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => i({
							title: "Dano: " + n.name,
							stat: n.damage.bonus,
							signedTotal: !0
						}),
						children: [
							"Dano ",
							d,
							" ",
							f
						]
					}),
					/* @__PURE__ */ h("span", { children: [" · Alcance ", g] })
				] }),
				columns: a,
				actionWidthRems: u,
				cell: (e) => e === "roll" ? /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => i({
						title: "Ataque: " + n.name,
						stat: n.attack,
						signedTotal: !0
					}),
					children: ki(n.attack.total)
				}) : e === "formula" ? /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => i({
						title: "Dano: " + n.name,
						stat: n.damage.bonus,
						signedTotal: !0
					}),
					children: [
						d,
						" ",
						f
					]
				}) : g,
				actions: /* @__PURE__ */ m(Ja, {
					keys: l,
					renderers: {
						section: () => /* @__PURE__ */ m(qa, {
							controls: t,
							id: _,
							name: n.name
						}),
						favorite: () => /* @__PURE__ */ m(rs, {
							active: e.favorites.has(_),
							toggle: () => e.toggleFavorite(_)
						}),
						attack: () => /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "atacar",
							title: "Rolar ataque",
							onClick: () => r?.attack(n),
							children: /* @__PURE__ */ m("i", { className: "fas fa-dice-d20" })
						}),
						damage: () => /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Rolar dano",
							onClick: () => r?.damage(n.instanceId, !1),
							children: /* @__PURE__ */ m("i", { className: "fas fa-dice" })
						}),
						critical: () => /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Rolar dano crítico",
							onClick: () => {
								r && r.damage(n.instanceId, !0);
							},
							children: /* @__PURE__ */ m("i", { className: "fas fa-burst" })
						})
					}
				})
			}, n.instanceId);
		}
	});
}
function Ec({ ctx: e }) {
	let { character: n, sheet: r, view: i, canEdit: a, slots: o } = e, s = Xo(e.character.id, "actions"), [c, l] = d("all"), [u, f] = d(), p = i.state.combat?.combatants.some((e) => i.state.tokens[e.tokenId]?.characterId === n.id) ?? !1, g = Object.values(i.state.tokens).filter((e) => e.mapId === i.state.activeMapId && e.characterId !== n.id).map((e) => ({
		id: e.id,
		name: e.name
	})), _ = Pi(r.hpMax.total, n.hp), v = o.hitDiceControl !== void 0 || o.resourcesControl !== void 0 || o.heldInspiration !== void 0, y = c === "all" || c === "attacks" ? wc(e, s) : [], b = c === "all" || c === "inventory" ? oc(e, s, r.inventory.filter((e) => e.use !== void 0 || e.scroll?.spell != null || e.charges !== void 0 || e.spells !== void 0)) : [], x = c === "all" || c === "spells" ? yc(e, s) : [], S = ms(e, s, x), C = (e) => {
		f(void 0), S.toggle(e);
	}, w = c === "all" || c === "features" ? hs(e, s) : [], T = [
		...y.map((e) => e.key),
		...b.map((e) => e.key),
		...x.map((e) => e.key),
		...w.map((e) => e.key)
	], E = [
		{
			key: "attacks",
			label: "Ataques"
		},
		{
			key: "inventory",
			label: "Itens"
		},
		{
			key: "spells",
			label: "Magias"
		},
		{
			key: "features",
			label: "Características"
		}
	];
	return /* @__PURE__ */ h("div", {
		className: "tidy-tab actions active",
		"data-tab": "actions",
		children: [
			/* @__PURE__ */ m($o, {
				controls: s,
				sectionKeys: T,
				configSections: [
					...wc(e, {
						...s,
						search: ""
					}).map((e) => ({
						key: e.key,
						label: e.title
					})),
					...oc(e, {
						...s,
						search: ""
					}, r.inventory.filter((e) => e.use !== void 0 || e.scroll?.spell != null || e.charges !== void 0 || e.spells !== void 0)).map((e) => ({
						key: e.key,
						label: e.title
					})),
					...yc(e, {
						...s,
						search: ""
					}).map((e) => ({
						key: e.key,
						label: e.title
					})),
					...hs(e, {
						...s,
						search: ""
					}).map((e) => ({
						key: e.key,
						label: e.title
					}))
				],
				placeholder: "Filtrar ataques e ações…",
				children: /* @__PURE__ */ m("div", {
					className: "button-group",
					role: "group",
					"aria-label": "Filtrar ações",
					children: E.map(({ key: e, label: t }) => /* @__PURE__ */ m("button", {
						type: "button",
						className: `button button-secondary button-toggle${c === e ? " active" : ""}`,
						"aria-pressed": c === e,
						onClick: () => l((t) => t === e ? "all" : e),
						children: t
					}, e))
				})
			}),
			a && o.rollToolbar && /* @__PURE__ */ m("div", {
				className: "tidy5e-roll-toolbar-bar tidy5e-embedded-panel",
				children: o.rollToolbar({
					ctx: e,
					targets: g
				})
			}),
			/* @__PURE__ */ h("div", {
				className: "tab-content",
				children: [
					/* @__PURE__ */ m(us, {
						ctx: e,
						tab: "actions",
						search: s.search,
						onCast: (e) => {
							S.clear(), f(e);
						}
					}),
					u !== void 0 && a && o.castSpellForm && /* @__PURE__ */ h("div", {
						className: "tidy5e-embedded-panel",
						children: [/* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Fechar conjuração",
							onClick: () => f(void 0),
							children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
						}), /* @__PURE__ */ m("div", { children: o.castSpellForm({
							ctx: e,
							spellId: u
						}) }, u)]
					}),
					/* @__PURE__ */ h("div", {
						className: "tidy-table-container",
						children: [
							T.length === 0 && /* @__PURE__ */ m("div", {
								className: "empty-state-container empty-state-description",
								children: "Nenhuma ação encontrada."
							}),
							s.orderSections([
								...y.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ m(Tc, {
										ctx: e,
										controls: s,
										section: t
									})
								})),
								...b.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ m(sc, {
										ctx: e,
										controls: s,
										sections: [t]
									})
								})),
								...x.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ m(Sc, {
										ctx: e,
										controls: s,
										sections: [t],
										castingRowKey: S.key,
										onCastRow: C
									})
								})),
								...w.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ m(gs, {
										ctx: e,
										controls: s,
										sections: [t]
									})
								}))
							]).map((e) => /* @__PURE__ */ m(t, { children: e.content }, e.key)),
							o.deathSavesPanel?.({
								ctx: e,
								currentHp: _,
								inCombat: p
							}),
							v && /* @__PURE__ */ h("div", {
								className: "tidy5e-embedded-panel",
								children: [
									/* @__PURE__ */ m("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.4rem" },
										children: "Recursos & Dados de Vida"
									}),
									o.hitDiceControl && /* @__PURE__ */ m("div", {
										style: { marginBottom: "0.5rem" },
										children: o.hitDiceControl({ ctx: e })
									}),
									o.resourcesControl?.({ ctx: e }),
									o.heldInspiration?.({ ctx: e })
								]
							}),
							a && o.featureUses && /* @__PURE__ */ m("div", {
								className: "tidy5e-embedded-panel",
								children: o.featureUses({ ctx: e })
							}),
							a && i.state.activeMapId !== null && o.saveEffectForm && /* @__PURE__ */ m("div", {
								className: "tidy5e-embedded-panel",
								children: o.saveEffectForm({
									ctx: e,
									targets: g
								})
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/AttributesTab.tsx
function Dc({ ctx: e }) {
	let { character: t, sheet: n, canEdit: r, actions: i, setDetail: a, theme: o } = e, { openMenu: s } = oa(), { pins: c, togglePin: l } = _o(t.id), u = Math.ceil(e.abilities.length / 2), d = e.abilities.slice(0, u).flatMap((t, n) => {
		let r = e.abilities[u + n];
		return r ? [t, r] : [t];
	});
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab attributes active",
		"data-tab": "attributes",
		children: /* @__PURE__ */ h("div", {
			className: "tab-content",
			children: [c.length > 0 && /* @__PURE__ */ h("section", {
				className: "tidy-table",
				"data-tidy-section-key": "pins",
				children: [/* @__PURE__ */ m("header", {
					className: "tidy-table-header-row theme-dark",
					children: /* @__PURE__ */ h("div", {
						className: "tidy-table-header-cell header-label-cell primary",
						children: [/* @__PURE__ */ h("h3", { children: [/* @__PURE__ */ m("i", { className: "fas fa-thumbtack" }), " Fixados na Ficha"] }), /* @__PURE__ */ m("span", {
							className: "table-header-count",
							children: c.length
						})]
					})
				}), /* @__PURE__ */ m("div", {
					className: "item-table-body",
					style: {
						display: "grid",
						gridTemplateColumns: "repeat(auto-fill, minmax(12rem, 1fr))",
						gap: "0.45rem",
						padding: "0.5rem"
					},
					children: c.map((e) => /* @__PURE__ */ m(Go, {
						title: e.label,
						subtitle: e.subtitle,
						badge: e.badge,
						onUnpin: () => {
							l(e);
						},
						onContextMenu: (t) => {
							s(t, fa({ onRemoveFavorite: () => {
								l(e);
							} }), o);
						}
					}, e.id))
				})]
			}), /* @__PURE__ */ h("div", {
				className: "columns",
				children: [/* @__PURE__ */ m("div", {
					className: "attributes-column",
					children: /* @__PURE__ */ m(Sa, {
						ctx: e,
						showFiligree: !0
					})
				}), /* @__PURE__ */ h("div", {
					className: "attributes-column",
					children: [/* @__PURE__ */ h(ta, {
						className: "saving-throws card",
						children: [/* @__PURE__ */ h("div", {
							className: "card-header use-ability-header flexrow",
							children: [
								/* @__PURE__ */ m("i", { className: "fa-solid fa-shield-heart color-icon-diminished" }),
								/* @__PURE__ */ m("h3", {
									className: "font-label-medium",
									children: "Salvaguardas"
								}),
								/* @__PURE__ */ m("span", {
									className: "modifier-label color-text-lightest font-default-medium flexshrink",
									children: "Mod."
								})
							]
						}), /* @__PURE__ */ h("ul", {
							className: "saving-throws-ability-column unlist use-ability-list",
							children: [d.map((e) => /* @__PURE__ */ h("li", {
								className: "aux-config",
								children: [
									/* @__PURE__ */ m("span", {
										className: "proficiency",
										"data-proficiency": +!!e.saveProficient,
										title: e.saveProficient ? "Proficiente" : "Sem proficiência",
										children: /* @__PURE__ */ m("i", { className: e.saveProficient ? "fas fa-circle" : "far fa-circle" })
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-borderless use-ability-roll-button",
										disabled: !r,
										"data-tidy-sheet-part": "ability-save-roller",
										onClick: () => i.rollSave(e.key),
										children: e.label
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "modifier button button-borderless",
										title: "Ver a conta",
										onClick: () => a({
											title: e.label,
											stat: e.saveStat,
											signedTotal: !0
										}),
										children: [/* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-lightest",
											children: e.save.sign
										}), /* @__PURE__ */ m("span", {
											className: "font-data-medium",
											children: e.save.value
										})]
									})
								]
							}, e.key)), (n.spellcasting.classes.length > 0 || n.spellcasting.granted.length > 0) && /* @__PURE__ */ h("li", {
								className: "aux-config",
								children: [
									/* @__PURE__ */ m("i", {
										className: e.isConcentrating ? "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse" : "fas fa-head-side-brain color-text-gold",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "button button-borderless use-ability-roll-button",
										disabled: !r,
										onClick: () => i.rollConcentration(),
										children: ["Concentração", e.isConcentrating ? " (Ativa)" : ""]
									}),
									/* @__PURE__ */ h("span", {
										className: "modifier",
										children: [/* @__PURE__ */ m("span", {
											className: "font-label-medium color-text-lightest",
											children: e.concentrationSave.sign
										}), /* @__PURE__ */ m("span", {
											className: "font-data-medium",
											children: e.concentrationSave.value
										})]
									})
								]
							})]
						})]
					}), /* @__PURE__ */ h("section", {
						className: "character-traits",
						children: [/* @__PURE__ */ m("div", {
							className: "flexrow space-between character-traits-header",
							children: /* @__PURE__ */ h("div", {
								className: "character-traits-title",
								children: [/* @__PURE__ */ m("h3", {
									className: "font-title-small",
									children: "Traços do Personagem"
								}), /* @__PURE__ */ m(Va, {})]
							})
						}), /* @__PURE__ */ m(Ca, {
							ctx: e,
							includeIdentity: !0
						})]
					})]
				})]
			})]
		})
	});
}
//#endregion
//#region src/projeto-rpg/tabs/BastionCatalogPanel.tsx
var Oc = () => ({
	name: "",
	kind: "special",
	size: "roomy",
	minimumLevel: 5,
	hirelings: 1,
	costGp: 0,
	days: 0,
	order: "Research",
	orderCostGp: 0,
	reward: { kind: "manual" }
}), kc = (e, t, n) => Number.isSafeInteger(e) && e >= t && e <= n, Ac = (e) => e >= 17 ? 6 : e >= 13 ? 5 : e >= 9 ? 4 : e >= 5 ? 2 : 0;
function jc(e) {
	switch (e.kind) {
		case "manual": return "Resultado manual";
		case "gold": return `${e.gp} PO`;
		case "defenders": return `${e.count} defensor(es)`;
		case "item": return `${e.quantity} × ${e.itemId}`;
	}
}
function Mc(e) {
	let { reward: t } = e;
	return !!e.name.trim() && kc(e.minimumLevel, 1, 20) && kc(e.hirelings, 0, 100) && kc(e.costGp, 0, 1e6) && kc(e.days, 0, 3650) && kc(e.orderCostGp, 0, 1e6) && (e.kind === "basic" ? e.order === null && t.kind === "manual" && e.orderCostGp === 0 : e.minimumLevel >= 5 && e.hirelings > 0 && e.order !== null) && (t.kind !== "gold" || kc(t.gp, 1, 1e6)) && (t.kind !== "defenders" || e.order === "Recruit" && kc(t.count, 1, 100)) && (t.kind !== "item" || !!t.itemId.trim() && kc(t.quantity, 1, 9999));
}
function Nc({ catalog: e, bastion: t, busy: n, combat: r, level: i, run: a }) {
	let o = Object.values(e), [s, c] = d(""), l = e[s], [u, f] = d(null), g = t.facilities.filter((e) => e.kind === "special").length, _ = !!u && u.id !== null && e[u.id]?.revision !== u.revision, v = !!l && i >= l.minimumLevel && t.facilities.length < 24 && (l.kind === "basic" || g < Ac(i)), y = (e) => f((t) => t && {
		...t,
		details: {
			...t.details,
			...e
		}
	}), b = (e) => {
		if (!e) {
			f({
				id: null,
				revision: null,
				details: Oc()
			});
			return;
		}
		let { id: t, revision: n, ...r } = e;
		f({
			id: t,
			revision: n,
			details: r
		});
	};
	return /* @__PURE__ */ h("details", {
		className: "tidy5e-embedded-panel",
		children: [
			/* @__PURE__ */ h("summary", { children: [
				"Catálogo de instalações (",
				o.length,
				"/40)"
			] }),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter",
				children: [
					"Modelos da campanha (não catálogo oficial). Nível ",
					i,
					" · Instalações especiais: ",
					g,
					"/",
					Ac(i),
					". As regras são copiadas ao adquirir uma instalação."
				]
			}),
			/* @__PURE__ */ h("label", { children: ["Modelo", /* @__PURE__ */ h("select", {
				value: s,
				disabled: n || u !== null,
				onChange: (e) => c(e.target.value),
				children: [/* @__PURE__ */ m("option", {
					value: "",
					children: "Selecionar…"
				}), o.map((e) => /* @__PURE__ */ h("option", {
					value: e.id,
					children: [
						e.name,
						" · Nível ",
						e.minimumLevel,
						" · ",
						e.costGp,
						" PO"
					]
				}, e.id))]
			})] }),
			l && /* @__PURE__ */ h("p", { children: [
				l.kind === "special" ? "Especial" : "Básica",
				" · ",
				l.days,
				" dia(s) · ",
				l.hirelings,
				" ajudante(s) · ",
				l.order ?? "Sem ordem",
				" · ",
				jc(l.reward),
				" · Custo por ordem: ",
				l.orderCostGp,
				" PO"
			] }),
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: n || r || !v || u !== null,
						onClick: () => {
							l && v && window.confirm(`Adquirir ${l.name} por ${l.costGp} PO?`) && a({
								kind: "bastion.build.template",
								data: {
									bastionId: t.id,
									expectedRevision: t.revision,
									templateId: l.id,
									templateRevision: l.revision
								}
							});
						},
						children: "Adquirir instalação"
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: n || u !== null || o.length >= 40,
						onClick: () => b(),
						children: "Novo modelo"
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: n || !l || u !== null,
						onClick: () => {
							l && b(l);
						},
						children: "Editar modelo"
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: n || !l || u !== null,
						onClick: () => {
							l && window.confirm("Remover modelo do catálogo? Instalações já adquiridas mantêm suas regras.") && a({
								kind: "bastion.template.remove",
								data: {
									templateId: l.id,
									expectedRevision: l.revision
								}
							}).then((e) => {
								e && c("");
							});
						},
						children: "Remover modelo"
					})
				]
			}),
			u && /* @__PURE__ */ h("form", {
				className: "flexcol",
				style: { gap: "0.4rem" },
				onSubmit: (e) => {
					if (e.preventDefault(), n || _ || !Mc(u.details)) return;
					let t = {
						...u.details,
						name: u.details.name.trim()
					};
					a(u.id !== null && u.revision !== null ? {
						kind: "bastion.template.update",
						data: {
							templateId: u.id,
							expectedRevision: u.revision,
							definition: t
						}
					} : {
						kind: "bastion.template.create",
						data: t
					}).then((e) => {
						e && f(null);
					});
				},
				children: [
					_ && /* @__PURE__ */ m("p", {
						role: "alert",
						children: "Modelo alterado ou removido. Descarte o rascunho."
					}),
					/* @__PURE__ */ h("fieldset", {
						disabled: n || _,
						className: "flexcol",
						children: [
							/* @__PURE__ */ h("label", { children: ["Nome", /* @__PURE__ */ m("input", {
								required: !0,
								maxLength: 100,
								value: u.details.name,
								onChange: (e) => y({ name: e.target.value })
							})] }),
							/* @__PURE__ */ h("label", { children: ["Tipo", /* @__PURE__ */ h("select", {
								value: u.details.kind,
								onChange: (e) => y(e.target.value === "basic" ? {
									kind: "basic",
									order: null,
									orderCostGp: 0,
									reward: { kind: "manual" },
									minimumLevel: 1,
									hirelings: 0
								} : {
									kind: "special",
									order: "Research",
									minimumLevel: 5,
									hirelings: 1
								}),
								children: [/* @__PURE__ */ m("option", {
									value: "basic",
									children: "Básica"
								}), /* @__PURE__ */ m("option", {
									value: "special",
									children: "Especial"
								})]
							})] }),
							/* @__PURE__ */ h("label", { children: ["Tamanho", /* @__PURE__ */ h("select", {
								value: u.details.size,
								onChange: (e) => {
									let t = e.target.value;
									(t === "cramped" || t === "roomy" || t === "vast") && y({ size: t });
								},
								children: [
									/* @__PURE__ */ m("option", {
										value: "cramped",
										children: "Apertada"
									}),
									/* @__PURE__ */ m("option", {
										value: "roomy",
										children: "Espaçosa"
									}),
									/* @__PURE__ */ m("option", {
										value: "vast",
										children: "Vasta"
									})
								]
							})] }),
							/* @__PURE__ */ h("label", { children: ["Nível mínimo", /* @__PURE__ */ m("input", {
								required: !0,
								type: "number",
								min: u.details.kind === "special" ? 5 : 1,
								max: 20,
								value: u.details.minimumLevel,
								onChange: (e) => y({ minimumLevel: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ h("label", { children: ["Ajudantes", /* @__PURE__ */ m("input", {
								required: !0,
								type: "number",
								min: +(u.details.kind === "special"),
								max: 100,
								value: u.details.hirelings,
								onChange: (e) => y({ hirelings: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ h("label", { children: ["Custo da construção (PO)", /* @__PURE__ */ m("input", {
								required: !0,
								type: "number",
								min: 0,
								max: 1e6,
								value: u.details.costGp,
								onChange: (e) => y({ costGp: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ h("label", { children: ["Duração (dias)", /* @__PURE__ */ m("input", {
								required: !0,
								type: "number",
								min: 0,
								max: 3650,
								value: u.details.days,
								onChange: (e) => y({ days: Number(e.target.value) })
							})] }),
							u.details.kind === "special" && /* @__PURE__ */ h(p, { children: [
								/* @__PURE__ */ h("label", { children: ["Ordem", /* @__PURE__ */ m("select", {
									value: u.details.order ?? "",
									onChange: (e) => {
										let t = M.find((t) => t === e.target.value);
										t && y({
											order: t,
											...t !== "Recruit" && u.details.reward.kind === "defenders" ? { reward: { kind: "manual" } } : {}
										});
									},
									children: M.map((e) => /* @__PURE__ */ m("option", {
										value: e,
										children: e
									}, e))
								})] }),
								/* @__PURE__ */ h("label", { children: ["Custo por ordem (PO)", /* @__PURE__ */ m("input", {
									required: !0,
									type: "number",
									min: 0,
									max: 1e6,
									value: u.details.orderCostGp,
									onChange: (e) => y({ orderCostGp: Number(e.target.value) })
								})] }),
								/* @__PURE__ */ h("label", { children: ["Recompensa", /* @__PURE__ */ h("select", {
									value: u.details.reward.kind,
									onChange: (e) => {
										let t = e.target.value;
										y({ reward: t === "gold" ? {
											kind: t,
											gp: 1
										} : t === "defenders" ? {
											kind: t,
											count: 1
										} : t === "item" ? {
											kind: t,
											itemId: "",
											quantity: 1
										} : { kind: "manual" } });
									},
									children: [
										/* @__PURE__ */ m("option", {
											value: "manual",
											children: "Manual"
										}),
										/* @__PURE__ */ m("option", {
											value: "gold",
											children: "Ouro"
										}),
										u.details.order === "Recruit" && /* @__PURE__ */ m("option", {
											value: "defenders",
											children: "Defensores"
										}),
										/* @__PURE__ */ m("option", {
											value: "item",
											children: "Item mundano"
										})
									]
								})] }),
								u.details.reward.kind === "gold" && /* @__PURE__ */ h("label", { children: ["PO recebidas", /* @__PURE__ */ m("input", {
									required: !0,
									type: "number",
									min: 1,
									max: 1e6,
									value: u.details.reward.gp,
									onChange: (e) => y({ reward: {
										kind: "gold",
										gp: Number(e.target.value)
									} })
								})] }),
								u.details.reward.kind === "defenders" && /* @__PURE__ */ h("label", { children: ["Defensores recrutados", /* @__PURE__ */ m("input", {
									required: !0,
									type: "number",
									min: 1,
									max: 100,
									value: u.details.reward.count,
									onChange: (e) => y({ reward: {
										kind: "defenders",
										count: Number(e.target.value)
									} })
								})] }),
								u.details.reward.kind === "item" && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ h("label", { children: ["ID do item no compêndio", /* @__PURE__ */ m("input", {
									required: !0,
									maxLength: 100,
									value: u.details.reward.itemId,
									onChange: (e) => {
										u.details.reward.kind === "item" && y({ reward: {
											...u.details.reward,
											itemId: e.target.value
										} });
									}
								})] }), /* @__PURE__ */ h("label", { children: ["Quantidade", /* @__PURE__ */ m("input", {
									required: !0,
									type: "number",
									min: 1,
									max: 9999,
									value: u.details.reward.quantity,
									onChange: (e) => {
										u.details.reward.kind === "item" && y({ reward: {
											...u.details.reward,
											quantity: Number(e.target.value)
										} });
									}
								})] })] })
							] }),
							/* @__PURE__ */ m("button", {
								type: "submit",
								disabled: !Mc(u.details),
								children: "Salvar modelo"
							})
						]
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: n,
						onClick: () => f(null),
						children: "Descartar"
					})
				]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/BastionTab.tsx
var Pc = {
	cramped: "Apertada",
	roomy: "Espaçosa",
	vast: "Vasta"
}, Fc = {
	Craft: "Fabricar",
	Empower: "Fortalecer",
	Harvest: "Colher",
	Maintain: "Manter",
	Recruit: "Recrutar",
	Research: "Pesquisar",
	Trade: "Comerciar"
}, Ic = () => ({
	name: "",
	kind: "special",
	size: "roomy",
	hirelings: 0,
	defenders: 0,
	disabled: !1,
	notes: ""
}), Lc = (e, t) => Number.isSafeInteger(e) && e >= 0 && e <= t, Rc = (e) => !!e.name.trim() && Lc(e.hirelings, 100) && Lc(e.defenders, 100), zc = (e) => ({
	bastionId: e.id,
	expectedRevision: e.revision
}), Bc = (e) => ({
	name: e.name,
	kind: e.kind,
	size: e.size,
	hirelings: e.hirelings,
	defenders: e.defenders,
	disabled: e.disabled,
	notes: e.notes
});
function Vc({ value: e, change: t, fixedType: n = !1, underConstruction: r = !1 }) {
	let i = (n) => t({
		...e,
		...n
	});
	return /* @__PURE__ */ h("div", {
		className: "flexcol",
		style: { gap: "0.4rem" },
		children: [
			/* @__PURE__ */ h("label", { children: ["Nome", /* @__PURE__ */ m("input", {
				required: !0,
				maxLength: 100,
				value: e.name,
				onChange: (e) => i({ name: e.target.value })
			})] }),
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("label", { children: ["Tipo", /* @__PURE__ */ h("select", {
					disabled: n,
					value: e.kind,
					onChange: (e) => i({ kind: e.target.value === "basic" ? "basic" : "special" }),
					children: [/* @__PURE__ */ m("option", {
						value: "basic",
						children: "Básica"
					}), /* @__PURE__ */ m("option", {
						value: "special",
						children: "Especial"
					})]
				})] }), /* @__PURE__ */ h("label", { children: ["Tamanho", /* @__PURE__ */ h("select", {
					disabled: n,
					value: e.size,
					onChange: (e) => {
						let t = e.target.value;
						(t === "cramped" || t === "roomy" || t === "vast") && i({ size: t });
					},
					children: [
						/* @__PURE__ */ m("option", {
							value: "cramped",
							children: "Apertada"
						}),
						/* @__PURE__ */ m("option", {
							value: "roomy",
							children: "Espaçosa"
						}),
						/* @__PURE__ */ m("option", {
							value: "vast",
							children: "Vasta"
						})
					]
				})] })]
			}),
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [
					/* @__PURE__ */ h("label", { children: ["Ajudantes", /* @__PURE__ */ m("input", {
						type: "number",
						min: 0,
						max: 100,
						step: 1,
						disabled: r,
						value: e.hirelings,
						onChange: (e) => i({ hirelings: Number(e.target.value) })
					})] }),
					/* @__PURE__ */ h("label", { children: ["Defensores", /* @__PURE__ */ m("input", {
						type: "number",
						min: 0,
						max: 100,
						step: 1,
						disabled: r,
						value: e.defenders,
						onChange: (e) => i({ defenders: Number(e.target.value) })
					})] }),
					/* @__PURE__ */ h("label", { children: [/* @__PURE__ */ m("input", {
						type: "checkbox",
						checked: e.disabled,
						onChange: (e) => i({ disabled: e.target.checked })
					}), " Desativada"] })
				]
			}),
			/* @__PURE__ */ h("label", { children: ["Notas", /* @__PURE__ */ m("textarea", {
				rows: 3,
				maxLength: 2e3,
				value: e.notes,
				onChange: (e) => i({ notes: e.target.value })
			})] })
		]
	});
}
function Hc({ bastion: e, facility: t, gm: n, canOrder: r, busy: i, run: a }) {
	let [o, s] = d(null), c = o !== null && o.revision !== e.revision, l = !t.disabled && t.daysRemaining === 0 && t.kind === "special" && t.hirelings >= Math.max(1, t.template?.hirelings ?? 1);
	return /* @__PURE__ */ h("section", {
		className: "tidy5e-embedded-panel flexcol",
		style: { gap: "0.4rem" },
		children: [
			/* @__PURE__ */ h("strong", { children: [
				t.name,
				" · ",
				t.kind === "basic" ? "Básica" : "Especial",
				" · ",
				Pc[t.size]
			] }),
			/* @__PURE__ */ h("span", {
				className: "color-text-lighter",
				children: [
					t.daysRemaining > 0 ? `Em construção: ${t.daysRemaining} dia(s)` : t.disabled ? "Desativada" : "Concluída",
					" · Custo: ",
					t.costGp,
					" PO · Ajudantes: ",
					t.hirelings,
					" · Defensores: ",
					t.defenders
				]
			}),
			t.template && /* @__PURE__ */ h("p", {
				className: "color-text-lighter",
				children: [
					"Modelo: ",
					t.template.name,
					" (rev. ",
					t.template.revision,
					") · ",
					jc(t.template.reward),
					" · Custo por ordem: ",
					t.template.orderCostGp,
					" PO"
				]
			}),
			t.notes && /* @__PURE__ */ m("p", {
				style: {
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: t.notes
			}),
			t.kind === "special" && /* @__PURE__ */ h("label", { children: ["Ordem", /* @__PURE__ */ h("select", {
				"aria-label": `Ordem de ${t.name}`,
				disabled: !r || i || !l && t.order === null,
				value: t.order ?? "",
				onChange: (n) => {
					let r = M.find((e) => e === n.target.value) ?? null;
					(r === null || l) && a({
						kind: "bastion.order",
						data: {
							...zc(e),
							facilityId: t.id,
							order: r
						}
					});
				},
				children: [/* @__PURE__ */ m("option", {
					value: "",
					children: "Sem ordem"
				}), M.filter((e) => !t.template || t.template.order === e).map((e) => /* @__PURE__ */ m("option", {
					value: e,
					children: Fc[e]
				}, e))]
			})] }),
			n && /* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("button", {
					type: "button",
					disabled: i || o !== null,
					onClick: () => s({
						revision: e.revision,
						details: Bc(t)
					}),
					children: "Editar pessoal e notas"
				}), /* @__PURE__ */ m("button", {
					type: "button",
					disabled: i || t.order !== null || o !== null,
					onClick: () => {
						window.confirm("Remover a instalação sem reembolso?") && a({
							kind: "bastion.facility.remove",
							data: {
								...zc(e),
								facilityId: t.id
							}
						});
					},
					children: "Remover"
				})]
			}),
			n && o && /* @__PURE__ */ h("form", {
				onSubmit: (n) => {
					n.preventDefault(), !(i || c || !Rc(o.details)) && a({
						kind: "bastion.facility.update",
						data: {
							bastionId: e.id,
							expectedRevision: o.revision,
							facilityId: t.id,
							...o.details
						}
					}).then((e) => {
						e && s(null);
					});
				},
				children: [
					c && /* @__PURE__ */ m("p", {
						role: "alert",
						children: "Bastião alterado. Descarte o rascunho para editar a versão atual."
					}),
					/* @__PURE__ */ m("fieldset", {
						disabled: i || c,
						children: /* @__PURE__ */ m(Vc, {
							value: o.details,
							change: (e) => s({
								...o,
								details: e
							}),
							fixedType: !0,
							underConstruction: t.daysRemaining > 0
						})
					}),
					/* @__PURE__ */ m("button", {
						type: "submit",
						disabled: i || c || !Rc(o.details),
						children: "Salvar"
					}),
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: i,
						onClick: () => s(null),
						children: "Descartar"
					})
				]
			})
		]
	});
}
function Uc({ bastion: e, ctx: t, busy: n, run: r }) {
	let [i, a] = d(null), [o, s] = d(Ic), [c, l] = d(0), [u, f] = d(0), [p, g] = d(null), _ = t.view.state.combat !== null, v = e.facilities.filter((e) => e.order !== null && !e.disabled && e.daysRemaining === 0), y = v.filter((e) => !e.template || e.template.reward.kind === "manual"), b = v.filter((e) => e.template && e.template.reward.kind !== "manual"), x = i ?? {
		revision: e.revision,
		name: e.name,
		description: e.description
	}, S = x.revision !== e.revision, C = p !== null && p.revision !== e.revision, w = Rc(o) && Lc(c, 1e6) && Lc(u, 3650) && (u === 0 || o.hirelings === 0 && o.defenders === 0);
	return /* @__PURE__ */ h("div", {
		className: "flexcol",
		style: { gap: "0.8rem" },
		children: [
			/* @__PURE__ */ h("details", {
				className: "tidy5e-embedded-panel",
				children: [/* @__PURE__ */ m("summary", { children: "Cadastro do bastião" }), /* @__PURE__ */ h("form", {
					className: "flexcol",
					onSubmit: (t) => {
						t.preventDefault(), i && !S && !n && x.name.trim() && r({
							kind: "bastion.update",
							data: {
								bastionId: e.id,
								expectedRevision: x.revision,
								name: x.name.trim(),
								description: x.description
							}
						}).then((e) => {
							e && a(null);
						});
					},
					children: [
						S && /* @__PURE__ */ m("p", {
							role: "alert",
							children: "Bastião alterado. Descarte o rascunho."
						}),
						/* @__PURE__ */ h("fieldset", {
							disabled: n || S,
							children: [/* @__PURE__ */ h("label", { children: ["Nome", /* @__PURE__ */ m("input", {
								required: !0,
								maxLength: 100,
								value: x.name,
								onChange: (e) => a({
									...x,
									name: e.target.value
								})
							})] }), /* @__PURE__ */ h("label", { children: ["Descrição", /* @__PURE__ */ m("textarea", {
								maxLength: 4e3,
								rows: 4,
								value: x.description,
								onChange: (e) => a({
									...x,
									description: e.target.value
								})
							})] })]
						}),
						/* @__PURE__ */ h("div", {
							className: "flexrow",
							children: [
								/* @__PURE__ */ m("button", {
									type: "submit",
									disabled: n || S || i === null || !x.name.trim(),
									children: "Salvar"
								}),
								/* @__PURE__ */ m("button", {
									type: "button",
									disabled: n || i === null,
									onClick: () => a(null),
									children: "Descartar"
								}),
								/* @__PURE__ */ m("button", {
									type: "button",
									disabled: n || e.facilities.length > 0 || i !== null,
									onClick: () => {
										window.confirm("Excluir o bastião e seu histórico?") && r({
											kind: "bastion.remove",
											data: zc(e)
										});
									},
									children: "Excluir bastião"
								})
							]
						})
					]
				})]
			}),
			t.view.state.bastionCatalog !== void 0 && /* @__PURE__ */ m(Nc, {
				catalog: t.view.state.bastionCatalog,
				bastion: e,
				busy: n,
				combat: _,
				level: t.sheet.level,
				run: r
			}),
			/* @__PURE__ */ h("details", {
				className: "tidy5e-embedded-panel",
				children: [
					/* @__PURE__ */ m("summary", { children: "Construção manual (exceção do mestre)" }),
					/* @__PURE__ */ m("p", {
						className: "color-text-lighter",
						children: "O mestre define custo, duração e requisitos. O custo será debitado da bolsa principal do personagem. Use zero para uma instalação já existente."
					}),
					/* @__PURE__ */ m("form", {
						className: "flexcol",
						onSubmit: (t) => {
							t.preventDefault(), !(!w || n || _ || e.facilities.length >= 24) && window.confirm(`Cadastrar instalação por ${c} PO e ${u} dia(s)?`) && r({
								kind: "bastion.build",
								data: {
									...zc(e),
									...o,
									costGp: c,
									days: u
								}
							}).then((e) => {
								e && (s(Ic()), l(0), f(0));
							});
						},
						children: /* @__PURE__ */ h("fieldset", {
							disabled: n || _ || e.facilities.length >= 24,
							children: [
								/* @__PURE__ */ h("div", {
									className: "flexrow",
									children: [/* @__PURE__ */ h("label", { children: ["Custo (PO)", /* @__PURE__ */ m("input", {
										type: "number",
										min: 0,
										max: 1e6,
										step: 1,
										value: c,
										onChange: (e) => l(Number(e.target.value))
									})] }), /* @__PURE__ */ h("label", { children: ["Dias de obra", /* @__PURE__ */ m("input", {
										type: "number",
										min: 0,
										max: 3650,
										step: 1,
										value: u,
										onChange: (e) => {
											let t = Number(e.target.value);
											f(t), t > 0 && s((e) => ({
												...e,
												hirelings: 0,
												defenders: 0
											}));
										}
									})] })]
								}),
								/* @__PURE__ */ m(Vc, {
									value: o,
									change: s,
									underConstruction: u > 0
								}),
								/* @__PURE__ */ m("button", {
									type: "submit",
									disabled: !w,
									children: "Cadastrar instalação"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ h("section", {
				className: "tidy5e-embedded-panel flexcol",
				children: [
					/* @__PURE__ */ m("h3", { children: "Turno do bastião" }),
					/* @__PURE__ */ h("p", { children: [v.length, " ordem(ns) aguardando resolução. Cada turno avança sete dias de construção; o Host aplica recompensas configuradas e o mestre registra os demais resultados."] }),
					p ? /* @__PURE__ */ h("form", {
						className: "flexcol",
						onSubmit: (t) => {
							if (t.preventDefault(), C || n || _) return;
							let i = y.map((e) => ({
								facilityId: e.id,
								outcome: p.results[e.id]?.trim() ?? ""
							}));
							i.some((e) => !e.outcome) || window.confirm("Resolver ordens e avançar sete dias?") && r({
								kind: "bastion.turn",
								data: {
									bastionId: e.id,
									expectedRevision: p.revision,
									notes: p.notes,
									results: i
								}
							}).then((e) => {
								e && g(null);
							});
						},
						children: [
							C && /* @__PURE__ */ m("p", {
								role: "alert",
								children: "Bastião alterado durante a preparação. Cancele e revise as ordens."
							}),
							/* @__PURE__ */ h("fieldset", {
								disabled: n || _ || C,
								children: [
									y.map((e) => /* @__PURE__ */ h("label", { children: [
										e.name,
										" — ",
										e.order === null ? "" : Fc[e.order],
										/* @__PURE__ */ m("textarea", {
											required: !0,
											maxLength: 500,
											value: p.results[e.id] ?? "",
											onChange: (t) => g({
												...p,
												results: {
													...p.results,
													[e.id]: t.target.value
												}
											})
										})
									] }, e.id)),
									b.map((e) => /* @__PURE__ */ h("p", { children: [
										e.name,
										": ",
										e.template ? jc(e.template.reward) : "—",
										" · Custo: ",
										e.template?.orderCostGp ?? 0,
										" PO (automático)"
									] }, e.id)),
									/* @__PURE__ */ h("label", { children: ["Eventos e observações", /* @__PURE__ */ m("textarea", {
										maxLength: 1e3,
										rows: 3,
										value: p.notes,
										onChange: (e) => g({
											...p,
											notes: e.target.value
										})
									})] }),
									/* @__PURE__ */ m("button", {
										type: "submit",
										disabled: y.some((e) => !p.results[e.id]?.trim()),
										children: "Resolver turno"
									})
								]
							}),
							/* @__PURE__ */ m("button", {
								type: "button",
								disabled: n,
								onClick: () => g(null),
								children: "Cancelar"
							})
						]
					}) : /* @__PURE__ */ m("button", {
						type: "button",
						disabled: n || _,
						onClick: () => g({
							revision: e.revision,
							notes: "",
							results: {}
						}),
						children: "Preparar próximo turno"
					})
				]
			})
		]
	});
}
function Wc({ ctx: e }) {
	let { view: t, character: n, adapter: r, isGm: i, canEdit: a } = e, [o, s] = d(""), [c, l] = d(!1), [f, g] = d(null), _ = u(!1), v = t.state.bastions, y = Object.values(v ?? {}).find((e) => e.characterId === n.id);
	async function b(e) {
		if (_.current || !i && !(a && e.kind === "bastion.order")) return !1;
		_.current = !0, l(!0), g(null);
		try {
			let t = await r.mutateBastion(e);
			return g(t), t === null;
		} catch (e) {
			return g(e instanceof Error ? e.message : String(e)), !1;
		} finally {
			_.current = !1, l(!1);
		}
	}
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		"data-tab": "bastion",
		children: /* @__PURE__ */ h("div", {
			className: "tab-content flexcol",
			style: { gap: "0.6rem" },
			children: [f && /* @__PURE__ */ m("p", {
				role: "alert",
				className: "color-text-warning",
				children: f
			}), v === void 0 ? /* @__PURE__ */ m("p", { children: "Este Host ainda não oferece bastiões sincronizados. As anotações locais antigas não foram apagadas." }) : y ? /* @__PURE__ */ h(p, { children: [
				/* @__PURE__ */ m("h3", { children: y.name }),
				/* @__PURE__ */ m("p", {
					style: { whiteSpace: "pre-wrap" },
					children: y.description
				}),
				/* @__PURE__ */ h("p", { children: [
					"Turno ",
					y.turn,
					" · ",
					y.days,
					" dias · ",
					y.facilities.length,
					"/24 instalações · ",
					y.facilities.filter((e) => e.daysRemaining === 0 && !e.disabled).reduce((e, t) => e + t.hirelings, 0),
					" ajudantes ativos · ",
					y.facilities.filter((e) => e.daysRemaining === 0 && !e.disabled).reduce((e, t) => e + t.defenders, 0),
					" defensores ativos"
				] }),
				/* @__PURE__ */ m("p", {
					className: "color-text-lighter",
					children: "Dados compartilhados com a mesa. Modelos configurados pelo mestre automatizam os benefícios suportados; as demais instalações exigem arbitragem."
				}),
				y.facilities.map((e) => /* @__PURE__ */ m(Hc, {
					bastion: y,
					facility: e,
					gm: i,
					canOrder: a || i,
					busy: c,
					run: b
				}, e.id)),
				i && /* @__PURE__ */ m(Uc, {
					bastion: y,
					ctx: e,
					busy: c,
					run: b
				}, y.id),
				/* @__PURE__ */ h("details", {
					className: "tidy5e-embedded-panel",
					children: [
						/* @__PURE__ */ m("summary", { children: "Histórico dos últimos 12 turnos" }),
						[...y.history].reverse().map((e) => /* @__PURE__ */ h("article", { children: [
							/* @__PURE__ */ h("h4", { children: ["Turno ", e.turn] }),
							e.completed.length > 0 && /* @__PURE__ */ h("p", { children: ["Obras concluídas: ", e.completed.join(", ")] }),
							e.results.map((e) => /* @__PURE__ */ h("p", { children: [
								/* @__PURE__ */ h("strong", { children: [
									e.facilityName,
									" — ",
									Fc[e.order],
									":"
								] }),
								" ",
								e.outcome
							] }, e.facilityId)),
							/* @__PURE__ */ m("p", {
								style: { whiteSpace: "pre-wrap" },
								children: e.notes
							})
						] }, e.turn)),
						y.history.length === 0 && /* @__PURE__ */ m("p", { children: "Nenhum turno resolvido." })
					]
				})
			] }) : /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("p", { children: "Nenhum bastião cadastrado para este personagem." }), i && /* @__PURE__ */ h("form", {
				className: "flexrow",
				onSubmit: (e) => {
					e.preventDefault(), o.trim() && b({
						kind: "bastion.create",
						data: {
							characterId: n.id,
							name: o.trim()
						}
					});
				},
				children: [/* @__PURE__ */ h("label", { children: ["Nome", /* @__PURE__ */ m("input", {
					required: !0,
					maxLength: 100,
					value: o,
					onChange: (e) => s(e.target.value)
				})] }), /* @__PURE__ */ m("button", {
					type: "submit",
					disabled: c || !o.trim(),
					children: "Cadastrar bastião"
				})]
			})] })]
		})
	});
}
//#endregion
//#region src/projeto-rpg/biography.ts
var Gc = (e) => j.indexOf(e) < 6 ? 4e3 : 120;
function Kc(e) {
	let t = typeof e == "object" && e ? e : {};
	return Object.fromEntries(j.map((e) => [e, typeof t[e] == "string" ? t[e] : ""]));
}
function qc(e, t) {
	return e.filter(({ field: e, expected: n, value: r }) => (t[e] ?? "") !== n && (t[e] ?? "") !== r).map(({ field: e }) => e);
}
function Jc(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "[]");
		if (!Array.isArray(t)) return [];
		let n = /* @__PURE__ */ new Map();
		for (let e of t) {
			if (typeof e != "object" || !e) continue;
			let t = e;
			t.field !== void 0 && j.includes(t.field) && typeof t.expected == "string" && typeof t.value == "string" && (t.expected.length > Gc(t.field) || t.value.length > Gc(t.field) || n.set(t.field, {
				field: t.field,
				expected: t.expected,
				value: t.value
			}));
		}
		return [...n.values()];
	} catch {
		return [];
	}
}
function Yc(e, t, n, r, i, a) {
	let [s, c] = d(() => Jc(e)), [l, f] = d(!1), p = u(!1), [m, h] = d(null), g = Kc(n), _ = s.filter((e) => e.value !== (n?.[e.field] ?? ""));
	if (i && n !== void 0) for (let { field: e, value: t } of _) g[e] = t;
	let v = n === void 0 ? [] : qc(_, n), y = i && n !== void 0, b = y && j.some((e) => r[e].length > 0 && r[e].length <= Gc(e) && !g[e]);
	o(() => {
		if (y) try {
			s.length ? globalThis.localStorage?.setItem(e, JSON.stringify(s)) : globalThis.localStorage?.removeItem(e);
		} catch {}
	}, [
		e,
		s,
		y
	]);
	function x(e, t) {
		!y || p.current || t.length > Gc(e) || (h(null), c((r) => {
			let i = r.find((t) => t.field === e)?.expected ?? n[e] ?? "", a = r.filter((t) => t.field !== e);
			return t === (n[e] ?? "") ? a : [...a, {
				field: e,
				expected: i,
				value: t
			}];
		}));
	}
	function S() {
		y && !p.current && c((e) => [...e, ...j.flatMap((t) => !e.some((e) => e.field === t) && !n[t] && r[t] && r[t].length <= Gc(t) ? [{
			field: t,
			expected: "",
			value: r[t]
		}] : [])]);
	}
	function C() {
		y && !p.current && (c([]), h(null));
	}
	function w() {
		y && !p.current && (c(_.map((e) => ({
			...e,
			expected: n[e.field] ?? ""
		}))), h(null));
	}
	async function T() {
		if (y && !p.current && !v.length && _.length) {
			p.current = !0, f(!0), h(null);
			try {
				let e = await a.updateBiography(t, _);
				h(e), e === null && c([]);
			} catch (e) {
				h(e instanceof Error ? e.message : String(e));
			} finally {
				p.current = !1, f(!1);
			}
		}
	}
	return {
		supported: n !== void 0,
		values: g,
		dirty: _.length > 0,
		busy: l,
		conflicts: v,
		error: m,
		hasLegacy: b,
		change: x,
		importLegacy: S,
		discard: C,
		rebase: w,
		save: T
	};
}
//#endregion
//#region src/projeto-rpg/tabs/BiographyTab.tsx
var Xc = [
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
], Zc = [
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
], Qc = [{
	field: "appearance",
	icon: "fa-image-portrait",
	label: "Aparência"
}, {
	field: "biography",
	icon: "fa-book-user",
	label: "Biografia"
}];
function $c({ ctx: e }) {
	let { bioStub: t, setBioStubField: n, unlocked: r, setUnlocked: i, canEdit: a, biographyEditor: o } = e, c = s(), l = r && a && !o?.busy, [u, f] = d(/* @__PURE__ */ new Set()), p = Qc.some(({ field: e }) => t[e] !== ""), g = Zc.some(({ field: e }) => t[e] !== ""), _ = Xc.some(({ field: e }) => t[e] !== ""), v = !p && !g && !_, y = (e) => {
		f((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, b = (e) => {
		let i = !u.has(e.field), a = t[e.field];
		return a === "" && !r ? null : /* @__PURE__ */ h("article", {
			className: "biography-editor-container collapsible-editor",
			"data-prop": e.field,
			children: [/* @__PURE__ */ h("div", {
				className: "biography-editor-title",
				children: [/* @__PURE__ */ m("h3", {
					className: "font-title-small flexrow",
					children: /* @__PURE__ */ h("button", {
						type: "button",
						className: "title unbutton",
						"aria-expanded": i,
						onClick: () => {
							y(e.field);
						},
						children: [
							/* @__PURE__ */ m("i", { className: `fa-solid ${e.icon} flexshrink` }),
							/* @__PURE__ */ m("span", {
								className: "flex1",
								children: e.label
							}),
							a !== "" && /* @__PURE__ */ m("i", { className: `fas fa-angle-right fa-fw expand-indicator${i ? " expanded" : ""}` })
						]
					})
				}), /* @__PURE__ */ m(Va, {})]
			}), i && /* @__PURE__ */ m("div", {
				className: "editor",
				children: l ? /* @__PURE__ */ m("textarea", {
					rows: 3,
					"aria-label": e.label,
					maxLength: Gc(e.field),
					className: "flex1",
					placeholder: `Escrever ${e.label.toLowerCase()}…`,
					value: a,
					onChange: (t) => {
						n(e.field, t.target.value);
					}
				}) : /* @__PURE__ */ m("div", {
					"data-target": e.field,
					className: "user-select-text",
					style: { whiteSpace: "pre-wrap" },
					children: a
				})
			})]
		}, e.field);
	};
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab biography active",
		"data-tab": "biography",
		children: /* @__PURE__ */ h("div", {
			className: "tab-content",
			children: [
				o?.supported ? /* @__PURE__ */ h("div", {
					className: "flexcol",
					style: {
						gap: "0.4rem",
						marginBottom: "0.75rem"
					},
					children: [
						/* @__PURE__ */ m("span", {
							className: "color-text-lighter",
							children: "Biografia privada, sincronizada com o Host. Somente o dono e o mestre podem acessar."
						}),
						o.hasLegacy && a && /* @__PURE__ */ m("button", {
							type: "button",
							disabled: o.busy,
							onClick: o.importLegacy,
							children: "Importar campos locais vazios na ficha"
						}),
						o.conflicts.length > 0 && /* @__PURE__ */ h("div", {
							role: "alert",
							className: "flexcol",
							children: [/* @__PURE__ */ h("span", { children: [
								"Outro editor alterou: ",
								o.conflicts.join(", "),
								". Descarte ou confirme que deseja manter o rascunho antes de salvar."
							] }), /* @__PURE__ */ m("button", {
								type: "button",
								disabled: o.busy,
								onClick: o.rebase,
								children: "Manter rascunho sobre a versão atual"
							})]
						}),
						o.error && /* @__PURE__ */ m("p", {
							role: "alert",
							children: o.error
						}),
						a && o.dirty && /* @__PURE__ */ h("div", {
							className: "flexrow",
							children: [/* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-primary",
								disabled: o.busy || o.conflicts.length > 0,
								onClick: () => {
									o.save();
								},
								children: o.busy ? "Salvando…" : "Salvar biografia"
							}), /* @__PURE__ */ m("button", {
								type: "button",
								disabled: o.busy,
								onClick: o.discard,
								children: "Descartar rascunho"
							})]
						})
					]
				}) : a ? /* @__PURE__ */ m("div", {
					className: "tidy5e-stub-banner",
					children: "Host anterior: alterações ficam apenas neste navegador."
				}) : /* @__PURE__ */ m("p", {
					className: "color-text-lighter",
					children: "Biografia privada indisponível."
				}),
				v && !r && a && /* @__PURE__ */ m("div", {
					className: "biography-empty empty-state-container",
					children: /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-tertiary",
						onClick: () => i(!0),
						children: [/* @__PURE__ */ m("i", { className: "fas fa-feather" }), " Modo Edição"]
					})
				}),
				(p || r) && /* @__PURE__ */ m("div", {
					className: "tidy-tab-column flexcol",
					children: Qc.map(b)
				}),
				/* @__PURE__ */ h("div", {
					className: "tidy-tab-row flexrow",
					children: [(g || r) && /* @__PURE__ */ m("div", {
						className: "tidy-tab-column flexcol",
						children: Zc.map(b)
					}), (_ || r) && /* @__PURE__ */ h("div", {
						className: "tidy-tab-column flexcol",
						children: [/* @__PURE__ */ h("div", {
							className: "biography-editor-title title-underlined",
							children: [/* @__PURE__ */ h("h3", {
								className: "font-title-small flexrow",
								children: [/* @__PURE__ */ m("i", { className: "fa-solid fa-address-card flexshrink" }), /* @__PURE__ */ m("span", {
									className: "flex1",
									children: "Características Físicas"
								})]
							}), /* @__PURE__ */ m(Va, {})]
						}), /* @__PURE__ */ m("ul", {
							className: "biography-entries",
							children: Xc.filter(({ field: e }) => r || t[e] !== "").map(({ field: e, label: r }) => /* @__PURE__ */ h("li", {
								className: "form-group",
								children: [/* @__PURE__ */ m("label", {
									className: "biography-entry-label",
									htmlFor: `${c}-${e}`,
									children: r
								}), /* @__PURE__ */ m("div", {
									className: "form-fields",
									children: /* @__PURE__ */ m("input", {
										id: `${c}-${e}`,
										maxLength: Gc(e),
										type: "text",
										className: "biography-entry-value",
										disabled: !l,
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
				a && !r && /* @__PURE__ */ m("div", {
					className: "sheet-footer flexrow biography-footer",
					children: /* @__PURE__ */ m("div", {
						className: "footer-content-right flexrow",
						children: /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-icon-only button-primary flexshrink",
							"aria-label": "Editar biografia",
							title: "Editar biografia",
							onClick: () => {
								i(!0);
							},
							children: /* @__PURE__ */ m("i", { className: "fas fa-feather" })
						})
					})
				})
			]
		})
	});
}
//#endregion
//#region src/projeto-rpg/components/AdjustmentPanel.tsx
var el = [
	["ac", "CA"],
	["hp_max", "PV máximos"],
	["initiative", "Iniciativa"],
	["speed.walk", "Deslocamento (ft)"],
	["save.all", "Salvaguardas"],
	["attack.weapon", "Ataques com arma"],
	["damage.weapon", "Dano com arma"],
	["spell_save_dc", "CD de magia"]
];
function tl({ ctx: e }) {
	let { adapter: t, character: n, isGm: r } = e, [i, a] = d(""), [o, s] = d("ac"), [c, l] = d("1"), [f, p] = d(null), [g, _] = d(!1), v = u(!1);
	async function y(e, t) {
		if (r && !v.current) {
			v.current = !0, _(!0), p(null);
			try {
				let n = await e();
				p(n), n === null && t?.();
			} catch (e) {
				p(e instanceof Error ? e.message : String(e));
			} finally {
				v.current = !1, _(!1);
			}
		}
	}
	return /* @__PURE__ */ h("section", {
		className: "flexcol",
		"aria-label": "Ajustes e efeitos",
		style: { gap: "0.5rem" },
		children: [
			/* @__PURE__ */ m("h3", { children: "Ajustes e efeitos" }),
			n.adjustments.length === 0 && /* @__PURE__ */ m("p", { children: "Nenhum ajuste ativo." }),
			/* @__PURE__ */ m("ul", { children: n.adjustments.map((e) => /* @__PURE__ */ h("li", { children: [/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("strong", {
					className: "flex1",
					children: e.name
				}), r && /* @__PURE__ */ m("button", {
					type: "button",
					disabled: g,
					className: "button button-borderless",
					onClick: () => {
						window.confirm("Remover o ajuste \"" + e.name + "\"?") && y(() => t.removeAdjustment(n.id, e.id));
					},
					children: "Remover"
				})]
			}), /* @__PURE__ */ h("details", { children: [/* @__PURE__ */ h("summary", { children: [
				"Efeitos (",
				e.effects.length,
				")"
			] }), /* @__PURE__ */ m("pre", {
				style: {
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: JSON.stringify(e.effects, null, 2)
			})] })] }, e.id)) }),
			r && /* @__PURE__ */ m("form", {
				onSubmit: (e) => {
					e.preventDefault();
					let r = /^[+-]?\d+$/.test(c.trim()) ? Number(c) : NaN;
					!Number.isSafeInteger(r) || r === 0 || Math.abs(r) > 1e5 || !el.some(([e]) => e === o) ? p("Informe um modificador inteiro diferente de zero.") : y(() => t.addAdjustment(n.id, i, [{
						type: "flat_bonus",
						target: o,
						value: r
					}]), () => {
						a(""), l("1");
					});
				},
				children: /* @__PURE__ */ h("fieldset", {
					className: "flexcol",
					disabled: g,
					children: [
						/* @__PURE__ */ h("label", { children: ["Nome", /* @__PURE__ */ m("input", {
							required: !0,
							maxLength: 100,
							value: i,
							onChange: (e) => a(e.target.value)
						})] }),
						/* @__PURE__ */ h("label", { children: ["Modificar", /* @__PURE__ */ m("select", {
							value: o,
							onChange: (e) => s(e.target.value),
							children: el.map(([e, t]) => /* @__PURE__ */ m("option", {
								value: e,
								children: t
							}, e))
						})] }),
						/* @__PURE__ */ h("label", { children: ["Valor", /* @__PURE__ */ m("input", {
							type: "number",
							step: "1",
							min: "-100000",
							max: "100000",
							required: !0,
							value: c,
							onChange: (e) => l(e.target.value)
						})] }),
						/* @__PURE__ */ m("button", {
							type: "submit",
							className: "button button-primary",
							children: g ? "Enviando…" : "Adicionar ajuste"
						})
					]
				})
			}),
			f && /* @__PURE__ */ m("p", {
				role: "alert",
				children: f
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/EffectsTab.tsx
function nl({ ctx: e }) {
	let { character: t, view: n, canEdit: r, actions: i, slots: a } = e, o = new Set(t.conditions.active.map((e) => e.condition)), s = Li(n.state);
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab effects active",
		"data-tab": "effects",
		children: /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: /* @__PURE__ */ h("div", {
				className: "tidy-table-container",
				children: [
					/* @__PURE__ */ m("div", {
						className: "tidy5e-embedded-panel",
						children: a.adjustments ? a.adjustments({ ctx: e }) : /* @__PURE__ */ m(tl, { ctx: e })
					}),
					/* @__PURE__ */ h("section", {
						className: "tidy-table",
						"data-tidy-section-key": "conditions",
						children: [/* @__PURE__ */ m("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ m("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ m("h3", { children: "Condições" })
							})
						}), /* @__PURE__ */ h("ul", {
							className: "conditions-list",
							children: [_i.map((e) => {
								let t = o.has(e);
								return /* @__PURE__ */ m("li", {
									className: `condition${t ? " active" : ""}`,
									"data-condition-id": e,
									children: /* @__PURE__ */ h("div", {
										className: "condition-toggle-label effect-toggle",
										"data-tidy-sheet-part": "condition-toggle",
										children: [
											/* @__PURE__ */ m($i, { name: e }),
											/* @__PURE__ */ m("span", {
												className: "flex1 truncate",
												children: Si[e]
											}),
											/* @__PURE__ */ m(Po, {
												checked: t,
												disabled: !r,
												label: Si[e],
												onChange: () => {
													i.toggleCondition(e, t);
												}
											})
										]
									})
								}, e);
							}), /* @__PURE__ */ m("li", {
								className: `condition exhaustion${e.exhaustion > 0 ? " active" : ""}`,
								"data-condition-id": "exhaustion",
								children: /* @__PURE__ */ h("div", {
									className: "condition-toggle-label effect-toggle",
									"data-tidy-sheet-part": "condition-toggle",
									children: [
										/* @__PURE__ */ m($i, { name: "exhaustion" }),
										/* @__PURE__ */ m("span", {
											className: "flex1 truncate",
											children: Si.exhaustion
										}),
										/* @__PURE__ */ h("article", {
											className: `tidy-inline-quantity-tracker${r ? "" : " disabled"}`,
											children: [
												/* @__PURE__ */ m("button", {
													type: "button",
													className: "unbutton command decrementer",
													disabled: !r || e.exhaustion <= 0,
													"aria-label": "Diminuir exaustão",
													onClick: () => {
														i.setExhaustion(e.exhaustion - 1);
													},
													children: /* @__PURE__ */ m("i", { className: "fa-solid fa-minus" })
												}),
												/* @__PURE__ */ m("span", {
													className: "quantity-tracker-input-wrapper",
													children: /* @__PURE__ */ m("input", {
														type: "text",
														className: "uninput quantity-tracker-input",
														"aria-label": "Exaustão",
														value: e.exhaustion,
														readOnly: !0,
														disabled: !r
													})
												}),
												/* @__PURE__ */ m("button", {
													type: "button",
													className: "unbutton command incrementer",
													disabled: !r || e.exhaustion >= 6,
													"aria-label": "Aumentar exaustão",
													onClick: () => {
														i.setExhaustion(e.exhaustion + 1);
													},
													children: /* @__PURE__ */ m("i", { className: "fa-solid fa-plus" })
												})
											]
										})
									]
								})
							})]
						})]
					}),
					r && s.length > 0 && a.conditionsControl && /* @__PURE__ */ h("div", {
						className: "tidy5e-embedded-panel",
						children: [/* @__PURE__ */ m("h4", {
							className: "font-title-small color-text-gold",
							style: { marginBottom: "0.35rem" },
							children: "Condições com duração em combate"
						}), a.conditionsControl({
							ctx: e,
							combatants: s
						})]
					})
				]
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/tabs/SyncedJournalTab.tsx
var rl = 20, il = 120, al = 4e3;
function ol(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return typeof t.title == "string" && typeof t.content == "string" && (t.visibility === "private" || t.visibility === "shared") && t.title.length <= il && t.content.length <= al;
}
function sl(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "null");
		if (typeof t != "object" || !t) return null;
		let n = t;
		return ol(n.entry) ? n.id === null && n.revision === null ? {
			id: null,
			revision: null,
			entry: n.entry
		} : typeof n.id != "string" || typeof n.revision != "number" || !Number.isSafeInteger(n.revision) || n.revision < 1 ? null : {
			id: n.id,
			revision: n.revision,
			entry: n.entry
		} : null;
	} catch {
		return null;
	}
}
function cl(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "[]");
		return Array.isArray(t) ? t.flatMap((e) => {
			if (typeof e != "object" || !e) return [];
			let t = e;
			return typeof t.id == "string" && typeof t.title == "string" && typeof t.content == "string" ? [{
				id: t.id,
				title: t.title,
				content: t.content
			}] : [];
		}) : [];
	} catch {
		return [];
	}
}
function ll(e) {
	return {
		title: e.title,
		content: e.content,
		visibility: e.visibility
	};
}
function ul() {
	return {
		id: null,
		revision: null,
		entry: {
			title: "",
			content: "",
			visibility: "private"
		}
	};
}
function dl({ ctx: e }) {
	let { character: t, adapter: n, canEdit: r } = e, i = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, a = oe("vtt:tidy5e:journal-draft", i, t.id), s = oe("vtt:tidy5e:journal", i, t.id), c = t.journal ?? [], [l, f] = d(null), [g, _] = d(""), [v, y] = d(() => r ? sl(a) : null), [b, x] = d(() => r ? cl(s) : []), [S, C] = d(""), [w, T] = d(null), [E, D] = d(!1), O = u(!1), k = c.filter((e) => (e.title + "\n" + e.content).toLocaleLowerCase().includes(g.trim().toLocaleLowerCase())), A = c.find((e) => e.id === l) ?? k[0], j = v?.id ? c.find((e) => e.id === v.id) : void 0, M = v !== null && v.id !== null && j?.revision !== v.revision;
	o(() => {
		if (r) try {
			v ? globalThis.localStorage?.setItem(a, JSON.stringify(v)) : globalThis.localStorage?.removeItem(a);
		} catch {}
	}, [
		r,
		v,
		a
	]);
	async function N(e, t) {
		if (r && !O.current) {
			O.current = !0, D(!0), T(null);
			try {
				let n = await e();
				n === null ? t() : T(n);
			} catch (e) {
				T(e instanceof Error ? e.message : String(e));
			} finally {
				O.current = !1, D(!1);
			}
		}
	}
	function P(e) {
		r && !O.current && y((t) => t && {
			...t,
			entry: {
				...t.entry,
				...e
			}
		});
	}
	function F() {
		if (!v || M || O.current) return;
		let e = {
			...v.entry,
			title: v.entry.title.trim()
		};
		if (!e.title || !ol(e)) {
			T("Informe um título válido e respeite os limites de texto.");
			return;
		}
		if (v.id === null && c.length >= rl) {
			T("Limite de anotações atingido.");
			return;
		}
		if (e.visibility === "shared" && j?.visibility !== "shared" && !window.confirm("Compartilhar esta anotação com todos os participantes da campanha?")) return;
		let r = v.id, i = v.revision;
		N(() => r !== null && i !== null ? n.updateJournalEntry(t.id, r, i, e) : n.createJournalEntry(t.id, e), () => {
			y(null), f(r);
		});
	}
	function I() {
		if (!r || v || O.current || c.length >= rl) return;
		let e = b.find((e) => e.id === S);
		e && (e.title.length > il || e.content.length > al ? T("Anotação local excede os limites. O original permanece intacto; reduza o texto antes de importar.") : (y({
			...ul(),
			entry: {
				title: e.title,
				content: e.content,
				visibility: "private"
			}
		}), T(null), C("")));
	}
	return /* @__PURE__ */ h("div", {
		className: "tidy-tab active",
		"data-tab": "journal",
		children: [/* @__PURE__ */ m(qo, {
			value: g,
			placeholder: "Buscar no diário…",
			onChange: _,
			trailing: r ? /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-primary button-small",
				disabled: E || v !== null || c.length >= rl,
				onClick: () => {
					y(ul()), T(null);
				},
				children: "Nova anotação"
			}) : null
		}), /* @__PURE__ */ h("div", {
			className: "tab-content flexcol",
			style: {
				gap: "0.6rem",
				minHeight: 0
			},
			children: [
				/* @__PURE__ */ h("p", {
					className: "color-text-lighter",
					children: ["Privada: dono e mestre. Compartilhada: leitura por todos na mesa. ", r && `${c.length}/${rl} entradas.`]
				}),
				r && b.length > 0 && /* @__PURE__ */ h("div", {
					className: "flexrow",
					style: { gap: "0.35rem" },
					children: [
						/* @__PURE__ */ h("select", {
							"aria-label": "Anotação local",
							value: S,
							disabled: E || v !== null,
							onChange: (e) => C(e.target.value),
							children: [/* @__PURE__ */ m("option", {
								value: "",
								children: "Importar anotação local…"
							}), b.map((e, t) => /* @__PURE__ */ m("option", {
								value: e.id,
								children: e.title || "Sem título"
							}, e.id + t))]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							disabled: !S || E || v !== null || c.length >= rl,
							onClick: I,
							children: "Importar como rascunho"
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							disabled: E || v !== null,
							onClick: () => x(cl(s)),
							children: "Atualizar lista local"
						})
					]
				}),
				w && /* @__PURE__ */ m("p", {
					role: "alert",
					className: "color-text-warning",
					children: w
				}),
				/* @__PURE__ */ h("div", {
					className: "flexrow",
					style: {
						gap: "0.75rem",
						minHeight: 0,
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ h("section", {
						className: "tidy-table",
						style: {
							width: "14rem",
							flexShrink: 0,
							overflowY: "auto"
						},
						"aria-label": "Entradas do diário",
						children: [
							/* @__PURE__ */ m("header", {
								className: "tidy-table-header-row",
								children: /* @__PURE__ */ m("h3", { children: "Entradas" })
							}),
							k.length === 0 && /* @__PURE__ */ m("p", {
								className: "color-text-lighter",
								children: "Nenhuma anotação."
							}),
							k.map((e) => /* @__PURE__ */ m("div", {
								className: "tidy-table-row",
								children: /* @__PURE__ */ h("button", {
									type: "button",
									className: "unbutton flex1",
									disabled: E || v !== null,
									onClick: () => {
										f(e.id), T(null);
									},
									"aria-pressed": A?.id === e.id && !v,
									children: [
										/* @__PURE__ */ m("i", { className: e.visibility === "shared" ? "fas fa-users" : "fas fa-lock" }),
										" ",
										e.title
									]
								})
							}, e.id))
						]
					}), /* @__PURE__ */ m("section", {
						className: "flexcol flex1",
						style: {
							gap: "0.5rem",
							minWidth: 0
						},
						children: v && r ? /* @__PURE__ */ h(p, { children: [M && /* @__PURE__ */ h("div", {
							role: "alert",
							className: "flexcol",
							children: [
								/* @__PURE__ */ m("p", { children: "A anotação foi alterada ou removida em outra ficha. Revise a versão atual ou salve o rascunho como uma nova anotação privada." }),
								j && /* @__PURE__ */ h("details", { children: [/* @__PURE__ */ h("summary", { children: ["Versão atual: ", j.title] }), /* @__PURE__ */ m("p", {
									style: {
										whiteSpace: "pre-wrap",
										overflowWrap: "anywhere"
									},
									children: j.content
								})] }),
								j && /* @__PURE__ */ m("button", {
									type: "button",
									disabled: E,
									onClick: () => {
										y({
											id: j.id,
											revision: j.revision,
											entry: ll(j)
										}), T(null);
									},
									children: "Carregar versão atual"
								}),
								/* @__PURE__ */ m("button", {
									type: "button",
									disabled: E || c.length >= rl,
									onClick: () => {
										y({
											id: null,
											revision: null,
											entry: {
												...v.entry,
												visibility: "private"
											}
										}), T(null);
									},
									children: "Salvar como nova anotação"
								})
							]
						}), /* @__PURE__ */ h("form", {
							className: "flexcol",
							style: { gap: "0.4rem" },
							onSubmit: (e) => {
								e.preventDefault(), F();
							},
							children: [
								/* @__PURE__ */ h("label", { children: ["Título", /* @__PURE__ */ m("input", {
									required: !0,
									maxLength: il,
									disabled: E,
									value: v.entry.title,
									onChange: (e) => P({ title: e.target.value })
								})] }),
								/* @__PURE__ */ h("label", { children: ["Visibilidade", /* @__PURE__ */ h("select", {
									disabled: E,
									value: v.entry.visibility,
									onChange: (e) => P({ visibility: e.target.value === "shared" ? "shared" : "private" }),
									children: [/* @__PURE__ */ m("option", {
										value: "private",
										children: "Privada (dono e mestre)"
									}), /* @__PURE__ */ m("option", {
										value: "shared",
										children: "Compartilhada (mesa)"
									})]
								})] }),
								/* @__PURE__ */ h("label", { children: ["Texto", /* @__PURE__ */ m("textarea", {
									rows: 14,
									maxLength: al,
									disabled: E,
									value: v.entry.content,
									onChange: (e) => P({ content: e.target.value }),
									style: {
										width: "100%",
										resize: "vertical"
									}
								})] }),
								/* @__PURE__ */ h("span", {
									className: "color-text-lighter",
									children: [
										v.entry.content.length,
										"/",
										al
									]
								}),
								/* @__PURE__ */ h("div", {
									className: "flexrow",
									children: [/* @__PURE__ */ m("button", {
										type: "submit",
										disabled: E || M,
										className: "button button-primary",
										children: E ? "Salvando…" : "Salvar"
									}), /* @__PURE__ */ m("button", {
										type: "button",
										disabled: E,
										onClick: () => {
											window.confirm("Descartar o rascunho?") && (y(null), T(null));
										},
										children: "Descartar"
									})]
								})
							]
						})] }) : A ? /* @__PURE__ */ h(p, { children: [
							/* @__PURE__ */ m("h3", { children: A.title }),
							/* @__PURE__ */ h("span", {
								className: "color-text-lighter",
								children: [
									A.visibility === "shared" ? "Compartilhada" : "Privada",
									" · ",
									new Date(A.updatedAt).toLocaleString("pt-BR")
								]
							}),
							/* @__PURE__ */ m("p", {
								style: {
									whiteSpace: "pre-wrap",
									overflowWrap: "anywhere"
								},
								children: A.content || "—"
							}),
							r && /* @__PURE__ */ h("div", {
								className: "flexrow",
								children: [/* @__PURE__ */ m("button", {
									type: "button",
									disabled: E,
									onClick: () => {
										y({
											id: A.id,
											revision: A.revision,
											entry: ll(A)
										}), T(null);
									},
									children: "Editar"
								}), /* @__PURE__ */ m("button", {
									type: "button",
									disabled: E,
									onClick: () => {
										window.confirm("Excluir esta anotação do Host?") && N(() => n.removeJournalEntry(t.id, A.id, A.revision), () => f(null));
									},
									children: "Excluir"
								})]
							})
						] }) : /* @__PURE__ */ m("p", { children: "Selecione ou crie uma anotação." })
					})]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/JournalTab.tsx
function fl(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		if (!t) return [];
		let n = JSON.parse(t);
		return Array.isArray(n) ? n.filter((e) => {
			if (typeof e != "object" || !e) return !1;
			let t = e;
			return typeof t.id == "string" && typeof t.title == "string" && typeof t.content == "string" && typeof t.updatedAt == "string";
		}) : [];
	} catch {
		return [];
	}
}
function pl({ ctx: e }) {
	return e.character.journal === void 0 ? e.canEdit ? /* @__PURE__ */ m(ml, { ctx: e }) : /* @__PURE__ */ m("p", {
		className: "color-text-lighter",
		children: "Diário indisponível."
	}) : /* @__PURE__ */ m(dl, { ctx: e });
}
function ml({ ctx: e }) {
	let { character: t, canEdit: n, theme: r } = e, a = oe("vtt:tidy5e:journal", {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, t.id), [o, s] = d(() => fl(a)), [c, l] = d(() => o[0]?.id ?? null), [u, f] = d(""), { openMenu: g } = oa(), _ = i((e) => {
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
	}, b = u.trim().toLowerCase(), x = o.filter((e) => b === "" || e.title.toLowerCase().includes(b) || e.content.toLowerCase().includes(b)), S = o.find((e) => e.id === c) ?? x[0] ?? null;
	return /* @__PURE__ */ h("div", {
		className: "tidy-tab active",
		"data-tab": "journal",
		children: [
			/* @__PURE__ */ m("p", {
				className: "tidy5e-stub-banner",
				children: "Host anterior: as anotações ficam apenas neste navegador."
			}),
			/* @__PURE__ */ m(qo, {
				value: u,
				placeholder: "Buscar no diário…",
				onChange: f,
				trailing: n ? /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary button-small",
					onClick: v,
					children: [/* @__PURE__ */ m("i", { className: "fas fa-plus" }), " Nova Anotação"]
				}) : null
			}),
			/* @__PURE__ */ h("div", {
				className: "tab-content",
				style: {
					display: "flex",
					gap: "0.75rem",
					minHeight: 0
				},
				children: [/* @__PURE__ */ m("div", {
					style: {
						width: "14rem",
						flexShrink: 0,
						overflowY: "auto"
					},
					children: /* @__PURE__ */ h("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ m("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ h("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: [/* @__PURE__ */ m("h3", { children: "Entradas" }), /* @__PURE__ */ m("span", {
									className: "table-header-count",
									children: x.length
								})]
							})
						}), /* @__PURE__ */ m("div", {
							className: "item-table-body",
							children: x.length === 0 ? /* @__PURE__ */ m("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ m("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhuma anotação ainda."
								})
							}) : x.map((e) => {
								let t = S?.id === e.id;
								return /* @__PURE__ */ m("div", {
									className: `tidy-table-row flexrow${t ? " active" : ""}`,
									style: {
										padding: "0.4rem 0.55rem",
										background: t ? "rgba(159, 146, 117, 0.2)" : void 0
									},
									onContextMenu: (t) => {
										g(t, ma({
											canEdit: n,
											onOpen: () => {
												l(e.id);
											},
											onDelete: () => {
												y(e.id);
											}
										}), r);
									},
									children: /* @__PURE__ */ h("button", {
										type: "button",
										className: "unbutton flex1 truncate font-label-medium",
										style: { textAlign: "left" },
										onClick: () => {
											l(e.id);
										},
										children: [/* @__PURE__ */ m("i", {
											className: "fas fa-book-open color-text-gold",
											style: { marginRight: "0.35rem" }
										}), e.title]
									})
								}, e.id);
							})
						})]
					})
				}), /* @__PURE__ */ m("div", {
					className: "flexcol flex1",
					style: {
						gap: "0.5rem",
						minWidth: 0
					},
					children: S ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ h("div", {
						className: "flexrow",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ m("input", {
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
						}), n && /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-secondary button-small",
							title: "Excluir anotação",
							onClick: () => {
								y(S.id);
							},
							children: /* @__PURE__ */ m("i", { className: "fas fa-trash" })
						})]
					}), /* @__PURE__ */ m("textarea", {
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
					})] }) : /* @__PURE__ */ m("div", {
						className: "empty-state-container",
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ m("span", {
							className: "color-text-lighter font-default-medium",
							children: "Selecione ou crie uma anotação no diário."
						})
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/TidyCharacterSheet.tsx
var hl = {};
function gl(e, t, n) {
	let [r, i] = d(null);
	return o(() => {
		let r = !0, a = (a) => {
			r && i((r) => ({
				api: e,
				characterId: t,
				revision: n,
				load: a.status === "error" && r?.api === e && r.characterId === t && r.load.status === "ready" ? {
					status: "ready",
					view: r.load.view,
					refreshError: a.message
				} : a
			}));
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
	]), r?.api !== e || r.characterId !== t ? { status: "loading" } : r.revision === n ? r.load : r.load.status === "ready" && r.load.view.sheet !== null ? {
		status: "ready",
		view: r.load.view,
		refreshing: !0
	} : { status: "loading" };
}
function _l(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return /* @__PURE__ */ new Set();
		let n = JSON.parse(t);
		return Array.isArray(n) ? new Set(n.filter((e) => typeof e == "string")) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function vl(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return Ea;
		let n = JSON.parse(t);
		return typeof n != "object" || !n ? Ea : Kc(n);
	} catch {
		return Ea;
	}
}
function yl(e) {
	let t = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	};
	return /* @__PURE__ */ m(ge, {
		scope: t,
		children: /* @__PURE__ */ m(bl, { ...e }, oe("character-sheet", t, e.characterId, e.view.info.role, e.view.state.characters[e.characterId]?.ownerId ?? ""))
	});
}
function bl({ view: e, characterId: t, onClose: n, floating: r = !1, api: a = mi, slots: c = hl, rollState: f }) {
	let g = e.state.characters[t], _ = e.info.role === "gm", v = g !== void 0 && (_ || g.ownerId === e.info.playerId), y = gl(a, t, l(() => JSON.stringify(g ?? null), [g])), [b, w] = d("actions"), [T, D] = d(!0), [O, k] = d(!1), [A, j] = d(a.config.defaultTheme), M = fi({
		id: t,
		documentName: "Actor",
		type: "character"
	}).portraitShape ?? a.config.defaultPortraitShape, N = e.state.campaign.id, P = e.info.playerId, F = i((e) => {
		if (!v || !O) return;
		let n = {
			campaignId: N,
			playerId: P
		}, r = {
			id: t,
			documentName: "Actor",
			type: "character",
			scope: n
		};
		$.saveSheetThemeSettings(r, {
			...$.getRawSheetThemeSettings(t, n),
			portraitShape: e
		});
	}, [
		v,
		O,
		t,
		N,
		P
	]), [I, ee] = d(!1), [te, ne] = d(!1), [re, ie] = d(null), [ae, ce] = d(null), le = {
		campaignId: e.state.campaign.id,
		playerId: e.info.playerId
	}, ue = oe("vtt:tidy5e:favorites", le, t), de = oe("vtt:tidy5e:bio", le, t), [L, fe] = d(() => _l(ue)), [pe, me] = d(() => vl(de)), R = Yc(oe("vtt:tidy5e:biography-draft", le, t), t, g?.biography, pe, v, a.adapter);
	o(() => {
		a.adapter.setUserIsGm(_);
	}, [a, _]);
	let he = l(() => ({
		roller: Ia(t, a.adapter, ce),
		error: ae
	}), [
		t,
		a.adapter,
		ae
	]), z = f ?? he, ge = v ? z.roller : void 0;
	o(() => {
		g || n();
	}, [g, n]);
	let B = s(), V = u(null);
	x(V, r, () => {
		re === null ? n() : ie(null);
	});
	let _e = i((e) => {
		fe((t) => {
			let n = new Set(t);
			n.has(e) ? n.delete(e) : n.add(e);
			try {
				window.localStorage.setItem(ue, JSON.stringify([...n]));
			} catch {}
			return n;
		});
	}, [ue]), ve = i((e, t) => {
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
	}, [de]), ye = y.status === "ready" ? y.view : null, H = ye?.sheet ?? null, U = l(() => {
		if (!g || !ye || !H) return null;
		let n = Pa(H, g), r = Na(H, g), i = Fa(ye, H), o = Ra({
			character: g,
			sheet: H,
			adapter: a.adapter,
			roller: ge,
			onError: ce
		});
		return {
			api: a,
			adapter: a.adapter,
			slots: c,
			view: e,
			character: g,
			sheetView: ye,
			sheet: H,
			ownerName: e.state.players[g.ownerId]?.displayName ?? "Desconhecido",
			isGm: _,
			canEdit: v,
			unlocked: O,
			setUnlocked: k,
			theme: A,
			setTheme: j,
			portraitSrc: Da(e, t),
			portraitShape: M,
			setPortraitShape: F,
			showDeathSaves: I || n.value === 0 && n.max > 0,
			setShowDeathSaves: ee,
			hp: n,
			hd: r,
			exhaustion: g.conditions.exhaustion,
			isConcentrating: g.concentration !== null,
			concentrationSave: Ta(H.saves.con.total),
			initiative: Ta(H.initiative.total),
			proficiencyBonus: Ta(H.proficiencyBonus),
			abilities: Oa(H),
			skills: ka(H),
			speeds: Aa(H),
			senses: ja(H),
			classes: Ma(H, ye.names),
			speciesName: i.speciesName,
			backgroundName: i.backgroundName,
			sizeLabel: i.sizeLabel,
			rolls: z,
			roller: ge,
			actions: o,
			detail: re,
			setDetail: ie,
			errorBanner: ae,
			setErrorBanner: ce,
			favorites: L,
			toggleFavorite: _e,
			biographyEditor: R,
			bioStub: R.supported ? R.values : v ? pe : Ea,
			setBioStubField: R.supported ? R.change : ve
		};
	}, [
		a,
		c,
		g,
		ye,
		H,
		e,
		t,
		_,
		v,
		O,
		A,
		M,
		F,
		I,
		z,
		ge,
		re,
		ae,
		L,
		_e,
		pe,
		ve,
		R
	]);
	if (!g) return null;
	let be = e.state.players[g.ownerId]?.displayName ?? "Desconhecido", W = v && c.abilityScoresEditor !== void 0 && (g.baseScores === null || te), G = U ? a.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, U)) : [], xe = U ? a.getRegisteredCharacterTabs().filter((e) => S(e.id, e.enabled, U)) : [], Se = U ? a.getRegisteredCharacterContent().filter((e) => S(e.id, e.enabled, U)) : [], Ce = xe.find((e) => e.id === b), we = /* @__PURE__ */ h("div", {
		className: `tidy5e-sheet application quadrone actor character themed ${A}${r ? " floating" : ""}`,
		"data-tidy-sheet-id": t,
		"data-tidy-theme-scope": se(le),
		ref: V,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !r,
		"aria-labelledby": B,
		children: [
			/* @__PURE__ */ h("div", {
				className: "window-header",
				children: [/* @__PURE__ */ h("div", {
					className: "window-header-left",
					title: `${g.name} (${be})`,
					children: [/* @__PURE__ */ m("h2", {
						id: B,
						className: "window-title character-window-title",
						children: g.name
					}), v && /* @__PURE__ */ m("button", {
						type: "button",
						className: `header-control character-mode-toggle${O ? " active" : ""}`,
						"aria-label": O ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						"aria-pressed": O,
						title: O ? "Modo Edição — bloquear edição" : "Modo Jogo — desbloquear edição",
						onClick: () => k((e) => !e),
						children: /* @__PURE__ */ m("i", { className: `fas fa-${O ? "lock-open" : "lock"}` })
					})]
				}), /* @__PURE__ */ h("div", {
					className: "window-controls",
					children: [
						G.map((e) => /* @__PURE__ */ h("button", {
							type: "button",
							className: "header-control",
							title: e.label,
							"aria-label": e.label,
							onClick: () => {
								C(e.id, e.onClick, U, ce);
							},
							children: [/* @__PURE__ */ m("i", { className: e.icon }), /* @__PURE__ */ m("span", { children: e.label })]
						}, e.id)),
						/* @__PURE__ */ m("button", {
							type: "button",
							className: "header-control",
							title: A === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
							onClick: () => {
								j((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
							},
							children: /* @__PURE__ */ m("i", { className: `fas fa-${A === "theme-dark" ? "sun" : "moon"}` })
						}),
						v && /* @__PURE__ */ m("button", {
							type: "button",
							className: "header-control danger",
							title: "Excluir personagem",
							"aria-label": "Excluir personagem",
							onClick: () => {
								window.confirm(`Excluir ${g.name}? Isso não pode ser desfeito.`) && U && U.actions.remove();
							},
							children: /* @__PURE__ */ m("i", { className: "fas fa-trash" })
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							className: "header-control",
							"aria-label": "Fechar ficha",
							title: "Fechar ficha (Esc)",
							onClick: n,
							children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
						})
					]
				})]
			}),
			/* @__PURE__ */ h("div", {
				className: "window-content",
				children: [
					ae && /* @__PURE__ */ h("div", {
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
							/* @__PURE__ */ m("i", { className: "fas fa-triangle-exclamation" }),
							/* @__PURE__ */ m("span", {
								className: "flex1 font-default-small",
								children: ae
							}),
							/* @__PURE__ */ m("button", {
								type: "button",
								className: "unbutton",
								"aria-label": "Dispensar aviso",
								onClick: () => {
									ce(null);
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
							})
						]
					}),
					W && c.abilityScoresEditor && /* @__PURE__ */ m("div", {
						style: {
							padding: "0.75rem 1rem",
							overflowY: "auto"
						},
						children: /* @__PURE__ */ m("div", {
							className: "tidy5e-embedded-panel",
							children: c.abilityScoresEditor({
								character: g,
								isGm: _,
								onDone: () => {
									ne(!1);
								}
							})
						})
					}),
					y.status === "ready" && (y.refreshing || y.refreshError) && /* @__PURE__ */ m("p", {
						role: "status",
						className: "color-text-lighter",
						children: y.refreshError ? `Falha ao atualizar: ${y.refreshError}` : "Atualizando ficha…"
					}),
					y.status === "loading" && /* @__PURE__ */ m("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ m("p", {
							className: "color-text-lighter",
							children: "Calculando a ficha…"
						})
					}),
					y.status === "error" && /* @__PURE__ */ m("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ m("p", {
							className: "error",
							children: y.message
						})
					}),
					y.status === "ready" && y.view.sheet === null && !v && /* @__PURE__ */ m("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ m("p", {
							className: "color-text-lighter",
							children: "Os atributos ainda não foram definidos."
						})
					}),
					U && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m(Yi, {
						ctx: U,
						activeTab: b,
						onSelectTab: w,
						customTabs: xe,
						sidebarExpanded: T,
						onToggleSidebar: () => {
							D((e) => !e);
						},
						onOpenScoreEditor: () => {
							ne(!0);
						}
					}), /* @__PURE__ */ m("div", {
						className: "sheet-body",
						children: /* @__PURE__ */ h("div", {
							className: "main-content",
							children: [/* @__PURE__ */ m(wa, {
								ctx: U,
								expanded: T
							}), /* @__PURE__ */ h("div", {
								className: `tidy-tab-contents${b === "attributes" ? " attributes" : ""}`,
								children: [
									b === "actions" && /* @__PURE__ */ m(Ec, { ctx: U }),
									b === "attributes" && /* @__PURE__ */ m(Dc, { ctx: U }),
									b === "inventory" && /* @__PURE__ */ m(ac, { ctx: U }),
									b === "spellbook" && /* @__PURE__ */ m(vc, { ctx: U }),
									b === "features" && /* @__PURE__ */ m(_s, { ctx: U }),
									b === "effects" && /* @__PURE__ */ m(nl, { ctx: U }),
									b === "biography" && /* @__PURE__ */ m($c, { ctx: U }),
									b === "journal" && /* @__PURE__ */ m(pl, { ctx: U }),
									b === "bastion" && /* @__PURE__ */ m(Wc, { ctx: U }),
									Ce && /* @__PURE__ */ m("div", {
										className: "tidy-tab active",
										"data-tab": Ce.id,
										children: /* @__PURE__ */ m("div", {
											className: "tab-content",
											children: /* @__PURE__ */ m(E, {
												id: Ce.id,
												render: Ce.render,
												context: U
											})
										})
									}),
									Se.length > 0 && /* @__PURE__ */ m("div", {
										className: "tidy5e-custom-content",
										children: Se.map((e) => /* @__PURE__ */ m("div", {
											"data-tidy-custom-content": e.id,
											children: /* @__PURE__ */ m(E, {
												id: e.id,
												render: e.render,
												context: U
											})
										}, e.id))
									})
								]
							})]
						})
					})] })
				]
			}),
			re && /* @__PURE__ */ h("aside", {
				className: "tidy5e-detail-drawer",
				"aria-label": "Detalhes",
				children: [/* @__PURE__ */ h("div", {
					className: "tidy5e-detail-drawer-header",
					children: [/* @__PURE__ */ m("h4", { children: re.title }), /* @__PURE__ */ m("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Fechar detalhes",
						onClick: () => {
							ie(null);
						},
						children: /* @__PURE__ */ m("i", { className: "fas fa-times" })
					})]
				}), "text" in re ? /* @__PURE__ */ m("p", {
					className: "font-default-longform",
					style: {
						margin: 0,
						whiteSpace: "pre-wrap"
					},
					children: re.text
				}) : /* @__PURE__ */ h("table", {
					className: "breakdown",
					children: [/* @__PURE__ */ m("tbody", { children: re.stat.parts.map((e, t) => /* @__PURE__ */ h("tr", { children: [/* @__PURE__ */ m("td", { children: e.label }), /* @__PURE__ */ m("td", { children: ki(e.value) })] }, t)) }), /* @__PURE__ */ m("tfoot", { children: /* @__PURE__ */ h("tr", { children: [/* @__PURE__ */ m("td", { children: "Total" }), /* @__PURE__ */ m("td", { children: re.signedTotal ? ki(re.stat.total) : re.stat.total })] }) })]
				})]
			})
		]
	});
	return /* @__PURE__ */ m(aa, { children: r ? we : /* @__PURE__ */ m("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && n();
		},
		children: we
	}) });
}
//#endregion
//#region src/projeto-rpg/sheets/npc-gear.ts
function xl(e, t, n) {
	let r = t.trim().toLocaleLowerCase("pt-BR"), i = (e, t) => e.name.localeCompare(t.name, "pt-BR");
	return e.map((e, t) => ({
		item: e,
		index: t
	})).filter(({ item: e }) => !r || e.name.toLocaleLowerCase("pt-BR").includes(r)).sort((e, t) => (n === "quantity" ? (t.item.quantity ?? 1) - (e.item.quantity ?? 1) : 0) || i(e.item, t.item) || e.index - t.index);
}
//#endregion
//#region src/projeto-rpg/sheets/npc-hit-points.ts
function Sl(e, t) {
	let n = e?.max ?? t, r = e?.damage === void 0 ? e?.current ?? n : n - e.damage;
	return {
		max: n,
		current: Math.max(0, Math.min(n, r)),
		temp: e?.temp ?? 0
	};
}
function Cl(e, t) {
	let n = e.trim();
	if (!/^\d+$/.test(n)) return null;
	let r = Number(n);
	return Number.isSafeInteger(r) && r >= +(t === "max") && r <= 1e5 ? r : null;
}
//#endregion
//#region src/projeto-rpg/components/NpcJournalEditor.tsx
function wl(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "null");
		if (!t || typeof t != "object") return null;
		let n = t;
		return typeof n.text == "string" && n.text.length <= 4e3 && typeof n.revision == "number" && Number.isSafeInteger(n.revision) && n.revision >= 0 ? {
			text: n.text,
			revision: n.revision
		} : null;
	} catch {
		return null;
	}
}
function Tl({ tokenId: e, journal: t, canEdit: n, legacy: r, storageKey: i, save: a }) {
	let [s, c] = d(() => n ? wl(i) : null), [l, f] = d(!1), [p, g] = d(null), _ = u(!1), v = s !== null && s.revision !== t.revision && s.text !== t.text, y = s !== null && s.text !== t.text;
	o(() => {
		if (n) try {
			s ? globalThis.localStorage?.setItem(i, JSON.stringify(s)) : globalThis.localStorage?.removeItem(i);
		} catch {}
	}, [
		n,
		s,
		i
	]);
	async function b() {
		if (n && s && !v && y && !_.current) {
			_.current = !0, f(!0), g(null);
			try {
				let e = await a(s.revision, s.text);
				g(e), e === null && c(null);
			} catch (e) {
				g(e instanceof Error ? e.message : String(e));
			} finally {
				_.current = !1, f(!1);
			}
		}
	}
	return /* @__PURE__ */ h("section", {
		className: "flexcol",
		style: { gap: "0.4rem" },
		"data-token-id": e,
		children: [
			/* @__PURE__ */ m("p", {
				className: "color-text-lighter",
				children: "Diário deste token, privado ao mestre e seus donos."
			}),
			n && !s && !t.text && r.length > 0 && r.length <= 4e3 && /* @__PURE__ */ m("button", {
				type: "button",
				disabled: l,
				onClick: () => c({
					text: r,
					revision: t.revision
				}),
				children: "Importar anotação local como rascunho"
			}),
			v && n && /* @__PURE__ */ h("div", {
				role: "alert",
				children: [
					/* @__PURE__ */ m("p", { children: "O diário mudou em outra ficha. Revise a versão atual antes de sobrescrever." }),
					/* @__PURE__ */ h("details", { children: [/* @__PURE__ */ m("summary", { children: "Texto atual" }), /* @__PURE__ */ m("p", {
						style: { whiteSpace: "pre-wrap" },
						children: t.text
					})] }),
					/* @__PURE__ */ m("button", {
						type: "button",
						disabled: l,
						onClick: () => c((e) => e && {
							...e,
							revision: t.revision
						}),
						children: "Manter rascunho sobre a versão atual"
					})
				]
			}),
			p && /* @__PURE__ */ m("p", {
				role: "alert",
				children: p
			}),
			/* @__PURE__ */ m("textarea", {
				"aria-label": "Diário do NPC",
				rows: 14,
				maxLength: 4e3,
				disabled: !n || l,
				value: n ? s?.text ?? t.text : t.text,
				onChange: (e) => c({
					revision: s?.revision ?? t.revision,
					text: e.target.value
				}),
				style: {
					width: "100%",
					resize: "vertical"
				}
			}),
			n && s && /* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("button", {
					type: "button",
					disabled: l || v || !y,
					onClick: () => {
						b();
					},
					children: "Salvar diário"
				}), /* @__PURE__ */ m("button", {
					type: "button",
					disabled: l,
					onClick: () => {
						c(null), g(null);
					},
					children: "Descartar rascunho"
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyNpcSheet.tsx
var El = [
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
], Dl = {
	day: "por dia",
	short_rest: "por descanso curto/longo",
	long_rest: "por descanso longo",
	turn: "por turno",
	round: "por rodada"
};
function Ol(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function kl(e) {
	return Math.floor((e - 10) / 2);
}
function Al(e, t, n) {
	if ("recharge" in e) {
		let n = t > 0 ? 0 : 1;
		return {
			text: `Recarga ${e.recharge === 6 ? "6" : `${e.recharge}–6`}${n === 0 ? " · gasta" : ""}`,
			available: n
		};
	}
	let r = n && e.lairCount !== void 0 ? e.lairCount : e.count, i = Math.max(0, r - t);
	return {
		text: `${i}/${r} ${Dl[e.per] ?? e.per}`,
		available: i
	};
}
function jl(e) {
	return e.persistenceScope ? /* @__PURE__ */ m(ge, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ m(Ml, { ...e })
	}) : /* @__PURE__ */ m(Ml, { ...e });
}
function Ml(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.token?.id,
		e.token?.monsterId,
		e.block?.creature.id,
		e.isGm ?? !1,
		e.canControlToken ?? e.isGm ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(Nl, { ...e }) }, n);
}
function Nl({ token: e, block: t, isGm: n = !1, canControlToken: r = n, inventoryPanel: i, effectiveDefenses: a, effectiveDefensesStatus: s, floating: c = !1, onClose: l, api: f = mi }) {
	let [g, _] = d(null), { scope: v } = B(), [y, b] = d(null), [x, C] = d("statblock"), [w, T] = d(f.config.defaultTheme), [D, O] = d(""), [k, A] = d(""), [j, M] = d("name"), N = u(null), [P, F] = d(null), [I, ee] = d(null), { openMenu: te } = oa(), ne = e?.id ?? t?.creature.id ?? "npc", re = fi({
		id: ne,
		documentName: "Actor",
		type: "npc"
	}), ie = v ? oe("vtt:tidy5e:npc-journal", v, ne) : `vtt:tidy5e:npc-journal:${ne}`, [ae, se] = d(() => {
		try {
			return globalThis.localStorage?.getItem(ie) ?? "";
		} catch {
			return "";
		}
	}), ce = e?.monsterId ?? null, le = g?.api === f && g.monsterId === ce ? g : null, ue = t === void 0 ? le?.block ?? null : t, de = t === void 0 && ce !== null && le === null;
	o(() => {
		if (t !== void 0 || !ce) return;
		let e = !0, n = (t, n) => {
			e && (_({
				api: f,
				monsterId: ce,
				block: t
			}), b(n));
		};
		return f.loadMonsterBlock(ce).then((e) => e.ok ? n(e.value, e.value === null ? "Este monstro não está no compêndio." : null) : n(null, e.error.message), (e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			e = !1;
		};
	}, [
		f,
		ce,
		t
	]);
	let L = ue?.creature ?? null, fe = xl(L?.gear ?? [], k, j), pe = zi(N, hi.length, L !== null), me = ue?.spells ?? [], R = a ? {
		...ue?.defenses,
		...a
	} : ue?.defenses, he = a?.ac ?? L?.ac, z = e?.id, ge = e?.uses ?? {
		spent: {},
		lair: !1
	}, V = e?.conditions ?? {
		active: [],
		exhaustion: 0
	}, _e = new Set(V.active.map((e) => e.condition)), { max: ve, current: ye, temp: H } = Sl(e?.hp, L?.hp.average ?? 0), U = ve > 0 ? Math.max(0, Math.min(100, Math.round(ye / ve * 100))) : 0, be = r && z !== void 0, W = be && e?.hp != null, G = e?.image ? `vtt-asset://${e.image}` : null, xe = e?.name ?? L?.name ?? "PdM / Monstro", Se = {
		sheetKind: "npc",
		token: e,
		block: ue,
		isGm: n
	}, Ce = f.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, Se)), we = f.getRegisteredNpcTabs().filter((e) => S(e.id, e.enabled, Se)), Te = we.find((e) => e.id === x), K = (e) => {
		e.then((e) => {
			b(e);
		}, (e) => b(e instanceof Error ? e.message : String(e)));
	}, Ee = () => {
		let e = P?.trim() ?? "";
		if (F(null), !W || !z || e === "") return;
		let t = /^[+-]?\d+$/.test(e) ? Number(e) : NaN, n = /^[+-]/.test(e) ? t : t - ye;
		!Number.isSafeInteger(t) || !Number.isSafeInteger(n) ? b("Informe um número inteiro válido de pontos de vida.") : n !== 0 && K(f.adapter.changeTokenHitPoints(z, n < 0 ? "damage" : "healing", Math.abs(n)));
	}, De = (e) => {
		W && ee({
			kind: e,
			text: String(e === "max" ? ve : H)
		});
	}, Oe = () => {
		if (!W || !z || !I) return;
		let e = Cl(I.text, I.kind);
		e === null ? b("Informe um número inteiro válido de pontos de vida.") : (ee(null), e !== (I.kind === "max" ? ve : H) && K(f.adapter.changeTokenHitPoints(z, I.kind, e)));
	}, ke = D.trim().toLowerCase(), Ae = (e, t) => ke === "" || e.toLowerCase().includes(ke) || (t?.toLowerCase().includes(ke) ?? !1), q = (e) => {
		let t = ge.spent[e.id] ?? 0, n = e.limit ? Al(e.limit, t, ge.lair) : null, r = "activation" in e && e.activation === "legendary";
		return /* @__PURE__ */ h("div", {
			className: "tidy-table-row flexcol",
			style: {
				padding: "0.45rem 0.65rem",
				gap: "0.25rem"
			},
			children: [/* @__PURE__ */ h("div", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					width: "100%"
				},
				children: [
					/* @__PURE__ */ m("strong", {
						className: "font-label-medium color-text-default flex1",
						children: e.name
					}),
					n && /* @__PURE__ */ m("span", {
						className: "pill pill-small color-text-gold",
						children: n.text
					}),
					be && (n || r) && /* @__PURE__ */ h("div", {
						className: "flexrow",
						style: { gap: "0.25rem" },
						children: [/* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-secondary button-small",
							disabled: n !== null && n.available === 0,
							onClick: () => {
								K(f.adapter.monsterUse(z, e.id, "spend"));
							},
							children: "Usar"
						}), t > 0 && /* @__PURE__ */ m("button", {
							type: "button",
							className: "button button-borderless button-small",
							onClick: () => {
								K(f.adapter.monsterUse(z, e.id, "restore"));
							},
							children: "Recuperar"
						})]
					})
				]
			}), e.description && /* @__PURE__ */ m("p", {
				className: "font-default-longform color-text-lighter",
				style: {
					margin: 0,
					whiteSpace: "pre-wrap"
				},
				children: e.description
			})]
		}, e.id);
	}, J = [];
	return L && (J.push(`${L.speed.walk} ft`), L.speed.fly && J.push(`Voo ${L.speed.fly} ft${L.speed.hover ? " (pairar)" : ""}`), L.speed.swim && J.push(`Natação ${L.speed.swim} ft`), L.speed.climb && J.push(`Escalada ${L.speed.climb} ft`), L.speed.burrow && J.push(`Escavação ${L.speed.burrow} ft`)), /* @__PURE__ */ h(Ha, {
		sheetClass: "actor npc",
		sheetId: ne,
		floating: c,
		title: xe,
		subtitle: L ? `ND ${Ol(L.cr)} · ${L.xp} XP` : void 0,
		iconClass: "fas fa-skull",
		theme: w,
		onToggleTheme: () => {
			T((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: Ce,
		controlContext: Se,
		errorBanner: y,
		onDismissError: () => {
			b(null);
		},
		onClose: l,
		children: [
			de && /* @__PURE__ */ m("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ m("p", {
					className: "color-text-lighter",
					children: "Carregando bloco de criatura…"
				})
			}),
			!de && !L && /* @__PURE__ */ m("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ m("p", {
					className: "color-text-lighter",
					children: "Nenhum dado de criatura disponível."
				})
			}),
			L && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ h("header", {
				ref: N,
				className: "sheet-header flexcol theme-dark",
				children: [/* @__PURE__ */ h("div", {
					className: "sheet-header-content flexrow",
					children: [/* @__PURE__ */ h("div", {
						className: "actor-details-container flexcol",
						children: [/* @__PURE__ */ h("div", {
							className: "actor-context-row flexrow",
							children: [/* @__PURE__ */ h("div", {
								className: "flexcol flex1",
								children: [/* @__PURE__ */ h("div", {
									className: "actor-details-name-row",
									children: [/* @__PURE__ */ m("h1", {
										className: "actor-name flex1",
										children: /* @__PURE__ */ m("span", { children: xe })
									}), n && z !== void 0 && /* @__PURE__ */ h("div", {
										className: "sheet-header-actions flexrow",
										children: [
											/* @__PURE__ */ h("button", {
												type: "button",
												className: `button button-small ${ge.lair ? "button-primary" : "button-secondary"}`,
												title: "Alternar modo no covil (ajusta usos lendários)",
												onClick: () => {
													K(f.adapter.monsterSetLair(z, !ge.lair));
												},
												children: [/* @__PURE__ */ m("i", { className: "fas fa-dungeon" }), " Covil"]
											}),
											/* @__PURE__ */ m("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso curto do monstro",
												"aria-label": "Descanso curto",
												onClick: () => {
													K(f.adapter.monsterRest(z, "short"));
												},
												children: /* @__PURE__ */ m("i", { className: "fas fa-utensils" })
											}),
											/* @__PURE__ */ m("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso longo do monstro",
												"aria-label": "Descanso longo",
												onClick: () => {
													K(f.adapter.monsterRest(z, "long"));
												},
												children: /* @__PURE__ */ m("i", { className: "fas fa-campground" })
											})
										]
									})]
								}), /* @__PURE__ */ m("div", {
									className: "actor-details-subtitle-row",
									children: /* @__PURE__ */ h("div", {
										className: "actor-subtitle flexrow",
										children: [
											/* @__PURE__ */ h("span", {
												className: "font-label-medium color-text-gold",
												children: [
													L.size.map(Ni).join(" / "),
													" · ",
													Di(L.type),
													L.tags && L.tags.length > 0 ? ` (${L.tags.join(", ")})` : ""
												]
											}),
											L.alignment && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", { className: "divider-dot" }), /* @__PURE__ */ m("span", {
												className: "font-label-medium color-text-lighter",
												children: L.alignment
											})] }),
											/* @__PURE__ */ m("div", { className: "divider-dot" }),
											/* @__PURE__ */ m("span", {
												className: "font-default-medium color-text-default",
												children: J.join(", ")
											}),
											/* @__PURE__ */ m("div", { className: "divider-dot" }),
											/* @__PURE__ */ h("span", {
												className: "font-label-medium color-text-lighter",
												children: ["Perc. Passiva ", L.passivePerception]
											})
										]
									})
								})]
							}), /* @__PURE__ */ h("div", {
								className: "level-container challenge-rating flex0 flexrow",
								title: `Nível de Desafio — ${L.xp} XP`,
								children: [/* @__PURE__ */ m("span", {
									className: "label font-label-medium color-text-gold-emphasis",
									children: "ND"
								}), /* @__PURE__ */ m("span", {
									className: "value font-data-xlarge color-text-default",
									children: Ol(L.cr)
								})]
							})]
						}), /* @__PURE__ */ m("div", {
							className: `abilities-container${pe ? ` ${pe}` : ""}`,
							children: /* @__PURE__ */ h("div", {
								className: "abilities-container-inner",
								children: [
									/* @__PURE__ */ h("div", {
										className: "ac-container flexcol",
										children: [/* @__PURE__ */ h("div", {
											className: "shield",
											title: a ? `CA efetiva: ${a.ac} · CA do bloco: ${a.baseAc}` : "Classe de Armadura do bloco",
											children: [/* @__PURE__ */ m("span", {
												className: "ac-value color-text-default",
												children: he
											}), /* @__PURE__ */ m("span", {
												className: "ac-label font-label-medium color-text-gold",
												children: a ? "CA efetiva" : "CA"
											})]
										}), /* @__PURE__ */ h("div", {
											className: "ability-labels flexcol",
											children: [
												/* @__PURE__ */ m("span", {
													className: "label font-label-medium color-text-gold",
													children: "Valor"
												}),
												/* @__PURE__ */ m("span", { className: "divider" }),
												/* @__PURE__ */ m("span", {
													className: "label font-label-medium color-text-gold",
													children: "Salv."
												})
											]
										})]
									}),
									hi.map((e) => {
										let t = L.abilities[e], n = kl(t), r = L.saves?.[e] ?? n, i = Ta(n), a = Ta(r), o = L.saves?.[e] !== void 0;
										return /* @__PURE__ */ h("div", {
											className: `ability ${e}${o ? " has-proficiency" : ""}`,
											children: [
												/* @__PURE__ */ m("div", {
													className: `ability-bonus-container${o ? " proficient" : ""}`,
													children: /* @__PURE__ */ h("button", {
														type: "button",
														className: "button-borderless ability-roll-button",
														title: `Rolar teste de ${yi[e].long}`,
														onClick: () => {
															K(f.adapter.rollAbilityCheck(xe, yi[e].long, n));
														},
														children: [/* @__PURE__ */ m("span", {
															className: "ability-abbr color-text-gold",
															children: yi[e].short
														}), /* @__PURE__ */ h("span", {
															className: "ability-label-container",
															children: [/* @__PURE__ */ m("span", {
																className: "modifier font-label-xlarge color-text-lightest",
																children: i.sign
															}), /* @__PURE__ */ m("span", {
																className: "value bonus font-data-xlarge color-text-default",
																children: i.value
															})]
														})]
													})
												}),
												/* @__PURE__ */ m("div", {
													className: "ability-score-container",
													children: /* @__PURE__ */ m("span", {
														className: "ability-score font-title-small color-text-default",
														children: t
													})
												}),
												/* @__PURE__ */ m("div", {
													className: "ability-save-container",
													children: /* @__PURE__ */ h("button", {
														type: "button",
														className: "button-borderless ability-save flexrow saving-throw",
														title: `Rolar salvaguarda de ${yi[e].long}`,
														onClick: () => {
															K(f.adapter.rollAbilityCheck(xe, `Salvaguarda de ${yi[e].long}`, r));
														},
														children: [/* @__PURE__ */ m("span", {
															className: "modifier font-label-medium color-text-lightest",
															children: a.sign
														}), /* @__PURE__ */ m("span", {
															className: "value save font-data-medium color-text-default",
															children: a.value
														})]
													})
												})
											]
										}, e);
									}),
									/* @__PURE__ */ m("div", {
										className: "ability initiative flexcol",
										children: /* @__PURE__ */ m("div", {
											className: `initiative-score-container${Math.abs(L.initiative) >= 10 ? " double-digit" : ""}`,
											children: /* @__PURE__ */ h("button", {
												type: "button",
												className: "ability-roll-button button-borderless",
												title: "Rolar Iniciativa",
												onClick: () => {
													K(f.adapter.rollAbilityCheck(xe, "Iniciativa", L.initiative));
												},
												children: [/* @__PURE__ */ m("span", {
													className: "ability-abbr color-text-gold",
													children: "INI"
												}), /* @__PURE__ */ h("span", {
													className: "ability-label-container initiative-bonus",
													children: [/* @__PURE__ */ m("span", {
														className: "modifier color-text-lightest",
														children: L.initiative < 0 ? "-" : "+"
													}), /* @__PURE__ */ m("span", {
														className: "bonus color-text-default",
														children: Math.abs(L.initiative)
													})]
												})]
											})
										})
									})
								]
							})
						})]
					}), /* @__PURE__ */ h("div", {
						className: "actor-vitals-container",
						children: [/* @__PURE__ */ m(Ui, {
							src: G,
							name: xe,
							shape: re.portraitShape ?? f.config.defaultPortraitShape,
							placeholderIcon: "fas fa-dragon"
						}), /* @__PURE__ */ h("div", {
							className: "actor-vitals theme-dark",
							children: [/* @__PURE__ */ h("div", {
								className: "hp-row flexrow",
								children: [/* @__PURE__ */ m("div", {
									className: `meter progress hit-points${U === 0 ? " empty" : ""}`,
									style: { "--bar-percentage": `${U}%` },
									children: P === null ? /* @__PURE__ */ h("button", {
										type: "button",
										className: "label pointer",
										disabled: !W,
										title: `PV (${L.hp.formula})${W ? " — clique para alterar (-N, +N ou valor)" : ""}`,
										onClick: () => {
											F(String(ye));
										},
										children: [
											/* @__PURE__ */ m("div", {
												className: "value",
												children: ye
											}),
											/* @__PURE__ */ m("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ m("div", {
												className: "max",
												children: ve
											})
										]
									}) : /* @__PURE__ */ m("input", {
										type: "text",
										className: "hp-input",
										autoFocus: !0,
										value: P,
										onChange: (e) => {
											F(e.target.value);
										},
										onBlur: Ee,
										onKeyDown: (e) => {
											e.key === "Enter" ? Ee() : e.key === "Escape" && (e.preventDefault(), F(null));
										}
									})
								}), W ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-small button-secondary",
									title: "Alterar PV máximos deste token",
									"aria-label": "Alterar PV máximos",
									onClick: () => {
										De("max");
									},
									children: "Max"
								}), /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-small button-secondary temp-hp",
									title: "Alterar PV temporários deste token",
									"aria-label": "Alterar PV temporários",
									onClick: () => {
										De("temp");
									},
									children: ["Temp ", H]
								})] }) : H > 0 ? /* @__PURE__ */ h("span", {
									className: "temp-hp font-data-medium color-text-gold",
									children: ["+", H]
								}) : null]
							}), W && I && /* @__PURE__ */ h("div", {
								className: "hp-overlay-bar flexrow",
								children: [
									/* @__PURE__ */ h("label", { children: [I.kind === "max" ? "PV máximos" : "PV temporários", /* @__PURE__ */ m("input", {
										type: "text",
										inputMode: "numeric",
										autoFocus: !0,
										className: "hp-temp-input",
										value: I.text,
										onChange: (e) => {
											ee({
												...I,
												text: e.target.value
											});
										},
										onKeyDown: (e) => {
											e.key === "Enter" ? (e.preventDefault(), Oe()) : e.key === "Escape" && (e.preventDefault(), ee(null));
										}
									})] }),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-small",
										onClick: Oe,
										children: "Aplicar"
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-small",
										onClick: () => {
											ee(null);
										},
										children: "Cancelar"
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ m("div", {
					className: "tabs-row",
					children: /* @__PURE__ */ h("nav", {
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
						].map((e) => /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": x === e.id,
							className: `tab-option item${x === e.id ? " active" : ""}`,
							onClick: () => {
								C(e.id);
							},
							children: [/* @__PURE__ */ m("i", { className: e.icon }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: e.label
							})]
						}, e.id)), we.map((e) => /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": x === e.id,
							className: `tab-option item${x === e.id ? " active" : ""}`,
							onClick: () => {
								C(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))]
					})
				})]
			}), /* @__PURE__ */ m("div", {
				className: "sheet-body",
				children: /* @__PURE__ */ h("div", {
					className: "main-content",
					children: [/* @__PURE__ */ m("div", {
						className: "sidebar flexcol expanded",
						children: /* @__PURE__ */ h("div", {
							className: "sidebar-tab-contents flexcol",
							children: [
								L.skills && Object.keys(L.skills).length > 0 && /* @__PURE__ */ h("div", {
									className: "skills card",
									children: [/* @__PURE__ */ h("div", {
										className: "use-ability-header flexrow",
										children: [/* @__PURE__ */ h("h3", {
											className: "font-label-medium flexrow",
											children: [/* @__PURE__ */ m("i", { className: "fas fa-briefcase" }), " Perícias"]
										}), /* @__PURE__ */ m("span", {
											className: "modifier-label color-text-lightest font-default-medium",
											children: "Mod."
										})]
									}), /* @__PURE__ */ m("ul", {
										className: "skill-list unlist use-ability-list",
										children: Object.entries(L.skills).map(([e, t]) => {
											if (t === void 0) return null;
											let n = bi[e] ?? Di(e);
											return /* @__PURE__ */ h("li", {
												className: "skill-list-item",
												children: [/* @__PURE__ */ m("button", {
													type: "button",
													className: "button button-borderless use-ability-roll-button",
													onClick: () => {
														K(f.adapter.rollAbilityCheck(xe, n, t));
													},
													onContextMenu: (e) => {
														te(e, da({
															label: n,
															canRoll: !0,
															onRollNormal: () => {
																K(f.adapter.rollAbilityCheck(xe, n, t));
															}
														}), w);
													},
													children: n
												}), /* @__PURE__ */ m("span", {
													className: "modifier font-data-medium",
													children: ki(t)
												})]
											}, e);
										})
									})]
								}),
								R?.senses && R.senses.length > 0 && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ m("h4", {
										className: "font-weight-label",
										children: "Sentidos"
									}), /* @__PURE__ */ m("ul", {
										className: "pills",
										children: R.senses.map((e, t) => /* @__PURE__ */ m("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ m("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								s && /* @__PURE__ */ m("p", {
									className: "font-default-small color-text-lighter",
									role: "status",
									children: s === "loading" ? "Atualizando defesas do token…" : "Defesas efetivas indisponíveis; valores do bloco."
								}),
								a && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [
										/* @__PURE__ */ m("h4", {
											className: "font-weight-label",
											children: "Defesas efetivas"
										}),
										/* @__PURE__ */ h("p", {
											className: "font-default-small color-text-lighter",
											children: [
												"CA do bloco: ",
												a.baseAc,
												" · CA efetiva: ",
												a.ac,
												". Modificadores situacionais dependem do ataque."
											]
										}),
										a.reminders.length > 0 && /* @__PURE__ */ m("ul", { children: a.reminders.map((e, t) => /* @__PURE__ */ m("li", { children: e }, t)) })
									]
								}),
								R?.vulnerabilities && R.vulnerabilities.length > 0 && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ m("h4", {
										className: "font-weight-label",
										children: "Vulnerabilidades"
									}), /* @__PURE__ */ m("ul", {
										className: "pills",
										children: R.vulnerabilities.map((e, t) => /* @__PURE__ */ m("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ m("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								R?.resistances && R.resistances.length > 0 && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ m("h4", {
										className: "font-weight-label",
										children: "Resistências"
									}), /* @__PURE__ */ m("ul", {
										className: "pills",
										children: R.resistances.map((e, t) => /* @__PURE__ */ m("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ m("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								R?.immunities && R.immunities.length > 0 && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ m("h4", {
										className: "font-weight-label",
										children: "Imunidades a Dano"
									}), /* @__PURE__ */ m("ul", {
										className: "pills",
										children: R.immunities.map((e, t) => /* @__PURE__ */ m("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ m("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								R?.conditionImmunities && R.conditionImmunities.length > 0 && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ m("h4", {
										className: "font-weight-label",
										children: "Imunidades a Condições"
									}), /* @__PURE__ */ m("ul", {
										className: "pills",
										children: R.conditionImmunities.map((e, t) => /* @__PURE__ */ m("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ m("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								L.languages && /* @__PURE__ */ h("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ m("h4", {
										className: "font-weight-label color-text-gold",
										children: "Idiomas"
									}), /* @__PURE__ */ h("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: [L.languages, L.telepathy ? ` · Telepatia ${L.telepathy} ft` : ""]
									})]
								})
							]
						})
					}), /* @__PURE__ */ h("div", {
						className: "tidy-tab-contents",
						children: [
							x === "statblock" && /* @__PURE__ */ h("div", {
								className: "tidy-tab statblock active",
								"data-tab": "statblock",
								children: [/* @__PURE__ */ m("div", {
									className: "action-bar",
									children: /* @__PURE__ */ h("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ m("i", { className: "fas fa-search" }), /* @__PURE__ */ m("input", {
											type: "search",
											className: "search uninput",
											placeholder: "Filtrar traços e ações…",
											value: D,
											onChange: (e) => {
												O(e.target.value);
											}
										})]
									})
								}), /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("div", {
										className: "tidy-table-container",
										children: [L.traits && L.traits.length > 0 && /* @__PURE__ */ h("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ m("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ m("h3", { children: "Traços" }), /* @__PURE__ */ m("span", {
														className: "table-header-count",
														children: L.traits.length
													})]
												})
											}), /* @__PURE__ */ m("div", {
												className: "item-table-body",
												children: L.traits.filter((e) => Ae(e.name, e.description)).map(q)
											})]
										}), El.map(({ activation: e, title: t, icon: n }) => {
											let r = (L.actions ?? []).filter((t) => (t.activation ?? "action") === e && Ae(t.name, t.description));
											return r.length === 0 ? null : /* @__PURE__ */ h("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ m("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ h("div", {
														className: "tidy-table-header-cell header-label-cell primary flexrow",
														style: { gap: "0.4rem" },
														children: [
															/* @__PURE__ */ m("i", { className: n }),
															/* @__PURE__ */ m("h3", { children: t }),
															/* @__PURE__ */ m("span", {
																className: "table-header-count",
																children: r.length
															})
														]
													})
												}), /* @__PURE__ */ m("div", {
													className: "item-table-body",
													children: r.map(q)
												})]
											}, e);
										})]
									})
								})]
							}),
							x === "inventory" && /* @__PURE__ */ h("div", {
								className: "tidy-tab active",
								"data-tab": "inventory",
								children: [/* @__PURE__ */ h("div", {
									className: "action-bar flexrow",
									style: { gap: "0.5rem" },
									children: [/* @__PURE__ */ h("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ m("i", { className: "fas fa-search" }), /* @__PURE__ */ m("input", {
											type: "search",
											className: "search uninput",
											"aria-label": "Buscar equipamento",
											placeholder: "Filtrar equipamento…",
											value: k,
											onChange: (e) => A(e.target.value)
										})]
									}), /* @__PURE__ */ h("select", {
										"aria-label": "Ordenar equipamento",
										value: j,
										onChange: (e) => M(e.target.value === "quantity" ? "quantity" : "name"),
										children: [/* @__PURE__ */ m("option", {
											value: "name",
											children: "Nome"
										}), /* @__PURE__ */ m("option", {
											value: "quantity",
											children: "Quantidade"
										})]
									})]
								}), /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: [i != null && /* @__PURE__ */ m("div", {
										className: "tidy5e-embedded-panel",
										children: i
									}), /* @__PURE__ */ h("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ m("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ h("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ m("h3", { children: i == null ? "Equipamento" : "Equipamento do bloco (referência)" }), /* @__PURE__ */ h("span", {
													className: "table-header-count",
													children: [
														fe.length,
														"/",
														L.gear?.length ?? 0
													]
												})]
											})
										}), /* @__PURE__ */ m("div", {
											className: "item-table-body",
											children: fe.length === 0 ? /* @__PURE__ */ m("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ m("span", {
													className: "color-text-lighter font-default-medium",
													children: L.gear?.length ? "Nenhum equipamento encontrado." : "Nenhum equipamento listado no bloco."
												})
											}) : fe.map(({ item: e, index: t }) => /* @__PURE__ */ h("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												children: [/* @__PURE__ */ m("span", {
													className: "font-label-medium color-text-default flex1",
													children: e.name
												}), /* @__PURE__ */ h("span", {
													className: "font-data-medium color-text-lighter",
													children: ["×", e.quantity ?? 1]
												})]
											}, `${e.name}-${t}`))
										})]
									})]
								})]
							}),
							x === "spellbook" && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": "spellbook",
								children: /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ m("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ h("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ m("h3", { children: "Magias" }), /* @__PURE__ */ m("span", {
													className: "table-header-count",
													children: me.length
												})]
											})
										}), /* @__PURE__ */ m("div", {
											className: "item-table-body",
											children: me.length === 0 ? /* @__PURE__ */ m("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ m("span", {
													className: "color-text-lighter font-default-medium",
													children: "Esta criatura não possui magias listadas."
												})
											}) : me.map((e) => /* @__PURE__ */ h("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.4rem 0.65rem",
													gap: "0.5rem"
												},
												children: [/* @__PURE__ */ h("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ m("span", {
														className: "font-label-medium color-text-default",
														children: e.name
													}), /* @__PURE__ */ h("span", {
														className: "font-default-small color-text-lighter",
														children: [
															e.level === 0 ? "Truque" : `${e.level}º círculo`,
															e.concentration ? " · Concentração" : "",
															e.note ? ` · ${e.note}` : ""
														]
													})]
												}), be && /* @__PURE__ */ m("button", {
													type: "button",
													className: "button button-primary button-small",
													onClick: () => {
														K(f.adapter.monsterCast(z, e.spellId, e.action?.id));
													},
													children: "Conjurar"
												})]
											}, `${e.action?.id ?? ""}:${e.spellId}`))
										})]
									})
								})
							}),
							x === "effects" && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": "effects",
								children: /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ m("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ m("h3", { children: "Condições" })
											})
										}), /* @__PURE__ */ h("ul", {
											className: "conditions-list",
											children: [_i.map((e) => {
												let t = _e.has(e);
												return /* @__PURE__ */ m("li", {
													className: `condition${t ? " active" : ""}`,
													children: /* @__PURE__ */ h("button", {
														type: "button",
														className: "unbutton flexrow",
														style: {
															width: "100%",
															gap: "0.45rem",
															padding: "0.35rem 0.5rem"
														},
														disabled: !be,
														"aria-pressed": t,
														onClick: () => {
															z && K(f.adapter.toggleTokenCondition(z, e, t));
														},
														children: [/* @__PURE__ */ m("i", { className: `fas ${t ? "fa-circle-check color-text-gold" : "fa-circle color-text-lightest"}` }), /* @__PURE__ */ m("span", {
															className: "font-label-medium",
															children: Si[e]
														})]
													})
												}, e);
											}), /* @__PURE__ */ m("li", {
												className: `condition exhaustion${V.exhaustion > 0 ? " active" : ""}`,
												children: /* @__PURE__ */ h("div", {
													className: "flexrow",
													style: {
														width: "100%",
														gap: "0.35rem",
														padding: "0.35rem 0.5rem"
													},
													children: [
														/* @__PURE__ */ m("i", { className: "fas fa-heart-pulse color-text-gold" }),
														/* @__PURE__ */ h("span", {
															className: "font-label-medium flex1",
															children: [
																"Exaustão (",
																V.exhaustion,
																"/",
																6,
																")"
															]
														}),
														be && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: V.exhaustion <= 0,
															onClick: () => {
																K(f.adapter.setTokenExhaustion(z, V.exhaustion - 1));
															},
															children: /* @__PURE__ */ m("i", { className: "fas fa-minus" })
														}), /* @__PURE__ */ m("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: V.exhaustion >= 6,
															onClick: () => {
																K(f.adapter.setTokenExhaustion(z, V.exhaustion + 1));
															},
															children: /* @__PURE__ */ m("i", { className: "fas fa-plus" })
														})] })
													]
												})
											})]
										})]
									})
								})
							}),
							x === "biography" && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": "biography",
								children: /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: L.notes && L.notes.length > 0 ? /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: [/* @__PURE__ */ m("h4", {
											className: "font-title-small color-text-gold",
											children: "Notas do Bloco"
										}), /* @__PURE__ */ m("ul", {
											className: "unlist",
											style: {
												display: "flex",
												flexDirection: "column",
												gap: "0.35rem"
											},
											children: L.notes.map((e, t) => /* @__PURE__ */ m("li", {
												className: "font-default-longform color-text-default",
												children: e
											}, t))
										})]
									}) : /* @__PURE__ */ m("p", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhuma nota adicional para esta criatura."
									})
								})
							}),
							x === "journal" && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": "journal",
								children: /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: z && e?.npcJournal !== void 0 ? /* @__PURE__ */ m(Tl, {
										tokenId: z,
										journal: e.npcJournal,
										canEdit: be,
										legacy: ae,
										storageKey: ie + ":draft",
										save: (e, t) => f.adapter.updateNpcJournal(z, e, t)
									}) : /* @__PURE__ */ m("textarea", {
										rows: 14,
										disabled: !n,
										placeholder: "Anotações do mestre sobre este PdM / Monstro…",
										value: ae,
										onChange: (e) => {
											let t = e.target.value;
											se(t);
											try {
												globalThis.localStorage?.setItem(ie, t);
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
							Te && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": Te.id,
								children: /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: /* @__PURE__ */ m(E, {
										id: Te.id,
										render: Te.render,
										context: Se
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
//#endregion
//#region src/projeto-rpg/sheets/item/definition-editing.ts
var Pl = [
	{
		value: "attack",
		label: "Ataque"
	},
	{
		value: "cast",
		label: "Conjurar magia"
	},
	{
		value: "check",
		label: "Teste de atributo"
	},
	{
		value: "damage",
		label: "Dano"
	},
	{
		value: "enchant",
		label: "Encantar"
	},
	{
		value: "forward",
		label: "Encaminhar atividade"
	},
	{
		value: "heal",
		label: "Cura"
	},
	{
		value: "save",
		label: "Salvaguarda"
	},
	{
		value: "summon",
		label: "Invocar"
	},
	{
		value: "teleport",
		label: "Teletransportar"
	},
	{
		value: "transform",
		label: "Transformar"
	},
	{
		value: "utility",
		label: "Utilidade"
	}
];
function Fl(e) {
	return Pl.find((t) => t.value === e)?.label ?? e;
}
function Il(e) {
	let t = Pl.some((t) => t.value === e.type);
	return {
		damage: !t || [
			"attack",
			"damage",
			"save",
			"heal"
		].includes(e.type) || !!e.damage.trim(),
		save: !t || e.type === "save" || !!e.save.trim(),
		damageLabel: e.type === "heal" ? "Fórmula de cura" : "Fórmula de dano"
	};
}
function Ll(e) {
	return {
		name: e?.name ?? "",
		type: e?.type ?? "",
		activation: e?.activation ?? "",
		damage: e?.damage ?? "",
		save: e?.save ?? "",
		description: e?.description ?? ""
	};
}
var Rl = [
	"background",
	"class",
	"feat",
	"species",
	"subclass"
], zl = [
	{
		value: "AbilityScoreImprovement",
		label: "Aumento de atributos",
		subtypes: [
			"background",
			"class",
			"species",
			"feat"
		],
		summaryLabel: "Atributos e aumentos (descrição)"
	},
	{
		value: "HitPoints",
		label: "Pontos de vida",
		subtypes: ["class"],
		summaryLabel: "Progressão de PV (descrição)"
	},
	{
		value: "ItemChoice",
		label: "Escolha de itens",
		subtypes: Rl,
		summaryLabel: "Opções e quantidade (descrição)"
	},
	{
		value: "ItemGrant",
		label: "Concessão de itens",
		subtypes: Rl,
		summaryLabel: "Itens concedidos (descrição)"
	},
	{
		value: "ModifyItem",
		label: "Modificar item",
		subtypes: Rl,
		summaryLabel: "Modificações (descrição)"
	},
	{
		value: "ScaleValue",
		label: "Valor escalonado",
		subtypes: Rl,
		summaryLabel: "Valores por nível (descrição)"
	},
	{
		value: "Size",
		label: "Tamanho",
		subtypes: ["species"],
		summaryLabel: "Tamanhos disponíveis (descrição)"
	},
	{
		value: "Subclass",
		label: "Subclasse",
		subtypes: ["class"],
		summaryLabel: "Opções de subclasse (descrição)"
	},
	{
		value: "Trait",
		label: "Traço",
		subtypes: Rl,
		summaryLabel: "Traços e escolhas (descrição)"
	}
], Bl = {
	feature: "Característica",
	feat: "Talento",
	choice: "Escolha",
	ability_increase: "Aumento de atributo",
	effect: "Efeito"
};
function Vl(e) {
	return zl.filter((t) => t.subtypes.includes(e));
}
function Hl(e) {
	return zl.find((t) => t.value === e)?.label ?? (Object.hasOwn(Bl, e) ? Bl[e] ?? e : e);
}
function Ul(e) {
	return zl.find((t) => t.value === e)?.summaryLabel ?? "Resumo";
}
function Wl(e) {
	return {
		title: e?.title ?? "",
		type: e?.type ?? "",
		level: String(e?.level ?? 1),
		summary: e?.summary ?? ""
	};
}
function Gl(e, t, n) {
	let r = t.name.trim(), i = n?.type ?? t.type.trim();
	if (!e || !r || !i.trim() || i === "order" || n && (n.id !== e || t.type !== n.type) || !n && !Pl.some((e) => e.value === i)) return;
	let a = {
		...n,
		id: e,
		name: r,
		type: i
	};
	for (let e of [
		"activation",
		"damage",
		"save",
		"description"
	]) {
		let n = t[e].trim();
		n ? a[e] = n : delete a[e];
	}
	return a;
}
function Kl(e, t, n, r) {
	let i = t.title.trim(), a = n?.type ?? t.type.trim(), o = Number(t.level);
	if (!e || !i || !a || !/^\d+$/.test(t.level.trim()) || !Number.isInteger(o) || o < 0 || o > 20 || n && (n.id !== e || t.type !== n.type) || !n && !Vl(r).some((e) => e.value === a)) return;
	let s = {
		...n,
		id: e,
		title: i,
		type: a,
		level: o
	};
	return t.summary.trim() ? s.summary = t.summary.trim() : delete s.summary, s;
}
function ql(e, t, n) {
	let r = e.find((e) => e.id === n.id);
	if (t === void 0) return r === void 0 ? [...e, n] : void 0;
	if (t.id === n.id && r !== void 0 && JSON.stringify(r) === JSON.stringify(t)) return e.map((e) => e.id === n.id ? n : e);
}
//#endregion
//#region src/projeto-rpg/sheets/item/DefinitionEditors.tsx
var Jl = "A entrada mudou no Host. Cancele e abra novamente.";
function Yl({ entries: e, entry: t, onSave: n, onCancel: r }) {
	let [i] = d(t), [a, o] = d(() => Ll(t)), [s, c] = d(""), l = (e, t) => /* @__PURE__ */ h("label", {
		className: "flexcol",
		children: [t, /* @__PURE__ */ m("input", {
			value: a[e],
			onChange: (t) => o((n) => ({
				...n,
				[e]: t.target.value
			}))
		})]
	}), u = Il(a);
	return /* @__PURE__ */ h("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ m("strong", { children: i ? "Editar atividade" : "Nova atividade" }),
			l("name", "Nome"),
			/* @__PURE__ */ h("label", {
				className: "flexcol",
				children: ["Tipo", i ? /* @__PURE__ */ m("span", {
					className: "font-label-medium",
					children: Fl(i.type)
				}) : /* @__PURE__ */ h("select", {
					value: a.type,
					onChange: (e) => {
						o((t) => ({
							...t,
							type: e.target.value
						})), c("");
					},
					children: [/* @__PURE__ */ m("option", {
						value: "",
						children: "Selecionar tipo…"
					}), Pl.map((e) => /* @__PURE__ */ m("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				})]
			}),
			l("activation", "Ativação"),
			(u.damage || !!i?.damage) && l("damage", u.damageLabel),
			(u.save || !!i?.save) && l("save", "Salvaguarda"),
			/* @__PURE__ */ m("p", {
				className: "color-text-lighter font-default-small",
				children: "Dados descritivos. Fórmulas, alvos, consumo e execução dependem da configuração do Host."
			}),
			/* @__PURE__ */ h("label", {
				className: "flexcol",
				children: ["Descrição", /* @__PURE__ */ m("textarea", {
					value: a.description,
					onChange: (e) => o((t) => ({
						...t,
						description: e.target.value
					}))
				})]
			}),
			s && /* @__PURE__ */ m("p", {
				role: "alert",
				children: s
			}),
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-primary",
					disabled: !a.name.trim() || !a.type || i?.type === "order",
					onClick: () => {
						let t = Gl(i?.id ?? crypto.randomUUID(), a, i);
						if (!t) {
							c("Informe um nome e um tipo de atividade configurável.");
							return;
						}
						let r = ql(e, i, t);
						r ? n(r) : c(Jl);
					},
					children: "Salvar atividade"
				}), /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-secondary",
					onClick: r,
					children: "Cancelar"
				})]
			})
		]
	});
}
function Xl({ entries: e, entry: t, subtype: n, initialLevel: r = 1, onSave: i, onCancel: a }) {
	let [o] = d(t), [s, c] = d(() => ({
		...Wl(t),
		...t ? {} : { level: String(r) }
	})), [l, u] = d("");
	return /* @__PURE__ */ h("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ m("strong", { children: o ? "Editar progressão" : "Nova progressão" }),
			((e, t) => /* @__PURE__ */ h("label", {
				className: "flexcol",
				children: [t, /* @__PURE__ */ m("input", {
					value: s[e],
					onChange: (t) => c((n) => ({
						...n,
						[e]: t.target.value
					}))
				})]
			}))("title", "Título"),
			/* @__PURE__ */ h("label", {
				className: "flexcol",
				children: ["Tipo", o ? /* @__PURE__ */ m("span", {
					className: "font-label-medium",
					children: Hl(o.type)
				}) : /* @__PURE__ */ h("select", {
					value: s.type,
					onChange: (e) => {
						c((t) => ({
							...t,
							type: e.target.value
						})), u("");
					},
					children: [/* @__PURE__ */ m("option", {
						value: "",
						children: "Selecionar tipo…"
					}), Vl(n).map((e) => /* @__PURE__ */ m("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				})]
			}),
			/* @__PURE__ */ h("label", {
				className: "flexcol",
				children: ["Nível", /* @__PURE__ */ m("input", {
					type: "number",
					min: 0,
					max: 20,
					step: 1,
					value: s.level,
					onChange: (e) => c((t) => ({
						...t,
						level: e.target.value
					}))
				})]
			}),
			/* @__PURE__ */ h("label", {
				className: "flexcol",
				children: [Ul(s.type), /* @__PURE__ */ m("textarea", {
					value: s.summary,
					onChange: (e) => c((t) => ({
						...t,
						summary: e.target.value
					}))
				})]
			}),
			/* @__PURE__ */ m("p", {
				className: "color-text-lighter font-default-small",
				children: "Definição descritiva. Escolhas, concessões, fórmulas e valores efetivos são configurados e validados no Host."
			}),
			l && /* @__PURE__ */ m("p", {
				role: "alert",
				children: l
			}),
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-primary",
					disabled: !s.title.trim() || !s.type,
					onClick: () => {
						let t = Kl(o?.id ?? crypto.randomUUID(), s, o, n);
						if (!t) {
							u("Informe o título, um tipo permitido para este item e um nível inteiro de 0 a 20.");
							return;
						}
						let r = ql(e, o, t);
						r ? i(r) : u(Jl);
					},
					children: "Salvar progressão"
				}), /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-secondary",
					onClick: a,
					children: "Cancelar"
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/advancement-management.ts
function Zl(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = Number.isInteger(n.level) && n.level >= 0 && n.level <= 20 ? n.level : void 0, r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	return [...t].sort(([e], [t]) => (e ?? -1) - (t ?? -1)).map(([e, t]) => ({
		key: e === void 0 ? "unconfigured" : String(e),
		level: e,
		label: e === void 0 ? "Nível não configurado" : e === 0 ? "Qualquer nível" : "Nível " + e,
		rows: t
	}));
}
function Ql(e, t, n, r, i) {
	if (!r) return;
	let a = e.find((e) => e.id === t.id);
	if (a && JSON.stringify(a) === JSON.stringify(t)) {
		if (n === "delete") return e.filter((e) => e.id !== a.id);
		if (i && !e.some((e) => e.id === i)) return [...e, {
			...structuredClone(a),
			id: i,
			title: a.title + " (cópia)"
		}];
	}
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemAdvancementTab.tsx
var $l = [{
	key: "value",
	label: "Valor",
	widthRems: 4,
	priority: 250
}], eu = (e) => ({ "--tidy-table-column-width": e + "rem" });
function tu(e) {
	let { entries: t, subtype: n, unlocked: r, theme: i, onChange: a } = e, s = r && a !== void 0, c = s && Vl(n).length > 0, { openMenu: l, closeMenu: f } = oa(), { useContextMenu: g } = V(), _ = u(null), v = Jo(_), [y, b] = d(null), [x, S] = d(""), C = u(e);
	C.current = e;
	let w = u(!0);
	o(() => (w.current = !0, () => {
		w.current = !1, f();
	}), [f]), o(() => {
		s || b(null);
	}, [s]);
	let T = Zl(t), E = s ? Xa(3) : 0, D = Yo($l, v, typeof document > "u" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, E), O = (e, t = 1) => {
		let n = C.current;
		w.current && n.unlocked && n.onChange && (e || Vl(n.subtype).length) && (e && !n.entries.some((t) => t.id === e.id && JSON.stringify(t) === JSON.stringify(e)) ? S("A progressão mudou. Abra novamente.") : (S(""), b(e ? { entry: e } : { level: t })));
	}, k = (e, t) => {
		if (!w.current || !C.current.unlocked || !C.current.onChange || t === "delete" && !window.confirm("Remover esta progressão?")) return;
		let n = C.current, r = Ql(n.entries, e, t, n.unlocked, t === "duplicate" ? crypto.randomUUID() : void 0);
		r ? (S(""), b((t) => t?.entry?.id === e.id ? null : t), n.onChange?.({ advancements: r })) : S("A progressão mudou. Abra novamente.");
	}, A = s && y && /* @__PURE__ */ m(Xl, {
		entries: t,
		entry: y.entry,
		subtype: n,
		initialLevel: y.level ?? 1,
		onSave: (e) => {
			w.current && C.current.unlocked && C.current.onChange?.({ advancements: e }), b(null);
		},
		onCancel: () => b(null)
	}, y.entry?.id ?? "new:" + y.level);
	return /* @__PURE__ */ h("div", {
		ref: _,
		className: "tidy-table-container",
		"data-tidy-sheet-part": "advancement-tables",
		children: [
			x && /* @__PURE__ */ m("p", {
				role: "alert",
				children: x
			}),
			c && !T.length && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-primary",
				onClick: () => O(),
				children: [/* @__PURE__ */ m("i", {
					className: "fas fa-plus",
					"aria-hidden": "true"
				}), " Criar progressão"]
			}),
			!c && !T.length && /* @__PURE__ */ m("div", {
				className: "empty-state-container",
				children: "Nenhuma etapa de progressão listada."
			}),
			y && !y.entry && A,
			T.map((e) => /* @__PURE__ */ h("section", {
				className: "tidy-table",
				"data-tidy-section-key": e.key,
				children: [/* @__PURE__ */ h("header", {
					className: "tidy-table-header-row theme-dark",
					"data-tidy-sheet-part": "table-header-row",
					children: [
						/* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell header-label-cell primary",
							children: /* @__PURE__ */ m("h3", { children: e.label })
						}),
						D.map((e) => /* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell",
							"data-tidy-column-key": e.key,
							style: eu(e.widthRems),
							children: e.label
						}, e.key)),
						s && /* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell header-cell-actions",
							"data-tidy-column-key": "row-actions",
							style: eu(E),
							children: c && /* @__PURE__ */ m("button", {
								type: "button",
								className: "tidy-table-button button button-borderless button-icon-only",
								title: "Criar progressão",
								"aria-label": "Criar progressão: " + e.label,
								onClick: () => O(void 0, e.level ?? 1),
								children: /* @__PURE__ */ m("i", {
									className: "fas fa-plus",
									"aria-hidden": "true"
								})
							})
						})
					]
				}), /* @__PURE__ */ m("div", {
					className: "item-table-body",
					children: e.rows.map((e) => {
						let t = s ? [
							{
								id: "edit",
								label: "Editar progressão",
								icon: "fas fa-pen-to-square",
								onSelect: () => O(e)
							},
							{
								id: "duplicate",
								label: "Duplicar progressão",
								icon: "fas fa-copy",
								onSelect: () => k(e, "duplicate")
							},
							{
								id: "delete",
								label: "Remover progressão",
								icon: "fas fa-trash",
								group: "danger",
								danger: !0,
								onSelect: () => k(e, "delete")
							}
						] : [], n = (e) => l(e, t, i);
						return /* @__PURE__ */ h("div", {
							className: "tidy-table-row-container activity",
							"data-id": e.id,
							children: [/* @__PURE__ */ h("div", {
								className: "tidy-table-row tidy-table-row-v2 advancement-item",
								"data-tidy-table-row": "",
								"data-tidy-sheet-part": "advancement-table-row",
								onContextMenu: n,
								children: [
									/* @__PURE__ */ m("div", { className: "highlight" }),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "tidy-table-row-use-button",
										disabled: !s,
										"aria-label": "Editar " + e.title,
										onClick: () => O(e),
										children: [/* @__PURE__ */ m($i, {
											name: "feature",
											className: "item-image"
										}), /* @__PURE__ */ m("span", {
											className: "roll-prompt",
											children: /* @__PURE__ */ m("i", {
												className: "fas fa-pen-to-square",
												"aria-hidden": "true"
											})
										})]
									}),
									/* @__PURE__ */ m("div", {
										className: "tidy-table-cell primary item-label text-cell",
										children: /* @__PURE__ */ m("div", {
											className: "item-name",
											children: /* @__PURE__ */ h("div", {
												className: "cell-text",
												children: [/* @__PURE__ */ m("div", {
													className: "cell-name",
													children: e.title
												}), /* @__PURE__ */ h("div", {
													className: "advancement-cell-context",
													children: [Hl(e.type), e.summary && /* @__PURE__ */ h(p, { children: [" · ", e.summary] })]
												})]
											})
										})
									}),
									D.map((e) => /* @__PURE__ */ m("div", {
										className: "tidy-table-cell",
										"data-tidy-column-key": e.key,
										style: eu(e.widthRems),
										children: /* @__PURE__ */ m("span", {
											className: "color-text-disabled",
											children: "—"
										})
									}, e.key)),
									s && /* @__PURE__ */ h("div", {
										className: "tidy-table-cell tidy-table-actions",
										"data-tidy-column-key": "row-actions",
										style: eu(E),
										children: [
											/* @__PURE__ */ m("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Editar " + e.title,
												onClick: () => O(e),
												children: /* @__PURE__ */ m("i", {
													className: "fas fa-pen-to-square",
													"aria-hidden": "true"
												})
											}),
											/* @__PURE__ */ m("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Remover " + e.title,
												onClick: () => k(e, "delete"),
												children: /* @__PURE__ */ m("i", {
													className: "fas fa-trash",
													"aria-hidden": "true"
												})
											}),
											g ? /* @__PURE__ */ m("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Opções de " + e.title,
												onClick: n,
												children: /* @__PURE__ */ m("i", {
													className: "fas fa-ellipsis-vertical",
													"aria-hidden": "true"
												})
											}) : /* @__PURE__ */ m("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Duplicar " + e.title,
												onClick: () => k(e, "duplicate"),
												children: /* @__PURE__ */ m("i", {
													className: "fas fa-copy",
													"aria-hidden": "true"
												})
											})
										]
									})
								]
							}), y?.entry?.id === e.id && A]
						}, e.id);
					})
				})]
			}, e.key))
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-management.ts
function nu(e, t, n, r, i) {
	if (!r || t.type === "order") return;
	let a = e.find((e) => e.id === t.id);
	if (a && JSON.stringify(a) === JSON.stringify(t)) {
		if (n === "delete") return e.filter((e) => e.id !== a.id);
		if (i && !e.some((e) => e.id === i)) return [...e, {
			...structuredClone(a),
			id: i,
			name: a.name + " (cópia)"
		}];
	}
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemActivitiesTab.tsx
var ru = [
	{
		key: "uses",
		label: "Usos",
		widthRems: 5,
		priority: 500
	},
	{
		key: "time",
		label: "Tempo",
		widthRems: 5,
		priority: 400
	},
	{
		key: "formulas",
		label: "Fórmula",
		widthRems: 5,
		priority: 300
	}
], iu = (e) => ({ "--tidy-table-column-width": e + "rem" });
function au(e) {
	let { itemId: t, entries: n, unlocked: r, theme: i, onChange: a, onUseActivity: s, renderActivityControls: c } = e, l = r && a !== void 0, { openMenu: f, closeMenu: g } = oa(), { useContextMenu: _ } = V(), v = u(null), y = Jo(v), [b, x] = d(null), [S, C] = d(), [w, T] = d(""), E = u(e);
	E.current = e;
	let D = u(!0);
	o(() => (D.current = !0, () => {
		D.current = !1, g();
	}), [g]), o(() => {
		l || x(null);
	}, [l]);
	let O = l ? 3 : +!!_, k = O ? Xa(O) : 0, A = Yo(ru, y, typeof document > "u" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, k, 10), j = (e) => {
		let t = E.current.entries.find((t) => t.id === e.id);
		return t && JSON.stringify(t) === JSON.stringify(e) ? t : void 0;
	}, M = (e) => {
		D.current && E.current.unlocked && E.current.onChange && e?.type !== "order" && (e && !j(e) ? T("A atividade mudou. Abra novamente.") : (T(""), C(void 0), x(e ? { entry: e } : {})));
	}, N = (e, t) => {
		if (!D.current || !E.current.unlocked || !E.current.onChange || e.type === "order" || t === "delete" && !window.confirm("Remover esta atividade?")) return;
		let n = E.current, r = nu(n.entries, e, t, n.unlocked, t === "duplicate" ? crypto.randomUUID() : void 0);
		r ? (T(""), b?.entry?.id === e.id && x(null), S === e.id && C(void 0), n.onChange?.({ activities: r })) : T("A atividade mudou. Abra novamente.");
	}, P = l && b && /* @__PURE__ */ m(Yl, {
		entries: n,
		entry: b.entry,
		onSave: (e) => {
			D.current && E.current.unlocked && E.current.onChange?.({ activities: e }), x(null);
		},
		onCancel: () => x(null)
	}, b.entry?.id ?? "new"), F = /* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-primary",
		onClick: () => M(),
		children: [/* @__PURE__ */ m("i", {
			className: "fas fa-plus",
			"aria-hidden": "true"
		}), " Criar atividade"]
	});
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab activities active",
		"data-tab": "activities",
		children: /* @__PURE__ */ h("div", {
			ref: v,
			className: "tab-content",
			children: [w && /* @__PURE__ */ m("p", {
				role: "alert",
				children: w
			}), n.length ? /* @__PURE__ */ h("section", {
				className: "tidy-table",
				"data-tidy-sheet-part": "activity-table",
				children: [/* @__PURE__ */ h("header", {
					className: "tidy-table-header-row theme-dark",
					"data-tidy-sheet-part": "table-header-row",
					children: [
						/* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell header-label-cell primary",
							children: /* @__PURE__ */ m("h3", { children: "Atividades" })
						}),
						A.map((e) => /* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell",
							"data-tidy-column-key": e.key,
							style: iu(e.widthRems),
							children: e.label
						}, e.key)),
						k > 0 && /* @__PURE__ */ m("div", {
							className: "tidy-table-header-cell header-cell-actions",
							"data-tidy-column-key": "row-actions",
							style: iu(k),
							children: l && /* @__PURE__ */ m("button", {
								type: "button",
								className: "tidy-table-button button button-borderless button-icon-only",
								title: "Criar atividade",
								"aria-label": "Criar atividade",
								onClick: () => M(),
								children: /* @__PURE__ */ m("i", {
									className: "fas fa-plus",
									"aria-hidden": "true"
								})
							})
						})
					]
				}), /* @__PURE__ */ h("div", {
					className: "item-table-body",
					children: [b && !b.entry && P, n.map((e) => {
						let n = c?.(e), r = n != null && n !== !1, a = r ? () => {
							D.current && j(e) && (x(null), C((t) => t === e.id ? void 0 : e.id));
						} : !c && s ? () => {
							D.current && j(e) && !E.current.renderActivityControls && E.current.onUseActivity?.(e.id);
						} : void 0, o = l && e.type !== "order", u = ua({
							canEdit: o,
							onUse: a,
							onEdit: () => M(e),
							onDuplicate: () => N(e, "duplicate"),
							onDelete: () => N(e, "delete")
						}), d = (e) => f(e, u, i), g = {
							time: e.activation,
							formulas: e.damage,
							uses: void 0
						}, v = b?.entry?.id === e.id;
						return /* @__PURE__ */ h("div", {
							className: "tidy-table-row-container activity",
							"data-item-id": t,
							"data-activity-id": e.id,
							"data-configurable": o,
							children: [
								/* @__PURE__ */ h("div", {
									className: "tidy-table-row tidy-table-row-v2",
									"data-tidy-table-row": "",
									"data-tidy-sheet-part": "activity-table-row",
									"data-context-menu": "activities",
									onContextMenu: d,
									children: [
										/* @__PURE__ */ m("div", { className: "highlight" }),
										/* @__PURE__ */ h("button", {
											type: "button",
											className: "tidy-table-row-use-button",
											"aria-label": "Usar " + e.name,
											disabled: !a,
											onClick: a,
											"aria-expanded": r ? S === e.id : void 0,
											children: [/* @__PURE__ */ m($i, {
												name: e.type === "attack" ? "weapon" : e.type === "cast" ? "spell" : "feature",
												className: "item-image"
											}), /* @__PURE__ */ m("span", {
												className: "roll-prompt",
												children: /* @__PURE__ */ m("i", {
													className: "fas fa-dice-d20",
													"aria-hidden": "true"
												})
											})]
										}),
										/* @__PURE__ */ m("div", {
											className: "tidy-table-cell primary item-label text-cell",
											children: /* @__PURE__ */ m("span", {
												className: "item-name",
												children: /* @__PURE__ */ h("span", {
													className: "cell-text",
													children: [/* @__PURE__ */ m("span", {
														className: "cell-name",
														children: e.name
													}), /* @__PURE__ */ m("span", {
														className: "cell-context",
														children: Fl(e.type)
													})]
												})
											})
										}),
										A.map((e) => /* @__PURE__ */ m("div", {
											className: "tidy-table-cell" + (e.key === "uses" ? " inline-uses" : ""),
											"data-tidy-column-key": e.key,
											style: iu(e.widthRems),
											children: /* @__PURE__ */ m("span", {
												className: g[e.key] ? "truncate" : "color-text-disabled",
												title: g[e.key],
												children: g[e.key] || "—"
											})
										}, e.key)),
										k > 0 && /* @__PURE__ */ h("div", {
											className: "tidy-table-cell tidy-table-actions",
											"data-tidy-column-key": "row-actions",
											style: iu(k),
											children: [o && /* @__PURE__ */ h(p, { children: [
												/* @__PURE__ */ m("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Editar " + e.name,
													title: "Editar atividade",
													onClick: () => M(e),
													children: /* @__PURE__ */ m("i", {
														className: "fas fa-pen-to-square",
														"aria-hidden": "true"
													})
												}),
												/* @__PURE__ */ m("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Remover " + e.name,
													title: "Remover atividade",
													onClick: () => N(e, "delete"),
													children: /* @__PURE__ */ m("i", {
														className: "fas fa-trash",
														"aria-hidden": "true"
													})
												}),
												!_ && /* @__PURE__ */ m("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Duplicar " + e.name,
													title: "Duplicar atividade",
													onClick: () => N(e, "duplicate"),
													children: /* @__PURE__ */ m("i", {
														className: "fas fa-copy",
														"aria-hidden": "true"
													})
												})
											] }), _ && /* @__PURE__ */ m("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Opções de " + e.name,
												disabled: !u.length,
												onClick: d,
												children: /* @__PURE__ */ m("i", {
													className: "fas fa-ellipsis-vertical",
													"aria-hidden": "true"
												})
											})]
										})
									]
								}),
								(e.description || e.save || e.activation && !A.some((e) => e.key === "time") || e.damage && !A.some((e) => e.key === "formulas")) && /* @__PURE__ */ h("div", {
									className: "editor-rendered-content",
									"data-tidy-sheet-part": "activity-details",
									children: [
										e.activation && !A.some((e) => e.key === "time") && /* @__PURE__ */ h("span", { children: [
											"Tempo: ",
											e.activation,
											" · "
										] }),
										e.damage && !A.some((e) => e.key === "formulas") && /* @__PURE__ */ h("span", { children: [
											"Fórmula: ",
											e.damage,
											" · "
										] }),
										e.save && /* @__PURE__ */ h("span", { children: ["Salvaguarda: ", e.save] }),
										e.description && /* @__PURE__ */ m("p", {
											className: "user-select-text",
											children: e.description
										})
									]
								}),
								v && P,
								S === e.id && r && /* @__PURE__ */ h("div", {
									className: "tidy5e-embedded-panel",
									"data-tidy-sheet-part": "activity-use",
									children: [/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										"aria-label": "Fechar uso de " + e.name,
										onClick: () => C(void 0),
										children: /* @__PURE__ */ m("i", {
											className: "fas fa-times",
											"aria-hidden": "true"
										})
									}), n]
								})
							]
						}, e.id);
					})]
				})]
			}) : /* @__PURE__ */ h(p, { children: [l ? F : /* @__PURE__ */ m("div", {
				className: "empty-state-container",
				children: "Nenhuma atividade configurada neste item."
			}), P] })]
		})
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemSubtypeDetails.tsx
var ou = {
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
function su({ subtype: e, details: t, editable: n, onChangeDetail: r }) {
	let i = ou[e], a = new Set(i.map((e) => e.key)), o = Object.entries(t).filter(([e, t]) => !a.has(e) && t !== void 0 && t !== ""), s = {
		background: "rgba(0, 0, 0, 0.22)",
		color: "var(--t5e-color-text-default)",
		border: "1px solid rgba(159, 146, 117, 0.35)",
		borderRadius: "4px",
		padding: "0.2rem 0.45rem",
		minWidth: "10rem"
	};
	return /* @__PURE__ */ h("div", {
		className: "item-table-body",
		children: [i.map((e) => {
			let i = t[e.key];
			return /* @__PURE__ */ h("div", {
				className: "tidy-table-row flexrow",
				style: {
					padding: "0.4rem 0.65rem",
					justifyContent: "space-between",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ m("label", {
					className: "font-label-medium color-text-gold",
					htmlFor: `item-detail-${e.key}`,
					children: e.label
				}), n && r ? e.kind === "boolean" ? /* @__PURE__ */ m("input", {
					id: `item-detail-${e.key}`,
					type: "checkbox",
					checked: !!i,
					onChange: (t) => {
						r(e.key, t.target.checked);
					}
				}) : e.kind === "select" && e.options ? /* @__PURE__ */ h("select", {
					id: `item-detail-${e.key}`,
					style: s,
					value: typeof i == "string" ? i : "",
					onChange: (t) => {
						r(e.key, t.target.value);
					},
					children: [/* @__PURE__ */ m("option", {
						value: "",
						children: "—"
					}), e.options.map((e) => /* @__PURE__ */ m("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				}) : e.kind === "number" ? /* @__PURE__ */ m("input", {
					id: `item-detail-${e.key}`,
					type: "number",
					style: s,
					value: typeof i == "number" || typeof i == "string" ? i : "",
					onChange: (t) => {
						let n = Number(t.target.value);
						r(e.key, Number.isFinite(n) ? n : 0);
					}
				}) : /* @__PURE__ */ m("input", {
					id: `item-detail-${e.key}`,
					type: "text",
					style: s,
					placeholder: e.placeholder,
					value: i === void 0 ? "" : String(i),
					onChange: (t) => {
						r(e.key, t.target.value);
					}
				}) : /* @__PURE__ */ m("span", {
					className: "font-data-medium color-text-default",
					children: e.kind === "boolean" ? i ? "Sim" : "Não" : e.kind === "select" && e.options ? e.options.find((e) => e.value === i)?.label ?? (i ? String(i) : "—") : i !== void 0 && i !== "" ? String(i) : "—"
				})]
			}, e.key);
		}), o.map(([e, t]) => /* @__PURE__ */ h("div", {
			className: "tidy-table-row flexrow",
			style: {
				padding: "0.4rem 0.65rem",
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ m("span", {
				className: "font-label-medium color-text-lighter",
				children: e
			}), /* @__PURE__ */ m("span", {
				className: "font-data-medium color-text-default",
				children: typeof t == "boolean" ? t ? "Sim" : "Não" : String(t)
			})]
		}, e))]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyItemSheet.tsx
var cu = {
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
		icon: "fas fa-star",
		hasAdvancement: !0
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
function lu(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.item.id,
		e.item.subtype,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(uu, { ...e }) }, n);
}
function uu({ item: e, canEdit: t = !1, onChange: n, instancePanel: r, advancementPanel: i, initialTab: a = "description", onUseActivity: o, renderActivityControls: s, floating: c = !1, onClose: l, api: u = mi }) {
	let [f, p] = d(a === "advancement" && (cu[e.subtype].hasAdvancement || e.advancements?.length || i != null) ? "advancement" : "description"), [g, _] = d(u.config.defaultTheme), [v, y] = d(!1), b = t && n !== void 0 && v, { openMenu: x } = oa();
	fi({
		id: e.id,
		documentName: "Item",
		type: e.subtype
	});
	let C = cu[e.subtype], w = !!(C.hasAdvancement || e.advancements && e.advancements.length > 0 || i != null), T = {
		sheetKind: "item",
		item: e,
		canEdit: t,
		unlocked: b
	}, D = u.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, T)), O = u.getRegisteredItemTabs().filter((e) => S(e.id, e.enabled, T)), k = O.find((e) => e.id === f);
	return /* @__PURE__ */ h(Ha, {
		floating: c,
		itemLayout: !0,
		sheetClass: `item ${e.subtype}`,
		sheetId: e.id,
		title: e.name,
		subtitle: C.label,
		iconClass: C.icon,
		theme: g,
		onToggleTheme: () => {
			_((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		canEdit: t && n !== void 0,
		unlocked: b,
		onToggleUnlocked: () => {
			y((e) => !e);
		},
		headerControls: D,
		controlContext: T,
		onClose: l,
		children: [/* @__PURE__ */ h("aside", {
			className: "sidebar theme-dark",
			children: [
				/* @__PURE__ */ m(Ws, {
					image: e.image,
					name: e.name,
					icon: C.icon,
					rarity: e.rarity
				}),
				/* @__PURE__ */ h("ul", {
					className: "pills stacked",
					children: [e.equipped !== void 0 && /* @__PURE__ */ h("li", {
						className: "pill centered",
						children: [
							/* @__PURE__ */ m("i", { className: e.equipped ? "fas fa-hand-fist" : "far fa-hand" }),
							" ",
							e.equipped ? "Equipado" : "Desequipado"
						]
					}), e.attunement && e.attunement !== "none" && /* @__PURE__ */ h("li", {
						className: "pill centered",
						children: [
							/* @__PURE__ */ m("i", { className: "fas fa-sun" }),
							" ",
							e.attunement === "attuned" ? "Sintonizado" : "Requer Sintonia"
						]
					})]
				}),
				e.properties && e.properties.length > 0 && /* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h4", { children: "Propriedades" }), /* @__PURE__ */ m("ul", {
					className: "pills stacked",
					children: e.properties.map((e) => /* @__PURE__ */ m("li", {
						className: "pill centered",
						children: Di(e)
					}, e))
				})] })
			]
		}), /* @__PURE__ */ h("main", {
			className: "item-content",
			children: [
				/* @__PURE__ */ m("div", {
					className: "item-name-wrapper flexrow",
					children: b && n ? /* @__PURE__ */ m("input", {
						type: "text",
						className: "document-name",
						"aria-label": "Nome do item",
						value: e.name,
						onChange: (e) => n({ name: e.target.value })
					}) : /* @__PURE__ */ m("h1", {
						className: "document-name",
						title: e.name,
						children: e.name
					})
				}),
				/* @__PURE__ */ m("div", {
					className: "subtitle",
					children: e.subtitle || C.label
				}),
				/* @__PURE__ */ h("div", {
					className: "item-header-summary",
					children: [
						e.price && /* @__PURE__ */ h("div", {
							className: "item-price",
							title: "Valor",
							children: [
								/* @__PURE__ */ m("i", { className: "fas fa-coins color-text-gold" }),
								/* @__PURE__ */ m("span", {
									className: "font-data-medium",
									children: e.price.value
								}),
								/* @__PURE__ */ m("span", {
									className: "item-price-denomination font-label-medium color-text-lighter",
									children: e.price.denomination
								})
							]
						}),
						e.weight !== void 0 && /* @__PURE__ */ h("div", {
							className: "item-weight",
							title: "Peso",
							children: [
								/* @__PURE__ */ m("i", { className: "fas fa-weight-hanging color-text-gold" }),
								/* @__PURE__ */ m("span", {
									className: "font-data-medium",
									children: e.weight
								}),
								/* @__PURE__ */ m("span", {
									className: "font-label-medium color-text-lighter",
									children: "lb"
								})
							]
						}),
						e.quantity !== void 0 && /* @__PURE__ */ h("div", {
							className: "item-quantity",
							title: "Quantidade",
							children: [/* @__PURE__ */ m("i", { className: "fas fa-boxes-stacked color-text-gold" }), /* @__PURE__ */ m("span", {
								className: "font-data-medium",
								children: e.quantity
							})]
						})
					]
				}),
				/* @__PURE__ */ h("nav", {
					className: "tidy-tabs item-tabs",
					role: "tablist",
					"aria-label": "Seções do item",
					children: [
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "description",
							className: `tab-option item${f === "description" ? " active" : ""}`,
							onClick: () => {
								p("description");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-book-open" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "details",
							className: `tab-option item${f === "details" ? " active" : ""}`,
							onClick: () => {
								p("details");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-sliders" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "activities",
							className: `tab-option item${f === "activities" ? " active" : ""}`,
							onClick: () => {
								p("activities");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-dice-d20" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Atividades"
							})]
						}),
						w && /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "advancement",
							className: `tab-option item${f === "advancement" ? " active" : ""}`,
							onClick: () => {
								p("advancement");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-arrow-up-right-dots" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Progressão"
							})]
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "effects",
							className: `tab-option item${f === "effects" ? " active" : ""}`,
							onClick: () => {
								p("effects");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-bolt" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Efeitos"
							})]
						}),
						O.map((e) => /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === e.id,
							className: `tab-option item${f === e.id ? " active" : ""}`,
							onClick: () => {
								p(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				}),
				/* @__PURE__ */ m("hr", { className: "golden-fade" }),
				/* @__PURE__ */ h("div", {
					className: "tidy-tab-contents",
					children: [
						f === "description" && /* @__PURE__ */ m("div", {
							className: "tidy-tab description active",
							"data-tab": "description",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content item-descriptions",
								children: [
									r != null && /* @__PURE__ */ m("div", {
										className: "tidy5e-embedded-panel",
										children: r
									}),
									/* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição"
									}), b && n ? /* @__PURE__ */ m("textarea", {
										rows: 8,
										className: "item-description-editor",
										value: e.description ?? "",
										onChange: (e) => {
											n({ description: e.target.value });
										}
									}) : /* @__PURE__ */ m("div", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição cadastrada."
									})] }),
									(b || e.unidentifiedDescription && e.unidentifiedDescription.trim() !== "") && /* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição Não-Identificada"
									}), b && n ? /* @__PURE__ */ m("textarea", {
										rows: 3,
										className: "item-description-editor",
										value: e.unidentifiedDescription ?? "",
										onChange: (e) => {
											n({ unidentifiedDescription: e.target.value });
										}
									}) : /* @__PURE__ */ m("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.unidentifiedDescription
									})] }),
									(b || e.chatDescription && e.chatDescription.trim() !== "") && /* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição de Chat"
									}), b && n ? /* @__PURE__ */ m("textarea", {
										rows: 2,
										className: "item-description-editor",
										value: e.chatDescription ?? "",
										onChange: (e) => {
											n({ chatDescription: e.target.value });
										}
									}) : /* @__PURE__ */ m("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.chatDescription
									})] })
								]
							})
						}),
						f === "details" && /* @__PURE__ */ m("div", {
							className: "tidy-tab details active",
							"data-tab": "details",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ h("h3", { children: ["Detalhes — ", C.label] })
										})
									}), /* @__PURE__ */ m(su, {
										subtype: e.subtype,
										details: e.details ?? {},
										editable: b && t && n !== void 0,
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
						f === "activities" && /* @__PURE__ */ m(au, {
							itemId: e.id,
							entries: e.activities ?? [],
							unlocked: b,
							theme: g,
							onChange: n,
							onUseActivity: o,
							renderActivityControls: s
						}),
						f === "advancement" && w && /* @__PURE__ */ m("div", {
							className: "tidy-tab advancement active",
							"data-tab": "advancement",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [i != null && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: i
								}), /* @__PURE__ */ m(tu, {
									subtype: e.subtype,
									entries: e.advancements ?? [],
									unlocked: b,
									theme: g,
									onChange: n
								})]
							})
						}),
						f === "effects" && /* @__PURE__ */ m("div", {
							className: "tidy-tab effects active",
							"data-tab": "effects",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ h("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ m("h3", { children: "Efeitos" }), /* @__PURE__ */ m("span", {
												className: "table-header-count",
												children: e.effects?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: !e.effects || e.effects.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhum efeito ativo associado a este item."
											})
										}) : e.effects.map((r) => /* @__PURE__ */ h("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.5rem"
											},
											onContextMenu: (i) => {
												x(i, la({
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
												}), g);
											},
											children: [
												/* @__PURE__ */ m("i", { className: `fas fa-bolt ${r.disabled ? "color-text-lightest" : "color-text-gold"}` }),
												/* @__PURE__ */ h("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ m("strong", {
														className: "font-label-medium color-text-default",
														children: r.name
													}), r.summary && /* @__PURE__ */ m("span", {
														className: "font-default-small color-text-lighter",
														children: r.summary
													})]
												}),
												r.disabled && /* @__PURE__ */ m("span", {
													className: "pill pill-small",
													children: "Desativado"
												})
											]
										}, r.id))
									})]
								})
							})
						}),
						k && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": k.id,
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m(E, {
									id: k.id,
									render: k.render,
									context: T
								})
							})
						})
					]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/SecondaryActorPortrait.tsx
function du({ image: e, name: t, icon: n }) {
	return /* @__PURE__ */ m("div", {
		className: "actor-image round secondary-actor-image",
		children: e ? /* @__PURE__ */ m("img", {
			src: e,
			alt: t
		}) : /* @__PURE__ */ m("div", {
			className: "portrait-placeholder",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ m("i", {
				className: n,
				"aria-hidden": "true"
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyGroupSheet.tsx
function fu(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.group.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(pu, { ...e }) }, n);
}
function pu({ group: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onGroupRest: i, restDisabled: a = !1, supportsBastions: o = !0, memberPanel: s, inventoryPanel: c, floating: l = !1, onClose: f, api: g = mi }) {
	let [_, v] = d("members"), [y, b] = d(g.config.defaultTheme), [x, C] = d(null), [w, T] = d(!1), D = u(!1), O = _ === "bastions" && !o ? "members" : _, { openMenu: k } = oa();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "group"
	});
	let A = e.members.filter((e) => e.isCharacter !== !1).map((e) => e.id), j = {
		sheetKind: "group",
		group: e,
		isGm: t
	}, M = g.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, j)), N = g.getRegisteredGroupTabs().filter((e) => S(e.id, e.enabled, j)), P = N.find((e) => e.id === _), F = async (e) => {
		if (!(!t || A.length === 0 || a || D.current) && window.confirm(e === "short" ? "Iniciar descanso curto do grupo?" : "Iniciar descanso longo do grupo?")) {
			D.current = !0, T(!0), C(null);
			try {
				C(await (i ? i(e) : g.adapter.startGroupRest(A, e)));
			} catch (e) {
				C(e instanceof Error ? e.message : String(e));
			} finally {
				D.current = !1, T(!1);
			}
		}
	};
	return /* @__PURE__ */ h(Ha, {
		floating: l,
		sheetClass: "actor group",
		sheetId: e.id,
		title: e.name,
		subtitle: `${e.members.length} membro${e.members.length === 1 ? "" : "s"}`,
		iconClass: "fas fa-users",
		theme: y,
		onToggleTheme: () => {
			b((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: M,
		controlContext: j,
		errorBanner: x,
		onDismissError: () => {
			C(null);
		},
		onClose: f,
		children: [/* @__PURE__ */ h("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ h("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ h("div", {
					className: "actor-details-container flexcol flex1",
					children: [/* @__PURE__ */ h("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ m("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ m("span", { children: e.name })
						}), t && A.length > 0 && /* @__PURE__ */ h("div", {
							className: "sheet-header-actions flexrow",
							children: [/* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso curto para todo o grupo",
								"aria-label": "Descanso curto do grupo",
								disabled: a || w,
								onClick: () => {
									F("short");
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-utensils" })
							}), /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso longo para todo o grupo",
								"aria-label": "Descanso longo do grupo",
								disabled: a || w,
								onClick: () => {
									F("long");
								},
								children: /* @__PURE__ */ m("i", { className: "fas fa-campground" })
							})]
						})]
					}), /* @__PURE__ */ h("div", {
						className: "actor-subtitle flexrow",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ m("span", {
							className: "font-label-medium color-text-gold",
							children: "Grupo / Equipe"
						}), e.travelPace && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", { className: "divider-dot" }), /* @__PURE__ */ h("span", {
							className: "font-default-small color-text-lighter",
							children: ["Ritmo: ", e.travelPace]
						})] })]
					})]
				}), /* @__PURE__ */ m("div", {
					className: "actor-vitals-container secondary-actor-portrait",
					children: /* @__PURE__ */ m(du, {
						image: e.image,
						name: e.name,
						icon: "fas fa-users"
					})
				})]
			}), /* @__PURE__ */ m("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h("nav", {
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
					].filter((e) => e.id !== "bastions" || o).map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": O === e.id,
						className: `tab-option item${O === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
						},
						children: [/* @__PURE__ */ m("i", { className: e.icon }), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), N.map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": O === e.id,
						className: `tab-option item${O === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ m("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ m("div", {
				className: "main-content",
				children: /* @__PURE__ */ h("div", {
					className: "tidy-tab-contents",
					children: [
						O === "members" && /* @__PURE__ */ m("div", {
							className: "tidy-tab members active",
							"data-tab": "members",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ h("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ m("h3", { children: "Membros do Grupo" })
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell group-hp-column",
												"data-tidy-column-key": "hp",
												children: /* @__PURE__ */ m(Us, {
													theme: y,
													content: /* @__PURE__ */ m(Fs, { members: e.members.filter((e) => e.hpKnown !== !1).map((e) => ({
														id: e.id,
														name: e.name,
														value: e.hp.value,
														max: e.hp.max,
														temp: e.hp.temp
													})) }),
													children: /* @__PURE__ */ m("span", { children: "PV" })
												})
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell group-ac-column",
												"data-tidy-column-key": "ac",
												children: "CA"
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell group-passive-column",
												"data-tidy-column-key": "passives",
												children: "Passivas"
											})
										]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter",
												children: "Nenhum membro no grupo."
											})
										}) : e.members.map((e) => {
											let i = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0;
											return /* @__PURE__ */ h("div", {
												className: "tidy-table-row secondary-member-row",
												onContextMenu: (i) => {
													k(i, ga({
														canEdit: t,
														onOpenSheet: n ? () => n(e.id) : void 0,
														onRemoveMember: r ? () => r(e.id) : void 0
													}), y);
												},
												children: [
													/* @__PURE__ */ h("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ m(du, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ h("div", {
															className: "item-name flexcol flex1",
															children: [n ? /* @__PURE__ */ m("button", {
																type: "button",
																className: "unbutton cell-name font-label-medium color-text-default",
																style: { textAlign: "left" },
																onClick: () => {
																	n(e.id);
																},
																children: e.name
															}) : /* @__PURE__ */ m("span", {
																className: "cell-name font-label-medium color-text-default",
																children: e.name
															}), e.subtitle && /* @__PURE__ */ m("span", {
																className: "cell-context",
																children: e.subtitle
															})]
														})]
													}),
													/* @__PURE__ */ m("div", {
														className: "tidy-table-cell group-hp-column",
														"data-tidy-column-key": "hp",
														children: e.hpKnown === !1 ? /* @__PURE__ */ m("span", { children: "—" }) : /* @__PURE__ */ h("div", {
															className: "hit-points-container",
															role: "meter",
															"aria-label": "Pontos de vida",
															"aria-valuemin": 0,
															"aria-valuemax": e.hp.max,
															"aria-valuenow": e.hp.value,
															children: [/* @__PURE__ */ m("div", {
																className: `meter meter-small progress hit-points${i === 0 ? " empty" : ""}`,
																style: {
																	"--bar-percentage": `${i}%`,
																	...e.hp.temp && e.hp.max > 0 ? {
																		"--bar-adjusted": `${Math.min(100 - i, e.hp.temp / e.hp.max * 100)}%`,
																		"--bar-adjusted-background": "var(--t5e-color-hp-temp)",
																		"--bar-adjusted-content": "''"
																	} : {}
																}
															}), /* @__PURE__ */ h("div", {
																className: "flexrow hit-points font-data-small",
																children: [
																	/* @__PURE__ */ m("span", {
																		className: "value",
																		children: e.hp.value
																	}),
																	/* @__PURE__ */ m("span", {
																		className: "separator",
																		children: "/"
																	}),
																	/* @__PURE__ */ m("span", {
																		className: "max",
																		children: e.hp.max
																	}),
																	e.hp.temp ? /* @__PURE__ */ h("span", {
																		className: "color-text-gold",
																		children: ["+", e.hp.temp]
																	}) : null
																]
															})]
														})
													}),
													/* @__PURE__ */ m("span", {
														className: "tidy-table-cell group-ac-column font-data-medium",
														"data-tidy-column-key": "ac",
														children: e.ac ?? "—"
													}),
													/* @__PURE__ */ h("span", {
														className: "tidy-table-cell group-passive-column font-default-small color-text-lighter",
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
								}), s && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: s
								})]
							})
						}),
						O === "inventory" && /* @__PURE__ */ h("div", {
							className: "tidy-tab inventory active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ h("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ m("h3", { children: "Inventário Compartilhado" }), /* @__PURE__ */ m("span", {
												className: "table-header-count",
												children: e.inventory.length
											})]
										})
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: e.inventory.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter",
												children: "Nenhum item no estoque do grupo."
											})
										}) : e.inventory.map((e) => /* @__PURE__ */ h("div", {
											className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
											children: [/* @__PURE__ */ m("span", {
												className: "tidy-table-cell primary item-label font-label-medium",
												children: /* @__PURE__ */ m("span", {
													className: "cell-name",
													children: e.name
												})
											}), /* @__PURE__ */ h("span", {
												className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								}), c && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: c
								})]
							}), /* @__PURE__ */ h("div", {
								className: "sheet-footer flexrow inventory-footer footer-pinned",
								style: {
									padding: "0.4rem 1rem",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ m("span", {
										className: "font-label-medium color-text-gold",
										children: "Tesouro:"
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.pp, " PL"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.gp, " PO"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.ep, " PE"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.sp, " PP"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.cp, " PC"]
									})
								]
							})]
						}),
						O === "bastions" && /* @__PURE__ */ m("div", {
							className: "tidy-tab bastions active",
							"data-tab": "bastions",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: !e.bastions || e.bastions.length === 0 ? /* @__PURE__ */ m("p", {
									className: "color-text-lighter font-default-medium",
									children: "Nenhum bastião registrado para este grupo."
								}) : /* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ m("h3", { children: "Bastiões" })
										})
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: e.bastions.map((e) => /* @__PURE__ */ h("div", {
											className: "tidy-table-row flexcol",
											style: { padding: "0.45rem 0.65rem" },
											children: [/* @__PURE__ */ h("div", {
												className: "flexrow",
												style: { justifyContent: "space-between" },
												children: [n && e.ownerId ? /* @__PURE__ */ m("button", {
													type: "button",
													className: "unbutton font-label-medium",
													onClick: () => n(e.ownerId),
													children: e.name
												}) : /* @__PURE__ */ m("strong", {
													className: "font-label-medium",
													children: e.name
												}), e.ownerName && /* @__PURE__ */ m("span", {
													className: "font-default-small color-text-lighter",
													children: e.ownerName
												})]
											}), e.summary && /* @__PURE__ */ m("span", {
												className: "font-default-small color-text-lighter",
												children: e.summary
											})]
										}, e.id))
									})]
								})
							})
						}),
						O === "description" && /* @__PURE__ */ m("div", {
							className: "tidy-tab description active",
							"data-tab": "description",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do grupo."
								})
							})
						}),
						P && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": P.id,
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m(E, {
									id: P.id,
									render: P.render,
									context: j
								})
							})
						})
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyEncounterSheet.tsx
function mu(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function hu(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.encounter.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(gu, { ...e }) }, n);
}
function gu({ encounter: e, isGm: t = !1, onStartCombat: n, combatPanel: r, managementPanel: i, lootPanel: a, onOpenMember: o, onRollMemberInitiative: s, onRemoveMember: c, floating: l = !1, onClose: u, api: f = mi }) {
	let [p, g] = d("members"), [_, v] = d(f.config.defaultTheme), { openMenu: y } = oa();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "encounter"
	});
	let b = e.members.reduce((e, t) => e + t.quantity, 0), x = `${e.members.reduce((e, t) => e + (t.xpKnown === !1 ? 0 : t.xp * t.quantity), 0).toLocaleString("pt-BR")}${e.members.some((e) => e.xpKnown === !1) ? "+" : ""} XP`, C = p === "inventory" && e.supportsTreasure === !1 ? "members" : p, w = e.round === void 0 ? [...e.members].sort((e, t) => (t.initiative ?? -99) - (e.initiative ?? -99)) : e.members, T = {
		sheetKind: "encounter",
		encounter: e,
		isGm: t
	}, D = f.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, T)), O = f.getRegisteredEncounterTabs().filter((e) => S(e.id, e.enabled, T)), k = O.find((e) => e.id === p);
	return /* @__PURE__ */ h(Ha, {
		floating: l,
		sheetClass: "actor encounter",
		sheetId: e.id,
		title: e.name,
		subtitle: `${b} criatura${b === 1 ? "" : "s"} · ${x}`,
		iconClass: "fas fa-swords",
		theme: _,
		onToggleTheme: () => {
			v((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: D,
		controlContext: T,
		onClose: u,
		children: [/* @__PURE__ */ h("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ h("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [
					/* @__PURE__ */ h("div", {
						className: "actor-details-container flexcol flex1",
						children: [/* @__PURE__ */ h("div", {
							className: "actor-details-name-row",
							children: [/* @__PURE__ */ m("h1", {
								className: "actor-name flex1",
								children: /* @__PURE__ */ m("span", { children: e.name })
							}), t && n && !e.inCombat && !r && /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: n,
								children: [
									/* @__PURE__ */ m("i", { className: "fas fa-dice-d20" }),
									" ",
									e.inCombat ? "Em Combate" : "Iniciar Combate"
								]
							})]
						}), /* @__PURE__ */ m("div", {
							className: "actor-subtitle flexrow",
							style: { gap: "0.5rem" },
							children: /* @__PURE__ */ h("span", {
								className: "font-label-medium color-text-lighter",
								children: [
									b,
									" criaturas · ",
									x,
									e.round !== void 0 && ` · Rodada ${e.round}`
								]
							})
						})]
					}),
					e.difficulty && /* @__PURE__ */ m("div", {
						className: "difficulty-block theme-dark",
						children: /* @__PURE__ */ m("span", {
							className: "label difficulty font-label-medium color-text-default",
							children: e.difficulty
						})
					}),
					/* @__PURE__ */ m("div", {
						className: "actor-vitals-container secondary-actor-portrait",
						children: /* @__PURE__ */ m(du, {
							image: e.image,
							name: e.name,
							icon: "fas fa-skull"
						})
					})
				]
			}), /* @__PURE__ */ m("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções do encontro",
					children: [[
						{
							id: "members",
							label: `Criaturas (${b})`,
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
					].filter((t) => t.id !== "inventory" || e.supportsTreasure !== !1).map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": C === e.id,
						className: `tab-option item${C === e.id ? " active" : ""}`,
						onClick: () => {
							g(e.id);
						},
						children: [/* @__PURE__ */ m("i", { className: e.icon }), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), O.map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": C === e.id,
						className: `tab-option item${C === e.id ? " active" : ""}`,
						onClick: () => {
							g(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ m("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ m("div", {
				className: "main-content",
				children: /* @__PURE__ */ h("div", {
					className: "tidy-tab-contents",
					children: [
						C === "members" && /* @__PURE__ */ m("div", {
							className: "tidy-tab members active",
							"data-tab": "members",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [t && i != null && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: i
								}), /* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ h("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ m("h3", { children: "Criaturas" })
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell secondary-quantity-column",
												"data-tidy-column-key": "quantity",
												children: "Qtd"
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell encounter-cr-column",
												"data-tidy-column-key": "cr",
												children: "ND"
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell encounter-vitals-column",
												"data-tidy-column-key": "vitals",
												children: "CA / PV"
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell encounter-xp-column",
												"data-tidy-column-key": "xp",
												children: "XP"
											})
										]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter",
												children: "Nenhuma criatura neste encontro."
											})
										}) : e.members.map((e) => /* @__PURE__ */ h("div", {
											className: "tidy-table-row secondary-member-row",
											onContextMenu: (n) => {
												y(n, _a({
													canEdit: t,
													onOpenSheet: o ? () => o(e.id) : void 0,
													onRollInitiative: s ? () => s(e.id) : void 0,
													onRemoveMember: c ? () => c(e.id) : void 0
												}), _);
											},
											children: [
												/* @__PURE__ */ h("div", {
													className: "tidy-table-cell primary item-label secondary-member-name-cell",
													children: [/* @__PURE__ */ m(du, {
														image: e.image,
														name: e.name,
														icon: "fas fa-user"
													}), /* @__PURE__ */ m("div", {
														className: "item-name flexcol flex1",
														children: o ? /* @__PURE__ */ m("button", {
															type: "button",
															className: "unbutton cell-name font-label-medium color-text-default",
															onClick: () => {
																o(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ m("span", {
															className: "cell-name font-label-medium color-text-default",
															children: e.name
														})
													})]
												}),
												/* @__PURE__ */ h("span", {
													className: "tidy-table-cell secondary-quantity-column font-data-medium",
													"data-tidy-column-key": "quantity",
													children: ["×", e.quantity]
												}),
												/* @__PURE__ */ m("span", {
													className: "tidy-table-cell encounter-cr-column font-data-medium color-text-gold",
													"data-tidy-column-key": "cr",
													children: e.crKnown === !1 ? "—" : mu(e.cr)
												}),
												/* @__PURE__ */ h("span", {
													className: "tidy-table-cell encounter-vitals-column font-default-small color-text-lighter",
													"data-tidy-column-key": "vitals",
													children: [
														e.ac ?? "—",
														" / ",
														e.hp ? `${e.hp.value}/${e.hp.max}` : "—"
													]
												}),
												/* @__PURE__ */ m("span", {
													className: "tidy-table-cell encounter-xp-column font-data-small color-text-lighter",
													"data-tidy-column-key": "xp",
													children: e.xpKnown === !1 ? "—" : `${e.xp * e.quantity} XP`
												})
											]
										}, e.id))
									})]
								})]
							})
						}),
						C === "combat" && /* @__PURE__ */ m("div", {
							className: "tidy-tab combat active",
							"data-tab": "combat",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ h("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ m("h3", { children: "Ordem de Combate" })
										}), /* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell encounter-initiative-column",
											"data-tidy-column-key": "initiative",
											children: "Iniciativa"
										})]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: w.map((e) => /* @__PURE__ */ h("div", {
											className: `tidy-table-row secondary-member-row${e.current ? " current-turn" : ""}`,
											children: [/* @__PURE__ */ h("div", {
												className: "tidy-table-cell primary item-label secondary-member-name-cell",
												children: [/* @__PURE__ */ m(du, {
													image: e.image,
													name: e.name,
													icon: "fas fa-user"
												}), /* @__PURE__ */ h("div", {
													className: "item-name flexcol flex1",
													children: [/* @__PURE__ */ m("span", {
														className: "cell-name font-label-medium",
														children: e.name
													}), e.current && /* @__PURE__ */ m("span", {
														className: "cell-context color-text-gold",
														children: "Turno atual"
													})]
												})]
											}), /* @__PURE__ */ m("span", {
												className: "tidy-table-cell encounter-initiative-column font-data-medium color-text-gold",
												"data-tidy-column-key": "initiative",
												children: e.initiative ?? "—"
											})]
										}, e.id))
									})]
								}), r && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: r
								})]
							})
						}),
						C === "inventory" && /* @__PURE__ */ h("div", {
							className: "tidy-tab inventory active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [t && a != null && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: a
								}), /* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ h("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ m("h3", { children: "Saque & Tesouro" }), /* @__PURE__ */ m("span", {
												className: "table-header-count",
												children: e.inventory.length
											})]
										})
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: e.inventory.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter",
												children: "Nenhum item de saque cadastrado."
											})
										}) : e.inventory.map((e) => /* @__PURE__ */ h("div", {
											className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
											children: [/* @__PURE__ */ m("span", {
												className: "tidy-table-cell primary item-label font-label-medium",
												children: /* @__PURE__ */ m("span", {
													className: "cell-name",
													children: e.name
												})
											}), /* @__PURE__ */ h("span", {
												className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})]
							}), /* @__PURE__ */ h("div", {
								className: "sheet-footer flexrow inventory-footer footer-pinned",
								style: {
									padding: "0.4rem 1rem",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ m("span", {
										className: "font-label-medium color-text-gold",
										children: "Moedas:"
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.pp, " PL"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.gp, " PO"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.ep, " PE"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.sp, " PP"]
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-small",
										children: [e.currency.cp, " PC"]
									})
								]
							})]
						}),
						C === "description" && /* @__PURE__ */ m("div", {
							className: "tidy-tab description active",
							"data-tab": "description",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do encontro."
								})
							})
						}),
						k && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": k.id,
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m(E, {
									id: k.id,
									render: k.render,
									context: T
								})
							})
						})
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyVehicleSheet.tsx
function _u(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.vehicle.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(vu, { ...e }) }, n);
}
function vu({ vehicle: e, isGm: t = !1, onSwitchMemberRole: n, onRemoveMember: r, hiredCrew: i = 0, supportsEffects: a = !0, statusPanel: o, crewPanel: s, cargoPanel: c, floating: l = !1, onClose: f, api: g = mi }) {
	let [_, v] = d("statblock"), y = u(null), b = zi(y, hi.length, e.abilities !== void 0), x = _ === "effects" && !a ? "statblock" : _, [C, w] = d(g.config.defaultTheme), { openMenu: T } = oa();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "vehicle"
	});
	let D = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0, O = (e.crewAndPassengers ?? []).filter((e) => e.role === "crew"), k = (e.crewAndPassengers ?? []).filter((e) => e.role === "passenger"), A = {
		sheetKind: "vehicle",
		vehicle: e,
		isGm: t
	}, j = g.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, A)), M = g.getRegisteredVehicleTabs().filter((e) => S(e.id, e.enabled, A)), N = M.find((e) => e.id === _);
	return /* @__PURE__ */ h(Ha, {
		floating: l,
		sheetClass: "actor vehicle",
		sheetId: e.id,
		title: e.name,
		subtitle: e.vehicleType ?? "Veículo",
		iconClass: "fas fa-ship",
		theme: C,
		onToggleTheme: () => {
			w((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: j,
		controlContext: A,
		onClose: f,
		children: [/* @__PURE__ */ h("header", {
			ref: y,
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ h("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "1rem"
				},
				children: [/* @__PURE__ */ h("div", {
					className: "actor-details-container flexcol flex1",
					children: [
						/* @__PURE__ */ m("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: /* @__PURE__ */ m("span", { children: e.name })
						}),
						/* @__PURE__ */ h("div", {
							className: "actor-subtitle flexrow",
							style: {
								gap: "0.5rem",
								flexWrap: "wrap"
							},
							children: [
								e.size && /* @__PURE__ */ m("span", {
									className: "font-label-medium color-text-gold",
									children: Ni(e.size)
								}),
								e.vehicleType && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", { className: "divider-dot" }), /* @__PURE__ */ m("span", {
									className: "font-label-medium color-text-lighter",
									children: e.vehicleType
								})] }),
								e.speed && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", { className: "divider-dot" }), /* @__PURE__ */ m("span", {
									className: "font-default-medium",
									children: e.speed
								})] }),
								e.damageThreshold !== void 0 && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", { className: "divider-dot" }), /* @__PURE__ */ h("span", {
									className: "font-label-medium color-text-gold",
									children: ["Limiar de Dano ", e.damageThreshold]
								})] }),
								e.mishapThreshold !== void 0 && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("div", { className: "divider-dot" }), /* @__PURE__ */ h("span", {
									className: "font-label-medium color-text-lighter",
									children: ["Avaria ", e.mishapThreshold]
								})] })
							]
						}),
						!e.abilities && /* @__PURE__ */ h("span", {
							className: "font-label-medium",
							children: ["CA ", e.ac]
						}),
						e.abilities && /* @__PURE__ */ m("div", {
							className: `abilities-container ${b}`,
							children: /* @__PURE__ */ h("div", {
								className: "abilities-container-inner",
								children: [/* @__PURE__ */ m("div", {
									className: "ac-container flexcol",
									children: /* @__PURE__ */ h("div", {
										className: "shield",
										children: [/* @__PURE__ */ m("span", {
											className: "ac-value color-text-default",
											children: e.ac
										}), /* @__PURE__ */ m("span", {
											className: "ac-label font-label-medium color-text-gold",
											children: "CA"
										})]
									})
								}), hi.map((t) => {
									let n = e.abilities?.[t] ?? 10, r = Ta(Math.floor((n - 10) / 2));
									return /* @__PURE__ */ h("div", {
										className: `ability ${t}`,
										children: [/* @__PURE__ */ h("div", {
											className: "ability-bonus-container",
											children: [/* @__PURE__ */ m("span", {
												className: "ability-abbr color-text-gold",
												children: yi[t].short
											}), /* @__PURE__ */ h("span", {
												className: "ability-label-container",
												children: [/* @__PURE__ */ m("span", {
													className: "modifier font-label-xlarge color-text-lightest",
													children: r.sign
												}), /* @__PURE__ */ m("span", {
													className: "value bonus font-data-xlarge color-text-default",
													children: r.value
												})]
											})]
										}), /* @__PURE__ */ m("div", {
											className: "ability-score-container",
											children: /* @__PURE__ */ m("span", {
												className: "ability-score font-title-small color-text-default",
												children: n
											})
										})]
									}, t);
								})]
							})
						})
					]
				}), /* @__PURE__ */ h("div", {
					className: "actor-vitals-container",
					children: [/* @__PURE__ */ m("div", {
						className: "actor-image round",
						children: e.image ? /* @__PURE__ */ m("img", {
							src: e.image,
							alt: e.name
						}) : /* @__PURE__ */ m("div", {
							className: "portrait-placeholder",
							children: /* @__PURE__ */ m("i", { className: "fas fa-ship" })
						})
					}), /* @__PURE__ */ m("div", {
						className: "actor-vitals npc-vitals theme-dark view-only",
						children: /* @__PURE__ */ h("div", {
							className: "hp-row flexrow",
							children: [/* @__PURE__ */ m("div", {
								className: `meter progress hit-points${D === 0 ? " empty" : ""}`,
								style: { "--bar-percentage": `${D}%` },
								children: /* @__PURE__ */ h("span", {
									className: "label",
									children: [
										/* @__PURE__ */ m("span", {
											className: "value",
											children: e.hp.value
										}),
										/* @__PURE__ */ m("span", {
											className: "separator",
											children: "/"
										}),
										/* @__PURE__ */ m("span", {
											className: "max",
											children: e.hp.max
										})
									]
								})
							}), e.hp.temp ? /* @__PURE__ */ h("span", {
								className: "temp-hp label",
								children: ["+", e.hp.temp]
							}) : null]
						})
					})]
				})]
			}), /* @__PURE__ */ m("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções do veículo",
					children: [[
						{
							id: "statblock",
							label: "Veículo",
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
					].filter((e) => e.id !== "effects" || a).map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": x === e.id,
						className: `tab-option item${x === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
						},
						children: [/* @__PURE__ */ m("i", { className: e.icon }), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), M.map((e) => /* @__PURE__ */ h("button", {
						type: "button",
						role: "tab",
						"aria-selected": x === e.id,
						className: `tab-option item${x === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ m("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ m("div", {
				className: "main-content",
				children: /* @__PURE__ */ h("div", {
					className: "tidy-tab-contents",
					children: [
						x === "statblock" && /* @__PURE__ */ h("div", {
							className: "tidy-tab statblock active vehicle-statblock-layout",
							"data-tab": "statblock",
							children: [/* @__PURE__ */ m("aside", {
								className: "sidebar flexcol expanded",
								children: /* @__PURE__ */ m("div", {
									className: "vehicle-sidebar flexcol",
									children: /* @__PURE__ */ h("div", {
										className: "traits list",
										children: [
											e.speed && /* @__PURE__ */ h("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "Deslocamento"
												}), /* @__PURE__ */ m("span", {
													className: "trait-values",
													children: e.speed
												})]
											}),
											/* @__PURE__ */ h("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "CA"
												}), /* @__PURE__ */ m("span", {
													className: "trait-values",
													children: e.ac
												})]
											}),
											e.damageThreshold !== void 0 && /* @__PURE__ */ h("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "Limiar de dano"
												}), /* @__PURE__ */ m("span", {
													className: "trait-values",
													children: e.damageThreshold
												})]
											}),
											e.mishapThreshold !== void 0 && /* @__PURE__ */ h("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "Avaria"
												}), /* @__PURE__ */ m("span", {
													className: "trait-values",
													children: e.mishapThreshold
												})]
											}),
											e.crewCapacity !== void 0 && /* @__PURE__ */ h("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "Tripulação"
												}), /* @__PURE__ */ h("span", {
													className: "trait-values",
													children: [
														O.length + i,
														"/",
														e.crewCapacity
													]
												})]
											}),
											e.passengerCapacity !== void 0 && /* @__PURE__ */ h("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "Passageiros"
												}), /* @__PURE__ */ h("span", {
													className: "trait-values",
													children: [
														k.length,
														"/",
														e.passengerCapacity
													]
												})]
											}),
											e.cargoCapacity && /* @__PURE__ */ h("div", {
												className: "list-entry",
												children: [/* @__PURE__ */ m("h4", {
													className: "list-label",
													children: "Carga"
												}), /* @__PURE__ */ h("span", {
													className: "trait-values",
													children: [
														e.cargoCapacity.value,
														"/",
														e.cargoCapacity.max,
														" ",
														e.cargoCapacity.units ?? "ton"
													]
												})]
											})
										]
									})
								})
							}), /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ h("div", {
									className: "tidy-table-container",
									children: [
										o && /* @__PURE__ */ m("div", {
											className: "tidy5e-embedded-panel",
											children: o
										}),
										e.traits && e.traits.length > 0 && /* @__PURE__ */ h("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ m("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: /* @__PURE__ */ m("h3", { children: "Traços do Veículo" })
												})
											}), /* @__PURE__ */ m("div", {
												className: "item-table-body",
												children: e.traits.map((e) => /* @__PURE__ */ h("div", {
													className: "tidy-table-row flexcol",
													style: { padding: "0.45rem 0.65rem" },
													children: [/* @__PURE__ */ m("strong", {
														className: "font-label-medium",
														children: e.name
													}), e.description && /* @__PURE__ */ m("p", {
														className: "font-default-small color-text-lighter",
														style: { margin: "0.2rem 0 0" },
														children: e.description
													})]
												}, e.id))
											})]
										}),
										(!o || (e.actions?.length ?? 0) > 0) && /* @__PURE__ */ h("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ m("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ m("h3", { children: "Estações & Ações" }), /* @__PURE__ */ m("span", {
														className: "table-header-count",
														children: e.actions?.length ?? 0
													})]
												})
											}), /* @__PURE__ */ m("div", {
												className: "item-table-body",
												children: !e.actions || e.actions.length === 0 ? /* @__PURE__ */ m("div", {
													className: "empty-state-container",
													style: { padding: "1rem" },
													children: /* @__PURE__ */ m("span", {
														className: "color-text-lighter",
														children: "Nenhuma estação ou ação configurada."
													})
												}) : e.actions.map((e) => /* @__PURE__ */ h("div", {
													className: "tidy-table-row flexcol",
													style: { padding: "0.45rem 0.65rem" },
													children: [/* @__PURE__ */ h("div", {
														className: "flexrow",
														style: { gap: "0.5rem" },
														children: [
															/* @__PURE__ */ m("strong", {
																className: "font-label-medium flex1",
																children: e.name
															}),
															e.crewRequired !== void 0 && /* @__PURE__ */ h("span", {
																className: "pill pill-small",
																children: ["Tripulação: ", e.crewRequired]
															}),
															e.activation && /* @__PURE__ */ m("span", {
																className: "pill pill-small",
																children: e.activation
															})
														]
													}), e.description && /* @__PURE__ */ m("p", {
														className: "font-default-small color-text-lighter",
														style: { margin: "0.2rem 0 0" },
														children: e.description
													})]
												}, e.id))
											})]
										})
									]
								})
							})]
						}),
						x === "crew" && /* @__PURE__ */ m("div", {
							className: "tidy-tab crew-and-passengers active",
							"data-tab": "crew",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ h("div", {
									className: "tidy-table-container",
									children: [
										/* @__PURE__ */ h("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ m("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ m(Us, {
														theme: C,
														content: /* @__PURE__ */ m(Bs, {
															title: "Tripulação",
															occupants: O.map((e) => ({
																id: e.id,
																name: e.name,
																role: e.station
															})),
															capacity: e.crewCapacity
														}),
														children: /* @__PURE__ */ m("h3", { children: "Tripulação" })
													}), /* @__PURE__ */ h("span", {
														className: "table-header-count",
														children: [O.length + i, e.crewCapacity === void 0 ? "" : `/${e.crewCapacity} mínimo`]
													})]
												})
											}), /* @__PURE__ */ h("div", {
												className: "item-table-body",
												children: [i > 0 && /* @__PURE__ */ h("p", {
													className: "font-default-small",
													children: [i, " tripulante(s) contratado(s)"]
												}), O.length === 0 && i === 0 ? /* @__PURE__ */ m("div", {
													className: "empty-state-container",
													style: { padding: "0.75rem" },
													children: /* @__PURE__ */ m("span", {
														className: "color-text-lighter",
														children: "Nenhum tripulante designado."
													})
												}) : O.map((e) => /* @__PURE__ */ h("div", {
													className: "tidy-table-row flexrow",
													style: { padding: "0.4rem 0.65rem" },
													onContextMenu: (i) => {
														T(i, va({
															canEdit: t,
															role: "crew",
															onSwitchRole: n ? () => n(e.id) : void 0,
															onRemove: r ? () => r(e.id) : void 0
														}), C);
													},
													children: [/* @__PURE__ */ h("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ m(du, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ m("span", {
															className: "cell-name font-label-medium",
															children: e.name
														})]
													}), e.station && /* @__PURE__ */ m("span", {
														className: "pill pill-small",
														children: e.station
													})]
												}, e.id))]
											})]
										}),
										/* @__PURE__ */ h("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ m("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ m("h3", { children: "Passageiros" }), /* @__PURE__ */ h("span", {
														className: "table-header-count",
														children: [k.length, e.passengerCapacity === void 0 ? "" : `/${e.passengerCapacity}`]
													})]
												})
											}), /* @__PURE__ */ m("div", {
												className: "item-table-body",
												children: k.length === 0 ? /* @__PURE__ */ m("div", {
													className: "empty-state-container",
													style: { padding: "0.75rem" },
													children: /* @__PURE__ */ m("span", {
														className: "color-text-lighter",
														children: "Nenhum passageiro a bordo."
													})
												}) : k.map((e) => /* @__PURE__ */ m("div", {
													className: "tidy-table-row flexrow",
													style: { padding: "0.4rem 0.65rem" },
													children: /* @__PURE__ */ h("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ m(du, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ m("span", {
															className: "cell-name font-label-medium",
															children: e.name
														})]
													})
												}, e.id))
											})]
										}),
										s && /* @__PURE__ */ m("div", {
											className: "tidy5e-embedded-panel",
											children: s
										})
									]
								})
							})
						}),
						x === "cargo" && /* @__PURE__ */ m("div", {
							className: "tidy-tab cargo active",
							"data-tab": "cargo",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ h("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ h("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ m("h3", { children: "Carga" }), /* @__PURE__ */ m("span", {
												className: "table-header-count",
												children: e.cargo?.length ?? 0
											})]
										}), e.cargoCapacity && /* @__PURE__ */ h("div", {
											className: "tidy-table-header-cell",
											children: [
												e.cargoCapacity.value,
												"/",
												e.cargoCapacity.max,
												" ",
												e.cargoCapacity.units ?? "ton"
											]
										})]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: !e.cargo || e.cargo.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter",
												children: "Porão vazio."
											})
										}) : e.cargo.map((e) => /* @__PURE__ */ h("div", {
											className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
											children: [/* @__PURE__ */ m("span", {
												className: "tidy-table-cell primary item-label font-label-medium",
												children: /* @__PURE__ */ m("span", {
													className: "cell-name",
													children: e.name
												})
											}), /* @__PURE__ */ h("span", {
												className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								}), c && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: c
								})]
							})
						}),
						x === "effects" && /* @__PURE__ */ m("div", {
							className: "tidy-tab effects active",
							"data-tab": "effects",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: !e.conditions || e.conditions.length === 0 ? /* @__PURE__ */ m("p", {
									className: "color-text-lighter font-default-medium",
									children: "Nenhuma condição ativa neste veículo."
								}) : /* @__PURE__ */ m("ul", {
									className: "pills",
									children: e.conditions.map((e) => /* @__PURE__ */ m("li", {
										className: "pill pill-medium",
										children: ji(e)
									}, e))
								})
							})
						}),
						x === "description" && /* @__PURE__ */ m("div", {
							className: "tidy-tab description active",
							"data-tab": "description",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do veículo."
								})
							})
						}),
						N && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": N.id,
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m(E, {
									id: N.id,
									render: N.render,
									context: A
								})
							})
						})
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyFactionSheet.tsx
function yu(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.faction.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(bu, { ...e }) }, n);
}
function bu({ faction: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, managementPanel: i, relationshipsPanel: a, floating: o = !1, onClose: s, api: c = mi }) {
	let [l, u] = d("members"), f = l === "relationships" && a == null ? "members" : l, [p, g] = d(c.config.defaultTheme), { openMenu: _ } = oa();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "faction"
	});
	let v = {
		sheetKind: "faction",
		faction: e,
		isGm: t
	}, y = c.getRegisteredHeaderControls().filter((e) => S(e.id, e.visible, v)), b = c.getRegisteredFactionTabs().filter((e) => S(e.id, e.enabled, v)), x = b.find((e) => e.id === l);
	return /* @__PURE__ */ h(Ha, {
		floating: o,
		sheetClass: "actor group faction",
		sheetId: e.id,
		title: e.name,
		subtitle: "Facção",
		iconClass: "fas fa-flag",
		theme: p,
		onToggleTheme: () => {
			g((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		onClose: s,
		children: [/* @__PURE__ */ h("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ h("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ h("div", {
					className: "actor-details-container flexcol flex1",
					children: [/* @__PURE__ */ m("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ m("span", { children: e.name })
					}), e.motto && /* @__PURE__ */ h("span", {
						className: "font-default-small color-text-gold",
						style: { fontStyle: "italic" },
						children: [
							"“",
							e.motto,
							"”"
						]
					})]
				}), /* @__PURE__ */ m("div", {
					className: "actor-vitals-container secondary-actor-portrait",
					children: /* @__PURE__ */ m(du, {
						image: e.image,
						name: e.name,
						icon: "fas fa-flag"
					})
				})]
			}), /* @__PURE__ */ m("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções da facção",
					children: [
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "members",
							className: `tab-option item${f === "members" ? " active" : ""}`,
							onClick: () => {
								u("members");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-users" }), /* @__PURE__ */ h("span", {
								className: "tab-title",
								children: [
									"Membros (",
									e.members.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "description",
							className: `tab-option item${f === "description" ? " active" : ""}`,
							onClick: () => {
								u("description");
							},
							children: [/* @__PURE__ */ m("i", { className: "fas fa-book-open" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						a != null && /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "relationships",
							className: `tab-option item${f === "relationships" ? " active" : ""}`,
							onClick: () => u("relationships"),
							children: [/* @__PURE__ */ m("i", { className: "fas fa-handshake" }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: "Relações"
							})]
						}),
						b.map((e) => /* @__PURE__ */ h("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === e.id,
							className: `tab-option item${l === e.id ? " active" : ""}`,
							onClick: () => {
								u(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ m("i", { className: e.iconClass }), /* @__PURE__ */ m("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ m("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ m("div", {
				className: "main-content",
				children: /* @__PURE__ */ h("div", {
					className: "tidy-tab-contents",
					children: [
						f === "members" && /* @__PURE__ */ m("div", {
							className: "tidy-tab members active",
							"data-tab": "members",
							children: /* @__PURE__ */ h("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ h("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ h("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ m("h3", { children: "Membros" })
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell faction-rank-column",
												"data-tidy-column-key": "rank",
												children: "Patente"
											}),
											/* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell faction-renown-column",
												"data-tidy-column-key": "renown",
												children: "Renome"
											})
										]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ m("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ m("span", {
												className: "color-text-lighter",
												children: "Nenhum membro listado."
											})
										}) : e.members.map((e) => /* @__PURE__ */ h("div", {
											className: "tidy-table-row secondary-member-row",
											onContextMenu: (i) => {
												_(i, ga({
													canEdit: t,
													onOpenSheet: n ? () => n(e.id) : void 0,
													onRemoveMember: r ? () => r(e.id) : void 0
												}), p);
											},
											children: [
												/* @__PURE__ */ h("div", {
													className: "tidy-table-cell primary item-label secondary-member-name-cell",
													children: [/* @__PURE__ */ m(du, {
														image: e.image,
														name: e.name,
														icon: "fas fa-user"
													}), /* @__PURE__ */ m("div", {
														className: "item-name flexcol flex1",
														children: n ? /* @__PURE__ */ m("button", {
															type: "button",
															className: "unbutton cell-name font-label-medium color-text-default",
															onClick: () => {
																n(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ m("span", {
															className: "cell-name font-label-medium color-text-default",
															children: e.name
														})
													})]
												}),
												/* @__PURE__ */ m("span", {
													className: "tidy-table-cell faction-rank-column font-default-small color-text-lighter",
													"data-tidy-column-key": "rank",
													children: e.rank ?? "—"
												}),
												/* @__PURE__ */ m("span", {
													className: "tidy-table-cell faction-renown-column font-data-medium color-text-gold",
													"data-tidy-column-key": "renown",
													children: e.renown ?? "—"
												})
											]
										}, e.id))
									})]
								}), t && i != null && /* @__PURE__ */ m("div", {
									className: "tidy5e-embedded-panel",
									children: i
								})]
							})
						}),
						f === "description" && /* @__PURE__ */ m("div", {
							className: "tidy-tab description active",
							"data-tab": "description",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição da facção."
								})
							})
						}),
						f === "relationships" && a != null && /* @__PURE__ */ m("div", {
							className: "tidy-tab relationships active",
							"data-tab": "relationships",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: a
							})
						}),
						x && /* @__PURE__ */ m("div", {
							className: "tidy-tab active",
							"data-tab": x.id,
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m(E, {
									id: x.id,
									render: x.render,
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
//#endregion
//#region src/projeto-rpg/sheets/TidyActorLimitedSheet.tsx
function xu(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.actor.id
	]);
	return /* @__PURE__ */ m(Su, { ...e }, n);
}
function Su({ actor: e, floating: t = !1, onClose: n, api: r = mi }) {
	let [i, a] = d(r.config.defaultTheme);
	return /* @__PURE__ */ m(Ha, {
		floating: t,
		sheetClass: "actor limited",
		sheetId: e.id,
		title: e.name,
		subtitle: e.subtitle ?? "Visualização Limitada",
		iconClass: "fas fa-user",
		theme: i,
		onToggleTheme: () => {
			a((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: n,
		children: /* @__PURE__ */ m("div", {
			className: "sheet-body",
			style: {
				padding: "1rem",
				overflowY: "auto"
			},
			children: /* @__PURE__ */ h("div", {
				className: "flexrow",
				style: {
					gap: "1.25rem",
					alignItems: "flex-start"
				},
				children: [/* @__PURE__ */ m("div", {
					className: "actor-image round",
					style: {
						width: "9rem",
						height: "9rem",
						flexShrink: 0,
						overflow: "hidden",
						borderRadius: "8px"
					},
					children: e.image ? /* @__PURE__ */ m("img", {
						src: e.image,
						alt: e.name,
						style: {
							width: "100%",
							height: "100%",
							objectFit: "cover"
						}
					}) : /* @__PURE__ */ m("div", {
						className: "portrait-placeholder",
						children: /* @__PURE__ */ m("i", { className: "fas fa-user" })
					})
				}), /* @__PURE__ */ h("div", {
					className: "flexcol flex1",
					style: { gap: "0.75rem" },
					children: [
						/* @__PURE__ */ h("div", { children: [/* @__PURE__ */ m("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: e.name
						}), e.subtitle && /* @__PURE__ */ m("p", {
							className: "font-label-medium color-text-gold",
							style: { margin: "0.25rem 0 0" },
							children: e.subtitle
						})] }),
						e.appearance && /* @__PURE__ */ h("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ m("h4", {
								className: "font-title-small color-text-gold",
								children: "Aparência"
							}), /* @__PURE__ */ m("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.appearance
							})]
						}),
						e.sharedJournal === void 0 && /* @__PURE__ */ h("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ m("h4", {
								className: "font-title-small color-text-gold",
								children: "Biografia"
							}), /* @__PURE__ */ m("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.biography && e.biography.trim() !== "" ? e.biography : "Nenhuma informação pública disponível."
							})]
						}),
						e.sharedJournal !== void 0 && /* @__PURE__ */ h("section", {
							className: "tidy5e-embedded-panel",
							children: [
								/* @__PURE__ */ m("h4", {
									className: "font-title-small color-text-gold",
									children: "Diário compartilhado"
								}),
								e.sharedJournal.filter((e) => e.visibility === "shared").map((e) => /* @__PURE__ */ h("article", { children: [/* @__PURE__ */ m("h5", { children: e.title }), /* @__PURE__ */ m("p", {
									className: "font-default-longform",
									style: {
										whiteSpace: "pre-wrap",
										overflowWrap: "anywhere"
									},
									children: e.content || "—"
								})] }, e.id)),
								!e.sharedJournal.some((e) => e.visibility === "shared") && /* @__PURE__ */ m("p", { children: "Nenhuma anotação compartilhada." })
							]
						})
					]
				})]
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/theme/import-service.ts
function Cu() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 16) : Math.random().toString(36).slice(2, 18);
}
var wu = class e {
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
		if (!$r(e)) return;
		let n = {
			documentNames: void 0,
			filter: void 0,
			filterMode: "basic",
			id: Cu(),
			name: t,
			isWorldDefault: !1,
			settings: {},
			sort: 0,
			types: void 0
		};
		if (e.version === 1 && $r(e.variables)) return {
			...n,
			settings: ri({ accentColor: e.variables["--t5e-primary-accent-color"] })
		};
		if (e.version === 2) return {
			...n,
			settings: ri(e)
		};
		if (e.version === 3) return ii(e, n);
	}
	static serializeTheme(t) {
		let n = "settings" in t ? t : {
			filterMode: "basic",
			id: Cu(),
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
		Tu(`${n}${O.THEME_EXTENSION_WITH_DOT}`, r);
	}
	static downloadBundle(t, n = "themes") {
		let r = e.serializeBundle(t);
		Tu(`${n}${O.THEME_BUNDLE_EXTENSION_WITH_DOT}`, r);
	}
};
function Tu(e, t) {
	if (typeof document > "u") return;
	let n = new Blob([t], { type: "application/json;charset=utf-8" }), r = URL.createObjectURL(n), i = document.createElement("a");
	i.href = r, i.download = e, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(r);
}
//#endregion
//#region src/projeto-rpg/applications/SettingsDialogs.tsx
function Eu(e) {
	let { scope: t } = B(), n = {
		...e.doc,
		scope: e.doc.scope ?? t
	};
	return /* @__PURE__ */ m(Du, {
		...e,
		doc: n
	}, JSON.stringify([
		n.scope?.campaignId,
		n.scope?.playerId,
		n.id
	]));
}
function Du({ doc: e, sheetTitle: t, onClose: n }) {
	let r = $.getSheetThemeSettings({ doc: e }), [i, a] = d(r), o = Kr(i.accentColor), s = (e, t) => {
		a((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ m(Ua, {
		dialogClass: "tidy-sheet-settings",
		title: "Configurações da Ficha",
		subtitle: t,
		iconClass: "fas fa-palette",
		confirmLabel: "Salvar Tema",
		onConfirm: () => {
			$.saveSheetThemeSettings(e, i), n();
		},
		onClose: n,
		children: /* @__PURE__ */ h("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ h("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [/* @__PURE__ */ m("h4", {
						className: "font-title-small color-text-gold",
						children: "Cor de Destaque (Theme 3.0)"
					}), /* @__PURE__ */ h("div", {
						className: "flexrow",
						style: { gap: "0.6rem" },
						children: [
							/* @__PURE__ */ m("input", {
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
							/* @__PURE__ */ m("input", {
								type: "text",
								className: "flex1",
								value: i.accentColor,
								onChange: (e) => {
									s("accentColor", e.target.value);
								}
							}),
							/* @__PURE__ */ h("span", {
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
				/* @__PURE__ */ h("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ m("h4", {
							className: "font-title-small color-text-gold",
							children: "Cabeçalho & Retrato"
						}),
						/* @__PURE__ */ m(Vo, {
							checked: i.useHeaderBackground,
							label: "Usar imagem de fundo no cabeçalho",
							onChange: (e) => {
								s("useHeaderBackground", e);
							}
						}),
						/* @__PURE__ */ h("label", {
							className: "flexcol",
							style: { gap: "0.25rem" },
							children: [/* @__PURE__ */ m("span", {
								className: "font-label-small color-text-lighter",
								children: "URL da imagem de cabeçalho"
							}), /* @__PURE__ */ m("input", {
								type: "text",
								placeholder: "vtt-asset://... ou caminho relativo",
								value: i.actorHeaderBackground,
								onChange: (e) => {
									s("actorHeaderBackground", e.target.value);
								}
							})]
						}),
						/* @__PURE__ */ h("label", {
							className: "flexrow",
							style: {
								justifyContent: "space-between",
								gap: "0.5rem"
							},
							children: [/* @__PURE__ */ m("span", {
								className: "font-label-medium",
								children: "Formato do Retrato"
							}), /* @__PURE__ */ m("select", {
								value: i.portraitShape ?? "round",
								onChange: (e) => {
									s("portraitShape", e.target.value);
								},
								children: ui.getActorPortraitShapes().map((e) => /* @__PURE__ */ m("option", {
									value: e,
									children: e
								}, e))
							})]
						})
					]
				}),
				/* @__PURE__ */ m("div", { children: /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						$.clearSheetThemeSettings(e), a($.getWorldTheme(e));
					},
					children: [/* @__PURE__ */ m("i", { className: "fas fa-rotate-left" }), " Restaurar Padrão da Mesa"]
				}) })
			]
		})
	});
}
function Ou(e) {
	return e.persistenceScope ? /* @__PURE__ */ m(ge, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ m(ku, { ...e })
	}) : /* @__PURE__ */ m(ku, { ...e });
}
function ku({ onClose: e, preferenceSync: t }) {
	let { scope: n } = B();
	return /* @__PURE__ */ m(aa, { children: /* @__PURE__ */ m(Au, {
		onClose: e,
		preferenceSync: t
	}) }, JSON.stringify([n?.campaignId, n?.playerId]));
}
function Au({ onClose: e, preferenceSync: t }) {
	let n = B(), { scope: r } = n, i = V(), [a, o] = d("general"), [s, c] = d(() => Object.values($.getWorldThemes(r)).sort((e, t) => e.sort - t.sort)), [l, u] = d(""), [f, p] = d("#741b2b"), { openMenu: g } = oa(), _ = () => {
		c(Object.values($.getWorldThemes(r)).sort((e, t) => e.sort - t.sort));
	};
	return /* @__PURE__ */ m(Ua, {
		dialogClass: "tidy-sheet-settings",
		title: "Configurações Globais Tidy 5e",
		subtitle: "Mesa & Preferências",
		iconClass: "fas fa-gears",
		onClose: e,
		children: /* @__PURE__ */ h("div", {
			className: "tidy-sheet-settings settings-layout",
			children: [/* @__PURE__ */ m("nav", {
				className: "settings-nav",
				"aria-label": "Configurações",
				children: /* @__PURE__ */ h("div", {
					className: "nav-tab-list",
					children: [/* @__PURE__ */ h("button", {
						type: "button",
						className: `button nav-tab icon-start${a === "general" ? " active" : ""}`,
						"aria-pressed": a === "general",
						onClick: () => {
							o("general");
						},
						children: [/* @__PURE__ */ m("i", { className: "fas fa-sliders nav-tab-icon" }), /* @__PURE__ */ m("span", {
							className: "nav-tab-title",
							children: "Geral"
						})]
					}), /* @__PURE__ */ h("button", {
						type: "button",
						className: `button nav-tab icon-start${a === "themes" ? " active" : ""}`,
						"aria-pressed": a === "themes",
						onClick: () => {
							o("themes");
						},
						children: [/* @__PURE__ */ m("i", { className: "fas fa-palette nav-tab-icon" }), /* @__PURE__ */ h("span", {
							className: "nav-tab-title",
							children: [
								"Temas da Mesa (",
								s.length,
								")"
							]
						})]
					})]
				})
			}), /* @__PURE__ */ h("div", {
				className: "settings-pane",
				children: [a === "general" && /* @__PURE__ */ h("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [
						t && /* @__PURE__ */ m(ju, { sync: t }),
						/* @__PURE__ */ m(Vo, {
							checked: i.useContextMenu,
							label: "Ativar menus de contexto com botão direito",
							onChange: (e) => {
								n.set("useContextMenu", e);
							}
						}),
						/* @__PURE__ */ m(Vo, {
							checked: i.swapAbilityScoreAndBonus,
							label: "Inverter posição de Valor e Modificador nos atributos",
							onChange: (e) => {
								n.set("swapAbilityScoreAndBonus", e);
							}
						}),
						/* @__PURE__ */ m(Vo, {
							checked: i.applyThemeToEmbeddedDocuments,
							label: "Herdar tema da ficha para documentos embutidos (itens/magias)",
							onChange: (e) => {
								n.set("applyThemeToEmbeddedDocuments", e);
							}
						}),
						/* @__PURE__ */ m(Vo, {
							checked: i.referenceTooltipCondition,
							label: "Exibir tooltips de referência em condições",
							onChange: (e) => {
								n.set("referenceTooltipCondition", e);
							}
						}),
						/* @__PURE__ */ m(Vo, {
							checked: i.actionListIncludeConsumables,
							label: "Incluir consumíveis na aba de Ações",
							onChange: (e) => {
								n.set("actionListIncludeConsumables", e);
							}
						}),
						/* @__PURE__ */ m("div", {
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-secondary button-small",
								onClick: () => {
									n.reset();
								},
								children: [/* @__PURE__ */ m("i", { className: "fas fa-rotate-left" }), " Restaurar Padrões"]
							})
						})
					]
				}), a === "themes" && /* @__PURE__ */ h("div", {
					className: "flexcol",
					style: { gap: "0.75rem" },
					children: [/* @__PURE__ */ h("div", {
						className: "settings-form-section flexrow",
						style: {
							gap: "0.5rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ m("input", {
								type: "color",
								value: f,
								onChange: (e) => {
									p(e.target.value);
								},
								style: {
									width: "2.5rem",
									height: "1.85rem",
									padding: 0
								}
							}),
							/* @__PURE__ */ m("input", {
								type: "text",
								className: "flex1",
								placeholder: "Nome do novo tema da mesa…",
								value: l,
								onChange: (e) => {
									u(e.target.value);
								}
							}),
							/* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: () => {
									let e = l.trim() || `Tema ${s.length + 1}`, t = {
										id: `theme-${Date.now()}`,
										name: e,
										isWorldDefault: s.length === 0,
										sort: s.length,
										filterMode: "basic",
										settings: { accentColor: f }
									};
									$.upsertWorldTheme(t, r), u(""), _();
								},
								children: [/* @__PURE__ */ m("i", { className: "fas fa-plus" }), " Criar Tema"]
							}),
							/* @__PURE__ */ h("label", {
								className: "button button-secondary button-small",
								style: { cursor: "pointer" },
								children: [
									/* @__PURE__ */ m("i", { className: "fas fa-file-import" }),
									" Importar",
									/* @__PURE__ */ m("input", {
										type: "file",
										accept: ".tidy5e-theme,.tidy5e-themes,.json",
										style: { display: "none" },
										onChange: (e) => {
											let t = e.target.files?.[0];
											t && wu.importFromFile(t).then((e) => {
												e && ($.upsertWorldTheme(e, r), _());
											});
										}
									})
								]
							})
						]
					}), /* @__PURE__ */ h("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ m("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ m("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ m("h3", { children: "Temas Configurados" })
							})
						}), /* @__PURE__ */ m("div", {
							className: "item-table-body",
							children: s.length === 0 ? /* @__PURE__ */ m("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ m("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhum tema personalizado cadastrado."
								})
							}) : s.map((e) => /* @__PURE__ */ h("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.4rem 0.65rem",
									gap: "0.5rem"
								},
								onContextMenu: (t) => {
									g(t, ya({
										isWorldDefault: e.isWorldDefault,
										onEdit: () => {},
										onExport: () => {
											wu.downloadTheme(e, e.name || "theme");
										},
										onSetDefault: () => {
											let t = $.getWorldThemes(r);
											for (let n of Object.values(t)) n.isWorldDefault = n.id === e.id;
											$.saveWorldThemes(t, r), _();
										},
										onDelete: () => {
											$.removeWorldTheme(e.id, r), _();
										}
									}), i.colorScheme);
								},
								children: [
									/* @__PURE__ */ m("span", { style: {
										width: "1rem",
										height: "1rem",
										borderRadius: "50%",
										background: e.settings.accentColor ?? "#741b2b",
										border: "1px solid rgba(255,255,255,0.35)"
									} }),
									/* @__PURE__ */ m("span", {
										className: "font-label-medium flex1",
										children: e.name
									}),
									e.isWorldDefault && /* @__PURE__ */ m("span", {
										className: "pill pill-small color-text-gold",
										children: "Padrão"
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Exportar tema",
										onClick: () => {
											wu.downloadTheme(e, e.name || "theme");
										},
										children: /* @__PURE__ */ m("i", { className: "fas fa-file-export color-text-lighter" })
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Excluir tema",
										onClick: () => {
											$.removeWorldTheme(e.id, r), _();
										},
										children: /* @__PURE__ */ m("i", { className: "fas fa-trash color-text-lighter" })
									})
								]
							}, e.id))
						})]
					})]
				})]
			})]
		})
	});
}
function ju({ sync: e }) {
	let t = B(), [n, r] = d(!1), [i, a] = d(null), o = u(!1), s = () => {
		let e = t.getSnapshot();
		return {
			colorScheme: e.colorScheme,
			useContextMenu: e.useContextMenu,
			swapAbilityScoreAndBonus: e.swapAbilityScoreAndBonus,
			inlineActivitiesPosition: e.inlineActivitiesPosition,
			characterSheetTabOrganization: e.characterSheetTabOrganization,
			referenceTooltipCondition: e.referenceTooltipCondition,
			referenceTooltipCreatureType: e.referenceTooltipCreatureType,
			referenceTooltipFavorite: e.referenceTooltipFavorite,
			referenceTooltipSkill: e.referenceTooltipSkill,
			referenceTooltipTool: e.referenceTooltipTool,
			referenceTooltipMastery: e.referenceTooltipMastery,
			referenceTooltipProperty: e.referenceTooltipProperty
		};
	};
	async function c() {
		if (!o.current && window.confirm("Salvar as preferências visuais deste dispositivo na campanha?")) {
			o.current = !0, r(!0), a(null);
			try {
				let t = await e.save(e.record?.revision ?? 0, s());
				a(t ?? "Preferências salvas na campanha.");
			} catch (e) {
				a(e instanceof Error ? e.message : String(e));
			} finally {
				o.current = !1, r(!1);
			}
		}
	}
	return /* @__PURE__ */ h("section", {
		className: "settings-form-section flexcol",
		children: [
			/* @__PURE__ */ m("h4", { children: "Preferências entre dispositivos" }),
			/* @__PURE__ */ m("p", { children: "Perfil pessoal desta campanha: tema, menus, organização e tooltips. As alterações locais não são enviadas automaticamente." }),
			/* @__PURE__ */ m("p", { children: e.record ? `Perfil salvo · revisão ${e.record.revision}` : "Nenhum perfil salvo." }),
			/* @__PURE__ */ h("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("button", {
					type: "button",
					disabled: n,
					onClick: () => {
						c();
					},
					children: "Salvar na campanha"
				}), /* @__PURE__ */ m("button", {
					type: "button",
					disabled: n || !e.record,
					onClick: () => {
						e.record && window.confirm("Substituir as preferências visuais locais pelo perfil salvo?") && (t.update(e.record.settings), a("Preferências carregadas."));
					},
					children: "Carregar perfil"
				})]
			}),
			i && /* @__PURE__ */ m("p", {
				role: "status",
				children: i
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/features/filtering.ts
function Mu(e) {
	return e === null || e !== !0 && null;
}
function Nu(e) {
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
function Pu(e) {
	let [t, n] = d(""), [r, a] = d({}), [o, s] = d(e.initialSort ?? "manual");
	return {
		search: t,
		setSearch: n,
		filterStates: r,
		toggleFilter: i((e) => {
			a((t) => ({
				...t,
				[e]: Mu(t[e] ?? null)
			}));
		}, []),
		clearFilters: i(() => {
			n(""), a({});
		}, []),
		activeFilterCount: l(() => Object.values(r).filter((e) => e !== null).length, [r]),
		sortMode: o,
		setSortMode: s,
		visibleItems: l(() => Nu({
			items: e.items,
			search: t,
			getSearchText: e.getSearchText,
			filters: e.filters,
			filterStates: r,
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
			r,
			o
		])
	};
}
//#endregion
export { hi as ABILITIES, yi as ABILITY_LABEL, Ec as ActionsTab, tl as AdjustmentPanel, Dc as AttributesTab, Ms as AttunementSummaryTooltip, Fr as BASE_CARD_COLOR, Pr as BASE_THEME_FOREGROUNDS, Wc as BastionTab, $c as BiographyTab, Si as CONDITION_LABEL, Ho as CollapsibleSection, ws as CompendiumBrowser, Ns as ContainerCapacityTooltip, xi as DAMAGE_LABEL, le as DEFAULT_TIDY_SETTINGS, Ua as DocumentSheetDialog, Ea as EMPTY_BIO_STUB, nl as EffectsTab, _s as FeaturesTab, Ko as FiligreeDivider, ie as FoundryBridgeAdapter, Ps as GroupAbilityTooltip, Fs as GroupMemberHpTooltip, Is as GroupSkillTooltip, Ls as GroupToolTooltip, Rs as GroupTraitTooltip, ou as ITEM_SUBTYPE_FIELDS, Uo as InlineDrawer, ac as InventoryTab, su as ItemSubtypeDetails, Wa as JournalEntryDialog, pl as JournalTab, zs as ListItemsTooltip, vi as MAX_EXHAUSTION_LEVEL, Ka as MaxPreparedSpellsDialog, zo as MeterBar, Bs as OccupantSummaryTooltip, Wo as PillList, Go as PinCard, Bo as PipTracker, pi as ProjetoRpgTidyApi, Ci as SENSE_LABEL, wi as SIZE_LABEL, gi as SKILLS, bi as SKILL_LABEL, qo as SearchActionBar, Ga as SectionSelectorDialog, Ha as SheetWindow, vc as SpellbookTab, _i as TABLE_CONDITIONS, jr as TEXT_COLOR_DARK, Ar as TEXT_COLOR_LIGHT, Nr as THEME_CLASS_DARK, Mr as THEME_CLASS_LIGHT, Ts as TIDY_DRAG_MIME, wu as ThemeImportService, Qr as ThemeStylesProvider, xu as TidyActorLimitedSheet, yl as TidyCharacterSheet, Ks as TidyContainerSheet, aa as TidyContextMenuProvider, hu as TidyEncounterSheet, yu as TidyFactionSheet, fu as TidyGroupSheet, Yi as TidyHeader, lu as TidyItemSheet, jl as TidyNpcSheet, ge as TidySettingsScope, me as TidySettingsStore, Eu as TidySheetSettingsDialog, wa as TidySidebar, ui as TidyThemeEngine, Vo as TidyToggle, Us as TidyTooltip, _u as TidyVehicleSheet, Ou as TidyWorldSettingsDialog, Vs as WeightDistributionTooltip, Nu as applyTableFiltersAndSort, Fi as availableHitDice, Oa as buildAbilities, ua as buildActivityContextMenu, la as buildEffectContextMenu, _a as buildEncounterMemberContextMenu, ha as buildFacilityContextMenu, fa as buildFavoriteContextMenu, ga as buildGroupMemberContextMenu, ca as buildItemContextMenu, ma as buildJournalContextMenu, pa as buildSectionContextMenu, ja as buildSenses, da as buildSkillRollContextMenu, ka as buildSkills, Aa as buildSpeeds, Ma as buildSubtitleClasses, va as buildVehicleMemberContextMenu, ya as buildWorldThemeContextMenu, Jr as checkContrastBoth, Li as combatantOptions, Na as computeHitDiceSummary, Pa as computeHpSummary, ji as conditionLabel, Ia as createDefaultRoller, ks as createDragHandlers, As as createDropZoneHandlers, Ra as createTidyActions, P as createWindowVttBridge, Pi as currentHitPoints, Mu as cycleTriState, Ai as damageLabel, Ir as deriveDarkerAccent, Ii as formatVisionSummary, Kr as getColorWithContrast, qr as getForegroundAtContrast, Di as humanizeId, Ei as isTableCondition, lo as loadCustomSections, go as loadSheetPins, Oi as nameOf, Os as parseDragPayload, js as reorderArray, Da as resolveCharacterPortrait, Fa as resolveHeaderMetadata, no as resolveVisibleColumns, uo as saveCustomSections, oe as scopedStorageKey, Mi as senseLabel, Es as serializeDragPayload, ki as signed, Ni as sizeLabel, Ta as splitModifier, mi as tidy5eProjetoRpgApi, R as tidySettingsStore, $ as tidyThemeEngine, fo as useCustomSections, vo as useExpansionTracker, Jo as useResizeWidth, _o as useSheetPins, Pu as useTableFilterSort, oa as useTidyContextMenu, _e as useTidySetting, V as useTidySettings, B as useTidySettingsStore, fi as useTidyTheme };

//# sourceMappingURL=tidy-5e-projeto-rpg.js.map