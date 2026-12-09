import { Component as e, createContext as t, createElement as n, useCallback as r, useContext as i, useEffect as a, useId as o, useLayoutEffect as s, useMemo as c, useRef as l, useState as u, useSyncExternalStore as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import { createPortal as h } from "react-dom";
//#region src/projeto-rpg/sheets/window-escape.ts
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
//#endregion
//#region src/projeto-rpg/components/ExtensionBoundary.tsx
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
//#endregion
//#region src/constants.ts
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
}, O = {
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
}, k = {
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
}, A = [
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
], j = [
	"Craft",
	"Empower",
	"Harvest",
	"Maintain",
	"Recruit",
	"Research",
	"Trade"
];
async function M(e) {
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
function N() {
	let e = () => globalThis.vtt, t = (e) => ({
		ok: !1,
		error: {
			code: "NO_HOST",
			message: "window.vtt." + e + " not available"
		}
	});
	return {
		characterSheet(n) {
			return M(async () => {
				let r = e();
				return r?.characterSheet ? r.characterSheet(n) : t("characterSheet");
			});
		},
		monsterBlock(n) {
			return M(async () => {
				let r = e();
				return r?.monsterBlock ? r.monsterBlock(n) : t("monsterBlock");
			});
		},
		sendIntent(n) {
			return M(async () => {
				let r = e();
				return r?.sendIntent ? r.sendIntent(n) : t("sendIntent");
			});
		},
		searchItems(n) {
			return M(async () => {
				let r = e();
				return r?.searchItems ? r.searchItems(n) : t("searchItems");
			});
		},
		importAsset() {
			return M(async () => {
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
function P(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function F(e) {
	return P(e) && typeof e.id == "string" && e.id.length > 0 && typeof e.name == "string";
}
function ee(e) {
	return Array.isArray(e) && e.every(F);
}
function te(e) {
	return !P(e) || !F(e) ? !1 : typeof e.kind == "string" && [
		"weapon",
		"armor",
		"tool",
		"gear",
		"magic_item"
	].includes(e.kind) && typeof e.attunement == "boolean" && ee(e.bases) && Array.isArray(e.variants) && e.variants.every((e) => P(e) && F(e) && (e.spells === void 0 || ee(e.spells))) && (e.cost === void 0 || P(e.cost) && typeof e.cost.amount == "number" && Number.isFinite(e.cost.amount) && typeof e.cost.coin == "string" && [
		"pp",
		"gp",
		"ep",
		"sp",
		"cp"
	].includes(e.cost.coin)) && (e.service === void 0 || P(e.service) && (e.service.per === void 0 || e.service.per === "day" || e.service.per === "mile")) && (e.mount === void 0 || P(e.mount) && typeof e.mount.monsterId == "string" && typeof e.mount.monsterName == "string" && typeof e.mount.carryingCapacity == "number" && Number.isFinite(e.mount.carryingCapacity));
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
var I = "tidy5e:projeto-rpg:setting:", re = class {
	bridge;
	isGmFlag = !1;
	pendingInventory = /* @__PURE__ */ new Map();
	localeMap;
	constructor(e = N()) {
		this.bridge = e, this.localeMap = ie(k);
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
			let n = globalThis.localStorage?.getItem(`${I}${e}`);
			return n == null ? t : JSON.parse(n);
		} catch {
			return t;
		}
	}
	setTidySetting(e, t) {
		try {
			globalThis.localStorage?.setItem(`${I}${e}`, JSON.stringify(t));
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
		let e = this.bridge, t = await M(() => e.importAsset());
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
		let r = await M(() => t.searchItems(n));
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
function ie(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = t ? `${t}.${r}` : r;
		typeof i == "string" ? n[e] = i : typeof i == "object" && i && !Array.isArray(i) && ie(i, e, n);
	}
	return n;
}
//#endregion
//#region src/projeto-rpg/persistence-scope.ts
function ae(e, t, ...n) {
	return `${e}:v2:${JSON.stringify([
		t.campaignId,
		t.playerId,
		...n
	])}`;
}
function oe(e) {
	return JSON.stringify([e.campaignId, e.playerId]).split("").map((e) => e.charCodeAt(0).toString(16).padStart(4, "0")).join("");
}
//#endregion
//#region src/projeto-rpg/settings/store.ts
var L = "tidy5e:projeto-rpg:settings:v1", se = {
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
function R(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ce(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function le(e, t) {
	return R(e) && Object.values(e).every(t);
}
function ue(e, t) {
	switch (e) {
		case "colorScheme": return t === "theme-light" || t === "theme-dark";
		case "defaultDeathSaveRoll": return t === "normal" || t === "advantage" || t === "disadvantage";
		case "itemIdentificationPermission": return t === "gm" || t === "owner" || t === "all";
		case "inlineActivitiesPosition": return t === "top" || t === "bottom";
		case "characterSheetTabOrganization": return t === "default" || t === "compact";
		case "performanceMode": return typeof t == "number" && Number.isSafeInteger(t);
		case "sectionExpansionState": return le(t, (e) => le(e, (e) => typeof e == "boolean"));
		case "headerControlConfiguration": return le(t, (e) => le(e, (e) => R(e) && ce(e.header) && ce(e.menu)));
		case "tabConfiguration": return le(t, (e) => le(e, (e) => R(e) && le(e.tabs, (e) => R(e) && typeof e.key == "string" && typeof e.order == "number" && Number.isFinite(e.order) && typeof e.show == "boolean" && typeof e.visibilityLevel == "number" && Number.isFinite(e.visibilityLevel))));
		case "globalCustomSections": return Array.isArray(t) && t.every((e) => R(e) && typeof e.section == "string" && typeof e.showWhenEmpty == "boolean" && le(e.showWhenEmptyFilters, ce));
		default: return Array.isArray(se[e]) ? ce(t) : typeof t == "boolean";
	}
}
function de(e) {
	if (!R(e)) return {};
	let t = Object.keys(se).filter((t) => Object.hasOwn(e, t) && ue(t, e[t])).map((t) => [t, e[t]]);
	return Object.fromEntries(t);
}
var z = class e {
	static _instance;
	storage;
	state;
	listeners = /* @__PURE__ */ new Set();
	storageKey;
	scope;
	constructor(e, t) {
		this.scope = t ? { ...t } : void 0, this.storageKey = t ? ae(L, t) : L;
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
		this.state = { ...se }, this.persist(), this.notify();
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	load() {
		try {
			let e = this.storage?.getItem(this.storageKey);
			if (!e) return { ...se };
			let t = JSON.parse(e);
			return typeof t != "object" || !t ? { ...se } : {
				...se,
				...de(t)
			};
		} catch {
			return { ...se };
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
}, fe = z.getInstance(), pe = t(fe), me = /* @__PURE__ */ new Map();
function he({ scope: e, children: t }) {
	let { campaignId: r, playerId: i } = e, a = c(() => {
		let e = ae(L, {
			campaignId: r,
			playerId: i
		}), t = me.get(e);
		return t || (t = new z(void 0, {
			campaignId: r,
			playerId: i
		}), me.set(e, t)), t;
	}, [r, i]);
	return n(pe.Provider, { value: a }, t);
}
function B() {
	return i(pe);
}
function ge() {
	let e = B();
	return d(e.subscribe, e.getSnapshot, e.getSnapshot);
}
function _e(e) {
	let t = B();
	return [ge()[e], (n) => {
		t.set(e, n);
	}];
}
//#endregion
//#region node_modules/chroma-js/src/utils/limit.js
var { min: ve, max: ye } = Math, V = (e, t = 0, n = 1) => ve(ye(t, e), n), H = (e) => {
	e._clipped = !1, e._unclipped = e.slice(0);
	for (let t = 0; t <= 3; t++) t < 3 ? ((e[t] < 0 || e[t] > 255) && (e._clipped = !0), e[t] = V(e[t], 0, 255)) : t === 3 && (e[t] = V(e[t], 0, 1));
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
function U(e) {
	return be[Object.prototype.toString.call(e)] || "object";
}
//#endregion
//#region node_modules/chroma-js/src/utils/unpack.js
var W = (e, t = null) => e.length >= 3 ? Array.prototype.slice.call(e) : U(e[0]) == "object" && t ? t.split("").filter((t) => e[0][t] !== void 0).map((t) => e[0][t]) : e[0].slice(0), xe = (e) => {
	if (e.length < 2) return null;
	let t = e.length - 1;
	return U(e[t]) == "string" ? e[t].toLowerCase() : null;
}, { PI: Se, min: G, max: Ce } = Math, we = (e) => Math.round(e * 100) / 100, Te = (e) => Math.round(e * 100) / 100, Ee = Se * 2, De = Se / 3, Oe = Se / 180, ke = 180 / Se;
function Ae(e) {
	return [...e.slice(0, 3).reverse(), ...e.slice(3)];
}
//#endregion
//#region node_modules/chroma-js/src/io/input.js
var K = {
	format: {},
	autodetect: []
}, q = class {
	constructor(...e) {
		let t = this;
		if (U(e[0]) === "object" && e[0].constructor && e[0].constructor === this.constructor) return e[0];
		let n = xe(e), r = !1;
		if (!n) {
			r = !0, K.sorted ||= (K.autodetect = K.autodetect.sort((e, t) => t.p - e.p), !0);
			for (let t of K.autodetect) if (n = t.test(...e), n) break;
		}
		if (K.format[n]) t._rgb = H(K.format[n].apply(null, r ? e : e.slice(0, -1)));
		else throw Error("unknown format: " + e);
		t._rgb.length === 3 && t._rgb.push(1);
	}
	toString() {
		return U(this.hex) == "function" ? this.hex() : `[${this._rgb.join(",")}]`;
	}
}, je = "3.2.0", J = (...e) => new q(...e);
J.version = je;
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
	let [t, n, r, i] = W(e, "rgba"), a = xe(e) || "auto";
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
q.prototype.name = function() {
	let e = Le(this._rgb, "rgb");
	for (let t of Object.keys(Me)) if (Me[t] === e) return t.toLowerCase();
	return e;
}, K.format.named = (e) => {
	if (e = e.toLowerCase(), Me[e]) return Fe(Me[e]);
	throw Error("unknown color name: " + e);
}, K.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && U(e) === "string" && Me[e.toLowerCase()]) return "named";
	}
}), q.prototype.alpha = function(e, t = !1) {
	return e !== void 0 && U(e) === "number" ? t ? (this._rgb[3] = e, this) : new q([
		this._rgb[0],
		this._rgb[1],
		this._rgb[2],
		e
	], "rgb") : this._rgb[3];
}, q.prototype.clipped = function() {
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
	e = W(e, "lab");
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
	let [t, n, r, ...i] = W(e, "rgb"), [a, o, s] = Ye(t, n, r), [c, l, u] = qe(a, o, s);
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
q.prototype.lab = function() {
	return Ke(this._rgb);
}, Object.assign(J, {
	lab: (...e) => new q(...e, "lab"),
	getLabWhitePoint: Ve,
	setLabWhitePoint: Be
}), K.format.lab = He, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "lab"), U(e) === "array" && e.length === 3) return "lab";
	}
}), q.prototype.darken = function(e = 1) {
	let t = this, n = t.lab();
	return n[0] -= Re.Kn * e, new q(n, "lab").alpha(t.alpha(), !0);
}, q.prototype.brighten = function(e = 1) {
	return this.darken(-e);
}, q.prototype.darker = q.prototype.darken, q.prototype.brighter = q.prototype.brighten, q.prototype.get = function(e) {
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
q.prototype.luminance = function(e, t = "rgb") {
	if (e !== void 0 && U(e) === "number") {
		if (e === 0) return new q([
			0,
			0,
			0,
			this._rgb[3]
		], "rgb");
		if (e === 1) return new q([
			255,
			255,
			255,
			this._rgb[3]
		], "rgb");
		let n = this.luminance(), r = Qe, i = (n, a) => {
			let o = n.interpolate(a, .5, t), s = o.luminance();
			return Math.abs(e - s) < Ze || !r-- ? o : s > e ? i(n, o) : i(o, a);
		};
		return new q([...(n > e ? i(new q([
			0,
			0,
			0
		]), this) : i(this, new q([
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
	return U(e) !== "object" && (e = new q(e)), U(t) !== "object" && (t = new q(t)), tt[i](e, t, n).alpha(e.alpha() + n * (t.alpha() - e.alpha()));
};
//#endregion
//#region node_modules/chroma-js/src/ops/premultiply.js
q.prototype.mix = q.prototype.interpolate = function(e, t = .5, ...n) {
	return nt(this, e, t, ...n);
}, q.prototype.premultiply = function(e = !1) {
	let t = this._rgb, n = t[3];
	return e ? (this._rgb = [
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], this) : new q([
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], "rgb");
};
//#endregion
//#region node_modules/chroma-js/src/io/lch/lch2lab.js
var { sin: rt, cos: it } = Math, at = (...e) => {
	let [t, n, r] = W(e, "lch");
	return isNaN(r) && (r = 0), r *= Oe, [
		t,
		it(r) * n,
		rt(r) * n
	];
}, ot = (...e) => {
	e = W(e, "lch");
	let [t, n, r] = e, [i, a, o] = at(t, n, r), [s, c, l] = He(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, st = (...e) => ot(...Ae(W(e, "hcl"))), { sqrt: ct, atan2: lt, round: ut } = Math, dt = (...e) => {
	let [t, n, r] = W(e, "lab"), i = ct(n * n + r * r), a = (lt(r, n) * ke + 360) % 360;
	return ut(i * 1e4) === 0 && (a = NaN), [
		t,
		i,
		a
	];
}, ft = (...e) => {
	let [t, n, r, ...i] = W(e, "rgb"), [a, o, s] = Ke(t, n, r), [c, l, u] = dt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
q.prototype.lch = function() {
	return ft(this._rgb);
}, q.prototype.hcl = function() {
	return Ae(ft(this._rgb));
}, Object.assign(J, {
	lch: (...e) => new q(...e, "lch"),
	hcl: (...e) => new q(...e, "hcl")
}), K.format.lch = ot, K.format.hcl = st, ["lch", "hcl"].forEach((e) => K.autodetect.push({
	p: 2,
	test: (...t) => {
		if (t = W(t, e), U(t) === "array" && t.length === 3) return e;
	}
})), q.prototype.saturate = function(e = 1) {
	let t = this, n = t.lch();
	return n[1] += Re.Kn * e, n[1] < 0 && (n[1] = 0), new q(n, "lch").alpha(t.alpha(), !0);
}, q.prototype.desaturate = function(e = 1) {
	return this.saturate(-e);
}, q.prototype.set = function(e, t, n = !1) {
	let [r, i] = e.split("."), a = this[r]();
	if (i) {
		let e = r.indexOf(i) - (r.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) {
			if (U(t) == "string") switch (t.charAt(0)) {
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
			else if (U(t) === "number") a[e] = t;
			else throw Error("unsupported value for Color.set");
			let i = new q(a, r);
			return n ? (this._rgb = i._rgb, this) : i;
		}
		throw Error(`unknown channel ${i} in mode ${r}`);
	}
	return a;
}, q.prototype.tint = function(e = .5, ...t) {
	return nt(this, "white", e, ...t);
}, q.prototype.shade = function(e = .5, ...t) {
	return nt(this, "black", e, ...t);
}, tt.rgb = (e, t, n) => {
	let r = e._rgb, i = t._rgb;
	return new q(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "rgb");
};
//#endregion
//#region node_modules/chroma-js/src/interpolator/lrgb.js
var { sqrt: pt, pow: mt } = Math;
tt.lrgb = (e, t, n) => {
	let [r, i, a] = e._rgb, [o, s, c] = t._rgb;
	return new q(pt(mt(r, 2) * (1 - n) + mt(o, 2) * n), pt(mt(i, 2) * (1 - n) + mt(s, 2) * n), pt(mt(a, 2) * (1 - n) + mt(c, 2) * n), "rgb");
}, tt.lab = (e, t, n) => {
	let r = e.lab(), i = t.lab();
	return new q(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "lab");
};
//#endregion
//#region node_modules/chroma-js/src/interpolator/_hsx.js
var ht = (e, t, n, r) => {
	let i, a;
	r === "hsl" ? (i = e.hsl(), a = t.hsl()) : r === "hsv" ? (i = e.hsv(), a = t.hsv()) : r === "hcg" ? (i = e.hcg(), a = t.hcg()) : r === "hsi" ? (i = e.hsi(), a = t.hsi()) : r === "lch" || r === "hcl" ? (r = "hcl", i = e.hcl(), a = t.hcl()) : r === "oklch" && (i = e.oklch().reverse(), a = t.oklch().reverse());
	let o, s, c, l, u, d;
	(r.substr(0, 1) === "h" || r === "oklch") && ([o, c, u] = i, [s, l, d] = a);
	let f, p, m, h;
	return !isNaN(o) && !isNaN(s) ? (h = s > o && s - o > 180 ? s - (o + 360) : s < o && o - s > 180 ? s + 360 - o : s - o, p = o + n * h) : isNaN(o) ? isNaN(s) ? p = NaN : (p = s, (u == 1 || u == 0) && r != "hsv" && (f = l)) : (p = o, (d == 1 || d == 0) && r != "hsv" && (f = c)), f === void 0 && (f = c + n * (l - c)), m = u + n * (d - u), r === "oklch" ? new q([
		m,
		f,
		p
	], r) : new q([
		p,
		f,
		m
	], r);
}, gt = (e, t, n) => ht(e, t, n, "lch");
tt.lch = gt, tt.hcl = gt;
//#endregion
//#region node_modules/chroma-js/src/io/num/num2rgb.js
var _t = (e) => {
	if (U(e) == "number" && e >= 0 && e <= 16777215) return [
		e >> 16,
		e >> 8 & 255,
		e & 255,
		1
	];
	throw Error("unknown num color: " + e);
}, vt = (...e) => {
	let [t, n, r] = W(e, "rgb");
	return (t << 16) + (n << 8) + r;
};
q.prototype.num = function() {
	return vt(this._rgb);
}, Object.assign(J, { num: (...e) => new q(...e, "num") }), K.format.num = _t, K.autodetect.push({
	p: 5,
	test: (...e) => {
		if (e.length === 1 && U(e[0]) === "number" && e[0] >= 0 && e[0] <= 16777215) return "num";
	}
}), tt.num = (e, t, n) => {
	let r = e.num();
	return new q(r + n * (t.num() - r), "num");
};
//#endregion
//#region node_modules/chroma-js/src/io/hcg/hcg2rgb.js
var { floor: yt } = Math, bt = (...e) => {
	e = W(e, "hcg");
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
	let [t, n, r] = W(e, "rgb"), i = G(t, n, r), a = Ce(t, n, r), o = a - i, s = o * 100 / 255, c = i / (255 - o) * 100, l;
	return o === 0 ? l = NaN : (t === a && (l = (n - r) / o), n === a && (l = 2 + (r - t) / o), r === a && (l = 4 + (t - n) / o), l *= 60, l < 0 && (l += 360)), [
		l,
		s,
		c
	];
};
q.prototype.hcg = function() {
	return xt(this._rgb);
}, J.hcg = (...e) => new q(...e, "hcg"), K.format.hcg = bt, K.autodetect.push({
	p: 1,
	test: (...e) => {
		if (e = W(e, "hcg"), U(e) === "array" && e.length === 3) return "hcg";
	}
}), tt.hcg = (e, t, n) => ht(e, t, n, "hcg");
//#endregion
//#region node_modules/chroma-js/src/io/hsi/hsi2rgb.js
var { cos: St } = Math, Ct = (...e) => {
	e = W(e, "hsi");
	let [t, n, r] = e, i, a, o;
	return isNaN(t) && (t = 0), isNaN(n) && (n = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 360, t < 1 / 3 ? (o = (1 - n) / 3, i = (1 + n * St(Ee * t) / St(De - Ee * t)) / 3, a = 1 - (o + i)) : t < 2 / 3 ? (t -= 1 / 3, i = (1 - n) / 3, a = (1 + n * St(Ee * t) / St(De - Ee * t)) / 3, o = 1 - (i + a)) : (t -= 2 / 3, a = (1 - n) / 3, o = (1 + n * St(Ee * t) / St(De - Ee * t)) / 3, i = 1 - (a + o)), i = V(r * i * 3), a = V(r * a * 3), o = V(r * o * 3), [
		i * 255,
		a * 255,
		o * 255,
		e.length > 3 ? e[3] : 1
	];
}, { min: wt, sqrt: Tt, acos: Et } = Math, Dt = (...e) => {
	let [t, n, r] = W(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i, a = wt(t, n, r), o = (t + n + r) / 3, s = o > 0 ? 1 - a / o : 0;
	return s === 0 ? i = NaN : (i = (t - n + (t - r)) / 2, i /= Tt((t - n) * (t - n) + (t - r) * (n - r)), i = Et(i), r > n && (i = Ee - i), i /= Ee), [
		i * 360,
		s,
		o
	];
};
q.prototype.hsi = function() {
	return Dt(this._rgb);
}, J.hsi = (...e) => new q(...e, "hsi"), K.format.hsi = Ct, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "hsi"), U(e) === "array" && e.length === 3) return "hsi";
	}
}), tt.hsi = (e, t, n) => ht(e, t, n, "hsi");
//#endregion
//#region node_modules/chroma-js/src/io/hsl/hsl2rgb.js
var Ot = (...e) => {
	e = W(e, "hsl");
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
	e = W(e, "rgba");
	let [t, n, r] = e;
	t /= 255, n /= 255, r /= 255;
	let i = G(t, n, r), a = Ce(t, n, r), o = (a + i) / 2, s, c;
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
q.prototype.hsl = function() {
	return kt(this._rgb);
}, J.hsl = (...e) => new q(...e, "hsl"), K.format.hsl = Ot, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "hsl"), U(e) === "array" && e.length === 3) return "hsl";
	}
}), tt.hsl = (e, t, n) => ht(e, t, n, "hsl");
//#endregion
//#region node_modules/chroma-js/src/io/hsv/hsv2rgb.js
var { floor: At } = Math, jt = (...e) => {
	e = W(e, "hsv");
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
	e = W(e, "rgb");
	let [t, n, r] = e, i = Mt(t, n, r), a = Nt(t, n, r), o = a - i, s, c, l;
	return l = a / 255, a === 0 ? (s = NaN, c = 0) : (c = o / a, t === a && (s = (n - r) / o), n === a && (s = 2 + (r - t) / o), r === a && (s = 4 + (t - n) / o), s *= 60, s < 0 && (s += 360)), [
		s,
		c,
		l
	];
};
q.prototype.hsv = function() {
	return Pt(this._rgb);
}, J.hsv = (...e) => new q(...e, "hsv"), K.format.hsv = jt, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "hsv"), U(e) === "array" && e.length === 3) return "hsv";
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
	e = W(e, "lab");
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
	let [t, n, r, ...i] = W(e, "rgb");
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
q.prototype.oklab = function() {
	return Rt(this._rgb);
}, Object.assign(J, { oklab: (...e) => new q(...e, "oklab") }), K.format.oklab = It, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "oklab"), U(e) === "array" && e.length === 3) return "oklab";
	}
}), tt.oklab = (e, t, n) => {
	let r = e.oklab(), i = t.oklab();
	return new q(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "oklab");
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
	}), e = e.map((e) => new q(e)), t === "lrgb") return qt(e, n);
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
	return u /= r, new q(o, t).alpha(u > .99999 ? 1 : u, !0);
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
	return r[0] = Vt(r[0]), r[1] = Vt(r[1]), r[2] = Vt(r[2]), r[3] > .9999999 && (r[3] = 1), new q(H(r));
}, { pow: Jt } = Math;
function Yt(e) {
	let t = "rgb", n = J("#ccc"), r = 0, i = [0, 1], a = [0, 1], o = [], s = [0, 0], c = !1, l = [], u = !1, d = 0, f = 1, p = !1, m = {}, h = !0, g = 1, _ = function(e) {
		if (e ||= ["#fff", "#000"], e && U(e) === "string" && J.brewer && J.brewer[e.toLowerCase()] && (e = J.brewer[e.toLowerCase()]), U(e) === "array") {
			e.length === 1 && (e = [e[0], e[0]]), e = e.slice(0);
			for (let t = 0; t < e.length; t++) e[t] = J(e[t]);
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
		a = r ? e : c && c.length > 2 ? v(e) / (c.length - 2) : f === d ? 1 : (e - d) / (f - d), a = b(a), r || (a = y(a)), g !== 1 && (a = Jt(a, g)), a = s[0] + a * (1 - s[0] - s[1]), a = V(a, 0, 1);
		let u = Math.floor(a * 1e4);
		if (h && m[u]) i = m[u];
		else {
			if (U(l) === "array") for (let e = 0; e < o.length; e++) {
				let n = o[e];
				if (a <= n || a >= n && e === o.length - 1) {
					i = l[e];
					break;
				}
				if (a > n && a < o[e + 1]) {
					a = (a - n) / (o[e + 1] - n), i = J.interpolate(l[e], l[e + 1], a, t);
					break;
				}
			}
			else U(l) === "function" && (i = l(a));
			h && (m[u] = i);
		}
		return i;
	};
	var S = () => m = {};
	_(e);
	let C = function(e) {
		let t = J(x(e));
		return u && t[u] ? t[u]() : t;
	};
	return C.classes = function(e) {
		if (e != null) {
			if (U(e) === "array") c = e, i = [e[0], e[e.length - 1]];
			else {
				let t = J.analyze(i);
				c = e === 0 ? [t.min, t.max] : J.limits(t, "e", e);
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
		return e == null ? s : (U(e) === "number" && (e = [e, e]), s = e, C);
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
		return J[n] && (r = r.map((e) => e[n]())), r;
	}, C.cache = function(e) {
		return e == null ? h : (h = e, C);
	}, C.gamma = function(e) {
		return e == null ? g : (g = e, C);
	}, C.nodata = function(e) {
		return e == null ? n : (n = J(e), C);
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
	if (e = e.map((e) => new q(e)), e.length === 2) [n, r] = e.map((e) => e.lab()), t = function(e) {
		return new q([
			0,
			1,
			2
		].map((t) => n[t] + e * (r[t] - n[t])), "lab");
	};
	else if (e.length === 3) [n, r, i] = e.map((e) => e.lab()), t = function(e) {
		return new q([
			0,
			1,
			2
		].map((t) => (1 - e) * (1 - e) * n[t] + 2 * (1 - e) * e * r[t] + e * e * i[t]), "lab");
	};
	else if (e.length === 4) {
		let a;
		[n, r, i, a] = e.map((e) => e.lab()), t = function(e) {
			return new q([
				0,
				1,
				2
			].map((t) => (1 - e) * (1 - e) * (1 - e) * n[t] + 3 * (1 - e) * (1 - e) * e * r[t] + 3 * (1 - e) * e * e * i[t] + e * e * e * a[t]), "lab");
		};
	} else if (e.length >= 5) {
		let n, r, i;
		n = e.map((e) => e.lab()), i = e.length - 1, r = Zt(i), t = function(e) {
			let t = 1 - e;
			return new q([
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
q.prototype.rgb = function(e = !0) {
	return e === !1 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(en);
}, q.prototype.rgba = function(e = !0) {
	return this._rgb.slice(0, 4).map((t, n) => n < 3 ? e === !1 ? t : en(t) : t);
}, Object.assign(J, { rgb: (...e) => new q(...e, "rgb") }), K.format.rgb = (...e) => {
	let t = W(e, "rgba");
	return t[3] === void 0 && (t[3] = 1), t;
}, K.autodetect.push({
	p: 3,
	test: (...e) => {
		if (e = W(e, "rgba"), U(e) === "array" && (e.length === 3 || e.length === 4 && U(e[3]) == "number" && e[3] >= 0 && e[3] <= 1)) return "rgb";
	}
});
//#endregion
//#region node_modules/chroma-js/src/generator/blend.js
var tn = (e, t, n) => {
	if (!tn[n]) throw Error("unknown blend mode " + n);
	return tn[n](e, t);
}, nn = (e) => (t, n) => {
	let r = J(n).rgb(), i = J(t).rgb();
	return J.rgb(e(r, i));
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
	U(i) === "array" ? o = i[1] - i[0] : (o = 0, i = [i, i]);
	let s = function(s) {
		let c = Ee * ((e + 120) / 360 + t * s), l = an(i[0] + o * s, r), u = (a === 0 ? n : n[0] + s * a) * l * (1 - l) / 2, d = sn(c), f = on(c), p = l + u * (-.14861 * d + 1.78277 * f), m = l + u * (-.29227 * d - .90649 * f), h = l + 1.97294 * d * u;
		return J(H([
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
		return e == null ? n : (n = e, U(n) === "array" ? (a = n[1] - n[0], a === 0 && (n = n[1])) : a = 0, s);
	}, s.lightness = function(e) {
		return e == null ? i : (U(e) === "array" ? (i = e, o = e[1] - e[0]) : (i = [e, e], o = 0), s);
	}, s.scale = () => J.scale(s), s.hue(n), s;
}
//#endregion
//#region node_modules/chroma-js/src/generator/random.js
var ln = "0123456789abcdef", { floor: un, random: dn } = Math, fn = (e = dn) => {
	let t = "#";
	for (let n = 0; n < 6; n++) t += ln.charAt(un(e() * 16));
	return new q(t, "hex");
}, { log: pn, pow: mn, floor: hn, abs: gn } = Math;
function _n(e, t = null) {
	let n = {
		min: Number.MAX_VALUE,
		max: Number.MAX_VALUE * -1,
		sum: 0,
		values: [],
		count: 0
	};
	return U(e) === "object" && (e = Object.values(e)), e.forEach((e) => {
		t && U(e) === "object" && (e = e[t]), e != null && !isNaN(e) && (n.values.push(e), n.sum += e, e < n.min && (n.min = e), e > n.max && (n.max = e), n.count += 1);
	}), n.domain = [n.min, n.max], n.limits = (e, t) => vn(n, e, t), n;
}
function vn(e, t = "equal", n = 7) {
	U(e) == "array" && (e = _n(e));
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
	e = new q(e), t = new q(t);
	let n = e.luminance(), r = t.luminance();
	return n > r ? (n + .05) / (r + .05) : (r + .05) / (n + .05);
}, bn = .027, xn = 5e-4, Sn = .1, Cn = 1.14, wn = .022, Tn = 1.414, En = (e, t) => {
	e = new q(e), t = new q(t), e.alpha() < 1 && (e = nt(t, e, e.alpha(), "rgb"));
	let n = Dn(...e.rgb()), r = Dn(...t.rgb()), i = n >= wn ? n : n + (wn - n) ** +Tn, a = r >= wn ? r : r + (wn - r) ** +Tn, o = a ** .56 - i ** .57, s = a ** .65 - i ** .62, c = Math.abs(a - i) < xn ? 0 : i < a ? o * Cn : s * Cn;
	return (Math.abs(c) < Sn ? 0 : c > 0 ? c - bn : c + bn) * 100;
};
function Dn(e, t, n) {
	return .2126729 * (e / 255) ** 2.4 + .7151522 * (t / 255) ** 2.4 + .072175 * (n / 255) ** 2.4;
}
//#endregion
//#region node_modules/chroma-js/src/utils/delta-e.js
var { sqrt: On, pow: Y, min: kn, max: An, atan2: jn, abs: Mn, cos: Nn, sin: Pn, exp: Fn, PI: In } = Math;
function Ln(e, t, n = 1, r = 1, i = 1) {
	var a = function(e) {
		return 360 * e / (2 * In);
	}, o = function(e) {
		return 2 * In * e / 360;
	};
	e = new q(e), t = new q(t);
	let [s, c, l] = Array.from(e.lab()), [u, d, f] = Array.from(t.lab()), p = (s + u) / 2, m = (On(Y(c, 2) + Y(l, 2)) + On(Y(d, 2) + Y(f, 2))) / 2, h = .5 * (1 - On(Y(m, 7) / (Y(m, 7) + Y(25, 7)))), g = c * (1 + h), _ = d * (1 + h), v = On(Y(g, 2) + Y(l, 2)), y = On(Y(_, 2) + Y(f, 2)), b = (v + y) / 2, x = a(jn(l, g)), S = a(jn(f, _)), C = x >= 0 ? x : x + 360, w = S >= 0 ? S : S + 360, T = Mn(C - w) > 180 ? (C + w + 360) / 2 : (C + w) / 2, E = 1 - .17 * Nn(o(T - 30)) + .24 * Nn(o(2 * T)) + .32 * Nn(o(3 * T + 6)) - .2 * Nn(o(4 * T - 63)), D = w - C;
	D = Mn(D) <= 180 ? D : w <= C ? D + 360 : D - 360, D = 2 * On(v * y) * Pn(o(D) / 2);
	let O = u - s, k = y - v, A = 1 + .015 * Y(p - 50, 2) / On(20 + Y(p - 50, 2)), j = 1 + .045 * b, M = 1 + .015 * b * E, N = 30 * Fn(-Y((T - 275) / 25, 2)), P = -(2 * On(Y(b, 7) / (Y(b, 7) + Y(25, 7)))) * Pn(2 * o(N));
	return An(0, kn(100, On(Y(O / (n * A), 2) + Y(k / (r * j), 2) + Y(D / (i * M), 2) + P * (k / (r * j)) * (D / (i * M)))));
}
//#endregion
//#region node_modules/chroma-js/src/utils/distance.js
function Rn(e, t, n = "lab") {
	e = new q(e), t = new q(t);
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
		return new q(...e), !0;
	} catch {
		return !1;
	}
}, Bn = {
	cool() {
		return Yt([J.hsl(180, 1, .9), J.hsl(250, .7, .4)]);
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
	e = W(e, "cmyk");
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
	let [t, n, r] = W(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i = 1 - Kn(t, Kn(n, r)), a = i < 1 ? 1 / (1 - i) : 0;
	return [
		(1 - t - i) * a,
		(1 - n - i) * a,
		(1 - r - i) * a,
		i
	];
};
q.prototype.cmyk = function() {
	return qn(this._rgb);
}, Object.assign(J, { cmyk: (...e) => new q(...e, "cmyk") }), K.format.cmyk = Gn, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "cmyk"), U(e) === "array" && e.length === 4) return "cmyk";
	}
});
//#endregion
//#region node_modules/chroma-js/src/io/css/hsl2css.js
var Jn = (...e) => {
	let t = W(e, "hsla"), n = xe(e) || "lsa";
	return t[0] = we(t[0] || 0) + "deg", t[1] = we(t[1] * 100) + "%", t[2] = we(t[2] * 100) + "%", n === "hsla" || t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "hsla") : t.length = 3, `${n.substr(0, 3)}(${t.join(" ")})`;
}, Yn = (...e) => {
	let t = W(e, "lab"), n = xe(e) || "lab";
	return t[0] = we(t[0]) + "%", t[1] = we(t[1]), t[2] = we(t[2]), n === "laba" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lab(${t.join(" ")})`;
}, Xn = (...e) => {
	let t = W(e, "lch"), n = xe(e) || "lab";
	return t[0] = we(t[0]) + "%", t[1] = we(t[1]), t[2] = isNaN(t[2]) ? "none" : we(t[2]) + "deg", n === "lcha" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lch(${t.join(" ")})`;
}, Zn = (...e) => {
	let t = W(e, "lab");
	return t[0] = we(t[0] * 100) + "%", t[1] = Te(t[1]), t[2] = Te(t[2]), t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklab(${t.join(" ")})`;
}, Qn = (...e) => {
	let [t, n, r, ...i] = W(e, "rgb"), [a, o, s] = Rt(t, n, r), [c, l, u] = dt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, $n = (...e) => {
	let t = W(e, "lch");
	return t[0] = we(t[0] * 100) + "%", t[1] = Te(t[1]), t[2] = isNaN(t[2]) ? "none" : we(t[2]) + "deg", t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklch(${t.join(" ")})`;
}, { round: er } = Math, tr = (...e) => {
	let t = W(e, "rgba"), n = xe(e) || "rgb";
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
	e = W(e, "lch");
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
].join(sr) + ur + "\\)$"), { round: xr } = Math, Sr = (e) => e.map((e, t) => t <= 2 ? V(xr(e), 0, 255) : e), X = (e, t = 0, n = 100, r = !1) => (typeof e == "string" && e.endsWith("%") && (e = parseFloat(e.substring(0, e.length - 1)) / 100, e = r ? t + (e + 1) * .5 * (n - t) : t + e * (n - t)), +e), Cr = (e, t) => e === "none" ? t : e, wr = (e) => {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t;
	if (K.format.named) try {
		return K.format.named(e);
	} catch {}
	if ((t = e.match(dr)) || (t = e.match(fr))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +X(Cr(e[t], 0), 0, 255);
		e = Sr(e);
		let n = t[4] === void 0 ? 1 : +X(t[4], 0, 1);
		return e[3] = n, e;
	}
	if (t = e.match(pr)) {
		let e = t.slice(1, 5);
		for (let t = 0; t < 4; t++) e[t] = +X(e[t], 0, 255);
		return e;
	}
	if ((t = e.match(mr)) || (t = e.match(hr))) {
		let e = t.slice(1, 4);
		e[0] = +Cr(e[0].replace("deg", ""), 0), e[1] = X(Cr(e[1], 0), 0, 100) * .01, e[2] = X(Cr(e[2], 0), 0, 100) * .01;
		let n = Sr(Ot(e));
		return n[3] = t[4] === void 0 ? 1 : +X(t[4], 0, 1), n;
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
		e[0] = X(Cr(e[0], 0), 0, 100), e[1] = X(Cr(e[1], 0), -125, 125, !0), e[2] = X(Cr(e[2], 0), -125, 125, !0);
		let n = Ve();
		Be("d50");
		let r = Sr(He(e));
		return Be(n), r[3] = t[4] === void 0 ? 1 : +X(t[4], 0, 1), r;
	}
	if (t = e.match(vr)) {
		let e = t.slice(1, 4);
		e[0] = X(e[0], 0, 100), e[1] = X(Cr(e[1], 0), 0, 150, !1), e[2] = +Cr(e[2].replace("deg", ""), 0);
		let n = Ve();
		Be("d50");
		let r = Sr(ot(e));
		return Be(n), r[3] = t[4] === void 0 ? 1 : +X(t[4], 0, 1), r;
	}
	if (t = e.match(yr)) {
		let e = t.slice(1, 4);
		e[0] = X(Cr(e[0], 0), 0, 1), e[1] = X(Cr(e[1], 0), -.4, .4, !0), e[2] = X(Cr(e[2], 0), -.4, .4, !0);
		let n = Sr(It(e));
		return n[3] = t[4] === void 0 ? 1 : +X(t[4], 0, 1), n;
	}
	if (t = e.match(br)) {
		let e = t.slice(1, 4);
		e[0] = X(Cr(e[0], 0), 0, 1), e[1] = X(Cr(e[1], 0), 0, .4, !1), e[2] = +Cr(e[2].replace("deg", ""), 0);
		let n = Sr(nr(e));
		return n[3] = t[4] === void 0 ? 1 : +X(t[4], 0, 1), n;
	}
};
wr.test = (e) => dr.test(e) || mr.test(e) || _r.test(e) || vr.test(e) || yr.test(e) || br.test(e) || fr.test(e) || pr.test(e) || hr.test(e) || gr.test(e) || e === "transparent", q.prototype.css = function(e) {
	return tr(this._rgb, e);
}, J.css = (...e) => new q(...e, "css"), K.format.css = wr, K.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && U(e) === "string" && wr.test(e)) return "css";
	}
}), K.format.gl = (...e) => {
	let t = W(e, "rgba");
	return t[0] *= 255, t[1] *= 255, t[2] *= 255, t;
}, J.gl = (...e) => new q(...e, "gl"), q.prototype.gl = function() {
	let e = this._rgb;
	return [
		e[0] / 255,
		e[1] / 255,
		e[2] / 255,
		e[3]
	];
}, q.prototype.hex = function(e) {
	return Le(this._rgb, e);
}, J.hex = (...e) => new q(...e, "hex"), K.format.hex = Fe, K.autodetect.push({
	p: 4,
	test: (e, ...t) => {
		if (!t.length && U(e) === "string" && [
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
	let t = W(e, "rgb"), n = t[0], r = t[2], i = 1e3, a = 4e4, o;
	for (; a - i > .4;) {
		o = (a + i) * .5;
		let e = Er(o);
		e[2] / e[0] >= r / n ? a = o : i = o;
	}
	return Dr(o);
};
//#endregion
//#region node_modules/chroma-js/src/io/temp/index.js
q.prototype.temp = q.prototype.kelvin = q.prototype.temperature = function() {
	return Or(this._rgb);
};
var kr = (...e) => new q(...e, "temp");
//#endregion
//#region node_modules/chroma-js/index.js
Object.assign(J, {
	temp: kr,
	kelvin: kr,
	temperature: kr
}), K.format.temp = K.format.kelvin = K.format.temperature = Er, q.prototype.oklch = function() {
	return Qn(this._rgb);
}, Object.assign(J, { oklch: (...e) => new q(...e, "oklch") }), K.format.oklch = nr, K.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = W(e, "oklch"), U(e) === "array" && e.length === 3) return "oklch";
	}
}), Object.assign(J, {
	analyze: _n,
	average: Kt,
	bezier: $t,
	blend: tn,
	brewer: Wn,
	Color: q,
	colors: Me,
	contrast: yn,
	contrastAPCA: En,
	cubehelix: cn,
	deltaE: Ln,
	distance: Rn,
	input: K,
	interpolate: nt,
	limits: vn,
	mix: nt,
	random: fn,
	scale: Yt,
	scales: Bn,
	valid: zn
});
var Z = J, Ar = "#ffffff", jr = "#000000", Mr = "theme-light", Nr = "theme-dark", Pr = {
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
		let [t, n, r] = Z(e).oklch();
		return Z.oklch(t * .85, n * 1.2, Number.isNaN(r) ? 0 : r).css("rgb");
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
		let n = Z.contrastAPCA(e, t);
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
		let i = Z(e), [a, o, s] = i.lch(), c = (e) => r ? Ur(e.hex(), t) : Ur(t, e.hex()), l = (e) => {
			let t = e ? a : 0, r = e ? 100 : a, l = i, u = c(i);
			for (let i = 0; i < 20; i++) {
				let i = (t + r) / 2, a = Number.isNaN(s) ? Z.lch(i, o, 0) : Z.lch(i, o, s), d = c(a);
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
			m = Number.isNaN(s) ? Z.lch(t, e, 0) : Z.lch(t, e, s);
		}
		return m.css("rgb");
	} catch {
		try {
			return Z(e).css("rgb");
		} catch {
			return e;
		}
	}
}
function Kr(e, t = jr, n = {}) {
	let { level: r = "body", adjustBackgroundColor: i = !0, adjustForegroundColor: a = !1 } = n;
	if (!Z.valid(e)) return {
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
		backgroundColor: Z(e).css("rgb"),
		foregroundColor: Z(s).css("rgb"),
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
		if (!Z.valid(e) || !Z.valid(t)) return t;
		if (Ur(t, e) >= i) return Z(t).css("rgb");
		let n = Gr(t, e, i, !0);
		if (r) {
			let [, e, r] = Z(t).oklch(), [i] = Z(n).oklch();
			n = Z.oklch(i, e, Number.isNaN(r) ? 0 : r).css("rgb");
		}
		return n;
	} catch {
		return t;
	}
}
function Jr(e, t = jr, n = Ar, r = {}) {
	let { level: i = "body" } = r, a = Hr(i);
	if (!Z.valid(e)) return {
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
		let r = (e) => Array.from(e).map((e) => /^[a-zA-Z0-9_-]$/.test(e) ? e : "\\" + e.codePointAt(0).toString(16) + " ").join(""), i = n ? "[data-tidy-theme-scope=\"" + oe(n) + "\"]" : ":not([data-tidy-theme-scope])";
		return t ? "[id=\"" + r(t) + "\"][id]" + i : e?.sheetElementId ? "[id=\"" + r(e.sheetElementId) + "\"][id]" + i : e ? ".tidy5e-sheet[data-tidy-sheet-id=\"" + r(e.id) + "\"]" + i : ".tidy5e-sheet.application:where(" + i + ")";
	}
};
//#endregion
//#region src/projeto-rpg/theme/validation.ts
function $r(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ei(e) {
	return typeof e == "string" && (e === "" || !/[;{}\\]/.test(e) && Z.valid(e));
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
	return t ? ae(e, t, ...n === void 0 ? [] : [n]) : n === void 0 ? e : `${e}:${n}`;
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
var Q = ui.getInstance();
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
	]), [o, s] = u(() => ({
		identity: i,
		settings: Q.getSheetThemeSettings({
			doc: r,
			scope: n
		})
	}));
	return a(() => {
		Q.ensureInitialized();
		let e = () => {
			r ? Q.applySheetTheme({
				doc: r,
				scope: n
			}) : Q.applyWorldTheme(n), s({
				identity: i,
				settings: Q.getSheetThemeSettings({
					doc: r,
					scope: n
				})
			});
		};
		return e(), Q.subscribe((t) => {
			(!t || !r || t === r.id || t === r.parentId) && e();
		});
	}, [i]), o.identity === i ? o.settings : Q.getSheetThemeSettings({
		doc: r,
		scope: n
	});
}
//#endregion
//#region src/projeto-rpg/ProjetoRpgTidyApi.ts
var pi = class e {
	static _instance;
	constants = O;
	adapter;
	theme = Q;
	settings = fe;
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
	constructor(e = N()) {
		this.adapter = new re(e);
	}
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	static create(t = N()) {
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
		return M(() => this.adapter.getHostBridge().characterSheet(e));
	}
	loadMonsterBlock(e) {
		let t = this.adapter.getHostBridge();
		return t.monsterBlock ? M(() => t.monsterBlock(e)) : Promise.resolve({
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
function $(e, t) {
	return t[e] ?? Ti[e] ?? Di(e);
}
function Oi(e) {
	return e < 0 ? `−${-e}` : `+${e}`;
}
function ki(e) {
	return xi[e] ?? Di(e);
}
function Ai(e) {
	return Si[e] ?? Di(e);
}
function ji(e) {
	return Ci[e] ?? Di(e);
}
function Mi(e) {
	return wi[e] ?? Di(e);
}
function Ni(e, t) {
	return Math.max(0, e - t.damage);
}
function Pi(e, t) {
	return e.map(({ die: e, count: n }) => {
		let r = Math.max(0, t[String(e)] ?? 0);
		return {
			die: e,
			count: n,
			available: Math.max(0, n - r)
		};
	});
}
function Fi(e) {
	if (!e) return [];
	if (e.blinded) {
		let t = ["Cego (sentidos visuais desativados)"];
		return e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), t;
	}
	let t = [e.normalRangeFeet === null ? "Visão normal: ilimitada (na luz)" : `Visão normal: ${e.normalRangeFeet} ft`];
	return e.darkvisionFeet > 0 && t.push(`Visão no Escuro: ${e.darkvisionFeet} ft (P&B na escuridão)`), e.magicalDarknessVisionFeet > 0 && t.push(`Escuridão mágica: ${e.magicalDarknessVisionFeet} ft`), e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), e.truesightFeet > 0 && t.push(`Visão Verdadeira: ${e.truesightFeet} ft`), t;
}
function Ii(e) {
	return (e.combat?.combatants ?? []).map((t) => ({
		tokenId: t.tokenId,
		name: e.tokens[t.tokenId]?.name ?? "Fora da visão"
	}));
}
//#endregion
//#region src/projeto-rpg/components/character-ability-layout.ts
function Li(e, t) {
	if (!Number.isFinite(e) || e <= 0) return "";
	let n = t * 3.5 + 20.5, r = t * 4 + 20.5;
	return e < n ? "abilities-size-compact" : e < r ? "abilities-size-small" : "";
}
function Ri(e, t, n = !0) {
	let [r, i] = u("");
	return a(() => {
		if (!n) return;
		let r = e.current?.closest(".tidy5e-sheet");
		if (!r) return;
		let a = () => {
			let e = parseFloat(getComputedStyle(r.ownerDocument.documentElement).fontSize) || 16;
			i(Li(r.getBoundingClientRect().width / e, t));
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
//#region src/projeto-rpg/TidyHeader.tsx
var zi = [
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
], Bi = [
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
function Vi({ ctx: e, activeTab: t, onSelectTab: n, customTabs: r = [], sidebarExpanded: i, onToggleSidebar: o, onOpenScoreEditor: s }) {
	let { character: c, sheet: d, canEdit: h, unlocked: g, actions: _, setDetail: v } = e, [y] = _e("swapAbilityScoreAndBonus"), b = l(null), x = Ri(b, e.abilities.length), [S, C] = u(c.name), [w, T] = u(c.name);
	w !== c.name && (T(c.name), C(c.name));
	let [E, D] = u(!1), [O, k] = u(String(e.hp.value)), A = l(null), [j, M] = u(!1), [N, P] = u(String(e.hp.temp)), [F, ee] = u(String(e.hp.max)), te = l(null), ne = l(null), [I, re] = u("temp"), [ie, ae] = u(!1), oe = () => {
		k(String(e.hp.value)), D(!0);
	}, L = (t = "temp") => {
		re(t === "max" && e.isGm ? "max" : "temp"), P(String(e.hp.temp)), ee(String(e.hp.max)), M(!0);
	};
	a(() => {
		E && (A.current?.focus(), A.current?.select());
	}, [E]), a(() => {
		if (j) {
			let e = I === "max" ? ne.current : te.current;
			e?.focus(), e?.select();
		}
	}, [j, I]);
	let se = () => {
		D(!1), O.trim() !== String(e.hp.value) && _.applyHpValue(O);
	}, R = () => {
		N.trim() !== String(e.hp.temp) && _.applyTempHp(N), M(!1);
	}, ce = c.deathSaves.dead || e.hp.value === 0 && e.hp.max > 0 && c.deathSaves.failures >= 3 && c.deathSaves.successes < 3, le = c.inspiration !== null, ue = c.heroicInspiration === !0;
	return /* @__PURE__ */ m("header", {
		ref: b,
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
								className: "actor-name flex1 h1",
								"data-tidy-sheet-part": "actor-name",
								"aria-label": "Nome do personagem",
								maxLength: 100,
								value: S,
								onChange: (e) => {
									C(e.target.value);
								},
								onBlur: () => {
									_.rename(S);
								},
								onKeyDown: (e) => {
									e.key === "Enter" ? e.currentTarget.blur() : e.key === "Escape" && (C(c.name), e.currentTarget.blur());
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
							className: `inspiration-badge theme-dark ${le ? "stacked" : "single"}`,
							"data-tidy-sheet-part": "inspiration-tracker-container",
							children: /* @__PURE__ */ p("button", {
								type: "button",
								className: `inspiration button button-borderless button-icon-only single${ue || le ? " inspired" : ""}`,
								"aria-label": "Inspiração Heroica",
								"aria-pressed": ue,
								disabled: !h && !le,
								title: ue ? "Inspiração Heroica ativa — clique para gastar/desativar" : c.inspiration ? `${c.inspiration.name} (${c.inspiration.dice}) — clique para ativar Inspiração Heroica` : "Inspiração Heroica — clique para ativar",
								onClick: () => {
									h ? _.setHeroicInspiration(!ue) : c.inspiration && v({
										title: c.inspiration.name,
										text: `Dado guardado: ${c.inspiration.dice} (concedido por ${c.inspiration.giverName}).`
									});
								},
								children: le && /* @__PURE__ */ p("span", {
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
					className: `abilities-container${x ? ` ${x}` : ""}${e.abilities.length > 6 ? " abilities-overflow" : ""}`,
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
											children: y ? "Mod." : "Valor"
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
										children: y ? /* @__PURE__ */ m("button", {
											type: "button",
											className: "button-borderless ability-roll-button modifier-swapped",
											"data-tidy-sheet-part": "ability-score",
											title: g && h ? `Editar atributos (${e.label})` : `${e.label}: ${e.score} — clique para ver a conta`,
											onClick: () => {
												g && h ? s() : v({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [/* @__PURE__ */ p("span", {
												className: "ability-abbr color-text-gold",
												children: e.abbr
											}), /* @__PURE__ */ p("span", {
												className: "ability-label-container",
												children: /* @__PURE__ */ p("span", {
													className: "value bonus font-data-xlarge color-text-default",
													"data-tidy-sheet-part": "ability-value",
													children: e.score
												})
											})]
										}) : /* @__PURE__ */ m("button", {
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
										className: `ability-score-container${y ? " modifier-swapped" : ""}`,
										children: [y ? /* @__PURE__ */ m("button", {
											type: "button",
											className: "button-borderless ability-score modifier-swapped",
											"data-tidy-sheet-part": "ability-roller",
											title: `Rolar teste de ${e.label} (clique direito para ver a conta)`,
											disabled: !h,
											onClick: () => _.rollAbility(e.key),
											onContextMenu: (t) => {
												t.preventDefault(), v({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [
												/* @__PURE__ */ p("span", {
													className: "modifier font-default-large color-text-lightest",
													"data-tidy-sheet-part": "ability-mod",
													children: e.mod.sign
												}),
												/* @__PURE__ */ p("span", {
													className: "font-label-large color-text-default",
													"data-tidy-sheet-part": "ability-value",
													children: e.mod.value
												}),
												e.saveProficient && /* @__PURE__ */ p("span", { className: `ability-proficiency-indicator${g ? " config-button-visible" : ""}` })
											]
										}) : /* @__PURE__ */ m("button", {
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
									className: `initiative-score-container${Number(e.initiative.value) >= 10 ? " double-digit" : ""}`,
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
									className: "concentration aux-config",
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
											children: "Concentração"
										})
									})]
								})]
							})
						]
					})
				})]
			}), /* @__PURE__ */ m("div", {
				className: "actor-vitals-container",
				"data-tidy-sheet-part": "actor-vitals-container",
				children: [
					/* @__PURE__ */ m("div", {
						className: `actor-image ${e.portraitShape}${e.showDeathSaves ? " death-saves-open" : ""}${ce ? " dead" : ""}${h && g ? " portrait-editable" : ""}`,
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
								className: `${h && g ? "pointer" : ""}${ce ? " dead" : ""}`
							}) : /* @__PURE__ */ p("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ p("i", { className: "fas fa-user-shield" })
							}),
							h && g && !e.showDeathSaves && /* @__PURE__ */ p("div", {
								className: "portrait-edit-overlay",
								"aria-hidden": "true",
								children: /* @__PURE__ */ p("i", { className: "fas fa-camera" })
							}),
							ce && /* @__PURE__ */ p("div", { className: "dead-overlay" })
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
										"aria-pressed": n,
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
								"data-tidy-sheet-part": "death-save-roller",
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
										"aria-pressed": n,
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
					g && h && /* @__PURE__ */ m("div", {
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
							children: [Bi.map(({ shape: t, label: n, icon: r }) => /* @__PURE__ */ p("button", {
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
									className: `meter progress hit-points${e.hp.pct === 0 ? " empty" : ""}`,
									style: { "--bar-percentage": `${e.hp.pct}%` },
									children: E ? /* @__PURE__ */ p("input", {
										ref: A,
										type: "text",
										className: "hp-input",
										"aria-label": "Alterar pontos de vida (aceita +N, -N ou valor)",
										value: O,
										onChange: (e) => {
											k(e.target.value);
										},
										onBlur: se,
										onKeyDown: (t) => {
											t.key === "Enter" ? (t.preventDefault(), se()) : t.key === "Escape" && (t.preventDefault(), k(String(e.hp.value)), D(!1));
										}
									}) : /* @__PURE__ */ m("button", {
										type: "button",
										className: "label pointer",
										disabled: !h,
										title: "Clique para alterar PV (ex.: -5, +10 ou valor exato). Clique direito para PV temporários.",
										onClick: oe,
										onContextMenu: (e) => {
											e.preventDefault(), h && L("max");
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
									className: "temp-hp label pointer",
									title: "PV temporários — clique para editar",
									disabled: !h,
									onClick: () => L(),
									onContextMenu: (e) => {
										e.preventDefault(), h && L("max");
									},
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
									onClick: () => L(),
									onContextMenu: (e) => {
										e.preventDefault(), L("max");
									},
									children: /* @__PURE__ */ p("i", { className: "fas fa-hand-holding-heart" })
								}) : null),
								g && h && /* @__PURE__ */ p("button", {
									type: "button",
									className: "button button-borderless button-icon-only button-config aux-config-target",
									"aria-label": "Configurar pontos de vida",
									title: "Configurar pontos de vida",
									onClick: () => L("max"),
									children: /* @__PURE__ */ p("i", { className: "fas fa-cog" })
								}),
								j && h && /* @__PURE__ */ m("div", {
									className: "hp-overlay-bar flexrow",
									role: "group",
									"aria-label": "Configurar pontos de vida",
									children: [
										e.isGm && h && /* @__PURE__ */ m(f, { children: [
											/* @__PURE__ */ p("span", {
												className: "font-label-medium color-text-gold",
												children: "Max"
											}),
											/* @__PURE__ */ p("input", {
												type: "text",
												ref: ne,
												inputMode: "numeric",
												className: "hp-temp-input",
												"aria-label": "PV máximos",
												title: "Cria um ajuste removível na aba Efeitos; não altera a ficha base.",
												value: F,
												onChange: (e) => {
													ee(e.target.value);
												},
												onKeyDown: (e) => {
													e.key === "Enter" ? (e.preventDefault(), _.applyMaxHp(F).then((e) => {
														e || M(!1);
													})) : e.key === "Escape" && (e.preventDefault(), M(!1));
												}
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button-borderless button-icon-only",
												"aria-label": "Aplicar ajuste de PV máximos",
												title: "Aplicar ajuste de PV máximos",
												onClick: () => {
													_.applyMaxHp(F).then((e) => {
														e || M(!1);
													});
												},
												children: /* @__PURE__ */ p("i", { className: "fas fa-check" })
											})
										] }),
										/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: "Temp"
										}),
										/* @__PURE__ */ p("input", {
											ref: te,
											type: "text",
											className: "hp-temp-input",
											"aria-label": "PV temporários",
											value: N,
											onChange: (e) => {
												P(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), R()) : e.key === "Escape" && M(!1);
											}
										}),
										/* @__PURE__ */ p("button", {
											type: "button",
											"aria-label": "Aplicar PV temporários",
											title: "Aplicar",
											className: "button-borderless button-icon-only",
											onClick: R,
											children: /* @__PURE__ */ p("i", { className: "fas fa-check" })
										}),
										/* @__PURE__ */ p("button", {
											type: "button",
											"aria-label": "Fechar",
											className: "button-borderless button-icon-only",
											onClick: () => {
												M(!1);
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
										_.setExhaustion(n), ae(!1);
									},
									children: n
								}, n)), /* @__PURE__ */ p("button", {
									type: "button",
									"aria-label": "Fechar barra de exaustão",
									className: "button button-borderless button-icon-only button-config",
									onClick: () => {
										ae(!1);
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
											className: `meter progress hit-die view-only${e.hd.pct === 0 ? " empty" : ""}`,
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
											ae(!0);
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
										className: `button button-borderless button-icon-only button-death-saves${ce ? " dead" : ""}`,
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
				"aria-expanded": i,
				onClick: o,
				children: i ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("i", { className: "fa-solid fa-caret-left" }), /* @__PURE__ */ p("i", { className: "fa-solid fa-sidebar-flip" })] }) : /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("i", { className: "fa-solid fa-sidebar" }), /* @__PURE__ */ p("i", { className: "fa-solid fa-caret-right" })] })
			}), /* @__PURE__ */ m("nav", {
				className: "tidy-tabs actor-tabs",
				role: "tablist",
				"aria-label": "Seções da ficha",
				children: [zi.map((e) => {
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
//#endregion
//#region src/projeto-rpg/components/FiligreeCard.tsx
var Hi = {
	corner: "M 3 21.7 C 5.383 14.227 9.646 7.066 18.1 3.2 L 12.2 3.2 L 3 12.8 Z M 6.9 15.7 C 5.088 19.235 3.776 23.004 3 26.9 L 2.999 30 L 0 30 L 0 11.5 L 11 0 L 25 0 L 25 3.1 L 22.4 3.1 C 16.737 4.586 11.822 8.112 8.6 13 L 8.6 30 L 6.9 30 Z",
	block: "M 0 0 L 10 0 L 10 3.1 L 0 3.1 L 0 0 Z",
	inline: "M 0 10 L 0 0 L 2.99 0 L 2.989 10 L 0 10 Z M 6.9 10 L 6.9 0 L 8.6 0 L 8.6 10 L 6.9 10 Z"
};
function Ui({ className: e, children: t }) {
	return /* @__PURE__ */ m("div", {
		className: `filigree-card ${e}`,
		children: [
			/* @__PURE__ */ p("div", { className: "backdrop" }),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree corner top left",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.corner })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree corner top right",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.corner })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree corner bottom left",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.corner })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree corner bottom right",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.corner })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree block top",
				viewBox: "0 0 10 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.block })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree block bottom",
				viewBox: "0 0 10 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.block })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree inline left",
				viewBox: "0 0 25 10",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.inline })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "filigree inline right",
				viewBox: "0 0 25 10",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", { d: Hi.inline })
			}),
			t
		]
	});
}
//#endregion
//#region src/projeto-rpg/context-menu/FloatingContextMenu.tsx
function Wi(e, t, n, r, i, a) {
	return {
		left: Math.max(8, Math.min(e, i - n - 8)),
		top: Math.max(8, Math.min(t, a - r - 8))
	};
}
var Gi = t(null), Ki;
function qi({ children: e }) {
	let { useContextMenu: t } = ge(), n = l(null), [i, o] = u(null), [c, d] = u({
		left: 0,
		top: 0
	}), f = l(null), g = r(() => {
		Ki === g && (Ki = void 0), o(null);
	}, []), _ = r((e, r, i = "theme-dark") => {
		if (!t) return;
		let a = r.filter((e) => e.visible !== !1);
		a.length !== 0 && (Ki && Ki !== g && Ki(), Ki = g, n.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, e.preventDefault(), e.stopPropagation(), d({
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
		let e = f.current, t = () => {
			let t = e.getBoundingClientRect(), n = Wi(i.x, i.y, t.width, t.height, window.innerWidth, window.innerHeight);
			d((e) => e.left === n.left && e.top === n.top ? e : n);
		};
		t(), window.addEventListener("resize", t);
		let n = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t);
		return n?.observe(e), () => {
			n?.disconnect(), window.removeEventListener("resize", t);
		};
	}, [i]), a(() => (t || g(), () => {
		Ki === g && (Ki = void 0);
	}), [t, g]), a(() => {
		if (!i) return;
		let e = (e) => {
			f.current && !f.current.contains(e.target) && g();
		}, t = (e) => {
			if (Ki === g) {
				if (e.key === "Escape") e.preventDefault(), e.stopImmediatePropagation(), g(), n.current?.focus();
				else if (e.key === "Tab") g(), n.current?.focus();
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
		let r = (e) => {
			e.target instanceof Node && f.current?.contains(e.target) || g();
		};
		return window.addEventListener("scroll", r, !0), () => {
			window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", t, !0), window.removeEventListener("scroll", r, !0);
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
	return /* @__PURE__ */ m(Gi.Provider, {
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
				maxWidth: "calc(100vw - 16px)",
				maxHeight: "calc(100vh - 16px)"
			},
			children: /* @__PURE__ */ p("menu", {
				className: "unlist context-items",
				role: "presentation",
				children: v.map((e, t) => /* @__PURE__ */ p("li", {
					className: "context-group",
					role: "none",
					children: /* @__PURE__ */ p("ol", {
						className: "unlist",
						role: "presentation",
						children: e.items.map((e) => /* @__PURE__ */ p("li", {
							role: "none",
							children: /* @__PURE__ */ m("button", {
								type: "button",
								role: "menuitem",
								disabled: e.disabled,
								className: `context-item${e.danger ? " danger" : ""}`,
								tabIndex: -1,
								onClick: () => {
									g(), n.current?.focus(), e.disabled || e.onSelect();
								},
								children: [e.icon && /* @__PURE__ */ p("i", {
									className: e.icon,
									"aria-hidden": "true"
								}), /* @__PURE__ */ p("span", {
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
function Ji() {
	return i(Gi) || {
		openMenu: () => {},
		closeMenu: () => {}
	};
}
function Yi({ children: e }) {
	return i(Gi) ? /* @__PURE__ */ p(f, { children: e }) : /* @__PURE__ */ p(qi, { children: e });
}
//#endregion
//#region src/projeto-rpg/context-menu/builders.ts
function Xi(e) {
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
function Zi(e) {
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
function Qi(e) {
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
function $i(e) {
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
function ea(e) {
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
function ta(e) {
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
function na(e) {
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
function ra(e) {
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
function ia(e) {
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
function aa(e) {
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
function oa(e) {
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
function sa(e) {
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
function ca(e) {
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
function la({ icon: e, label: t, items: n, pillClass: r = "" }) {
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
						className: `pill pill-medium trait-pill${r ? " " + r : ""}`,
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
function ua({ ctx: e, showFiligree: t = !1 }) {
	let [n, r] = u(!1), { openMenu: i } = Ji(), { sheet: a, sheetView: o, canEdit: s, actions: c, setDetail: l, theme: d } = e, { names: h } = o, { proficiencies: g } = a, _ = n ? e.skills.filter((e) => e.proficiency !== "none") : e.skills, v = /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", {
		className: "use-ability-header flexrow",
		children: /* @__PURE__ */ m("button", {
			type: "button",
			className: "button button-borderless skill-expand-button",
			"aria-expanded": !n,
			title: n ? "Mostrar todas as perícias" : "Mostrar só perícias proficientes",
			onClick: () => {
				r((e) => !e);
			},
			children: [
				/* @__PURE__ */ p("i", { className: "fa-solid fa-briefcase" }),
				/* @__PURE__ */ m("h3", {
					className: "font-label-medium",
					children: ["Perícias", /* @__PURE__ */ p("i", { className: `fa-solid fa-angle-right${n ? "" : " expanded"}` })]
				}),
				/* @__PURE__ */ p("span", {
					className: "modifier-label color-text-lightest font-default-medium",
					children: "Mod / Pass."
				})
			]
		})
	}), /* @__PURE__ */ p("ul", {
		className: "skill-list unlist use-ability-list",
		"data-tidy-sheet-part": "skills-list",
		children: _.map((e) => {
			let t = ca(e.proficiency);
			return /* @__PURE__ */ m("li", {
				className: "skill-list-item aux-config",
				"data-key": e.key,
				children: [
					/* @__PURE__ */ p("span", {
						className: "proficiency",
						"data-proficiency": t.value,
						title: t.label,
						"aria-label": t.label,
						children: /* @__PURE__ */ p("i", { className: t.icon })
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "button button-borderless skill-ability font-label-medium color-text-gold-emphasis",
						"aria-label": `Opções de ${e.label}`,
						title: `Opções de ${e.label}`,
						onClick: (t) => i(t, $i({
							label: e.label,
							canRoll: s,
							onRollNormal: () => c.rollSkill(e.key),
							onInspect: () => l({
								title: e.label,
								stat: e.stat,
								signedTotal: !0
							})
						}), d),
						children: e.abilityAbbr
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "button button-borderless use-ability-roll-button",
						disabled: !s,
						"aria-label": `Rolar ${e.label}`,
						title: `Rolar ${e.label} (clique direito para ver a conta)`,
						onClick: () => {
							c.rollSkill(e.key);
						},
						onContextMenu: (t) => {
							i(t, $i({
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
							}), d);
						},
						children: e.label
					}),
					/* @__PURE__ */ m("button", {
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
	})] }), y = /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", {
		className: "use-ability-header flexrow",
		children: /* @__PURE__ */ m("div", {
			className: "button button-borderless skill-expand-button view-only",
			children: [
				/* @__PURE__ */ p("i", { className: "fa-solid fa-hammer" }),
				/* @__PURE__ */ p("h3", {
					className: "font-label-medium",
					children: /* @__PURE__ */ p("span", { children: "Ferramentas" })
				}),
				/* @__PURE__ */ p("span", {
					className: "modifier-label color-text-lightest font-default-medium",
					children: "Mod."
				})
			]
		})
	}), g.tools.length > 0 ? /* @__PURE__ */ p("ul", {
		className: "tool-list unlist use-ability-list",
		children: g.tools.map((e) => /* @__PURE__ */ m("li", {
			className: "skill-list-item",
			children: [/* @__PURE__ */ p("span", {
				className: "proficiency",
				"data-proficiency": e.level === "expertise" ? 2 : 1,
				title: e.level === "expertise" ? "Especialização" : "Proficiente",
				children: /* @__PURE__ */ p("i", { className: e.level === "expertise" ? "fas fa-angles-up" : "fas fa-circle" })
			}), /* @__PURE__ */ p("span", {
				className: "flex1 font-default-medium",
				children: $(e.id, h)
			})]
		}, e.id))
	}) : /* @__PURE__ */ p("div", {
		className: "tools-empty",
		children: "Nenhuma ferramenta proficiente."
	})] });
	return /* @__PURE__ */ m(f, { children: [p(t ? Ui : "div", {
		className: "skills card",
		children: v
	}), p(t ? Ui : "div", {
		className: "tools card",
		children: y
	})] });
}
function da({ ctx: e, includeIdentity: t = !1 }) {
	let { sheet: n, sheetView: r } = e, { names: i } = r, { defenses: a, proficiencies: o } = n, s = Fi(n.vision);
	return /* @__PURE__ */ m("div", {
		className: "list traits",
		children: [
			t && /* @__PURE__ */ m(f, { children: [
				n.classes.map((e, t) => /* @__PURE__ */ m("div", {
					className: "list-entry",
					children: [/* @__PURE__ */ p("div", {
						className: "list-label",
						children: t === 0 && /* @__PURE__ */ p("h4", {
							className: "font-weight-label",
							children: "Classe"
						})
					}), /* @__PURE__ */ p("div", {
						className: "list-content",
						children: /* @__PURE__ */ p("div", {
							className: "class-item",
							children: /* @__PURE__ */ p("div", {
								className: "flexrow",
								children: /* @__PURE__ */ m("div", {
									className: "list-values trait-class trait-item",
									children: [
										/* @__PURE__ */ p("span", {
											className: "trait-name font-label-medium",
											children: $(e.classId, i)
										}),
										/* @__PURE__ */ p("div", { className: "divider-dot" }),
										/* @__PURE__ */ p("span", {
											className: "trait-class-level color-text-lighter font-label-medium",
											children: "Nível"
										}),
										/* @__PURE__ */ p("span", {
											className: "font-data-medium color-text-default",
											children: e.level
										})
									]
								})
							})
						})
					})]
				}, e.classId)),
				n.speciesId && /* @__PURE__ */ m("div", {
					className: "list-entry",
					children: [/* @__PURE__ */ p("div", {
						className: "list-label",
						children: /* @__PURE__ */ p("h4", {
							className: "font-weight-label",
							children: "Espécie"
						})
					}), /* @__PURE__ */ p("div", {
						className: "list-content",
						children: /* @__PURE__ */ p("div", {
							className: "list-values trait-item",
							children: /* @__PURE__ */ p("span", {
								className: "font-weight-label trait-name",
								children: $(n.speciesId, i)
							})
						})
					})]
				}),
				n.backgroundId && /* @__PURE__ */ m("div", {
					className: "list-entry",
					children: [/* @__PURE__ */ p("div", {
						className: "list-label",
						children: /* @__PURE__ */ p("h4", {
							className: "font-weight-label",
							children: "Antecedente"
						})
					}), /* @__PURE__ */ p("div", {
						className: "list-content",
						children: /* @__PURE__ */ p("div", {
							className: "list-values trait-item",
							children: /* @__PURE__ */ p("span", {
								className: "font-weight-label",
								children: $(n.backgroundId, i)
							})
						})
					})]
				})
			] }),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-ruler-combined",
				label: "Tamanho",
				items: n.size ? [n.size] : []
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-rabbit-running",
				label: "Deslocamentos",
				items: e.speeds.map((e) => `${e.label}: ${e.value} ${e.units}`)
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-eye",
				label: "Visão",
				items: s
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-eye",
				label: "Sentidos",
				items: n.senses.map((e) => `${ji(e.sense)} ${e.range} ft`)
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-shield-halved",
				label: "Resistências",
				pillClass: "positive",
				items: a.resistances.map((e) => ki(e.damageType))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-shield",
				label: "Imunidades a dano",
				pillClass: "positive",
				items: a.damageImmunities.map((e) => ki(e.damageType))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-shield-virus",
				label: "Imunidades a condições",
				pillClass: "positive",
				items: a.conditionImmunities.map((e) => Ai(e.condition))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-heart-crack",
				label: "Vulnerabilidades",
				pillClass: "negative",
				items: a.vulnerabilities.map((e) => ki(e.damageType))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-shield-quartered",
				label: "Armaduras",
				items: o.armor.map((e) => $(e, i))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-swords",
				label: "Armas",
				items: o.weapons.map((e) => $(e, i))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-award",
				label: "Maestrias",
				items: n.weaponMasteries.map((e) => $(e, i))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-comments",
				label: "Idiomas",
				items: o.languages.map((e) => $(e, i))
			}),
			/* @__PURE__ */ p(la, {
				icon: "fas fa-star",
				label: "Talentos",
				items: n.feats.map((e) => e.source.name)
			})
		]
	});
}
function fa({ ctx: e, expanded: t }) {
	let [n, r] = u("skills"), { openMenu: i } = Ji(), { sheet: a, setDetail: o, theme: s } = e, c = a.attacks.filter((t) => e.favorites.has(`attack:${t.instanceId}`)), l = a.inventory.filter((t) => e.favorites.has(`item:${t.instanceId}`)), d = a.features.filter((t) => e.favorites.has(`feature:${t.source.id}:${t.feature.id}`));
	return /* @__PURE__ */ m("div", {
		className: `sidebar flexcol${t ? " expanded" : ""}`,
		"data-tidy-sheet-part": "sidebar-container",
		inert: !t,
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
		}), /* @__PURE__ */ m("div", {
			className: "sidebar-tab-contents flexcol",
			children: [
				(n === "skills" || n === "skills-and-traits") && /* @__PURE__ */ p(f, { children: /* @__PURE__ */ p(ua, { ctx: e }) }),
				(n === "traits" || n === "skills-and-traits") && /* @__PURE__ */ p(da, { ctx: e }),
				n === "favorites" && /* @__PURE__ */ p("div", {
					className: "list favorites",
					style: { padding: "0.25rem 0.5rem" },
					children: c.length === 0 && l.length === 0 && d.length === 0 ? /* @__PURE__ */ p("p", {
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
							c.map((t) => /* @__PURE__ */ p("li", {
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
										i(n, ea({
											onUse: e.roller ? () => e.roller?.attack(t) : void 0,
											onRemoveFavorite: () => {
												e.toggleFavorite(`attack:${t.instanceId}`);
											}
										}), s);
									},
									children: [/* @__PURE__ */ m("span", { children: [
										/* @__PURE__ */ p("i", { className: "fas fa-sword" }),
										" ",
										t.name
									] }), /* @__PURE__ */ p("strong", { children: Oi(t.attack.total) })]
								})
							}, `fav-atk-${t.instanceId}`)),
							l.map((e) => /* @__PURE__ */ p("li", {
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
							d.map((e, t) => /* @__PURE__ */ p("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ m("button", {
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
//#endregion
//#region src/projeto-rpg/adapter.ts
function pa(e) {
	return {
		sign: e < 0 ? "-" : "+",
		value: String(Math.abs(e))
	};
}
var ma = {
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
function ha(e, t) {
	let n = e.state.characters[t];
	if (n?.portrait) return `vtt-asset://${n.portrait}`;
	for (let n of Object.values(e.state.tokens)) if (n.characterId === t && n.image) return `vtt-asset://${n.image}`;
	return null;
}
function ga(e) {
	return hi.map((t) => {
		let n = e.abilities[t], r = e.saves[t];
		return {
			key: t,
			abbr: yi[t].short.toUpperCase(),
			label: yi[t].long,
			score: n.total,
			mod: pa(n.modifier),
			save: pa(r.total),
			saveProficient: r.proficient,
			stat: n,
			saveStat: r
		};
	});
}
function _a(e) {
	return [...gi].sort((e, t) => bi[e].localeCompare(bi[t], "pt-BR")).map((t) => {
		let n = e.skills[t];
		return {
			key: t,
			label: bi[t],
			ability: n.ability,
			abilityAbbr: yi[n.ability].short.toUpperCase(),
			proficiency: n.proficiency,
			modifier: pa(n.total),
			passive: n.passive.total,
			stat: n
		};
	});
}
function va(e) {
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
function ya(e) {
	return e.senses.map((e) => ({
		key: e.sense,
		label: ji(e.sense),
		value: e.range,
		units: "ft"
	}));
}
function ba(e, t) {
	return e.classes.map((n) => {
		let r = e.spellcasting.classes.find((e) => e.classId === n.classId);
		return {
			classId: n.classId,
			name: $(n.classId, t),
			...n.subclassId ? { subclassName: $(n.subclassId, t) } : {},
			levels: n.level,
			...r ? { spellcasting: {
				ability: yi[r.ability].short.toUpperCase(),
				dc: r.saveDc.total
			} } : {}
		};
	});
}
function xa(e, t) {
	let n = Pi(e.hitDice, t.hitDiceSpent), r = n.reduce((e, t) => e + t.available, 0), i = n.reduce((e, t) => e + t.count, 0);
	return {
		current: r,
		max: i,
		pct: i > 0 ? Math.round(r / i * 100) : 0
	};
}
function Sa(e, t) {
	let n = e.hpMax.total, r = Ni(n, t.hp), i = n > 0 ? Math.max(0, Math.min(100, Math.round(r / n * 100))) : 0;
	return {
		value: r,
		max: n,
		temp: t.hp.temp,
		pct: i
	};
}
function Ca(e, t) {
	return {
		speciesName: t.speciesId ? $(t.speciesId, e.names) : null,
		backgroundName: t.backgroundId ? $(t.backgroundId, e.names) : null,
		sizeLabel: t.size ? Mi(t.size) : null
	};
}
function wa(e, t, n) {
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
function Ta(e, t) {
	let n = e.trim();
	if (!/^[+-]?\d+$/.test(n)) return null;
	if (n.startsWith("+") || n.startsWith("-")) {
		let e = Number(n);
		return Number.isSafeInteger(e) ? { delta: e } : null;
	}
	let r = Number(n);
	return !Number.isSafeInteger(r) || r < 0 ? null : Number.isSafeInteger(r - t) ? { delta: r - t } : null;
}
function Ea(e) {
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
			let i = Ta(e, Ni(n.hpMax.total, t.hp));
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
//#region src/projeto-rpg/tabs/ActionsTab.tsx
function Da({ ctx: e }) {
	let { character: t, sheet: n, view: r, canEdit: i, roller: a, setDetail: o, slots: s } = e, [c, l] = u(""), [d, h] = u(!0), g = c.trim().toLowerCase(), _ = n.attacks.filter((e) => g === "" || e.name.toLowerCase().includes(g)), v = r.state.combat?.combatants.some((e) => r.state.tokens[e.tokenId]?.characterId === t.id) ?? !1, y = Object.values(r.state.tokens).filter((e) => e.mapId === r.state.activeMapId && e.characterId !== t.id).map((e) => ({
		id: e.id,
		name: e.name
	})), b = Ni(n.hpMax.total, t.hp), x = n.attackAction ?? {
		attacks: 1,
		pactAttacks: 1
	}, S = s.hitDiceControl !== void 0 || s.resourcesControl !== void 0 || s.heldInspiration !== void 0;
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab actions active",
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
								className: "tidy-table-header-row toggleable theme-dark",
								children: [
									/* @__PURE__ */ m("div", {
										className: "tidy-table-header-cell header-label-cell primary",
										children: [
											/* @__PURE__ */ p("button", {
												type: "button",
												className: `button button-borderless button-icon-only expand-button${d ? " expanded" : ""}`,
												"aria-expanded": d,
												"aria-label": d ? "Recolher ataques" : "Expandir ataques",
												onClick: () => h((e) => !e),
												children: /* @__PURE__ */ p("i", { className: "fas fa-angle-right" })
											}),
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
										className: "tidy-table-header-cell attack-bonus-column",
										children: "Acerto"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell attack-damage-column",
										children: "Dano"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell attack-reach-column",
										children: "Alcance"
									}),
									/* @__PURE__ */ p("div", {
										className: "tidy-table-header-cell header-cell-actions attack-controls-column",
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
									let n = t.damage.bonus.total, r = `${t.damage.dice}${n === 0 ? "" : Oi(n)} ${ki(t.damage.type).toLowerCase()}`, i = t.range ? `${t.range.normal}/${t.range.long} ft` : `${t.reach} ft`, s = `attack:${t.instanceId}`, c = e.favorites.has(s);
									return /* @__PURE__ */ m("div", {
										role: "row",
										className: "tidy-table-row attack-row",
										children: [
											/* @__PURE__ */ m("div", {
												className: "tidy-table-cell primary item-label attack-name-cell",
												children: [/* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-borderless button-icon-only",
													title: c ? "Remover dos favoritos" : "Fixar nos favoritos",
													onClick: () => {
														e.toggleFavorite(s);
													},
													children: /* @__PURE__ */ p("i", { className: `${c ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
												}), /* @__PURE__ */ m("div", {
													className: "item-name flexcol flex1",
													children: [/* @__PURE__ */ p("span", {
														className: "cell-name font-label-medium color-text-default",
														children: t.name
													}), /* @__PURE__ */ m("span", {
														className: "cell-context",
														children: [
															!t.proficient && "Sem proficiência · ",
															t.pact && "Arma do pacto · ",
															t.mastery?.available ? `Maestria: ${Di(t.mastery.property)}` : "",
															t.versatileDice ? ` · Versátil (${t.versatileDice})` : ""
														]
													})]
												})]
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell attack-bonus-column",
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
													children: Oi(t.attack.total)
												})
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell attack-damage-column",
												children: /* @__PURE__ */ m("button", {
													type: "button",
													className: "button-borderless attack-damage-label font-default-small color-text-default",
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
														children: [" ", t.extraDamage.map((e) => `+${e.dice} ${ki(e.type).toLowerCase()}`).join(" ")]
													})]
												})
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell attack-reach-column font-default-small color-text-lighter",
												children: i
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-cell tidy-table-actions attack-controls-column",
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
//#endregion
//#region src/projeto-rpg/components/QuadronePrimitives.tsx
function Oa({ value: e, max: t, variant: n = "hit-points", label: r, title: i, onClick: a }) {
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
function ka({ current: e, max: t, canEdit: n = !1, label: r, onChange: i }) {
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
function Aa({ checked: e, label: t, disabled: n = !1, onChange: r }) {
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
function ja({ sectionKey: e, title: t, icon: n, count: r, open: i, onToggle: a, onContextMenu: o, headerColumns: s, children: c }) {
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
function Ma({ open: e, children: t }) {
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
function Na({ items: e, size: t = "small" }) {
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
function Pa({ title: e, subtitle: t, badge: n, icon: r = "fas fa-star", onClick: i, onUnpin: a, onContextMenu: o }) {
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
function Fa() {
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
function Ia({ value: e, placeholder: t, onChange: n, trailing: r }) {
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
function La(e) {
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
//#endregion
//#region src/projeto-rpg/features/sections-and-columns.ts
function Ra(e, t, n = 220) {
	if (t <= 0) return [...e];
	let r = Math.max(0, t - n), i = e.filter((e) => e.required), a = e.filter((e) => !e.required).sort((e, t) => t.priority - e.priority), o = i.reduce((e, t) => e + t.widthPx, 0), s = new Set(i.map((e) => e.key));
	for (let e of a) o + e.widthPx <= r && (s.add(e.key), o += e.widthPx);
	return e.filter((e) => s.has(e.key));
}
function za(e, t, n) {
	return n ? ae(e, n, t) : `${e}:${t}`;
}
function Ba(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		return t ? JSON.parse(t) : void 0;
	} catch {
		return;
	}
}
function Va(e, t) {
	try {
		globalThis.localStorage?.setItem(e, JSON.stringify(t));
	} catch {}
}
function Ha(e, t) {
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
		n.key === e && n.dirty && Va(e, n.value);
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
var Ua = "tidy5e:projeto-rpg:custom-sections";
function Wa(e) {
	let t = Ba(e);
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
function Ga(e, t) {
	return Wa(za(Ua, e, t));
}
function Ka(e, t, n) {
	Va(za(Ua, e, n), t);
}
function qa(e) {
	let { scope: t } = B(), [n, i] = Ha(za(Ua, e, t), Wa), a = r((e, t) => {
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
var Ja = "tidy5e:projeto-rpg:pins";
function Ya(e) {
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
function Xa(e) {
	let t = Ba(e);
	return Array.isArray(t) ? t.filter(Ya) : [];
}
function Za(e, t) {
	return Xa(za(Ja, e, t));
}
function Qa(e) {
	let { scope: t } = B(), [n, i] = Ha(za(Ja, e, t), Xa);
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
function $a(e) {
	let t = B(), [n] = _e("sectionExpansionState"), i = Object.hasOwn(n, e) ? n[e] ?? {} : {}, a = r((e, t = !0) => Object.hasOwn(i, e) ? i[e] ?? t : t, [i]), o = r((n) => {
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
//#endregion
//#region src/projeto-rpg/components/GoldHeaderUnderline.tsx
function eo() {
	return /* @__PURE__ */ m("div", {
		role: "presentation",
		className: "gold-header-underline",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ p("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "14",
				height: "9",
				viewBox: "0 0 14 9",
				fill: "none",
				children: /* @__PURE__ */ p("path", {
					d: "M0.5 4.42259V7.42259C0.5 7.42259 6 4.42297 14 4.42259C22 4.42221 0.5 4.42259 0.5 4.42259Z",
					stroke: "var(--line-color)"
				})
			}),
			/* @__PURE__ */ p("svg", {
				className: "middle",
				xmlns: "http://www.w3.org/2000/svg",
				height: "9",
				viewBox: "0 0 1 9",
				fill: "none",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ p("path", {
					d: "M0 4.42259H1",
					stroke: "var(--line-color)"
				})
			}),
			/* @__PURE__ */ p("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "14",
				height: "9",
				viewBox: "0 0 14 9",
				fill: "none",
				children: /* @__PURE__ */ p("path", {
					d: "M 0.00338251,4.42259 H 13.5 V 1.42242 C 8.5,3.03931 5.2033825,4.42259 0.00338251,4.42259 Z",
					stroke: "var(--line-color)"
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/AttributesTab.tsx
function to({ ctx: e }) {
	let { character: t, sheet: n, canEdit: r, actions: i, setDetail: a, theme: o } = e, { openMenu: s } = Ji(), { pins: c, togglePin: l } = Qa(t.id), u = Math.ceil(e.abilities.length / 2), d = e.abilities.slice(0, u).flatMap((t, n) => {
		let r = e.abilities[u + n];
		return r ? [t, r] : [t];
	});
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab attributes active",
		"data-tab": "attributes",
		children: /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: [c.length > 0 && /* @__PURE__ */ m("section", {
				className: "tidy-table",
				"data-tidy-section-key": "pins",
				children: [/* @__PURE__ */ p("header", {
					className: "tidy-table-header-row theme-dark",
					children: /* @__PURE__ */ m("div", {
						className: "tidy-table-header-cell header-label-cell primary",
						children: [/* @__PURE__ */ m("h3", { children: [/* @__PURE__ */ p("i", { className: "fas fa-thumbtack" }), " Fixados na Ficha"] }), /* @__PURE__ */ p("span", {
							className: "table-header-count",
							children: c.length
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
					children: c.map((e) => /* @__PURE__ */ p(Pa, {
						title: e.label,
						subtitle: e.subtitle,
						badge: e.badge,
						onUnpin: () => {
							l(e);
						},
						onContextMenu: (t) => {
							s(t, ea({ onRemoveFavorite: () => {
								l(e);
							} }), o);
						}
					}, e.id))
				})]
			}), /* @__PURE__ */ m("div", {
				className: "columns",
				children: [/* @__PURE__ */ p("div", {
					className: "attributes-column",
					children: /* @__PURE__ */ p(ua, {
						ctx: e,
						showFiligree: !0
					})
				}), /* @__PURE__ */ m("div", {
					className: "attributes-column",
					children: [/* @__PURE__ */ m(Ui, {
						className: "saving-throws card",
						children: [/* @__PURE__ */ m("div", {
							className: "card-header use-ability-header flexrow",
							children: [
								/* @__PURE__ */ p("i", { className: "fa-solid fa-shield-heart color-icon-diminished" }),
								/* @__PURE__ */ p("h3", {
									className: "font-label-medium",
									children: "Salvaguardas"
								}),
								/* @__PURE__ */ p("span", {
									className: "modifier-label color-text-lightest font-default-medium flexshrink",
									children: "Mod."
								})
							]
						}), /* @__PURE__ */ m("ul", {
							className: "saving-throws-ability-column unlist use-ability-list",
							children: [d.map((e) => /* @__PURE__ */ m("li", {
								className: "aux-config",
								children: [
									/* @__PURE__ */ p("span", {
										className: "proficiency",
										"data-proficiency": +!!e.saveProficient,
										title: e.saveProficient ? "Proficiente" : "Sem proficiência",
										children: /* @__PURE__ */ p("i", { className: e.saveProficient ? "fas fa-circle" : "far fa-circle" })
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-borderless use-ability-roll-button",
										disabled: !r,
										"data-tidy-sheet-part": "ability-save-roller",
										onClick: () => i.rollSave(e.key),
										children: e.label
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "modifier button button-borderless",
										title: "Ver a conta",
										onClick: () => a({
											title: e.label,
											stat: e.saveStat,
											signedTotal: !0
										}),
										children: [/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-lightest",
											children: e.save.sign
										}), /* @__PURE__ */ p("span", {
											className: "font-data-medium",
											children: e.save.value
										})]
									})
								]
							}, e.key)), (n.spellcasting.classes.length > 0 || n.spellcasting.granted.length > 0) && /* @__PURE__ */ m("li", {
								className: "aux-config",
								children: [
									/* @__PURE__ */ p("i", {
										className: e.isConcentrating ? "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse" : "fas fa-head-side-brain color-text-gold",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ m("button", {
										type: "button",
										className: "button button-borderless use-ability-roll-button",
										disabled: !r,
										onClick: () => i.rollConcentration(),
										children: ["Concentração", e.isConcentrating ? " (Ativa)" : ""]
									}),
									/* @__PURE__ */ m("span", {
										className: "modifier",
										children: [/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-lightest",
											children: e.concentrationSave.sign
										}), /* @__PURE__ */ p("span", {
											className: "font-data-medium",
											children: e.concentrationSave.value
										})]
									})
								]
							})]
						})]
					}), /* @__PURE__ */ m("section", {
						className: "character-traits",
						children: [/* @__PURE__ */ p("div", {
							className: "flexrow space-between character-traits-header",
							children: /* @__PURE__ */ m("div", {
								className: "character-traits-title",
								children: [/* @__PURE__ */ p("h3", {
									className: "font-title-small",
									children: "Traços do Personagem"
								}), /* @__PURE__ */ p(eo, {})]
							})
						}), /* @__PURE__ */ p(da, {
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
var no = () => ({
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
}), ro = (e, t, n) => Number.isSafeInteger(e) && e >= t && e <= n, io = (e) => e >= 17 ? 6 : e >= 13 ? 5 : e >= 9 ? 4 : e >= 5 ? 2 : 0;
function ao(e) {
	switch (e.kind) {
		case "manual": return "Resultado manual";
		case "gold": return `${e.gp} PO`;
		case "defenders": return `${e.count} defensor(es)`;
		case "item": return `${e.quantity} × ${e.itemId}`;
	}
}
function oo(e) {
	let { reward: t } = e;
	return !!e.name.trim() && ro(e.minimumLevel, 1, 20) && ro(e.hirelings, 0, 100) && ro(e.costGp, 0, 1e6) && ro(e.days, 0, 3650) && ro(e.orderCostGp, 0, 1e6) && (e.kind === "basic" ? e.order === null && t.kind === "manual" && e.orderCostGp === 0 : e.minimumLevel >= 5 && e.hirelings > 0 && e.order !== null) && (t.kind !== "gold" || ro(t.gp, 1, 1e6)) && (t.kind !== "defenders" || e.order === "Recruit" && ro(t.count, 1, 100)) && (t.kind !== "item" || !!t.itemId.trim() && ro(t.quantity, 1, 9999));
}
function so({ catalog: e, bastion: t, busy: n, combat: r, level: i, run: a }) {
	let o = Object.values(e), [s, c] = u(""), l = e[s], [d, h] = u(null), g = t.facilities.filter((e) => e.kind === "special").length, _ = !!d && d.id !== null && e[d.id]?.revision !== d.revision, v = !!l && i >= l.minimumLevel && t.facilities.length < 24 && (l.kind === "basic" || g < io(i)), y = (e) => h((t) => t && {
		...t,
		details: {
			...t.details,
			...e
		}
	}), b = (e) => {
		if (!e) {
			h({
				id: null,
				revision: null,
				details: no()
			});
			return;
		}
		let { id: t, revision: n, ...r } = e;
		h({
			id: t,
			revision: n,
			details: r
		});
	};
	return /* @__PURE__ */ m("details", {
		className: "tidy5e-embedded-panel",
		children: [
			/* @__PURE__ */ m("summary", { children: [
				"Catálogo de instalações (",
				o.length,
				"/40)"
			] }),
			/* @__PURE__ */ m("p", {
				className: "color-text-lighter",
				children: [
					"Modelos da campanha (não catálogo oficial). Nível ",
					i,
					" · Instalações especiais: ",
					g,
					"/",
					io(i),
					". As regras são copiadas ao adquirir uma instalação."
				]
			}),
			/* @__PURE__ */ m("label", { children: ["Modelo", /* @__PURE__ */ m("select", {
				value: s,
				disabled: n || d !== null,
				onChange: (e) => c(e.target.value),
				children: [/* @__PURE__ */ p("option", {
					value: "",
					children: "Selecionar…"
				}), o.map((e) => /* @__PURE__ */ m("option", {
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
			l && /* @__PURE__ */ m("p", { children: [
				l.kind === "special" ? "Especial" : "Básica",
				" · ",
				l.days,
				" dia(s) · ",
				l.hirelings,
				" ajudante(s) · ",
				l.order ?? "Sem ordem",
				" · ",
				ao(l.reward),
				" · Custo por ordem: ",
				l.orderCostGp,
				" PO"
			] }),
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [
					/* @__PURE__ */ p("button", {
						type: "button",
						disabled: n || r || !v || d !== null,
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
					/* @__PURE__ */ p("button", {
						type: "button",
						disabled: n || d !== null || o.length >= 40,
						onClick: () => b(),
						children: "Novo modelo"
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						disabled: n || !l || d !== null,
						onClick: () => {
							l && b(l);
						},
						children: "Editar modelo"
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						disabled: n || !l || d !== null,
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
			d && /* @__PURE__ */ m("form", {
				className: "flexcol",
				style: { gap: "0.4rem" },
				onSubmit: (e) => {
					if (e.preventDefault(), n || _ || !oo(d.details)) return;
					let t = {
						...d.details,
						name: d.details.name.trim()
					};
					a(d.id !== null && d.revision !== null ? {
						kind: "bastion.template.update",
						data: {
							templateId: d.id,
							expectedRevision: d.revision,
							definition: t
						}
					} : {
						kind: "bastion.template.create",
						data: t
					}).then((e) => {
						e && h(null);
					});
				},
				children: [
					_ && /* @__PURE__ */ p("p", {
						role: "alert",
						children: "Modelo alterado ou removido. Descarte o rascunho."
					}),
					/* @__PURE__ */ m("fieldset", {
						disabled: n || _,
						className: "flexcol",
						children: [
							/* @__PURE__ */ m("label", { children: ["Nome", /* @__PURE__ */ p("input", {
								required: !0,
								maxLength: 100,
								value: d.details.name,
								onChange: (e) => y({ name: e.target.value })
							})] }),
							/* @__PURE__ */ m("label", { children: ["Tipo", /* @__PURE__ */ m("select", {
								value: d.details.kind,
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
								children: [/* @__PURE__ */ p("option", {
									value: "basic",
									children: "Básica"
								}), /* @__PURE__ */ p("option", {
									value: "special",
									children: "Especial"
								})]
							})] }),
							/* @__PURE__ */ m("label", { children: ["Tamanho", /* @__PURE__ */ m("select", {
								value: d.details.size,
								onChange: (e) => {
									let t = e.target.value;
									(t === "cramped" || t === "roomy" || t === "vast") && y({ size: t });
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
							})] }),
							/* @__PURE__ */ m("label", { children: ["Nível mínimo", /* @__PURE__ */ p("input", {
								required: !0,
								type: "number",
								min: d.details.kind === "special" ? 5 : 1,
								max: 20,
								value: d.details.minimumLevel,
								onChange: (e) => y({ minimumLevel: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ m("label", { children: ["Ajudantes", /* @__PURE__ */ p("input", {
								required: !0,
								type: "number",
								min: +(d.details.kind === "special"),
								max: 100,
								value: d.details.hirelings,
								onChange: (e) => y({ hirelings: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ m("label", { children: ["Custo da construção (PO)", /* @__PURE__ */ p("input", {
								required: !0,
								type: "number",
								min: 0,
								max: 1e6,
								value: d.details.costGp,
								onChange: (e) => y({ costGp: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ m("label", { children: ["Duração (dias)", /* @__PURE__ */ p("input", {
								required: !0,
								type: "number",
								min: 0,
								max: 3650,
								value: d.details.days,
								onChange: (e) => y({ days: Number(e.target.value) })
							})] }),
							d.details.kind === "special" && /* @__PURE__ */ m(f, { children: [
								/* @__PURE__ */ m("label", { children: ["Ordem", /* @__PURE__ */ p("select", {
									value: d.details.order ?? "",
									onChange: (e) => {
										let t = j.find((t) => t === e.target.value);
										t && y({
											order: t,
											...t !== "Recruit" && d.details.reward.kind === "defenders" ? { reward: { kind: "manual" } } : {}
										});
									},
									children: j.map((e) => /* @__PURE__ */ p("option", {
										value: e,
										children: e
									}, e))
								})] }),
								/* @__PURE__ */ m("label", { children: ["Custo por ordem (PO)", /* @__PURE__ */ p("input", {
									required: !0,
									type: "number",
									min: 0,
									max: 1e6,
									value: d.details.orderCostGp,
									onChange: (e) => y({ orderCostGp: Number(e.target.value) })
								})] }),
								/* @__PURE__ */ m("label", { children: ["Recompensa", /* @__PURE__ */ m("select", {
									value: d.details.reward.kind,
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
										/* @__PURE__ */ p("option", {
											value: "manual",
											children: "Manual"
										}),
										/* @__PURE__ */ p("option", {
											value: "gold",
											children: "Ouro"
										}),
										d.details.order === "Recruit" && /* @__PURE__ */ p("option", {
											value: "defenders",
											children: "Defensores"
										}),
										/* @__PURE__ */ p("option", {
											value: "item",
											children: "Item mundano"
										})
									]
								})] }),
								d.details.reward.kind === "gold" && /* @__PURE__ */ m("label", { children: ["PO recebidas", /* @__PURE__ */ p("input", {
									required: !0,
									type: "number",
									min: 1,
									max: 1e6,
									value: d.details.reward.gp,
									onChange: (e) => y({ reward: {
										kind: "gold",
										gp: Number(e.target.value)
									} })
								})] }),
								d.details.reward.kind === "defenders" && /* @__PURE__ */ m("label", { children: ["Defensores recrutados", /* @__PURE__ */ p("input", {
									required: !0,
									type: "number",
									min: 1,
									max: 100,
									value: d.details.reward.count,
									onChange: (e) => y({ reward: {
										kind: "defenders",
										count: Number(e.target.value)
									} })
								})] }),
								d.details.reward.kind === "item" && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("label", { children: ["ID do item no compêndio", /* @__PURE__ */ p("input", {
									required: !0,
									maxLength: 100,
									value: d.details.reward.itemId,
									onChange: (e) => {
										d.details.reward.kind === "item" && y({ reward: {
											...d.details.reward,
											itemId: e.target.value
										} });
									}
								})] }), /* @__PURE__ */ m("label", { children: ["Quantidade", /* @__PURE__ */ p("input", {
									required: !0,
									type: "number",
									min: 1,
									max: 9999,
									value: d.details.reward.quantity,
									onChange: (e) => {
										d.details.reward.kind === "item" && y({ reward: {
											...d.details.reward,
											quantity: Number(e.target.value)
										} });
									}
								})] })] })
							] }),
							/* @__PURE__ */ p("button", {
								type: "submit",
								disabled: !oo(d.details),
								children: "Salvar modelo"
							})
						]
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						disabled: n,
						onClick: () => h(null),
						children: "Descartar"
					})
				]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/BastionTab.tsx
var co = {
	cramped: "Apertada",
	roomy: "Espaçosa",
	vast: "Vasta"
}, lo = {
	Craft: "Fabricar",
	Empower: "Fortalecer",
	Harvest: "Colher",
	Maintain: "Manter",
	Recruit: "Recrutar",
	Research: "Pesquisar",
	Trade: "Comerciar"
}, uo = () => ({
	name: "",
	kind: "special",
	size: "roomy",
	hirelings: 0,
	defenders: 0,
	disabled: !1,
	notes: ""
}), fo = (e, t) => Number.isSafeInteger(e) && e >= 0 && e <= t, po = (e) => !!e.name.trim() && fo(e.hirelings, 100) && fo(e.defenders, 100), mo = (e) => ({
	bastionId: e.id,
	expectedRevision: e.revision
}), ho = (e) => ({
	name: e.name,
	kind: e.kind,
	size: e.size,
	hirelings: e.hirelings,
	defenders: e.defenders,
	disabled: e.disabled,
	notes: e.notes
});
function go({ value: e, change: t, fixedType: n = !1, underConstruction: r = !1 }) {
	let i = (n) => t({
		...e,
		...n
	});
	return /* @__PURE__ */ m("div", {
		className: "flexcol",
		style: { gap: "0.4rem" },
		children: [
			/* @__PURE__ */ m("label", { children: ["Nome", /* @__PURE__ */ p("input", {
				required: !0,
				maxLength: 100,
				value: e.name,
				onChange: (e) => i({ name: e.target.value })
			})] }),
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ m("label", { children: ["Tipo", /* @__PURE__ */ m("select", {
					disabled: n,
					value: e.kind,
					onChange: (e) => i({ kind: e.target.value === "basic" ? "basic" : "special" }),
					children: [/* @__PURE__ */ p("option", {
						value: "basic",
						children: "Básica"
					}), /* @__PURE__ */ p("option", {
						value: "special",
						children: "Especial"
					})]
				})] }), /* @__PURE__ */ m("label", { children: ["Tamanho", /* @__PURE__ */ m("select", {
					disabled: n,
					value: e.size,
					onChange: (e) => {
						let t = e.target.value;
						(t === "cramped" || t === "roomy" || t === "vast") && i({ size: t });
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
				})] })]
			}),
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [
					/* @__PURE__ */ m("label", { children: ["Ajudantes", /* @__PURE__ */ p("input", {
						type: "number",
						min: 0,
						max: 100,
						step: 1,
						disabled: r,
						value: e.hirelings,
						onChange: (e) => i({ hirelings: Number(e.target.value) })
					})] }),
					/* @__PURE__ */ m("label", { children: ["Defensores", /* @__PURE__ */ p("input", {
						type: "number",
						min: 0,
						max: 100,
						step: 1,
						disabled: r,
						value: e.defenders,
						onChange: (e) => i({ defenders: Number(e.target.value) })
					})] }),
					/* @__PURE__ */ m("label", { children: [/* @__PURE__ */ p("input", {
						type: "checkbox",
						checked: e.disabled,
						onChange: (e) => i({ disabled: e.target.checked })
					}), " Desativada"] })
				]
			}),
			/* @__PURE__ */ m("label", { children: ["Notas", /* @__PURE__ */ p("textarea", {
				rows: 3,
				maxLength: 2e3,
				value: e.notes,
				onChange: (e) => i({ notes: e.target.value })
			})] })
		]
	});
}
function _o({ bastion: e, facility: t, gm: n, canOrder: r, busy: i, run: a }) {
	let [o, s] = u(null), c = o !== null && o.revision !== e.revision, l = !t.disabled && t.daysRemaining === 0 && t.kind === "special" && t.hirelings >= Math.max(1, t.template?.hirelings ?? 1);
	return /* @__PURE__ */ m("section", {
		className: "tidy5e-embedded-panel flexcol",
		style: { gap: "0.4rem" },
		children: [
			/* @__PURE__ */ m("strong", { children: [
				t.name,
				" · ",
				t.kind === "basic" ? "Básica" : "Especial",
				" · ",
				co[t.size]
			] }),
			/* @__PURE__ */ m("span", {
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
			t.template && /* @__PURE__ */ m("p", {
				className: "color-text-lighter",
				children: [
					"Modelo: ",
					t.template.name,
					" (rev. ",
					t.template.revision,
					") · ",
					ao(t.template.reward),
					" · Custo por ordem: ",
					t.template.orderCostGp,
					" PO"
				]
			}),
			t.notes && /* @__PURE__ */ p("p", {
				style: {
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: t.notes
			}),
			t.kind === "special" && /* @__PURE__ */ m("label", { children: ["Ordem", /* @__PURE__ */ m("select", {
				"aria-label": `Ordem de ${t.name}`,
				disabled: !r || i || !l && t.order === null,
				value: t.order ?? "",
				onChange: (n) => {
					let r = j.find((e) => e === n.target.value) ?? null;
					(r === null || l) && a({
						kind: "bastion.order",
						data: {
							...mo(e),
							facilityId: t.id,
							order: r
						}
					});
				},
				children: [/* @__PURE__ */ p("option", {
					value: "",
					children: "Sem ordem"
				}), j.filter((e) => !t.template || t.template.order === e).map((e) => /* @__PURE__ */ p("option", {
					value: e,
					children: lo[e]
				}, e))]
			})] }),
			n && /* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ p("button", {
					type: "button",
					disabled: i || o !== null,
					onClick: () => s({
						revision: e.revision,
						details: ho(t)
					}),
					children: "Editar pessoal e notas"
				}), /* @__PURE__ */ p("button", {
					type: "button",
					disabled: i || t.order !== null || o !== null,
					onClick: () => {
						window.confirm("Remover a instalação sem reembolso?") && a({
							kind: "bastion.facility.remove",
							data: {
								...mo(e),
								facilityId: t.id
							}
						});
					},
					children: "Remover"
				})]
			}),
			n && o && /* @__PURE__ */ m("form", {
				onSubmit: (n) => {
					n.preventDefault(), !(i || c || !po(o.details)) && a({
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
					c && /* @__PURE__ */ p("p", {
						role: "alert",
						children: "Bastião alterado. Descarte o rascunho para editar a versão atual."
					}),
					/* @__PURE__ */ p("fieldset", {
						disabled: i || c,
						children: /* @__PURE__ */ p(go, {
							value: o.details,
							change: (e) => s({
								...o,
								details: e
							}),
							fixedType: !0,
							underConstruction: t.daysRemaining > 0
						})
					}),
					/* @__PURE__ */ p("button", {
						type: "submit",
						disabled: i || c || !po(o.details),
						children: "Salvar"
					}),
					/* @__PURE__ */ p("button", {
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
function vo({ bastion: e, ctx: t, busy: n, run: r }) {
	let [i, a] = u(null), [o, s] = u(uo), [c, l] = u(0), [d, f] = u(0), [h, g] = u(null), _ = t.view.state.combat !== null, v = e.facilities.filter((e) => e.order !== null && !e.disabled && e.daysRemaining === 0), y = v.filter((e) => !e.template || e.template.reward.kind === "manual"), b = v.filter((e) => e.template && e.template.reward.kind !== "manual"), x = i ?? {
		revision: e.revision,
		name: e.name,
		description: e.description
	}, S = x.revision !== e.revision, C = h !== null && h.revision !== e.revision, w = po(o) && fo(c, 1e6) && fo(d, 3650) && (d === 0 || o.hirelings === 0 && o.defenders === 0);
	return /* @__PURE__ */ m("div", {
		className: "flexcol",
		style: { gap: "0.8rem" },
		children: [
			/* @__PURE__ */ m("details", {
				className: "tidy5e-embedded-panel",
				children: [/* @__PURE__ */ p("summary", { children: "Cadastro do bastião" }), /* @__PURE__ */ m("form", {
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
						S && /* @__PURE__ */ p("p", {
							role: "alert",
							children: "Bastião alterado. Descarte o rascunho."
						}),
						/* @__PURE__ */ m("fieldset", {
							disabled: n || S,
							children: [/* @__PURE__ */ m("label", { children: ["Nome", /* @__PURE__ */ p("input", {
								required: !0,
								maxLength: 100,
								value: x.name,
								onChange: (e) => a({
									...x,
									name: e.target.value
								})
							})] }), /* @__PURE__ */ m("label", { children: ["Descrição", /* @__PURE__ */ p("textarea", {
								maxLength: 4e3,
								rows: 4,
								value: x.description,
								onChange: (e) => a({
									...x,
									description: e.target.value
								})
							})] })]
						}),
						/* @__PURE__ */ m("div", {
							className: "flexrow",
							children: [
								/* @__PURE__ */ p("button", {
									type: "submit",
									disabled: n || S || i === null || !x.name.trim(),
									children: "Salvar"
								}),
								/* @__PURE__ */ p("button", {
									type: "button",
									disabled: n || i === null,
									onClick: () => a(null),
									children: "Descartar"
								}),
								/* @__PURE__ */ p("button", {
									type: "button",
									disabled: n || e.facilities.length > 0 || i !== null,
									onClick: () => {
										window.confirm("Excluir o bastião e seu histórico?") && r({
											kind: "bastion.remove",
											data: mo(e)
										});
									},
									children: "Excluir bastião"
								})
							]
						})
					]
				})]
			}),
			t.view.state.bastionCatalog !== void 0 && /* @__PURE__ */ p(so, {
				catalog: t.view.state.bastionCatalog,
				bastion: e,
				busy: n,
				combat: _,
				level: t.sheet.level,
				run: r
			}),
			/* @__PURE__ */ m("details", {
				className: "tidy5e-embedded-panel",
				children: [
					/* @__PURE__ */ p("summary", { children: "Construção manual (exceção do mestre)" }),
					/* @__PURE__ */ p("p", {
						className: "color-text-lighter",
						children: "O mestre define custo, duração e requisitos. O custo será debitado da bolsa principal do personagem. Use zero para uma instalação já existente."
					}),
					/* @__PURE__ */ p("form", {
						className: "flexcol",
						onSubmit: (t) => {
							t.preventDefault(), !(!w || n || _ || e.facilities.length >= 24) && window.confirm(`Cadastrar instalação por ${c} PO e ${d} dia(s)?`) && r({
								kind: "bastion.build",
								data: {
									...mo(e),
									...o,
									costGp: c,
									days: d
								}
							}).then((e) => {
								e && (s(uo()), l(0), f(0));
							});
						},
						children: /* @__PURE__ */ m("fieldset", {
							disabled: n || _ || e.facilities.length >= 24,
							children: [
								/* @__PURE__ */ m("div", {
									className: "flexrow",
									children: [/* @__PURE__ */ m("label", { children: ["Custo (PO)", /* @__PURE__ */ p("input", {
										type: "number",
										min: 0,
										max: 1e6,
										step: 1,
										value: c,
										onChange: (e) => l(Number(e.target.value))
									})] }), /* @__PURE__ */ m("label", { children: ["Dias de obra", /* @__PURE__ */ p("input", {
										type: "number",
										min: 0,
										max: 3650,
										step: 1,
										value: d,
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
								/* @__PURE__ */ p(go, {
									value: o,
									change: s,
									underConstruction: d > 0
								}),
								/* @__PURE__ */ p("button", {
									type: "submit",
									disabled: !w,
									children: "Cadastrar instalação"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ m("section", {
				className: "tidy5e-embedded-panel flexcol",
				children: [
					/* @__PURE__ */ p("h3", { children: "Turno do bastião" }),
					/* @__PURE__ */ m("p", { children: [v.length, " ordem(ns) aguardando resolução. Cada turno avança sete dias de construção; o Host aplica recompensas configuradas e o mestre registra os demais resultados."] }),
					h ? /* @__PURE__ */ m("form", {
						className: "flexcol",
						onSubmit: (t) => {
							if (t.preventDefault(), C || n || _) return;
							let i = y.map((e) => ({
								facilityId: e.id,
								outcome: h.results[e.id]?.trim() ?? ""
							}));
							i.some((e) => !e.outcome) || window.confirm("Resolver ordens e avançar sete dias?") && r({
								kind: "bastion.turn",
								data: {
									bastionId: e.id,
									expectedRevision: h.revision,
									notes: h.notes,
									results: i
								}
							}).then((e) => {
								e && g(null);
							});
						},
						children: [
							C && /* @__PURE__ */ p("p", {
								role: "alert",
								children: "Bastião alterado durante a preparação. Cancele e revise as ordens."
							}),
							/* @__PURE__ */ m("fieldset", {
								disabled: n || _ || C,
								children: [
									y.map((e) => /* @__PURE__ */ m("label", { children: [
										e.name,
										" — ",
										e.order === null ? "" : lo[e.order],
										/* @__PURE__ */ p("textarea", {
											required: !0,
											maxLength: 500,
											value: h.results[e.id] ?? "",
											onChange: (t) => g({
												...h,
												results: {
													...h.results,
													[e.id]: t.target.value
												}
											})
										})
									] }, e.id)),
									b.map((e) => /* @__PURE__ */ m("p", { children: [
										e.name,
										": ",
										e.template ? ao(e.template.reward) : "—",
										" · Custo: ",
										e.template?.orderCostGp ?? 0,
										" PO (automático)"
									] }, e.id)),
									/* @__PURE__ */ m("label", { children: ["Eventos e observações", /* @__PURE__ */ p("textarea", {
										maxLength: 1e3,
										rows: 3,
										value: h.notes,
										onChange: (e) => g({
											...h,
											notes: e.target.value
										})
									})] }),
									/* @__PURE__ */ p("button", {
										type: "submit",
										disabled: y.some((e) => !h.results[e.id]?.trim()),
										children: "Resolver turno"
									})
								]
							}),
							/* @__PURE__ */ p("button", {
								type: "button",
								disabled: n,
								onClick: () => g(null),
								children: "Cancelar"
							})
						]
					}) : /* @__PURE__ */ p("button", {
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
function yo({ ctx: e }) {
	let { view: t, character: n, adapter: r, isGm: i, canEdit: a } = e, [o, s] = u(""), [c, d] = u(!1), [h, g] = u(null), _ = l(!1), v = t.state.bastions, y = Object.values(v ?? {}).find((e) => e.characterId === n.id);
	async function b(e) {
		if (_.current || !i && !(a && e.kind === "bastion.order")) return !1;
		_.current = !0, d(!0), g(null);
		try {
			let t = await r.mutateBastion(e);
			return g(t), t === null;
		} catch (e) {
			return g(e instanceof Error ? e.message : String(e)), !1;
		} finally {
			_.current = !1, d(!1);
		}
	}
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab active",
		"data-tab": "bastion",
		children: /* @__PURE__ */ m("div", {
			className: "tab-content flexcol",
			style: { gap: "0.6rem" },
			children: [h && /* @__PURE__ */ p("p", {
				role: "alert",
				className: "color-text-warning",
				children: h
			}), v === void 0 ? /* @__PURE__ */ p("p", { children: "Este Host ainda não oferece bastiões sincronizados. As anotações locais antigas não foram apagadas." }) : y ? /* @__PURE__ */ m(f, { children: [
				/* @__PURE__ */ p("h3", { children: y.name }),
				/* @__PURE__ */ p("p", {
					style: { whiteSpace: "pre-wrap" },
					children: y.description
				}),
				/* @__PURE__ */ m("p", { children: [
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
				/* @__PURE__ */ p("p", {
					className: "color-text-lighter",
					children: "Dados compartilhados com a mesa. Modelos configurados pelo mestre automatizam os benefícios suportados; as demais instalações exigem arbitragem."
				}),
				y.facilities.map((e) => /* @__PURE__ */ p(_o, {
					bastion: y,
					facility: e,
					gm: i,
					canOrder: a || i,
					busy: c,
					run: b
				}, e.id)),
				i && /* @__PURE__ */ p(vo, {
					bastion: y,
					ctx: e,
					busy: c,
					run: b
				}, y.id),
				/* @__PURE__ */ m("details", {
					className: "tidy5e-embedded-panel",
					children: [
						/* @__PURE__ */ p("summary", { children: "Histórico dos últimos 12 turnos" }),
						[...y.history].reverse().map((e) => /* @__PURE__ */ m("article", { children: [
							/* @__PURE__ */ m("h4", { children: ["Turno ", e.turn] }),
							e.completed.length > 0 && /* @__PURE__ */ m("p", { children: ["Obras concluídas: ", e.completed.join(", ")] }),
							e.results.map((e) => /* @__PURE__ */ m("p", { children: [
								/* @__PURE__ */ m("strong", { children: [
									e.facilityName,
									" — ",
									lo[e.order],
									":"
								] }),
								" ",
								e.outcome
							] }, e.facilityId)),
							/* @__PURE__ */ p("p", {
								style: { whiteSpace: "pre-wrap" },
								children: e.notes
							})
						] }, e.turn)),
						y.history.length === 0 && /* @__PURE__ */ p("p", { children: "Nenhum turno resolvido." })
					]
				})
			] }) : /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("p", { children: "Nenhum bastião cadastrado para este personagem." }), i && /* @__PURE__ */ m("form", {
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
				children: [/* @__PURE__ */ m("label", { children: ["Nome", /* @__PURE__ */ p("input", {
					required: !0,
					maxLength: 100,
					value: o,
					onChange: (e) => s(e.target.value)
				})] }), /* @__PURE__ */ p("button", {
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
var bo = (e) => A.indexOf(e) < 6 ? 4e3 : 120;
function xo(e) {
	let t = typeof e == "object" && e ? e : {};
	return Object.fromEntries(A.map((e) => [e, typeof t[e] == "string" ? t[e] : ""]));
}
function So(e, t) {
	return e.filter(({ field: e, expected: n, value: r }) => (t[e] ?? "") !== n && (t[e] ?? "") !== r).map(({ field: e }) => e);
}
function Co(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "[]");
		if (!Array.isArray(t)) return [];
		let n = /* @__PURE__ */ new Map();
		for (let e of t) {
			if (typeof e != "object" || !e) continue;
			let t = e;
			t.field !== void 0 && A.includes(t.field) && typeof t.expected == "string" && typeof t.value == "string" && (t.expected.length > bo(t.field) || t.value.length > bo(t.field) || n.set(t.field, {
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
function wo(e, t, n, r, i, o) {
	let [s, c] = u(() => Co(e)), [d, f] = u(!1), p = l(!1), [m, h] = u(null), g = xo(n), _ = s.filter((e) => e.value !== (n?.[e.field] ?? ""));
	if (i && n !== void 0) for (let { field: e, value: t } of _) g[e] = t;
	let v = n === void 0 ? [] : So(_, n), y = i && n !== void 0, b = y && A.some((e) => r[e].length > 0 && r[e].length <= bo(e) && !g[e]);
	a(() => {
		if (y) try {
			s.length ? globalThis.localStorage?.setItem(e, JSON.stringify(s)) : globalThis.localStorage?.removeItem(e);
		} catch {}
	}, [
		e,
		s,
		y
	]);
	function x(e, t) {
		!y || p.current || t.length > bo(e) || (h(null), c((r) => {
			let i = r.find((t) => t.field === e)?.expected ?? n[e] ?? "", a = r.filter((t) => t.field !== e);
			return t === (n[e] ?? "") ? a : [...a, {
				field: e,
				expected: i,
				value: t
			}];
		}));
	}
	function S() {
		y && !p.current && c((e) => [...e, ...A.flatMap((t) => !e.some((e) => e.field === t) && !n[t] && r[t] && r[t].length <= bo(t) ? [{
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
				let e = await o.updateBiography(t, _);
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
		busy: d,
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
var To = [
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
], Eo = [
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
], Do = [{
	field: "appearance",
	icon: "fa-image-portrait",
	label: "Aparência"
}, {
	field: "biography",
	icon: "fa-book-user",
	label: "Biografia"
}];
function Oo({ ctx: e }) {
	let { bioStub: t, setBioStubField: n, unlocked: r, setUnlocked: i, canEdit: a, biographyEditor: s } = e, c = o(), l = r && a && !s?.busy, [d, f] = u(/* @__PURE__ */ new Set()), h = Do.some(({ field: e }) => t[e] !== ""), g = Eo.some(({ field: e }) => t[e] !== ""), _ = To.some(({ field: e }) => t[e] !== ""), v = !h && !g && !_, y = (e) => {
		f((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, b = (e) => {
		let i = !d.has(e.field), a = t[e.field];
		return a === "" && !r ? null : /* @__PURE__ */ m("article", {
			className: "biography-editor-container collapsible-editor",
			"data-prop": e.field,
			children: [/* @__PURE__ */ m("div", {
				className: "biography-editor-title",
				children: [/* @__PURE__ */ p("h3", {
					className: "font-title-small flexrow",
					children: /* @__PURE__ */ m("button", {
						type: "button",
						className: "title unbutton",
						"aria-expanded": i,
						onClick: () => {
							y(e.field);
						},
						children: [
							/* @__PURE__ */ p("i", { className: `fa-solid ${e.icon} flexshrink` }),
							/* @__PURE__ */ p("span", {
								className: "flex1",
								children: e.label
							}),
							a !== "" && /* @__PURE__ */ p("i", { className: `fas fa-angle-right fa-fw expand-indicator${i ? " expanded" : ""}` })
						]
					})
				}), /* @__PURE__ */ p(eo, {})]
			}), i && /* @__PURE__ */ p("div", {
				className: "editor",
				children: l ? /* @__PURE__ */ p("textarea", {
					rows: 3,
					"aria-label": e.label,
					maxLength: bo(e.field),
					className: "flex1",
					placeholder: `Escrever ${e.label.toLowerCase()}…`,
					value: a,
					onChange: (t) => {
						n(e.field, t.target.value);
					}
				}) : /* @__PURE__ */ p("div", {
					"data-target": e.field,
					className: "user-select-text",
					style: { whiteSpace: "pre-wrap" },
					children: a
				})
			})]
		}, e.field);
	};
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab biography active",
		"data-tab": "biography",
		children: /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: [
				s?.supported ? /* @__PURE__ */ m("div", {
					className: "flexcol",
					style: {
						gap: "0.4rem",
						marginBottom: "0.75rem"
					},
					children: [
						/* @__PURE__ */ p("span", {
							className: "color-text-lighter",
							children: "Biografia privada, sincronizada com o Host. Somente o dono e o mestre podem acessar."
						}),
						s.hasLegacy && a && /* @__PURE__ */ p("button", {
							type: "button",
							disabled: s.busy,
							onClick: s.importLegacy,
							children: "Importar campos locais vazios na ficha"
						}),
						s.conflicts.length > 0 && /* @__PURE__ */ m("div", {
							role: "alert",
							className: "flexcol",
							children: [/* @__PURE__ */ m("span", { children: [
								"Outro editor alterou: ",
								s.conflicts.join(", "),
								". Descarte ou confirme que deseja manter o rascunho antes de salvar."
							] }), /* @__PURE__ */ p("button", {
								type: "button",
								disabled: s.busy,
								onClick: s.rebase,
								children: "Manter rascunho sobre a versão atual"
							})]
						}),
						s.error && /* @__PURE__ */ p("p", {
							role: "alert",
							children: s.error
						}),
						a && s.dirty && /* @__PURE__ */ m("div", {
							className: "flexrow",
							children: [/* @__PURE__ */ p("button", {
								type: "button",
								className: "button button-primary",
								disabled: s.busy || s.conflicts.length > 0,
								onClick: () => {
									s.save();
								},
								children: s.busy ? "Salvando…" : "Salvar biografia"
							}), /* @__PURE__ */ p("button", {
								type: "button",
								disabled: s.busy,
								onClick: s.discard,
								children: "Descartar rascunho"
							})]
						})
					]
				}) : a ? /* @__PURE__ */ p("div", {
					className: "tidy5e-stub-banner",
					children: "Host anterior: alterações ficam apenas neste navegador."
				}) : /* @__PURE__ */ p("p", {
					className: "color-text-lighter",
					children: "Biografia privada indisponível."
				}),
				v && !r && a && /* @__PURE__ */ p("div", {
					className: "biography-empty empty-state-container",
					children: /* @__PURE__ */ m("button", {
						type: "button",
						className: "button button-tertiary",
						onClick: () => i(!0),
						children: [/* @__PURE__ */ p("i", { className: "fas fa-feather" }), " Modo Edição"]
					})
				}),
				(h || r) && /* @__PURE__ */ p("div", {
					className: "tidy-tab-column flexcol",
					children: Do.map(b)
				}),
				/* @__PURE__ */ m("div", {
					className: "tidy-tab-row flexrow",
					children: [(g || r) && /* @__PURE__ */ p("div", {
						className: "tidy-tab-column flexcol",
						children: Eo.map(b)
					}), (_ || r) && /* @__PURE__ */ m("div", {
						className: "tidy-tab-column flexcol",
						children: [/* @__PURE__ */ m("div", {
							className: "biography-editor-title title-underlined",
							children: [/* @__PURE__ */ m("h3", {
								className: "font-title-small flexrow",
								children: [/* @__PURE__ */ p("i", { className: "fa-solid fa-address-card flexshrink" }), /* @__PURE__ */ p("span", {
									className: "flex1",
									children: "Características Físicas"
								})]
							}), /* @__PURE__ */ p(eo, {})]
						}), /* @__PURE__ */ p("ul", {
							className: "biography-entries",
							children: To.filter(({ field: e }) => r || t[e] !== "").map(({ field: e, label: r }) => /* @__PURE__ */ m("li", {
								className: "form-group",
								children: [/* @__PURE__ */ p("label", {
									className: "biography-entry-label",
									htmlFor: `${c}-${e}`,
									children: r
								}), /* @__PURE__ */ p("div", {
									className: "form-fields",
									children: /* @__PURE__ */ p("input", {
										id: `${c}-${e}`,
										maxLength: bo(e),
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
				a && !r && /* @__PURE__ */ p("div", {
					className: "sheet-footer flexrow biography-footer",
					children: /* @__PURE__ */ p("div", {
						className: "footer-content-right flexrow",
						children: /* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-icon-only button-primary flexshrink",
							"aria-label": "Editar biografia",
							title: "Editar biografia",
							onClick: () => {
								i(!0);
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-feather" })
						})
					})
				})
			]
		})
	});
}
//#endregion
//#region src/projeto-rpg/components/FieldToggle.tsx
function ko({ checked: e, disabled: t, label: n, onChange: r }) {
	return /* @__PURE__ */ m("label", {
		className: `field-toggle${t ? " disabled" : ""}`,
		children: [
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "checked-icon",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 448 512",
				children: /* @__PURE__ */ p("path", { d: "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "unchecked-icon",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 384 512",
				children: /* @__PURE__ */ p("path", { d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" })
			}),
			/* @__PURE__ */ p("svg", {
				"aria-hidden": "true",
				className: "thumb",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 512 512",
				children: /* @__PURE__ */ p("path", { d: "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z" })
			}),
			/* @__PURE__ */ p("input", {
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
//#region src/projeto-rpg/components/AdjustmentPanel.tsx
var Ao = [
	["ac", "CA"],
	["hp_max", "PV máximos"],
	["initiative", "Iniciativa"],
	["speed.walk", "Deslocamento (ft)"],
	["save.all", "Salvaguardas"],
	["attack.weapon", "Ataques com arma"],
	["damage.weapon", "Dano com arma"],
	["spell_save_dc", "CD de magia"]
];
function jo({ ctx: e }) {
	let { adapter: t, character: n, isGm: r } = e, [i, a] = u(""), [o, s] = u("ac"), [c, d] = u("1"), [f, h] = u(null), [g, _] = u(!1), v = l(!1);
	async function y(e, t) {
		if (r && !v.current) {
			v.current = !0, _(!0), h(null);
			try {
				let n = await e();
				h(n), n === null && t?.();
			} catch (e) {
				h(e instanceof Error ? e.message : String(e));
			} finally {
				v.current = !1, _(!1);
			}
		}
	}
	return /* @__PURE__ */ m("section", {
		className: "flexcol",
		"aria-label": "Ajustes e efeitos",
		style: { gap: "0.5rem" },
		children: [
			/* @__PURE__ */ p("h3", { children: "Ajustes e efeitos" }),
			n.adjustments.length === 0 && /* @__PURE__ */ p("p", { children: "Nenhum ajuste ativo." }),
			/* @__PURE__ */ p("ul", { children: n.adjustments.map((e) => /* @__PURE__ */ m("li", { children: [/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ p("strong", {
					className: "flex1",
					children: e.name
				}), r && /* @__PURE__ */ p("button", {
					type: "button",
					disabled: g,
					className: "button button-borderless",
					onClick: () => {
						window.confirm("Remover o ajuste \"" + e.name + "\"?") && y(() => t.removeAdjustment(n.id, e.id));
					},
					children: "Remover"
				})]
			}), /* @__PURE__ */ m("details", { children: [/* @__PURE__ */ m("summary", { children: [
				"Efeitos (",
				e.effects.length,
				")"
			] }), /* @__PURE__ */ p("pre", {
				style: {
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: JSON.stringify(e.effects, null, 2)
			})] })] }, e.id)) }),
			r && /* @__PURE__ */ p("form", {
				onSubmit: (e) => {
					e.preventDefault();
					let r = /^[+-]?\d+$/.test(c.trim()) ? Number(c) : NaN;
					!Number.isSafeInteger(r) || r === 0 || Math.abs(r) > 1e5 || !Ao.some(([e]) => e === o) ? h("Informe um modificador inteiro diferente de zero.") : y(() => t.addAdjustment(n.id, i, [{
						type: "flat_bonus",
						target: o,
						value: r
					}]), () => {
						a(""), d("1");
					});
				},
				children: /* @__PURE__ */ m("fieldset", {
					className: "flexcol",
					disabled: g,
					children: [
						/* @__PURE__ */ m("label", { children: ["Nome", /* @__PURE__ */ p("input", {
							required: !0,
							maxLength: 100,
							value: i,
							onChange: (e) => a(e.target.value)
						})] }),
						/* @__PURE__ */ m("label", { children: ["Modificar", /* @__PURE__ */ p("select", {
							value: o,
							onChange: (e) => s(e.target.value),
							children: Ao.map(([e, t]) => /* @__PURE__ */ p("option", {
								value: e,
								children: t
							}, e))
						})] }),
						/* @__PURE__ */ m("label", { children: ["Valor", /* @__PURE__ */ p("input", {
							type: "number",
							step: "1",
							min: "-100000",
							max: "100000",
							required: !0,
							value: c,
							onChange: (e) => d(e.target.value)
						})] }),
						/* @__PURE__ */ p("button", {
							type: "submit",
							className: "button button-primary",
							children: g ? "Enviando…" : "Adicionar ajuste"
						})
					]
				})
			}),
			f && /* @__PURE__ */ p("p", {
				role: "alert",
				children: f
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/EffectsTab.tsx
function Mo({ ctx: e }) {
	let { character: t, view: n, canEdit: r, actions: i, slots: a } = e, o = new Set(t.conditions.active.map((e) => e.condition)), s = Ii(n.state);
	return /* @__PURE__ */ p("div", {
		className: "tidy-tab effects active",
		"data-tab": "effects",
		children: /* @__PURE__ */ p("div", {
			className: "tab-content",
			children: /* @__PURE__ */ m("div", {
				className: "tidy-table-container",
				children: [
					/* @__PURE__ */ p("div", {
						className: "tidy5e-embedded-panel",
						children: a.adjustments ? a.adjustments({ ctx: e }) : /* @__PURE__ */ p(jo, { ctx: e })
					}),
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
							children: [_i.map((e) => {
								let t = o.has(e);
								return /* @__PURE__ */ p("li", {
									className: `condition${t ? " active" : ""}`,
									"data-condition-id": e,
									children: /* @__PURE__ */ m("div", {
										className: "condition-toggle-label effect-toggle",
										"data-tidy-sheet-part": "condition-toggle",
										children: [/* @__PURE__ */ p("span", {
											className: "flex1 truncate",
											children: Si[e]
										}), /* @__PURE__ */ p(ko, {
											checked: t,
											disabled: !r,
											label: Si[e],
											onChange: () => {
												i.toggleCondition(e, t);
											}
										})]
									})
								}, e);
							}), /* @__PURE__ */ p("li", {
								className: `condition exhaustion${e.exhaustion > 0 ? " active" : ""}`,
								"data-condition-id": "exhaustion",
								children: /* @__PURE__ */ m("div", {
									className: "condition-toggle-label effect-toggle",
									"data-tidy-sheet-part": "condition-toggle",
									children: [/* @__PURE__ */ p("span", {
										className: "flex1 truncate",
										children: Si.exhaustion
									}), /* @__PURE__ */ m("article", {
										className: `tidy-inline-quantity-tracker${r ? "" : " disabled"}`,
										children: [
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "unbutton command decrementer",
												disabled: !r || e.exhaustion <= 0,
												"aria-label": "Diminuir exaustão",
												onClick: () => {
													i.setExhaustion(e.exhaustion - 1);
												},
												children: /* @__PURE__ */ p("i", { className: "fa-solid fa-minus" })
											}),
											/* @__PURE__ */ p("span", {
												className: "quantity-tracker-input-wrapper",
												children: /* @__PURE__ */ p("input", {
													type: "text",
													className: "uninput quantity-tracker-input",
													"aria-label": "Exaustão",
													value: e.exhaustion,
													readOnly: !0,
													disabled: !r
												})
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "unbutton command incrementer",
												disabled: !r || e.exhaustion >= 6,
												"aria-label": "Aumentar exaustão",
												onClick: () => {
													i.setExhaustion(e.exhaustion + 1);
												},
												children: /* @__PURE__ */ p("i", { className: "fa-solid fa-plus" })
											})
										]
									})]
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
					})
				]
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/tabs/FeaturesTab.tsx
function No({ ctx: e }) {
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
		className: "tidy-tab features active",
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
								Di(e.choiceId),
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
									className: "tidy-table-row-container",
									children: [/* @__PURE__ */ m("div", {
										className: `tidy-table-row expandable feature-row${c ? " expanded" : ""}`,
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
												className: "tidy-table-cell primary item-label button-borderless feature-name",
												"aria-expanded": c,
												onClick: () => {
													_(i);
												},
												children: [/* @__PURE__ */ p("i", { className: `fas fa-chevron-${c ? "down" : "right"} font-default-small color-text-lighter` }), /* @__PURE__ */ p("span", {
													className: "cell-name font-label-medium color-text-default",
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
										className: "inline-content-view feature-description font-default-longform color-text-lighter",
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
//#endregion
//#region src/projeto-rpg/components/EncumbranceBar.tsx
var Po = (e) => e.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
function Fo({ load: e }) {
	let { capacity: t, weight: n, unknownItems: r, status: i } = e, a = t !== void 0 && t > 0 ? Math.min(100, n / t * 100) : void 0;
	return /* @__PURE__ */ m("section", {
		className: "tidy5e-embedded-panel flexcol",
		"aria-label": "Carga transportada",
		style: { gap: "0.35rem" },
		children: [
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				style: {
					justifyContent: "space-between",
					gap: "0.5rem"
				},
				children: [/* @__PURE__ */ p("strong", {
					className: "font-label-medium",
					children: "Carga transportada"
				}), /* @__PURE__ */ m("span", {
					className: i === "overloaded" ? "font-data-medium color-text-warning" : "font-data-medium",
					children: [
						Po(n),
						r > 0 ? "+" : "",
						" / ",
						t === void 0 ? "—" : Po(t),
						" lb"
					]
				})]
			}),
			a !== void 0 && /* @__PURE__ */ p("div", {
				role: "meter",
				"aria-label": r > 0 ? "Carga conhecida" : "Capacidade de carga usada",
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": a,
				"aria-valuetext": `${Po(n)} libras de ${Po(t ?? 0)}${r ? ", total parcial" : ""}`,
				style: {
					background: "rgba(128,128,128,0.2)",
					height: "0.65rem",
					borderRadius: "0.3rem",
					overflow: "hidden"
				},
				children: /* @__PURE__ */ p("div", { style: {
					width: `${a}%`,
					height: "100%",
					background: i === "overloaded" ? "#b54c40" : "var(--t5e-primary-accent-color, #77946b)"
				} })
			}),
			/* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: [
					"Itens: ",
					Po(e.itemWeight),
					" lb · Moedas: ",
					Po(e.coinWeight),
					" lb",
					e.pushDragLift !== void 0 && ` · Empurrar/arrastar/erguer: ${Po(e.pushDragLift)} lb`
				]
			}),
			e.movementPenalty !== void 0 && /* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: [
					"Regra opcional de carga: −",
					e.movementPenalty,
					" ft de deslocamento."
				]
			}),
			i === "overloaded" && /* @__PURE__ */ p("span", {
				role: "status",
				className: "font-label-medium color-text-warning",
				children: "Carga acima da capacidade."
			}),
			r > 0 && /* @__PURE__ */ m("span", {
				className: "font-default-small color-text-lighter",
				children: [r, " entrada(s) sem peso conhecido; total parcial."]
			}),
			t === void 0 && /* @__PURE__ */ p("span", {
				className: "font-default-small color-text-lighter",
				children: "Tamanho do personagem não definido."
			}),
			e.melded && /* @__PURE__ */ p("span", {
				className: "font-default-small color-text-lighter",
				children: "Equipamento e moedas fundidos à forma; não contam como carga."
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/CompendiumBrowser.tsx
function Io({ label: e, values: t, value: n, onChange: r }) {
	return /* @__PURE__ */ m("label", { children: [e, /* @__PURE__ */ p("select", {
		value: n,
		onChange: (e) => r(e.target.value),
		children: t.map((e) => /* @__PURE__ */ p("option", {
			value: e.id,
			children: e.name
		}, e.id))
	})] });
}
function Lo({ ctx: e }) {
	let { adapter: t, character: n, canEdit: r } = e, [i, o] = u(""), [s, c] = u(null), [d, h] = u(null), [g, _] = u(""), [v, y] = u(""), [b, x] = u(""), [S, C] = u("1"), [w, T] = u(!1), E = l(!1), [D, O] = u(null), k = i.trim(), A = d?.variants.find((e) => e.id === g)?.spells ?? [], j = A.find((e) => e.id === b) ?? A[0], M = s?.query === k ? s : null;
	if (a(() => {
		if (!k || d || !r) return;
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
		d,
		r
	]), !r) return null;
	let N = (e) => {
		h(e), _(e.variants[0]?.id ?? ""), y(e.bases[0]?.id ?? ""), x(""), C("1"), O(null);
	}, P = async () => {
		if (!d || E.current || !r) return;
		let e = /^\d+$/.test(S) ? Number(S) : NaN;
		if (!Number.isSafeInteger(e) || e < 1 || e > (d.service ? 1e3 : 9999)) O("Quantidade inválida.");
		else {
			E.current = !0, T(!0), O(null);
			try {
				let r = await t.addCompendiumItem(n.id, d, {
					quantity: e,
					...d.variants.length ? { variantId: g } : {},
					...d.bases.length > 1 ? { baseItemId: v } : {},
					...j ? { spellId: j.id } : {}
				});
				O(r), r === null && (h(null), o(""), c(null));
			} catch (e) {
				O(e instanceof Error ? e.message : String(e));
			} finally {
				E.current = !1, T(!1);
			}
		}
	};
	return /* @__PURE__ */ m("section", {
		className: "flexcol",
		"aria-label": "Compêndio de itens",
		style: { gap: "0.5rem" },
		children: [
			/* @__PURE__ */ p("h3", { children: "Compêndio de itens" }),
			d ? /* @__PURE__ */ m("form", {
				className: "flexcol",
				style: { gap: "0.4rem" },
				onSubmit: (e) => {
					e.preventDefault(), P();
				},
				children: [
					/* @__PURE__ */ p("strong", { children: d.name }),
					d.cost && /* @__PURE__ */ m("span", { children: [
						"Preço: ",
						d.cost.amount,
						" ",
						d.cost.coin.toUpperCase()
					] }),
					d.mount && /* @__PURE__ */ m("span", { children: [
						"Montaria: ",
						d.mount.monsterName,
						" · Capacidade: ",
						d.mount.carryingCapacity,
						" lb"
					] }),
					/* @__PURE__ */ m("fieldset", {
						disabled: w,
						className: "flexcol",
						children: [
							!d.service && d.variants.length > 0 && /* @__PURE__ */ p(Io, {
								label: "Variante",
								values: d.variants,
								value: g,
								onChange: (e) => {
									_(e), x("");
								}
							}),
							!d.service && d.bases.length > 1 && /* @__PURE__ */ p(Io, {
								label: "Item base",
								values: d.bases,
								value: v,
								onChange: y
							}),
							!d.service && j && /* @__PURE__ */ p(Io, {
								label: "Magia",
								values: A,
								value: j.id,
								onChange: x
							}),
							/* @__PURE__ */ m("label", { children: [d.service?.per === "day" ? "Dias" : d.service?.per === "mile" ? "Milhas" : "Quantidade", /* @__PURE__ */ p("input", {
								type: "number",
								min: "1",
								max: d.service ? 1e3 : 9999,
								step: "1",
								value: S,
								onChange: (e) => C(e.target.value),
								required: !0
							})] }),
							/* @__PURE__ */ m("div", {
								className: "flexrow",
								children: [/* @__PURE__ */ p("button", {
									type: "submit",
									className: "button button-primary",
									children: w ? "Enviando…" : d.service ? "Pagar serviço" : "Adicionar ao inventário"
								}), /* @__PURE__ */ p("button", {
									type: "button",
									className: "button button-secondary",
									onClick: () => {
										h(null), O(null);
									},
									children: "Trocar item"
								})]
							})
						]
					})
				]
			}) : /* @__PURE__ */ m(f, { children: [
				/* @__PURE__ */ m("label", { children: ["Buscar item", /* @__PURE__ */ p("input", {
					type: "search",
					value: i,
					placeholder: "Nome do item",
					onChange: (e) => {
						o(e.target.value), c(null), O(null);
					}
				})] }),
				k && !M && /* @__PURE__ */ p("p", {
					role: "status",
					children: "Buscando…"
				}),
				M?.error && /* @__PURE__ */ p("p", {
					role: "alert",
					children: M.error
				}),
				M && !M.error && M.items.length === 0 && /* @__PURE__ */ p("p", { children: "Nenhum item encontrado." }),
				/* @__PURE__ */ p("ul", { children: M?.items.map((e) => /* @__PURE__ */ m("li", { children: [
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => N(e),
						children: e.name
					}),
					e.cost && /* @__PURE__ */ m("span", { children: [
						" · ",
						e.cost.amount,
						" ",
						e.cost.coin.toUpperCase()
					] }),
					e.attunement && /* @__PURE__ */ p("span", { children: " · Sintonização" })
				] }, e.id)) })
			] }),
			D && /* @__PURE__ */ p("p", {
				role: "alert",
				children: D
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/features/drag-and-drop.ts
var Ro = "application/x-tidy5e-drag";
function zo(e) {
	return JSON.stringify(e);
}
var Bo = 16384;
function Vo(e) {
	if (!e || e.length > Bo) return null;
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
function Ho(e) {
	return {
		draggable: !0,
		onDragStart: (t) => {
			t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData(Ro, zo(e)), t.dataTransfer.setData("text/plain", zo(e));
		}
	};
}
function Uo(e) {
	return {
		onDragOver: (t) => {
			Array.from(t.dataTransfer.types).some((e) => e === "application/x-tidy5e-drag" || e === "text/plain") && (t.preventDefault(), t.dataTransfer.dropEffect = "move", e.onDragStateChange?.(!0));
		},
		onDragLeave: () => {
			e.onDragStateChange?.(!1);
		},
		onDrop: (t) => {
			e.onDragStateChange?.(!1);
			let n = Vo(t.dataTransfer.getData("application/x-tidy5e-drag") || t.dataTransfer.getData("text/plain"));
			n && (!e.accept || e.accept.includes(n.kind)) && (t.preventDefault(), t.stopPropagation(), e.onDrop(n, t));
		}
	};
}
function Wo(e, t, n) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= e.length || n >= e.length || t === n) return [...e];
	let r = [...e], i = r.splice(t, 1);
	return r.splice(n, 0, ...i), r;
}
//#endregion
//#region src/projeto-rpg/tooltips/QuadroneTooltips.tsx
function Go({ attunedItems: e, max: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: [
					"Itens Sintonizados (",
					e.length,
					"/",
					t,
					")"
				]
			}),
			/* @__PURE__ */ p("hr", {}),
			e.length === 0 ? /* @__PURE__ */ p("span", {
				className: "font-default-small color-text-lighter",
				children: "Nenhum item sintonizado."
			}) : /* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ m("li", {
					className: "font-default-small",
					children: [/* @__PURE__ */ p("i", {
						className: "fas fa-sun color-text-gold",
						style: { marginRight: "0.35rem" }
					}), e.name]
				}, e.id))
			})
		]
	});
}
function Ko({ value: e, max: t, units: n, itemCount: r }) {
	let i = t > 0 ? Math.round(e / t * 100) : 0;
	return /* @__PURE__ */ m("div", {
		className: "container-capacity-tooltip",
		children: [
			/* @__PURE__ */ p("h3", {
				className: "font-title-small",
				children: "Capacidade do Recipiente"
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("div", {
				className: "meter progress capacity",
				style: { "--bar-percentage": `${Math.max(0, Math.min(100, i))}%` },
				children: /* @__PURE__ */ m("span", {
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
			/* @__PURE__ */ m("div", {
				className: "font-default-small color-text-lighter",
				children: [
					"Uso: ",
					i,
					"%"
				]
			}),
			/* @__PURE__ */ m("div", {
				className: "font-default-small color-text-lighter",
				children: ["Itens armazenados: ", r]
			})
		]
	});
}
function qo({ abilityLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: [e, " do Grupo"]
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ p("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ m("span", {
						className: "font-data-small",
						children: [
							e.score,
							" (",
							Oi(e.mod),
							") · Salv ",
							Oi(e.save)
						]
					})]
				}, e.id))
			})
		]
	});
}
function Jo({ members: e }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ p("h3", {
				className: "font-title-small",
				children: "Pontos de Vida do Grupo"
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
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
			})
		]
	});
}
function Yo({ skillLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ p("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ p("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ m("span", {
						className: "font-data-small",
						children: [
							Oi(e.total),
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
function Xo({ toolLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ p("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ p("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ p("span", {
						className: "font-default-small color-text-gold",
						children: e.level
					})]
				}, e.id))
			})
		]
	});
}
function Zo({ traitLabel: e, members: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ p("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ p("span", {
						className: "font-default-small",
						children: e.name
					}), e.value && /* @__PURE__ */ p("span", {
						className: "font-data-small color-text-lighter",
						children: e.value
					})]
				}, e.id))
			})
		]
	});
}
function Qo({ title: e, items: t }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: [
					e,
					" (",
					t.length,
					")"
				]
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ p("span", {
						className: "font-default-small",
						children: e.name
					}), e.detail && /* @__PURE__ */ p("span", {
						className: "font-default-small color-text-lighter",
						children: e.detail
					})]
				}, e.id))
			})
		]
	});
}
function $o({ title: e, occupants: t, capacity: n }) {
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip occupant-summary-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: [
					e,
					" (",
					t.length,
					n === void 0 ? "" : `/${n}`,
					")"
				]
			}),
			/* @__PURE__ */ p("hr", {}),
			t.length === 0 ? /* @__PURE__ */ p("span", {
				className: "font-default-small color-text-lighter",
				children: "Nenhum ocupante."
			}) : /* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ p("span", {
						className: "font-default-small",
						children: e.name
					}), e.role && /* @__PURE__ */ p("span", {
						className: "font-default-small color-text-lighter",
						children: e.role
					})]
				}, e.id))
			})
		]
	});
}
function es({ entries: e, units: t = "lb" }) {
	let n = e.reduce((e, t) => e + t.weight, 0);
	return /* @__PURE__ */ m("div", {
		className: "document-list-summary-tooltip weight-distribution-tooltip",
		children: [
			/* @__PURE__ */ m("h3", {
				className: "font-title-small",
				children: [
					"Distribuição de Peso (",
					n.toFixed(1),
					" ",
					t,
					")"
				]
			}),
			/* @__PURE__ */ p("hr", {}),
			/* @__PURE__ */ p("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ m("li", {
					className: "flexrow tooltip-list-row",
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
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tooltips/TooltipPortal.tsx
function ts(e, t, n, r) {
	let i = Math.max(8, Math.min(e.left + (e.width - t.width) / 2, n - t.width - 8)), a = e.top - t.height - 8, o = e.bottom + 8;
	return {
		left: i,
		top: Math.max(8, Math.min(a >= 8 ? a : o, r - t.height - 8))
	};
}
function ns({ content: e, theme: t = "theme-dark", delayMs: n = 220, disabled: i = !1, children: c }) {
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
			let n = ts(e.getBoundingClientRect(), t.getBoundingClientRect(), window.innerWidth, window.innerHeight);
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
//#region src/projeto-rpg/sheets/SheetWindow.tsx
function rs({ sheetClass: e, itemLayout: t = !1, sheetId: n, floating: r = !1, title: i, subtitle: a, iconClass: o = "fas fa-scroll", theme: s, onToggleTheme: c, canEdit: u = !1, unlocked: d = !1, onToggleUnlocked: h, headerControls: g = [], controlContext: _, extraHeaderActions: v, errorBanner: y, onDismissError: x, onClose: C, children: w }) {
	let { scope: T } = B(), E = l(null);
	b(E, r, C);
	let D = /* @__PURE__ */ m("div", {
		className: `tidy5e-sheet application quadrone ${e}${t ? " item-layout" : ""} themed ${s}${r ? " floating" : ""}`,
		...n ? { "data-tidy-sheet-id": n } : {},
		"data-tidy-theme-scope": T ? oe(T) : void 0,
		ref: E,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !r,
		"aria-label": i,
		children: [/* @__PURE__ */ m("div", {
			className: "window-header",
			children: [/* @__PURE__ */ p("div", {
				className: "window-header-left",
				children: t ? /* @__PURE__ */ m("div", {
					className: "header-over-sidebar theme-dark",
					children: [/* @__PURE__ */ p("i", {
						className: `${o} color-text-gold`,
						"aria-hidden": "true"
					}), /* @__PURE__ */ p("span", {
						className: "header-item-type-label truncate",
						title: a,
						children: a
					})]
				}) : /* @__PURE__ */ m(f, { children: [
					/* @__PURE__ */ p("i", { className: `${o} color-text-gold` }),
					/* @__PURE__ */ p("h2", {
						className: "window-title",
						children: i
					}),
					a && /* @__PURE__ */ m("span", {
						className: "font-default-small color-text-lighter",
						children: [
							"(",
							a,
							")"
						]
					})
				] })
			}), /* @__PURE__ */ m("div", {
				className: "window-controls",
				children: [
					g.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						className: "header-control",
						title: e.label,
						"aria-label": e.label,
						onClick: () => {
							S(e.id, e.onClick, _);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", { children: e.label })]
					}, e.id)),
					v,
					u && h && /* @__PURE__ */ m("button", {
						type: "button",
						className: `header-control${d ? " active" : ""}`,
						title: d ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						onClick: h,
						children: [/* @__PURE__ */ p("i", { className: `fas fa-${d ? "lock-open" : "lock"}` }), /* @__PURE__ */ p("span", { children: d ? "Edição" : "Jogo" })]
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "header-control",
						title: s === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
						onClick: c,
						children: /* @__PURE__ */ p("i", { className: `fas fa-${s === "theme-dark" ? "sun" : "moon"}` })
					}),
					/* @__PURE__ */ p("button", {
						type: "button",
						className: "header-control",
						"aria-label": "Fechar ficha",
						title: "Fechar ficha (Esc)",
						onClick: C,
						children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
					})
				]
			})]
		}), /* @__PURE__ */ m("div", {
			className: "window-content",
			children: [y && /* @__PURE__ */ m("div", {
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
						children: y
					}),
					x && /* @__PURE__ */ p("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Dispensar aviso",
						onClick: x,
						children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
					})
				]
			}), w]
		})]
	});
	return /* @__PURE__ */ p(Yi, { children: r ? D : /* @__PURE__ */ p("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && C();
		},
		children: D
	}) });
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemArtwork.tsx
function is({ image: e, name: t, icon: n, rarity: r }) {
	let i = r ? ` rarity ${r.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : "";
	return /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ m("div", {
		className: `item-image-container${i}`,
		children: [e ? /* @__PURE__ */ p("img", {
			className: "item-image",
			src: e,
			alt: t
		}) : /* @__PURE__ */ p("div", {
			className: "item-image item-artwork-placeholder",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ p("i", {
				className: n,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ p("div", {
			className: "item-image-border",
			"aria-hidden": "true",
			children: /* @__PURE__ */ m("svg", {
				viewBox: "0 0 112 107",
				preserveAspectRatio: "xMidYMid meet",
				fill: "none",
				stroke: "var(--filigree-border-color, var(--t5e-color-gold))",
				children: [
					/* @__PURE__ */ p("path", { d: "M111.5 98.5V7.5L105 1H102" }),
					/* @__PURE__ */ p("path", { d: "M0.5 98.5V7.5L7 1H10" }),
					/* @__PURE__ */ p("path", { d: "M0.500009 8.5L0.500001 99.5L7 106L10 106" }),
					/* @__PURE__ */ p("path", { d: "M111.5 8.5L111.5 99.5L105 106L102 106" }),
					/* @__PURE__ */ p("path", {
						d: "M3 8.5L10 1.5H102L109 8.5V98.5L102 105.5H10L3 98.5V8.5Z",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ p("path", { d: "M101.5 1C105.5 4 110.5 2.5 110.5 2.5C110.5 2.5 109.5 5 109.5 10" }),
					/* @__PURE__ */ p("path", { d: "M10.5 1C6.5 4 1.5 2.5 1.5 2.5C1.5 2.5 2.5 5 2.5 10" }),
					/* @__PURE__ */ p("path", { d: "M101.5 106C105.5 103 110.5 104.5 110.5 104.5C110.5 104.5 109.5 102 109.5 97" }),
					/* @__PURE__ */ p("path", { d: "M10.5 106C6.5 103 1.5 104.5 1.5 104.5C1.5 104.5 2.5 102 2.5 97" })
				]
			})
		})]
	}), r && /* @__PURE__ */ p("div", {
		className: "item-rarity-container",
		children: /* @__PURE__ */ p("div", {
			className: `item-rarity-text${i}`,
			children: Di(r)
		})
	})] });
}
//#endregion
//#region src/projeto-rpg/sheets/container-currency.ts
function as(e, t) {
	if (e[t.key] !== t.original || !/^\d*$/.test(t.text)) return null;
	let n = t.text === "" ? 0 : Number(t.text);
	return !Number.isSafeInteger(n) || n < 0 || n === e[t.key] ? null : {
		...e,
		[t.key]: n
	};
}
//#endregion
//#region src/projeto-rpg/sheets/TidyContainerSheet.tsx
var os = [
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
function ss(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.container.id,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(cs, { ...e }) }, n);
}
function cs({ container: e, canEdit: t = !1, onRemoveItem: n, onOpenItem: r, onDropItem: i, onUpdateCurrency: a, floating: o = !1, onClose: s, api: c = mi }) {
	let [l, d] = u("contents"), [f, h] = u(c.config.defaultTheme), [g, _] = u(""), [v, y] = u(null), [b, S] = u(!1), { openMenu: C } = Ji();
	fi({
		id: e.id,
		documentName: "Item",
		type: "container"
	});
	let w = t && i ? Uo({
		accept: ["item", "compendium-item"],
		onDrop: (e) => {
			i(e);
		},
		onDragStateChange: S
	}) : {}, E = g.trim().toLowerCase(), D = e.items.filter((e) => E === "" || e.name.toLowerCase().includes(E)), O = e.capacity, k = O && O.max > 0 ? Math.max(0, Math.min(100, Math.round(O.value / O.max * 100))) : 0, A = {
		sheetKind: "container",
		container: e,
		canEdit: t
	}, j = c.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, A)), M = c.getRegisteredContainerTabs().filter((e) => x(e.id, e.enabled, A)), N = M.find((e) => e.id === l);
	return /* @__PURE__ */ m(rs, {
		floating: o,
		itemLayout: !0,
		sheetClass: "container item",
		sheetId: e.id,
		title: e.name,
		subtitle: "Recipiente",
		iconClass: "fas fa-backpack",
		theme: f,
		onToggleTheme: () => {
			h((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: j,
		controlContext: A,
		onClose: s,
		children: [/* @__PURE__ */ m("aside", {
			className: "sidebar theme-dark",
			children: [
				/* @__PURE__ */ p(is, {
					image: e.image,
					name: e.name,
					icon: "fas fa-backpack"
				}),
				/* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", { children: "Recipiente" }), /* @__PURE__ */ m("ul", {
					className: "pills stacked",
					children: [/* @__PURE__ */ m("li", {
						className: "pill centered",
						children: [e.items.length, " itens"]
					}), e.weightlessContents && /* @__PURE__ */ p("li", {
						className: "pill centered",
						children: "Conteúdo sem peso"
					})]
				})] }),
				/* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
					className: "currency-header",
					children: "Moedas"
				}), /* @__PURE__ */ p("div", {
					className: "currencies",
					children: os.map(({ key: n, abbr: r, label: i }) => /* @__PURE__ */ m("label", {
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
									let r = as(e.currency, v);
									r && a(r);
								}
							}),
							/* @__PURE__ */ p("span", {
								className: `denomination ${n}`,
								children: r
							})
						]
					}, n))
				})] })
			]
		}), /* @__PURE__ */ m("main", {
			className: "item-content",
			children: [
				/* @__PURE__ */ p("div", {
					className: "item-name-wrapper flexrow",
					children: /* @__PURE__ */ p("h1", {
						className: "document-name",
						title: e.name,
						children: e.name
					})
				}),
				O && /* @__PURE__ */ p("div", {
					className: "item-header-summary",
					children: /* @__PURE__ */ p(ns, {
						theme: f,
						content: /* @__PURE__ */ p(Ko, {
							value: O.value,
							max: O.max,
							units: O.units ?? (O.type === "weight" ? "lb" : "itens"),
							itemCount: e.items.length
						}),
						children: /* @__PURE__ */ m("div", {
							className: "item-capacity",
							children: [/* @__PURE__ */ p("i", { className: "fas fa-scale-unbalanced color-text-gold" }), /* @__PURE__ */ m("span", {
								className: "item-capacity-counter",
								children: [
									/* @__PURE__ */ p("span", {
										className: "font-data-medium",
										children: O.value
									}),
									/* @__PURE__ */ p("span", {
										className: "separator",
										children: "/"
									}),
									/* @__PURE__ */ p("span", {
										className: "font-data-medium",
										children: O.max
									}),
									/* @__PURE__ */ p("span", {
										className: "capacity-units color-text-lighter",
										children: O.units ?? (O.type === "weight" ? "lb" : "itens")
									})
								]
							})]
						})
					})
				}),
				/* @__PURE__ */ m("nav", {
					className: "tidy-tabs item-tabs",
					role: "tablist",
					"aria-label": "Seções do recipiente",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === "contents",
							className: `tab-option item${l === "contents" ? " active" : ""}`,
							onClick: () => {
								d("contents");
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
							"aria-selected": l === "details",
							className: `tab-option item${l === "details" ? " active" : ""}`,
							onClick: () => {
								d("details");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-sliders" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						M.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === e.id,
							className: `tab-option item${l === e.id ? " active" : ""}`,
							onClick: () => {
								d(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				}),
				/* @__PURE__ */ p("hr", { className: "golden-fade" }),
				/* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						l === "contents" && /* @__PURE__ */ m("div", {
							className: "tidy-tab contents active",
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
											value: g,
											onChange: (e) => {
												_(e.target.value);
											}
										})]
									})
								}),
								/* @__PURE__ */ p("div", {
									className: "tab-content",
									...w,
									style: b ? {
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
														children: D.length
													})]
												}),
												/* @__PURE__ */ p("div", {
													className: "tidy-table-header-cell container-quantity-column",
													children: "Qtd"
												}),
												/* @__PURE__ */ p("div", {
													className: "tidy-table-header-cell container-weight-column",
													children: "Peso"
												}),
												t && n && /* @__PURE__ */ p("div", { className: "tidy-table-header-cell header-cell-actions container-actions-column" })
											]
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: D.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter font-default-medium",
													children: "O recipiente está vazio."
												})
											}) : D.map((e) => /* @__PURE__ */ m("div", {
												className: `tidy-table-row container-item-row${e.equipped ? " equipped" : ""}`,
												onContextMenu: (i) => {
													C(i, Xi({
														canEdit: t,
														onInspect: r ? () => r(e.id) : void 0,
														onDelete: n ? () => n(e.id) : void 0
													}), f);
												},
												children: [
													/* @__PURE__ */ m("div", {
														className: "tidy-table-cell primary item-label container-name-cell",
														children: [r ? /* @__PURE__ */ p("button", {
															type: "button",
															className: "button-borderless cell-name font-label-medium color-text-default",
															onClick: () => {
																r(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ p("span", {
															className: "cell-name font-label-medium color-text-default",
															children: e.name
														}), e.kind && /* @__PURE__ */ p("span", {
															className: "pill pill-small",
															children: Di(e.kind)
														})]
													}),
													/* @__PURE__ */ p("span", {
														className: "tidy-table-cell container-quantity-column font-data-medium",
														children: e.quantity
													}),
													/* @__PURE__ */ p("span", {
														className: "tidy-table-cell container-weight-column font-default-small color-text-lighter",
														children: e.weight === void 0 ? "—" : `${e.weight} lb`
													}),
													t && n && /* @__PURE__ */ p("div", {
														className: "tidy-table-cell tidy-table-actions container-actions-column",
														children: /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															"aria-label": "Remover item",
															onClick: () => {
																n(e.id);
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
														})
													})
												]
											}, e.id))
										})]
									})
								}),
								O && /* @__PURE__ */ p("div", {
									className: "contents-footer",
									children: /* @__PURE__ */ p("div", {
										className: `meter progress capacity${k === 0 ? " empty" : ""}${O.value > O.max ? " exceeded" : ""}`,
										style: { "--bar-percentage": `${k}%` },
										children: /* @__PURE__ */ m("span", {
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
						l === "details" && /* @__PURE__ */ p("div", {
							className: "tidy-tab details active",
							"data-tab": "details",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								...w,
								style: b ? {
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
									}), O && /* @__PURE__ */ m("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ p("span", {
											className: "font-label-medium color-text-gold",
											children: "Capacidade máxima"
										}), /* @__PURE__ */ m("span", {
											className: "font-data-medium",
											children: [
												O.max,
												" ",
												O.units ?? (O.type === "weight" ? "lb" : "itens")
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
						N && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": N.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								...w,
								style: b ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: /* @__PURE__ */ p(T, {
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
//#region src/projeto-rpg/components/ContainerSummary.tsx
function ls({ ctx: e }) {
	let [t, n] = u(null), r = e.sheet.containers ?? [], i = r.find((e) => e.id === t);
	return r.length ? /* @__PURE__ */ m("section", {
		className: "tidy5e-embedded-panel flexcol",
		children: [
			/* @__PURE__ */ m("h3", { children: [
				"Recipientes (",
				r.length,
				")"
			] }),
			/* @__PURE__ */ p("p", {
				className: "color-text-lighter",
				children: "Organização de conteúdo disponível na interface do Host."
			}),
			r.map((e) => /* @__PURE__ */ m("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n(e.id),
				children: [
					e.name,
					" · ",
					e.contentWeight.toLocaleString("pt-BR", { maximumFractionDigits: 3 }),
					e.unknownItems ? "+" : "",
					" lb"
				]
			}, e.id)),
			i && /* @__PURE__ */ p(ss, {
				canEdit: !1,
				onClose: () => n(null),
				container: {
					id: JSON.stringify([e.character.id, i.id]),
					name: i.name,
					description: [i.description, i.unknownItems > 0 ? "Peso parcial: há itens sem peso conhecido." : void 0].filter(Boolean).join("\n\n"),
					currency: i.currency,
					weightlessContents: i.weightlessContents,
					...i.capacity === void 0 ? {} : { capacity: {
						type: "weight",
						value: i.contentWeight,
						max: i.capacity,
						units: "lb"
					} },
					items: [...i.items, ...r.filter((e) => e.parentId === i.id).map((e) => ({
						id: e.id,
						name: e.name + " (recipiente)",
						quantity: 1,
						...e.carriedUnknown === 0 ? { weight: e.carriedWeight } : {}
					}))]
				}
			})
		]
	}) : null;
}
//#endregion
//#region src/projeto-rpg/tabs/InventoryTab.tsx
var us = [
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
], ds = [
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
], fs = (e) => e.kind === "weapon" || e.kind === "armor" || e.kind === "magic_item";
function ps({ ctx: e }) {
	let { character: t, sheet: n, canEdit: r, actions: i, slots: a } = e, o = r && a.inventoryContainers !== void 0 && e.view.state.combat === null && !t.form, [s, c] = u(""), [l, d] = u(null), f = e.sheet.inventory.find((e) => e.instanceId === l), [h, g] = u(!1), [_, v] = u(null), [y, b] = u(/* @__PURE__ */ new Set()), x = t.inventory.currency, [S, C] = u(null), w = s.trim().toLowerCase(), T = n.inventory.filter((e) => w === "" || e.name.toLowerCase().includes(w)), E = n.attunement.used, D = n.attunement.limit, O = (e) => {
		b((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	};
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab inventory active",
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
						value: s,
						onChange: (e) => {
							c(e.target.value);
						}
					})]
				}), r && /* @__PURE__ */ m("button", {
					type: "button",
					className: `button button-small ${h ? "button-primary" : "button-secondary"}`,
					onClick: () => {
						g((e) => !e);
					},
					children: [
						/* @__PURE__ */ p("i", { className: `fas fa-${h ? "times" : "plus"}` }),
						" ",
						h ? "Fechar compêndio" : "Adicionar item"
					]
				})]
			}),
			/* @__PURE__ */ m("div", {
				className: "tab-content",
				children: [
					h && r && /* @__PURE__ */ p("div", {
						className: "tidy5e-embedded-panel",
						children: a.inventoryDrawer ? a.inventoryDrawer({ ctx: e }) : /* @__PURE__ */ p(Lo, { ctx: e })
					}),
					n.inventoryLoad && /* @__PURE__ */ p(Fo, { load: n.inventoryLoad }),
					!(h && r && a.inventoryDrawer) && (a.inventoryContainers ? a.inventoryContainers({ ctx: e }) : /* @__PURE__ */ p(ls, { ctx: e })),
					/* @__PURE__ */ p("div", {
						className: "tidy-table-container",
						children: T.length === 0 ? /* @__PURE__ */ p("div", {
							className: "empty-state-container",
							style: { padding: "1rem" },
							children: /* @__PURE__ */ p("span", {
								className: "color-text-lighter font-default-medium",
								children: n.inventory.length === 0 ? "O inventário está vazio. Use \"Adicionar item\" para buscar no compêndio." : "Nenhum item corresponde à busca."
							})
						}) : us.map(({ kind: s, label: c, icon: l }) => {
							let u = T.filter((e) => s === "other" ? !us.some((t) => t.kind !== "other" && t.kind === e.kind) : e.kind === s);
							if (u.length === 0) return null;
							let f = !y.has(s);
							return /* @__PURE__ */ m("section", {
								className: "tidy-table",
								"data-tidy-section-key": s,
								children: [/* @__PURE__ */ m("header", {
									className: "tidy-table-header-row toggleable theme-dark",
									children: [
										/* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [
												/* @__PURE__ */ p("button", {
													type: "button",
													className: `button button-borderless button-icon-only expand-button${f ? " expanded" : ""}`,
													"aria-expanded": f,
													"aria-label": `${f ? "Recolher" : "Expandir"} ${c}`,
													onClick: () => O(s),
													children: /* @__PURE__ */ p("i", { className: "fas fa-angle-right" })
												}),
												/* @__PURE__ */ p("i", {
													className: l,
													"aria-hidden": "true"
												}),
												/* @__PURE__ */ p("h3", { children: c }),
												/* @__PURE__ */ p("span", {
													className: "table-header-count",
													children: u.length
												})
											]
										}),
										/* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell inventory-value-column",
											children: "Qtd"
										}),
										n.inventoryLoad && /* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell inventory-value-column",
											children: "Peso (lb)"
										}),
										/* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell header-cell-actions inventory-controls-column",
											children: "Controles"
										})
									]
								}), f && /* @__PURE__ */ p("div", {
									className: "item-table-body",
									role: "list",
									children: u.map((s) => {
										let c = `item:${s.instanceId}`, l = e.favorites.has(c);
										return /* @__PURE__ */ m("div", {
											role: "listitem",
											className: "inventory-entry",
											children: [/* @__PURE__ */ m("div", {
												className: `tidy-table-row inventory-row${s.equipped ? " equipped" : ""}`,
												children: [
													/* @__PURE__ */ m("div", {
														className: "tidy-table-cell primary item-label inventory-name-cell",
														children: [
															/* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																title: l ? "Remover dos favoritos" : "Fixar nos favoritos",
																onClick: () => {
																	e.toggleFavorite(c);
																},
																children: /* @__PURE__ */ p("i", { className: `${l ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
															}),
															a.inventoryItemSheet ? /* @__PURE__ */ m("button", {
																type: "button",
																className: "button button-borderless font-label-medium cell-name inventory-name",
																title: "Abrir ficha do item; arraste para um recipiente",
																draggable: o && !s.equipped && !s.attuned && n.pactWeapon?.instanceId !== s.instanceId,
																onDragStart: (e) => {
																	!o || s.equipped || s.attuned || n.pactWeapon?.instanceId === s.instanceId ? e.preventDefault() : (e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("application/x-projeto-rpg-inventory", JSON.stringify({
																		characterId: t.id,
																		instanceId: s.instanceId,
																		sourceId: null,
																		quantity: s.quantity,
																		kind: "item"
																	})));
																},
																onClick: () => d(s.instanceId),
																children: [s.name, s.scroll?.spell != null && `: ${s.scroll.spell}`]
															}) : /* @__PURE__ */ m("span", {
																className: "font-label-medium color-text-default cell-name inventory-name",
																children: [s.name, s.scroll?.spell != null && `: ${s.scroll.spell}`]
															}),
															s.scroll?.problem !== void 0 && /* @__PURE__ */ p("span", {
																className: "pill pill-small",
																children: s.scroll.problem
															}),
															s.scroll?.checkDc !== void 0 && /* @__PURE__ */ m("span", {
																className: "font-default-small color-text-lighter",
																children: ["teste CD ", s.scroll.checkDc]
															}),
															s.equipped && /* @__PURE__ */ p("span", {
																className: "pill pill-small color-text-gold",
																children: "Equipado"
															}),
															s.attuned && /* @__PURE__ */ p("span", {
																className: "pill pill-small color-text-gold",
																children: "Sintonizado"
															})
														]
													}),
													/* @__PURE__ */ m("div", {
														className: "tidy-table-cell inventory-value-column inventory-quantity",
														children: [
															r && /* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																"aria-label": "Diminuir quantidade",
																disabled: s.quantity <= 1,
																onClick: () => {
																	i.setQuantity(s.instanceId, s.quantity - 1);
																},
																children: /* @__PURE__ */ p("i", { className: "fas fa-minus" })
															}),
															/* @__PURE__ */ m("span", {
																className: "font-data-medium",
																children: ["× ", s.quantity]
															}),
															r && /* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																"aria-label": "Aumentar quantidade",
																onClick: () => {
																	i.setQuantity(s.instanceId, s.quantity + 1);
																},
																children: /* @__PURE__ */ p("i", { className: "fas fa-plus" })
															})
														]
													}),
													n.inventoryLoad && /* @__PURE__ */ p("div", {
														className: "tidy-table-cell font-data-small inventory-value-column",
														title: s.unitWeight === void 0 ? "Peso não informado" : `${Po(s.unitWeight)} lb por unidade`,
														children: s.totalWeight === void 0 ? "—" : Po(s.totalWeight)
													}),
													/* @__PURE__ */ m("div", {
														className: "tidy-table-cell tidy-table-actions inventory-controls-column",
														children: [
															r && s.scroll?.spell != null && /* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																title: "Ler pergaminho",
																"aria-label": "ler",
																onClick: () => {
																	i.readItem(s.instanceId);
																},
																children: /* @__PURE__ */ p("i", { className: "fas fa-scroll color-text-gold" })
															}),
															r && s.use !== void 0 && a.itemUseForm !== void 0 && /* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																title: "Usar item",
																"aria-label": "usar",
																onClick: () => {
																	v(_ === s.instanceId ? null : s.instanceId);
																},
																children: /* @__PURE__ */ p("i", { className: `fas fa-bolt ${_ === s.instanceId ? "color-text-gold" : "color-text-lightest"}` })
															}),
															r && fs(s) && /* @__PURE__ */ p("button", {
																type: "button",
																role: "checkbox",
																"aria-checked": s.equipped,
																className: "button button-borderless button-icon-only",
																title: s.equipped ? "Desequipar" : "Equipar",
																"aria-label": "equipado",
																onClick: () => {
																	i.toggleEquip(s.instanceId, !s.equipped);
																},
																children: /* @__PURE__ */ p("i", { className: `fas fa-shield-alt ${s.equipped ? "color-text-gold" : "color-text-lightest"}` })
															}),
															r && s.requiresAttunement && /* @__PURE__ */ p("button", {
																type: "button",
																role: "checkbox",
																"aria-checked": s.attuned,
																className: "button button-borderless button-icon-only",
																title: s.attuned ? "Encerrar sintonia" : "Sintonizar",
																"aria-label": "sintonizado",
																onClick: () => {
																	i.toggleAttune(s.instanceId, !s.attuned);
																},
																children: /* @__PURE__ */ p("i", { className: `fas fa-sun ${s.attuned ? "color-text-gold" : "color-text-lightest"}` })
															}),
															r && /* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																title: "Remover item",
																"aria-label": "Remover item",
																onClick: () => {
																	i.removeItem(s.instanceId);
																},
																children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
															})
														]
													})
												]
											}), r && ((s.charges !== void 0 || s.spells !== void 0) && a.itemChargesControl !== void 0 || s.use !== void 0 && _ === s.instanceId && a.itemUseForm !== void 0) && /* @__PURE__ */ m("div", {
												className: "tidy5e-embedded-panel inventory-inline-controls flexrow",
												children: [(s.charges !== void 0 || s.spells !== void 0) && a.itemChargesControl?.({
													ctx: e,
													line: s
												}), s.use !== void 0 && _ === s.instanceId && a.itemUseForm?.({
													ctx: e,
													line: s,
													onDone: () => {
														v(null);
													}
												})]
											})]
										}, s.instanceId);
									})
								})]
							}, s);
						})
					})
				]
			}),
			/* @__PURE__ */ m("div", {
				className: "sheet-footer flexrow inventory-footer footer-pinned",
				children: [
					/* @__PURE__ */ p("div", {
						className: "footer-content-left flexrow flexshrink",
						children: /* @__PURE__ */ m("div", {
							className: `attunement-tracker flexshrink pill pill-medium${E > 0 ? " attuned" : ""}${E > D ? " overattuned" : ""}`,
							title: "Itens sintonizados",
							children: [
								/* @__PURE__ */ p("i", { className: `fa-sun ${E > 0 ? "fas highlighted color-icon-theme-highlight" : "far color-text-lighter"}` }),
								/* @__PURE__ */ p("span", {
									className: "value font-data-medium",
									children: E
								}),
								/* @__PURE__ */ p("span", {
									className: "separator",
									children: "/"
								}),
								/* @__PURE__ */ p("span", {
									className: "max font-label-medium",
									children: D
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
						children: ds.map(({ key: e, abbr: t, label: n }) => /* @__PURE__ */ m("label", {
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
									value: S?.key === e ? S.text : x[e],
									disabled: !r,
									onChange: (t) => {
										let n = t.target.value;
										/^\d*$/.test(n) && C((t) => ({
											key: e,
											text: n,
											original: t?.key === e ? t.original : x[e]
										}));
									},
									onBlur: () => {
										if (C(null), !r || S?.key !== e) return;
										let t = as(x, S);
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
					r && /* @__PURE__ */ p("div", {
						className: "footer-content-right flexrow flexshrink",
						children: /* @__PURE__ */ p("button", {
							type: "button",
							"aria-label": "Adicionar item",
							title: "Adicionar item do compêndio",
							className: "button button-icon-only button-primary item-create flexshrink",
							onClick: () => {
								g((e) => !e);
							},
							children: /* @__PURE__ */ p("i", { className: "fas fa-plus" })
						})
					})
				]
			}),
			f && a.inventoryItemSheet?.({
				ctx: e,
				line: f,
				onClose: () => d(null)
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/SyncedJournalTab.tsx
var ms = 20, hs = 120, gs = 4e3;
function _s(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return typeof t.title == "string" && typeof t.content == "string" && (t.visibility === "private" || t.visibility === "shared") && t.title.length <= hs && t.content.length <= gs;
}
function vs(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "null");
		if (typeof t != "object" || !t) return null;
		let n = t;
		return _s(n.entry) ? n.id === null && n.revision === null ? {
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
function ys(e) {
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
function bs(e) {
	return {
		title: e.title,
		content: e.content,
		visibility: e.visibility
	};
}
function xs() {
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
function Ss({ ctx: e }) {
	let { character: t, adapter: n, canEdit: r } = e, i = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, o = ae("vtt:tidy5e:journal-draft", i, t.id), s = ae("vtt:tidy5e:journal", i, t.id), c = t.journal ?? [], [d, h] = u(null), [g, _] = u(""), [v, y] = u(() => r ? vs(o) : null), [b, x] = u(() => r ? ys(s) : []), [S, C] = u(""), [w, T] = u(null), [E, D] = u(!1), O = l(!1), k = c.filter((e) => (e.title + "\n" + e.content).toLocaleLowerCase().includes(g.trim().toLocaleLowerCase())), A = c.find((e) => e.id === d) ?? k[0], j = v?.id ? c.find((e) => e.id === v.id) : void 0, M = v !== null && v.id !== null && j?.revision !== v.revision;
	a(() => {
		if (r) try {
			v ? globalThis.localStorage?.setItem(o, JSON.stringify(v)) : globalThis.localStorage?.removeItem(o);
		} catch {}
	}, [
		r,
		v,
		o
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
		if (!e.title || !_s(e)) {
			T("Informe um título válido e respeite os limites de texto.");
			return;
		}
		if (v.id === null && c.length >= ms) {
			T("Limite de anotações atingido.");
			return;
		}
		if (e.visibility === "shared" && j?.visibility !== "shared" && !window.confirm("Compartilhar esta anotação com todos os participantes da campanha?")) return;
		let r = v.id, i = v.revision;
		N(() => r !== null && i !== null ? n.updateJournalEntry(t.id, r, i, e) : n.createJournalEntry(t.id, e), () => {
			y(null), h(r);
		});
	}
	function ee() {
		if (!r || v || O.current || c.length >= ms) return;
		let e = b.find((e) => e.id === S);
		e && (e.title.length > hs || e.content.length > gs ? T("Anotação local excede os limites. O original permanece intacto; reduza o texto antes de importar.") : (y({
			...xs(),
			entry: {
				title: e.title,
				content: e.content,
				visibility: "private"
			}
		}), T(null), C("")));
	}
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab active",
		"data-tab": "journal",
		children: [/* @__PURE__ */ p(Ia, {
			value: g,
			placeholder: "Buscar no diário…",
			onChange: _,
			trailing: r ? /* @__PURE__ */ p("button", {
				type: "button",
				className: "button button-primary button-small",
				disabled: E || v !== null || c.length >= ms,
				onClick: () => {
					y(xs()), T(null);
				},
				children: "Nova anotação"
			}) : null
		}), /* @__PURE__ */ m("div", {
			className: "tab-content flexcol",
			style: {
				gap: "0.6rem",
				minHeight: 0
			},
			children: [
				/* @__PURE__ */ m("p", {
					className: "color-text-lighter",
					children: ["Privada: dono e mestre. Compartilhada: leitura por todos na mesa. ", r && `${c.length}/${ms} entradas.`]
				}),
				r && b.length > 0 && /* @__PURE__ */ m("div", {
					className: "flexrow",
					style: { gap: "0.35rem" },
					children: [
						/* @__PURE__ */ m("select", {
							"aria-label": "Anotação local",
							value: S,
							disabled: E || v !== null,
							onChange: (e) => C(e.target.value),
							children: [/* @__PURE__ */ p("option", {
								value: "",
								children: "Importar anotação local…"
							}), b.map((e, t) => /* @__PURE__ */ p("option", {
								value: e.id,
								children: e.title || "Sem título"
							}, e.id + t))]
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							disabled: !S || E || v !== null || c.length >= ms,
							onClick: ee,
							children: "Importar como rascunho"
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							disabled: E || v !== null,
							onClick: () => x(ys(s)),
							children: "Atualizar lista local"
						})
					]
				}),
				w && /* @__PURE__ */ p("p", {
					role: "alert",
					className: "color-text-warning",
					children: w
				}),
				/* @__PURE__ */ m("div", {
					className: "flexrow",
					style: {
						gap: "0.75rem",
						minHeight: 0,
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ m("section", {
						className: "tidy-table",
						style: {
							width: "14rem",
							flexShrink: 0,
							overflowY: "auto"
						},
						"aria-label": "Entradas do diário",
						children: [
							/* @__PURE__ */ p("header", {
								className: "tidy-table-header-row",
								children: /* @__PURE__ */ p("h3", { children: "Entradas" })
							}),
							k.length === 0 && /* @__PURE__ */ p("p", {
								className: "color-text-lighter",
								children: "Nenhuma anotação."
							}),
							k.map((e) => /* @__PURE__ */ p("div", {
								className: "tidy-table-row",
								children: /* @__PURE__ */ m("button", {
									type: "button",
									className: "unbutton flex1",
									disabled: E || v !== null,
									onClick: () => {
										h(e.id), T(null);
									},
									"aria-pressed": A?.id === e.id && !v,
									children: [
										/* @__PURE__ */ p("i", { className: e.visibility === "shared" ? "fas fa-users" : "fas fa-lock" }),
										" ",
										e.title
									]
								})
							}, e.id))
						]
					}), /* @__PURE__ */ p("section", {
						className: "flexcol flex1",
						style: {
							gap: "0.5rem",
							minWidth: 0
						},
						children: v && r ? /* @__PURE__ */ m(f, { children: [M && /* @__PURE__ */ m("div", {
							role: "alert",
							className: "flexcol",
							children: [
								/* @__PURE__ */ p("p", { children: "A anotação foi alterada ou removida em outra ficha. Revise a versão atual ou salve o rascunho como uma nova anotação privada." }),
								j && /* @__PURE__ */ m("details", { children: [/* @__PURE__ */ m("summary", { children: ["Versão atual: ", j.title] }), /* @__PURE__ */ p("p", {
									style: {
										whiteSpace: "pre-wrap",
										overflowWrap: "anywhere"
									},
									children: j.content
								})] }),
								j && /* @__PURE__ */ p("button", {
									type: "button",
									disabled: E,
									onClick: () => {
										y({
											id: j.id,
											revision: j.revision,
											entry: bs(j)
										}), T(null);
									},
									children: "Carregar versão atual"
								}),
								/* @__PURE__ */ p("button", {
									type: "button",
									disabled: E || c.length >= ms,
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
						}), /* @__PURE__ */ m("form", {
							className: "flexcol",
							style: { gap: "0.4rem" },
							onSubmit: (e) => {
								e.preventDefault(), F();
							},
							children: [
								/* @__PURE__ */ m("label", { children: ["Título", /* @__PURE__ */ p("input", {
									required: !0,
									maxLength: hs,
									disabled: E,
									value: v.entry.title,
									onChange: (e) => P({ title: e.target.value })
								})] }),
								/* @__PURE__ */ m("label", { children: ["Visibilidade", /* @__PURE__ */ m("select", {
									disabled: E,
									value: v.entry.visibility,
									onChange: (e) => P({ visibility: e.target.value === "shared" ? "shared" : "private" }),
									children: [/* @__PURE__ */ p("option", {
										value: "private",
										children: "Privada (dono e mestre)"
									}), /* @__PURE__ */ p("option", {
										value: "shared",
										children: "Compartilhada (mesa)"
									})]
								})] }),
								/* @__PURE__ */ m("label", { children: ["Texto", /* @__PURE__ */ p("textarea", {
									rows: 14,
									maxLength: gs,
									disabled: E,
									value: v.entry.content,
									onChange: (e) => P({ content: e.target.value }),
									style: {
										width: "100%",
										resize: "vertical"
									}
								})] }),
								/* @__PURE__ */ m("span", {
									className: "color-text-lighter",
									children: [
										v.entry.content.length,
										"/",
										gs
									]
								}),
								/* @__PURE__ */ m("div", {
									className: "flexrow",
									children: [/* @__PURE__ */ p("button", {
										type: "submit",
										disabled: E || M,
										className: "button button-primary",
										children: E ? "Salvando…" : "Salvar"
									}), /* @__PURE__ */ p("button", {
										type: "button",
										disabled: E,
										onClick: () => {
											window.confirm("Descartar o rascunho?") && (y(null), T(null));
										},
										children: "Descartar"
									})]
								})
							]
						})] }) : A ? /* @__PURE__ */ m(f, { children: [
							/* @__PURE__ */ p("h3", { children: A.title }),
							/* @__PURE__ */ m("span", {
								className: "color-text-lighter",
								children: [
									A.visibility === "shared" ? "Compartilhada" : "Privada",
									" · ",
									new Date(A.updatedAt).toLocaleString("pt-BR")
								]
							}),
							/* @__PURE__ */ p("p", {
								style: {
									whiteSpace: "pre-wrap",
									overflowWrap: "anywhere"
								},
								children: A.content || "—"
							}),
							r && /* @__PURE__ */ m("div", {
								className: "flexrow",
								children: [/* @__PURE__ */ p("button", {
									type: "button",
									disabled: E,
									onClick: () => {
										y({
											id: A.id,
											revision: A.revision,
											entry: bs(A)
										}), T(null);
									},
									children: "Editar"
								}), /* @__PURE__ */ p("button", {
									type: "button",
									disabled: E,
									onClick: () => {
										window.confirm("Excluir esta anotação do Host?") && N(() => n.removeJournalEntry(t.id, A.id, A.revision), () => h(null));
									},
									children: "Excluir"
								})]
							})
						] }) : /* @__PURE__ */ p("p", { children: "Selecione ou crie uma anotação." })
					})]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/JournalTab.tsx
function Cs(e) {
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
function ws({ ctx: e }) {
	return e.character.journal === void 0 ? e.canEdit ? /* @__PURE__ */ p(Ts, { ctx: e }) : /* @__PURE__ */ p("p", {
		className: "color-text-lighter",
		children: "Diário indisponível."
	}) : /* @__PURE__ */ p(Ss, { ctx: e });
}
function Ts({ ctx: e }) {
	let { character: t, canEdit: n, theme: i } = e, a = ae("vtt:tidy5e:journal", {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, t.id), [o, s] = u(() => Cs(a)), [c, l] = u(() => o[0]?.id ?? null), [d, h] = u(""), { openMenu: g } = Ji(), _ = r((e) => {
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
		children: [
			/* @__PURE__ */ p("p", {
				className: "tidy5e-stub-banner",
				children: "Host anterior: as anotações ficam apenas neste navegador."
			}),
			/* @__PURE__ */ p(Ia, {
				value: d,
				placeholder: "Buscar no diário…",
				onChange: h,
				trailing: n ? /* @__PURE__ */ m("button", {
					type: "button",
					className: "button button-primary button-small",
					onClick: v,
					children: [/* @__PURE__ */ p("i", { className: "fas fa-plus" }), " Nova Anotação"]
				}) : null
			}),
			/* @__PURE__ */ m("div", {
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
										g(t, na({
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
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/spellbook.ts
function Es(e, t, n, r, i, a = {}) {
	let o = new Map((e.castable ?? []).map((e) => [e.spellId, e])), s = n.trim().toLocaleLowerCase("pt-BR"), c = (n, r = !1, i) => {
		let s = o.get(n), c = a[n];
		return {
			id: n,
			name: $(n, t),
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
	for (let n of e.classes) d("class:" + n.classId, $(n.classId, t), [...n.cantrips.map((e) => c(e, !0)), ...n.spells.map((e) => c(e, !1, n.preparedSpellIds?.includes(e)))]);
	let f = /* @__PURE__ */ new Map();
	for (let t of e.granted) {
		let e = f.get(t.source.name) ?? [];
		e.push(t.spellId), f.set(t.source.name, e);
	}
	for (let [e, t] of f) d("grant:" + e, "Concedidas — " + e, t.map((e) => c(e)));
	return d("other", "Outras magias", [...o.keys()].filter((e) => !u.has(e)).map((e) => c(e))), l;
}
//#endregion
//#region src/projeto-rpg/tabs/SpellbookTab.tsx
var Ds = [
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
], Os = {
	abjuration: "fa-shield-halved",
	conjuration: "fa-circle-nodes",
	divination: "fa-eye",
	enchantment: "fa-wand-sparkles",
	evocation: "fa-burst",
	illusion: "fa-masks-theater",
	necromancy: "fa-skull",
	transmutation: "fa-arrows-rotate"
};
function ks({ column: e, value: t, concentration: n, ritual: r }) {
	if (e === "school") {
		let e = Os[t.trim().toLowerCase()];
		return e ? /* @__PURE__ */ p("span", {
			className: "spell-school-icon",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ p("i", {
				className: `fas ${e}`,
				"aria-hidden": "true"
			})
		}) : t;
	}
	if (e === "components") {
		let e = /^[VSM]+$/i.test(t);
		return /* @__PURE__ */ m("span", {
			className: "spell-components",
			"aria-label": [
				t,
				n ? "Concentração" : "",
				r ? "Ritual" : ""
			].filter(Boolean).join(" · "),
			children: [
				e ? t.toUpperCase().split("").map((e, t) => /* @__PURE__ */ p("span", {
					className: "spell-component",
					children: e
				}, t)) : /* @__PURE__ */ p("span", { children: t }),
				n && /* @__PURE__ */ p("span", {
					className: "spell-component spell-component-special",
					title: "Concentração",
					children: "C"
				}),
				r && /* @__PURE__ */ p("span", {
					className: "spell-component spell-component-special",
					title: "Ritual",
					children: "R"
				})
			]
		});
	}
	return t;
}
function As({ ctx: e }) {
	let { sheet: t, sheetView: n, canEdit: r, setDetail: i, slots: a } = e, { names: o } = n, [s, c] = u(""), [l, d] = u("all"), [h, g] = u("level"), [_, v] = u(!1), [y, b] = u(!1), [x, S] = u(), [C, w] = u(/* @__PURE__ */ new Set()), [T, E] = u(/* @__PURE__ */ new Set()), D = t.spellcasting, { classes: O, granted: k } = D, A = O.length > 0 || k.length > 0 || !!D.castable?.length, j = r && A && (a.concentrationControl !== void 0 || a.spellSlotsControl !== void 0 || a.castSpellForm !== void 0), M = Es(D, o, s, l, h, n.spellDetails).flatMap((e) => {
		if (!e.key.startsWith("class:") || h !== "level") return [e];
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
	}), N = O.some((e) => e.preparedSpellIds !== void 0), P = M.length > 0 && M.every((e) => T.has(e.key)), F = (e) => E((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), ee = (e) => w((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	return /* @__PURE__ */ m("div", {
		className: "tidy-tab spellbook active",
		"data-tab": "spellbook",
		children: [/* @__PURE__ */ m("div", {
			className: "action-bar flexrow spellbook-action-bar",
			children: [
				/* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-icon-only",
					"aria-label": P ? "Expandir todas as seções" : "Recolher todas as seções",
					onClick: () => E(P ? /* @__PURE__ */ new Set() : new Set(M.map((e) => e.key))),
					children: /* @__PURE__ */ p("i", { className: `fas fa-angles-${P ? "down" : "up"}` })
				}),
				/* @__PURE__ */ m("div", {
					className: "search-container flex1",
					children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
						type: "search",
						className: "search uninput",
						"aria-label": "Buscar magias",
						placeholder: "Filtrar magias…",
						value: s,
						onChange: (e) => c(e.target.value)
					})]
				}),
				/* @__PURE__ */ m("div", {
					className: "button-group flexrow spellbook-filters",
					role: "group",
					"aria-label": "Filtrar tipo de magia",
					children: [
						/* @__PURE__ */ p("button", {
							type: "button",
							className: `button button-secondary button-toggle${l === "all" ? " active" : ""}`,
							"aria-pressed": l === "all",
							onClick: () => d("all"),
							children: "Todas"
						}),
						D.castable !== void 0 && /* @__PURE__ */ p("button", {
							type: "button",
							className: `button button-secondary button-toggle${l === "ritual" ? " active" : ""}`,
							"aria-pressed": l === "ritual",
							onClick: () => d("ritual"),
							children: "Ritual"
						}),
						/* @__PURE__ */ p("button", {
							type: "button",
							className: `button button-secondary button-toggle${l === "concentration" ? " active" : ""}`,
							"aria-pressed": l === "concentration",
							onClick: () => d("concentration"),
							children: "Concentração"
						}),
						N && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("button", {
							type: "button",
							className: `button button-secondary button-toggle${l === "prepared" ? " active" : ""}`,
							"aria-pressed": l === "prepared",
							onClick: () => d("prepared"),
							children: "Preparadas"
						}), /* @__PURE__ */ p("button", {
							type: "button",
							className: `button button-secondary button-toggle${l === "unprepared" ? " active" : ""}`,
							"aria-pressed": l === "unprepared",
							onClick: () => d("unprepared"),
							children: "Não preparadas"
						})] })
					]
				}),
				/* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-secondary button-icon-only spellbook-sort",
					title: h === "level" ? "Ordenação: círculo. Clique para ordenar por nome." : "Ordenação: nome. Clique para ordenar por círculo.",
					"aria-label": h === "level" ? "Ordenar magias por nome" : "Ordenar magias por círculo",
					onClick: () => g((e) => e === "level" ? "name" : "level"),
					children: /* @__PURE__ */ p("i", {
						className: `fas ${h === "level" ? "fa-arrow-down-1-9" : "fa-arrow-down-a-z"}`,
						"aria-hidden": "true"
					})
				}),
				j && /* @__PURE__ */ m("button", {
					type: "button",
					className: `button button-secondary button-toggle spellbook-casting-toggle${_ ? " active" : ""}`,
					"aria-expanded": _,
					onClick: () => {
						v((e) => !e), S(void 0);
					},
					children: [
						/* @__PURE__ */ p("i", { className: `fas fa-${_ ? "times" : "wand-sparkles"}` }),
						" ",
						/* @__PURE__ */ p("span", { children: _ ? "Fechar espaços" : "Espaços & Conjurar" })
					]
				})
			]
		}), /* @__PURE__ */ m("div", {
			className: "tab-content",
			children: [
				_ && j && /* @__PURE__ */ m(f, { children: [(a.concentrationControl || a.spellSlotsControl) && /* @__PURE__ */ m("div", {
					className: "tidy5e-embedded-panel",
					children: [a.concentrationControl?.({ ctx: e }), a.spellSlotsControl?.({ ctx: e })]
				}), a.castSpellForm && /* @__PURE__ */ p("div", {
					className: "tidy5e-embedded-panel",
					children: a.castSpellForm({
						ctx: e,
						...x === void 0 ? {} : { spellId: x }
					})
				}, x ?? "all")] }),
				M.length === 0 ? /* @__PURE__ */ p("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ p("span", {
						className: "color-text-lighter font-default-medium",
						children: A ? "Nenhuma magia encontrada." : "Este personagem ainda não possui conjuração ou magias concedidas."
					})
				}) : /* @__PURE__ */ p("div", {
					className: "tidy-table-container",
					children: M.map((e) => /* @__PURE__ */ m("section", {
						className: `tidy-table spell-section${e.key.startsWith("grant:") ? " granted-spells" : ""}`,
						children: [/* @__PURE__ */ m("header", {
							className: "tidy-table-header-row toggleable theme-dark",
							children: [
								/* @__PURE__ */ m("div", {
									className: "tidy-table-header-cell header-label-cell primary",
									children: [
										/* @__PURE__ */ p("button", {
											type: "button",
											className: `button expand-button${T.has(e.key) ? "" : " expanded"}`,
											"aria-expanded": !T.has(e.key),
											"aria-label": e.title,
											onClick: () => F(e.key),
											children: /* @__PURE__ */ p("i", { className: "fas fa-angle-right" })
										}),
										/* @__PURE__ */ p("h3", { children: e.title }),
										/* @__PURE__ */ p("span", {
											className: "table-header-count",
											children: e.rows.length
										})
									]
								}),
								Ds.map(({ key: e, label: t }) => /* @__PURE__ */ p("div", {
									className: `tidy-table-header-cell spell-column spell-column-${e}`,
									title: t,
									"aria-label": t,
									children: e === "school" ? /* @__PURE__ */ p("i", {
										className: "fas fa-book-open",
										"aria-hidden": "true"
									}) : t
								}, e)),
								r && a.castSpellForm && /* @__PURE__ */ p("div", { className: "tidy-table-header-cell spell-cast-column" })
							]
						}), !T.has(e.key) && /* @__PURE__ */ p("div", {
							className: "item-table-body",
							children: e.rows.map((t) => {
								let i = e.key + ":" + t.id, o = C.has(i), s = n.details?.[t.id], c = n.spellDetails?.[t.id], l = [
									e.key.startsWith("grant:") ? e.key.slice(6) : e.title,
									t.ritual ? "Ritual" : "",
									t.concentration ? "Concentração" : "",
									t.prepared === !0 ? "Preparada" : t.prepared === !1 ? "Não preparada" : ""
								].filter(Boolean).join(" · ");
								return /* @__PURE__ */ m("div", {
									className: "tidy-table-row-container",
									children: [/* @__PURE__ */ m("div", {
										className: `tidy-table-row expandable spellbook-entry${o ? " expanded" : ""}`,
										"data-tidy-item-type": "spell",
										children: [
											/* @__PURE__ */ m("div", {
												className: "tidy-table-cell primary item-label",
												children: [/* @__PURE__ */ p("button", {
													type: "button",
													className: "tidy-table-row-use-button spell-artwork",
													"aria-label": `Ver ${t.name}`,
													"aria-expanded": o,
													onClick: () => ee(i),
													children: c?.image ? /* @__PURE__ */ p("img", {
														className: "item-image",
														src: c.image,
														alt: ""
													}) : /* @__PURE__ */ p("i", {
														className: "fas fa-wand-sparkles",
														"aria-hidden": "true"
													})
												}), /* @__PURE__ */ m("div", {
													className: "item-name flexcol flex1",
													children: [/* @__PURE__ */ p("button", {
														type: "button",
														className: "unbutton cell-name font-label-medium",
														"aria-expanded": o,
														title: t.name,
														onClick: () => ee(i),
														children: t.name
													}), /* @__PURE__ */ p("span", {
														className: "cell-context",
														children: l
													})]
												})]
											}),
											Ds.map(({ key: e, label: n }) => /* @__PURE__ */ p("div", {
												className: `tidy-table-cell spell-column spell-column-${e}`,
												title: c?.[e] ?? `${n}: não informado`,
												children: /* @__PURE__ */ p(ks, {
													column: e,
													value: c?.[e] ?? "—",
													concentration: t.concentration,
													ritual: t.ritual
												})
											}, e)),
											r && a.castSpellForm && /* @__PURE__ */ p("div", {
												className: "tidy-table-cell spell-cast-column",
												children: t.castable && /* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-borderless button-icon-only",
													disabled: D.canCast === !1,
													title: `Opções de conjuração: ${t.name}`,
													"aria-label": `Opções de conjuração: ${t.name}`,
													onClick: () => {
														S(t.id), v(!0);
													},
													children: /* @__PURE__ */ p("i", { className: "fas fa-wand-sparkles" })
												})
											})
										]
									}), o && /* @__PURE__ */ p("div", {
										className: "inline-content-view font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: s ?? "Descrição não disponibilizada pelo Host."
									})]
								}, i);
							})
						})]
					}, e.key))
				}),
				O.length > 0 && /* @__PURE__ */ p("div", {
					className: `sheet-footer spellbook-footer flexrow${O.length > 1 ? " multiclass" : ""}`,
					children: /* @__PURE__ */ p("div", {
						className: `sheet-footer-left spellcasting-cards flexcol${y ? " collapse-spellcasting-cards compact" : ""}`,
						children: O.map((t) => {
							let n = e.abilities.find((e) => e.key === t.ability), r = n?.label ?? yi[t.ability].short.toUpperCase(), a = t.preparedSpellIds?.length;
							return [!1, !0].map((e) => /* @__PURE__ */ m("div", {
								className: `spellcasting-class-card${e ? " compact" : ""} flexrow${O.length > 1 ? " multiclass" : ""}`,
								"data-ability": t.ability,
								children: [/* @__PURE__ */ p("div", {
									className: "header flexshrink",
									children: /* @__PURE__ */ p("button", {
										type: "button",
										className: "unbutton name font-title-small",
										"aria-expanded": !y,
										onClick: () => b((e) => !e),
										children: $(t.classId, o)
									})
								}), /* @__PURE__ */ m("div", {
									className: "info pills flex1",
									children: [
										!e && /* @__PURE__ */ p("div", {
											className: "spellcasting-ability pill pill-medium hide-collapsed",
											children: r
										}),
										/* @__PURE__ */ m("div", {
											className: e ? "" : "pill pill-medium",
											title: r,
											children: [/* @__PURE__ */ p("span", {
												className: "label font-label-medium color-text-lighter",
												children: e ? yi[t.ability].short.toUpperCase() : "Atributo"
											}), n && /* @__PURE__ */ m("span", {
												className: "value",
												children: [/* @__PURE__ */ p("span", {
													className: "sign font-label-medium color-text-lightest",
													children: n.mod.sign
												}), /* @__PURE__ */ p("span", {
													className: "font-data-medium",
													children: n.mod.value
												})]
											})]
										}),
										e && /* @__PURE__ */ p("div", { className: "divider-dot hide-tiny" }),
										/* @__PURE__ */ m("button", {
											type: "button",
											className: e ? "unbutton hide-tiny" : "pill pill-medium interactive",
											title: "Ver conta do ataque mágico",
											onClick: () => i({
												title: `Ataque mágico (${$(t.classId, o)})`,
												stat: t.attack,
												signedTotal: !0
											}),
											children: [/* @__PURE__ */ p("span", {
												className: "label font-label-medium color-text-lighter",
												children: "Ataque"
											}), /* @__PURE__ */ p("span", {
												className: "value font-data-medium",
												children: Oi(t.attack.total)
											})]
										}),
										e && /* @__PURE__ */ p("div", { className: "divider-dot" }),
										/* @__PURE__ */ m("button", {
											type: "button",
											className: e ? "unbutton" : "pill pill-medium interactive",
											title: "Ver conta da CD de magia",
											onClick: () => i({
												title: `CD de magia (${$(t.classId, o)})`,
												stat: t.saveDc,
												signedTotal: !1
											}),
											children: [/* @__PURE__ */ p("span", {
												className: "label font-label-medium color-text-lighter",
												children: "CD"
											}), /* @__PURE__ */ p("span", {
												className: "value font-data-medium",
												children: t.saveDc.total
											})]
										}),
										/* @__PURE__ */ m("div", {
											className: `pill pill-medium hide-collapsed${e ? " prepared hide-tiny" : ""}`,
											children: [e ? /* @__PURE__ */ p("i", {
												className: "fa-solid fa-book",
												"aria-label": "Preparadas"
											}) : /* @__PURE__ */ p("span", {
												className: "label font-label-medium color-text-lighter",
												children: "Preparadas"
											}), /* @__PURE__ */ m("span", {
												className: "value preparations",
												children: [a !== void 0 && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
													className: "count font-data-medium",
													children: a
												}), /* @__PURE__ */ p("span", {
													className: "separator font-default-medium color-text-gold",
													children: "/"
												})] }), /* @__PURE__ */ p("span", {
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
//#endregion
//#region src/projeto-rpg/TidyCharacterSheet.tsx
var js = {};
function Ms(e, t, n) {
	let [r, i] = u(null);
	return a(() => {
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
function Ns(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return /* @__PURE__ */ new Set();
		let n = JSON.parse(t);
		return Array.isArray(n) ? new Set(n.filter((e) => typeof e == "string")) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function Ps(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return ma;
		let n = JSON.parse(t);
		return typeof n != "object" || !n ? ma : xo(n);
	} catch {
		return ma;
	}
}
function Fs(e) {
	let t = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	};
	return /* @__PURE__ */ p(he, {
		scope: t,
		children: /* @__PURE__ */ p(Is, { ...e }, ae("character-sheet", t, e.characterId, e.view.info.role, e.view.state.characters[e.characterId]?.ownerId ?? ""))
	});
}
function Is({ view: e, characterId: t, onClose: n, floating: i = !1, api: s = mi, slots: d = js, rollState: h }) {
	let g = e.state.characters[t], _ = e.info.role === "gm", v = g !== void 0 && (_ || g.ownerId === e.info.playerId), y = Ms(s, t, c(() => JSON.stringify(g ?? null), [g])), [C, w] = u("actions"), [E, D] = u(!0), [O, k] = u(!1), [A, j] = u(s.config.defaultTheme), M = fi({
		id: t,
		documentName: "Actor",
		type: "character"
	}), [N, P] = u(M.portraitShape ?? s.config.defaultPortraitShape), [F, ee] = u(!1), [te, ne] = u(!1), [I, re] = u(null), [ie, L] = u(null), se = {
		campaignId: e.state.campaign.id,
		playerId: e.info.playerId
	}, R = ae("vtt:tidy5e:favorites", se, t), ce = ae("vtt:tidy5e:bio", se, t), [le, ue] = u(() => Ns(R)), [de, z] = u(() => Ps(ce)), fe = wo(ae("vtt:tidy5e:biography-draft", se, t), t, g?.biography, de, v, s.adapter);
	a(() => {
		s.adapter.setUserIsGm(_);
	}, [s, _]);
	let pe = c(() => ({
		roller: wa(t, s.adapter, L),
		error: ie
	}), [
		t,
		s.adapter,
		ie
	]), me = h ?? pe, he = v ? me.roller : void 0;
	a(() => {
		g || n();
	}, [g, n]);
	let B = o(), ge = l(null);
	b(ge, i, () => {
		I === null ? n() : re(null);
	});
	let _e = r((e) => {
		ue((t) => {
			let n = new Set(t);
			n.has(e) ? n.delete(e) : n.add(e);
			try {
				window.localStorage.setItem(R, JSON.stringify([...n]));
			} catch {}
			return n;
		});
	}, [R]), ve = r((e, t) => {
		z((n) => {
			let r = {
				...n,
				[e]: t
			};
			try {
				window.localStorage.setItem(ce, JSON.stringify(r));
			} catch {}
			return r;
		});
	}, [ce]), ye = y.status === "ready" ? y.view : null, V = ye?.sheet ?? null, H = c(() => {
		if (!g || !ye || !V) return null;
		let n = Sa(V, g), r = xa(V, g), i = Ca(ye, V), a = Ea({
			character: g,
			sheet: V,
			adapter: s.adapter,
			roller: he,
			onError: L
		});
		return {
			api: s,
			adapter: s.adapter,
			slots: d,
			view: e,
			character: g,
			sheetView: ye,
			sheet: V,
			ownerName: e.state.players[g.ownerId]?.displayName ?? "Desconhecido",
			isGm: _,
			canEdit: v,
			unlocked: O,
			setUnlocked: k,
			theme: A,
			setTheme: j,
			portraitSrc: ha(e, t),
			portraitShape: N,
			setPortraitShape: P,
			showDeathSaves: F || n.value === 0 && n.max > 0,
			setShowDeathSaves: ee,
			hp: n,
			hd: r,
			exhaustion: g.conditions.exhaustion,
			isConcentrating: g.concentration !== null,
			concentrationSave: pa(V.saves.con.total),
			initiative: pa(V.initiative.total),
			proficiencyBonus: pa(V.proficiencyBonus),
			abilities: ga(V),
			skills: _a(V),
			speeds: va(V),
			senses: ya(V),
			classes: ba(V, ye.names),
			speciesName: i.speciesName,
			backgroundName: i.backgroundName,
			sizeLabel: i.sizeLabel,
			rolls: me,
			roller: he,
			actions: a,
			detail: I,
			setDetail: re,
			errorBanner: ie,
			setErrorBanner: L,
			favorites: le,
			toggleFavorite: _e,
			biographyEditor: fe,
			bioStub: fe.supported ? fe.values : v ? de : ma,
			setBioStubField: fe.supported ? fe.change : ve
		};
	}, [
		s,
		d,
		g,
		ye,
		V,
		e,
		t,
		_,
		v,
		O,
		A,
		N,
		F,
		me,
		he,
		I,
		ie,
		le,
		_e,
		de,
		ve,
		fe
	]);
	if (!g) return null;
	let be = e.state.players[g.ownerId]?.displayName ?? "Desconhecido", U = v && d.abilityScoresEditor !== void 0 && (g.baseScores === null || te), W = H ? s.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, H)) : [], xe = H ? s.getRegisteredCharacterTabs().filter((e) => x(e.id, e.enabled, H)) : [], Se = H ? s.getRegisteredCharacterContent().filter((e) => x(e.id, e.enabled, H)) : [], G = xe.find((e) => e.id === C), Ce = /* @__PURE__ */ m("div", {
		className: `tidy5e-sheet application quadrone actor character themed ${A}${i ? " floating" : ""}`,
		"data-tidy-sheet-id": t,
		"data-tidy-theme-scope": oe(se),
		ref: ge,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !i,
		"aria-labelledby": B,
		children: [
			/* @__PURE__ */ m("div", {
				className: "window-header",
				children: [/* @__PURE__ */ m("div", {
					className: "window-header-left",
					title: `${g.name} (${be})`,
					children: [/* @__PURE__ */ p("h2", {
						id: B,
						className: "window-title character-window-title",
						children: g.name
					}), v && /* @__PURE__ */ p("button", {
						type: "button",
						className: `header-control character-mode-toggle${O ? " active" : ""}`,
						"aria-label": O ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						"aria-pressed": O,
						title: O ? "Modo Edição — bloquear edição" : "Modo Jogo — desbloquear edição",
						onClick: () => k((e) => !e),
						children: /* @__PURE__ */ p("i", { className: `fas fa-${O ? "lock-open" : "lock"}` })
					})]
				}), /* @__PURE__ */ m("div", {
					className: "window-controls",
					children: [
						W.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							className: "header-control",
							title: e.label,
							"aria-label": e.label,
							onClick: () => {
								S(e.id, e.onClick, H, L);
							},
							children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", { children: e.label })]
						}, e.id)),
						/* @__PURE__ */ p("button", {
							type: "button",
							className: "header-control",
							title: A === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
							onClick: () => {
								j((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
							},
							children: /* @__PURE__ */ p("i", { className: `fas fa-${A === "theme-dark" ? "sun" : "moon"}` })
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
					ie && /* @__PURE__ */ m("div", {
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
								children: ie
							}),
							/* @__PURE__ */ p("button", {
								type: "button",
								className: "unbutton",
								"aria-label": "Dispensar aviso",
								onClick: () => {
									L(null);
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
							})
						]
					}),
					U && d.abilityScoresEditor && /* @__PURE__ */ p("div", {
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
									ne(!1);
								}
							})
						})
					}),
					y.status === "ready" && (y.refreshing || y.refreshError) && /* @__PURE__ */ p("p", {
						role: "status",
						className: "color-text-lighter",
						children: y.refreshError ? `Falha ao atualizar: ${y.refreshError}` : "Atualizando ficha…"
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
					H && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(Vi, {
						ctx: H,
						activeTab: C,
						onSelectTab: w,
						customTabs: xe,
						sidebarExpanded: E,
						onToggleSidebar: () => {
							D((e) => !e);
						},
						onOpenScoreEditor: () => {
							ne(!0);
						}
					}), /* @__PURE__ */ p("div", {
						className: "sheet-body",
						children: /* @__PURE__ */ m("div", {
							className: "main-content",
							children: [/* @__PURE__ */ p(fa, {
								ctx: H,
								expanded: E
							}), /* @__PURE__ */ m("div", {
								className: `tidy-tab-contents${C === "attributes" ? " attributes" : ""}`,
								children: [
									C === "actions" && /* @__PURE__ */ p(Da, { ctx: H }),
									C === "attributes" && /* @__PURE__ */ p(to, { ctx: H }),
									C === "inventory" && /* @__PURE__ */ p(ps, { ctx: H }),
									C === "spellbook" && /* @__PURE__ */ p(As, { ctx: H }),
									C === "features" && /* @__PURE__ */ p(No, { ctx: H }),
									C === "effects" && /* @__PURE__ */ p(Mo, { ctx: H }),
									C === "biography" && /* @__PURE__ */ p(Oo, { ctx: H }),
									C === "journal" && /* @__PURE__ */ p(ws, { ctx: H }),
									C === "bastion" && /* @__PURE__ */ p(yo, { ctx: H }),
									G && /* @__PURE__ */ p("div", {
										className: "tidy-tab active",
										"data-tab": G.id,
										children: /* @__PURE__ */ p("div", {
											className: "tab-content",
											children: /* @__PURE__ */ p(T, {
												id: G.id,
												render: G.render,
												context: H
											})
										})
									}),
									Se.length > 0 && /* @__PURE__ */ p("div", {
										className: "tidy5e-custom-content",
										children: Se.map((e) => /* @__PURE__ */ p("div", {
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
			I && /* @__PURE__ */ m("aside", {
				className: "tidy5e-detail-drawer",
				"aria-label": "Detalhes",
				children: [/* @__PURE__ */ m("div", {
					className: "tidy5e-detail-drawer-header",
					children: [/* @__PURE__ */ p("h4", { children: I.title }), /* @__PURE__ */ p("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Fechar detalhes",
						onClick: () => {
							re(null);
						},
						children: /* @__PURE__ */ p("i", { className: "fas fa-times" })
					})]
				}), "text" in I ? /* @__PURE__ */ p("p", {
					className: "font-default-longform",
					style: {
						margin: 0,
						whiteSpace: "pre-wrap"
					},
					children: I.text
				}) : /* @__PURE__ */ m("table", {
					className: "breakdown",
					children: [/* @__PURE__ */ p("tbody", { children: I.stat.parts.map((e, t) => /* @__PURE__ */ m("tr", { children: [/* @__PURE__ */ p("td", { children: e.label }), /* @__PURE__ */ p("td", { children: Oi(e.value) })] }, t)) }), /* @__PURE__ */ p("tfoot", { children: /* @__PURE__ */ m("tr", { children: [/* @__PURE__ */ p("td", { children: "Total" }), /* @__PURE__ */ p("td", { children: I.signedTotal ? Oi(I.stat.total) : I.stat.total })] }) })]
				})]
			})
		]
	});
	return /* @__PURE__ */ p(qi, { children: i ? Ce : /* @__PURE__ */ p("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && n();
		},
		children: Ce
	}) });
}
//#endregion
//#region src/projeto-rpg/sheets/npc-gear.ts
function Ls(e, t, n) {
	let r = t.trim().toLocaleLowerCase("pt-BR"), i = (e, t) => e.name.localeCompare(t.name, "pt-BR");
	return e.map((e, t) => ({
		item: e,
		index: t
	})).filter(({ item: e }) => !r || e.name.toLocaleLowerCase("pt-BR").includes(r)).sort((e, t) => (n === "quantity" ? (t.item.quantity ?? 1) - (e.item.quantity ?? 1) : 0) || i(e.item, t.item) || e.index - t.index);
}
//#endregion
//#region src/projeto-rpg/sheets/npc-hit-points.ts
function Rs(e, t) {
	let n = e?.max ?? t, r = e?.damage === void 0 ? e?.current ?? n : n - e.damage;
	return {
		max: n,
		current: Math.max(0, Math.min(n, r)),
		temp: e?.temp ?? 0
	};
}
function zs(e, t) {
	let n = e.trim();
	if (!/^\d+$/.test(n)) return null;
	let r = Number(n);
	return Number.isSafeInteger(r) && r >= +(t === "max") && r <= 1e5 ? r : null;
}
//#endregion
//#region src/projeto-rpg/components/NpcJournalEditor.tsx
function Bs(e) {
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
function Vs({ tokenId: e, journal: t, canEdit: n, legacy: r, storageKey: i, save: o }) {
	let [s, c] = u(() => n ? Bs(i) : null), [d, f] = u(!1), [h, g] = u(null), _ = l(!1), v = s !== null && s.revision !== t.revision && s.text !== t.text, y = s !== null && s.text !== t.text;
	a(() => {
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
				let e = await o(s.revision, s.text);
				g(e), e === null && c(null);
			} catch (e) {
				g(e instanceof Error ? e.message : String(e));
			} finally {
				_.current = !1, f(!1);
			}
		}
	}
	return /* @__PURE__ */ m("section", {
		className: "flexcol",
		style: { gap: "0.4rem" },
		"data-token-id": e,
		children: [
			/* @__PURE__ */ p("p", {
				className: "color-text-lighter",
				children: "Diário deste token, privado ao mestre e seus donos."
			}),
			n && !s && !t.text && r.length > 0 && r.length <= 4e3 && /* @__PURE__ */ p("button", {
				type: "button",
				disabled: d,
				onClick: () => c({
					text: r,
					revision: t.revision
				}),
				children: "Importar anotação local como rascunho"
			}),
			v && n && /* @__PURE__ */ m("div", {
				role: "alert",
				children: [
					/* @__PURE__ */ p("p", { children: "O diário mudou em outra ficha. Revise a versão atual antes de sobrescrever." }),
					/* @__PURE__ */ m("details", { children: [/* @__PURE__ */ p("summary", { children: "Texto atual" }), /* @__PURE__ */ p("p", {
						style: { whiteSpace: "pre-wrap" },
						children: t.text
					})] }),
					/* @__PURE__ */ p("button", {
						type: "button",
						disabled: d,
						onClick: () => c((e) => e && {
							...e,
							revision: t.revision
						}),
						children: "Manter rascunho sobre a versão atual"
					})
				]
			}),
			h && /* @__PURE__ */ p("p", {
				role: "alert",
				children: h
			}),
			/* @__PURE__ */ p("textarea", {
				"aria-label": "Diário do NPC",
				rows: 14,
				maxLength: 4e3,
				disabled: !n || d,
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
			n && s && /* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ p("button", {
					type: "button",
					disabled: d || v || !y,
					onClick: () => {
						b();
					},
					children: "Salvar diário"
				}), /* @__PURE__ */ p("button", {
					type: "button",
					disabled: d,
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
var Hs = [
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
], Us = {
	day: "por dia",
	short_rest: "por descanso curto/longo",
	long_rest: "por descanso longo",
	turn: "por turno",
	round: "por rodada"
};
function Ws(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function Gs(e) {
	return Math.floor((e - 10) / 2);
}
function Ks(e, t, n) {
	if ("recharge" in e) {
		let n = t > 0 ? 0 : 1;
		return {
			text: `Recarga ${e.recharge === 6 ? "6" : `${e.recharge}–6`}${n === 0 ? " · gasta" : ""}`,
			available: n
		};
	}
	let r = n && e.lairCount !== void 0 ? e.lairCount : e.count, i = Math.max(0, r - t);
	return {
		text: `${i}/${r} ${Us[e.per] ?? e.per}`,
		available: i
	};
}
function qs(e) {
	return e.persistenceScope ? /* @__PURE__ */ p(he, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ p(Js, { ...e })
	}) : /* @__PURE__ */ p(Js, { ...e });
}
function Js(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.token?.id,
		e.token?.monsterId,
		e.block?.creature.id,
		e.isGm ?? !1,
		e.canControlToken ?? e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(Ys, { ...e }) }, n);
}
function Ys({ token: e, block: t, isGm: n = !1, canControlToken: r = n, inventoryPanel: i, floating: o = !1, onClose: s, api: c = mi }) {
	let [d, h] = u(null), { scope: g } = B(), [_, v] = u(null), [y, b] = u("statblock"), [S, C] = u(c.config.defaultTheme), [w, E] = u(""), [D, O] = u(""), [k, A] = u("name"), j = l(null), [M, N] = u(null), [P, F] = u(null), { openMenu: ee } = Ji(), te = e?.id ?? t?.creature.id ?? "npc";
	fi({
		id: te,
		documentName: "Actor",
		type: "npc"
	});
	let ne = g ? ae("vtt:tidy5e:npc-journal", g, te) : `vtt:tidy5e:npc-journal:${te}`, [I, re] = u(() => {
		try {
			return globalThis.localStorage?.getItem(ne) ?? "";
		} catch {
			return "";
		}
	}), ie = e?.monsterId ?? null, oe = d?.api === c && d.monsterId === ie ? d : null, L = t === void 0 ? oe?.block ?? null : t, se = t === void 0 && ie !== null && oe === null;
	a(() => {
		if (t !== void 0 || !ie) return;
		let e = !0, n = (t, n) => {
			e && (h({
				api: c,
				monsterId: ie,
				block: t
			}), v(n));
		};
		return c.loadMonsterBlock(ie).then((e) => e.ok ? n(e.value, e.value === null ? "Este monstro não está no compêndio." : null) : n(null, e.error.message), (e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			e = !1;
		};
	}, [
		c,
		ie,
		t
	]);
	let R = L?.creature ?? null, ce = Ls(R?.gear ?? [], D, k), le = Ri(j, hi.length, R !== null), ue = L?.spells ?? [], de = L?.defenses, z = e?.id, fe = e?.uses ?? {
		spent: {},
		lair: !1
	}, pe = e?.conditions ?? {
		active: [],
		exhaustion: 0
	}, me = new Set(pe.active.map((e) => e.condition)), { max: he, current: ge, temp: _e } = Rs(e?.hp, R?.hp.average ?? 0), ve = he > 0 ? Math.max(0, Math.min(100, Math.round(ge / he * 100))) : 0, ye = r && z !== void 0, V = ye && e?.hp != null, H = e?.image ? `vtt-asset://${e.image}` : null, be = e?.name ?? R?.name ?? "PdM / Monstro", U = {
		sheetKind: "npc",
		token: e,
		block: L,
		isGm: n
	}, W = c.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, U)), xe = c.getRegisteredNpcTabs().filter((e) => x(e.id, e.enabled, U)), Se = xe.find((e) => e.id === y), G = (e) => {
		e.then((e) => {
			v(e);
		}, (e) => v(e instanceof Error ? e.message : String(e)));
	}, Ce = () => {
		let e = M?.trim() ?? "";
		if (N(null), !V || !z || e === "") return;
		let t = /^[+-]?\d+$/.test(e) ? Number(e) : NaN, n = /^[+-]/.test(e) ? t : t - ge;
		!Number.isSafeInteger(t) || !Number.isSafeInteger(n) ? v("Informe um número inteiro válido de pontos de vida.") : n !== 0 && G(c.adapter.changeTokenHitPoints(z, n < 0 ? "damage" : "healing", Math.abs(n)));
	}, we = (e) => {
		V && F({
			kind: e,
			text: String(e === "max" ? he : _e)
		});
	}, Te = () => {
		if (!V || !z || !P) return;
		let e = zs(P.text, P.kind);
		e === null ? v("Informe um número inteiro válido de pontos de vida.") : (F(null), e !== (P.kind === "max" ? he : _e) && G(c.adapter.changeTokenHitPoints(z, P.kind, e)));
	}, Ee = w.trim().toLowerCase(), De = (e, t) => Ee === "" || e.toLowerCase().includes(Ee) || (t?.toLowerCase().includes(Ee) ?? !1), Oe = (e) => {
		let t = fe.spent[e.id] ?? 0, n = e.limit ? Ks(e.limit, t, fe.lair) : null, r = "activation" in e && e.activation === "legendary";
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
					ye && (n || r) && /* @__PURE__ */ m("div", {
						className: "flexrow",
						style: { gap: "0.25rem" },
						children: [/* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-secondary button-small",
							disabled: n !== null && n.available === 0,
							onClick: () => {
								G(c.adapter.monsterUse(z, e.id, "spend"));
							},
							children: "Usar"
						}), t > 0 && /* @__PURE__ */ p("button", {
							type: "button",
							className: "button button-borderless button-small",
							onClick: () => {
								G(c.adapter.monsterUse(z, e.id, "restore"));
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
	}, ke = [];
	return R && (ke.push(`${R.speed.walk} ft`), R.speed.fly && ke.push(`Voo ${R.speed.fly} ft${R.speed.hover ? " (pairar)" : ""}`), R.speed.swim && ke.push(`Natação ${R.speed.swim} ft`), R.speed.climb && ke.push(`Escalada ${R.speed.climb} ft`), R.speed.burrow && ke.push(`Escavação ${R.speed.burrow} ft`)), /* @__PURE__ */ m(rs, {
		sheetClass: "actor npc",
		sheetId: te,
		floating: o,
		title: be,
		subtitle: R ? `ND ${Ws(R.cr)} · ${R.xp} XP` : void 0,
		iconClass: "fas fa-skull",
		theme: S,
		onToggleTheme: () => {
			C((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: W,
		controlContext: U,
		errorBanner: _,
		onDismissError: () => {
			v(null);
		},
		onClose: s,
		children: [
			se && /* @__PURE__ */ p("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ p("p", {
					className: "color-text-lighter",
					children: "Carregando bloco de criatura…"
				})
			}),
			!se && !R && /* @__PURE__ */ p("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ p("p", {
					className: "color-text-lighter",
					children: "Nenhum dado de criatura disponível."
				})
			}),
			R && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ m("header", {
				ref: j,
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
										children: /* @__PURE__ */ p("span", { children: be })
									}), n && z !== void 0 && /* @__PURE__ */ m("div", {
										className: "sheet-header-actions flexrow",
										children: [
											/* @__PURE__ */ m("button", {
												type: "button",
												className: `button button-small ${fe.lair ? "button-primary" : "button-secondary"}`,
												title: "Alternar modo no covil (ajusta usos lendários)",
												onClick: () => {
													G(c.adapter.monsterSetLair(z, !fe.lair));
												},
												children: [/* @__PURE__ */ p("i", { className: "fas fa-dungeon" }), " Covil"]
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso curto do monstro",
												"aria-label": "Descanso curto",
												onClick: () => {
													G(c.adapter.monsterRest(z, "short"));
												},
												children: /* @__PURE__ */ p("i", { className: "fas fa-utensils" })
											}),
											/* @__PURE__ */ p("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso longo do monstro",
												"aria-label": "Descanso longo",
												onClick: () => {
													G(c.adapter.monsterRest(z, "long"));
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
													R.size.map(Mi).join(" / "),
													" · ",
													Di(R.type),
													R.tags && R.tags.length > 0 ? ` (${R.tags.join(", ")})` : ""
												]
											}),
											R.alignment && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("div", { className: "divider-dot" }), /* @__PURE__ */ p("span", {
												className: "font-label-medium color-text-lighter",
												children: R.alignment
											})] }),
											/* @__PURE__ */ p("div", { className: "divider-dot" }),
											/* @__PURE__ */ p("span", {
												className: "font-default-medium color-text-default",
												children: ke.join(", ")
											}),
											/* @__PURE__ */ p("div", { className: "divider-dot" }),
											/* @__PURE__ */ m("span", {
												className: "font-label-medium color-text-lighter",
												children: ["Perc. Passiva ", R.passivePerception]
											})
										]
									})
								})]
							}), /* @__PURE__ */ m("div", {
								className: "level-container challenge-rating flex0 flexrow",
								title: `Nível de Desafio — ${R.xp} XP`,
								children: [/* @__PURE__ */ p("span", {
									className: "label font-label-medium color-text-gold-emphasis",
									children: "ND"
								}), /* @__PURE__ */ p("span", {
									className: "value font-data-xlarge color-text-default",
									children: Ws(R.cr)
								})]
							})]
						}), /* @__PURE__ */ p("div", {
							className: `abilities-container${le ? ` ${le}` : ""}`,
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
												children: R.ac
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
									hi.map((e) => {
										let t = R.abilities[e], n = Gs(t), r = R.saves?.[e] ?? n, i = pa(n), a = pa(r), o = R.saves?.[e] !== void 0;
										return /* @__PURE__ */ m("div", {
											className: `ability ${e}${o ? " has-proficiency" : ""}`,
											children: [
												/* @__PURE__ */ p("div", {
													className: `ability-bonus-container${o ? " proficient" : ""}`,
													children: /* @__PURE__ */ m("button", {
														type: "button",
														className: "button-borderless ability-roll-button",
														title: `Rolar teste de ${yi[e].long}`,
														onClick: () => {
															G(c.adapter.rollAbilityCheck(be, yi[e].long, n));
														},
														children: [/* @__PURE__ */ p("span", {
															className: "ability-abbr color-text-gold",
															children: yi[e].short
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
														title: `Rolar salvaguarda de ${yi[e].long}`,
														onClick: () => {
															G(c.adapter.rollAbilityCheck(be, `Salvaguarda de ${yi[e].long}`, r));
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
											className: `initiative-score-container${Math.abs(R.initiative) >= 10 ? " double-digit" : ""}`,
											children: /* @__PURE__ */ m("button", {
												type: "button",
												className: "ability-roll-button button-borderless",
												title: "Rolar Iniciativa",
												onClick: () => {
													G(c.adapter.rollAbilityCheck(be, "Iniciativa", R.initiative));
												},
												children: [/* @__PURE__ */ p("span", {
													className: "ability-abbr color-text-gold",
													children: "INI"
												}), /* @__PURE__ */ m("span", {
													className: "ability-label-container initiative-bonus",
													children: [/* @__PURE__ */ p("span", {
														className: "modifier color-text-lightest",
														children: R.initiative < 0 ? "-" : "+"
													}), /* @__PURE__ */ p("span", {
														className: "bonus color-text-default",
														children: Math.abs(R.initiative)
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
							children: H ? /* @__PURE__ */ p("img", {
								src: H,
								alt: be
							}) : /* @__PURE__ */ p("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ p("i", { className: "fas fa-dragon" })
							})
						}), /* @__PURE__ */ m("div", {
							className: "actor-vitals theme-dark",
							children: [/* @__PURE__ */ m("div", {
								className: "hp-row flexrow",
								children: [/* @__PURE__ */ p("div", {
									className: `meter progress hit-points${ve === 0 ? " empty" : ""}`,
									style: { "--bar-percentage": `${ve}%` },
									children: M === null ? /* @__PURE__ */ m("button", {
										type: "button",
										className: "label pointer",
										disabled: !V,
										title: `PV (${R.hp.formula})${V ? " — clique para alterar (-N, +N ou valor)" : ""}`,
										onClick: () => {
											N(String(ge));
										},
										children: [
											/* @__PURE__ */ p("div", {
												className: "value",
												children: ge
											}),
											/* @__PURE__ */ p("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ p("div", {
												className: "max",
												children: he
											})
										]
									}) : /* @__PURE__ */ p("input", {
										type: "text",
										className: "hp-input",
										autoFocus: !0,
										value: M,
										onChange: (e) => {
											N(e.target.value);
										},
										onBlur: Ce,
										onKeyDown: (e) => {
											e.key === "Enter" ? Ce() : e.key === "Escape" && (e.preventDefault(), N(null));
										}
									})
								}), V ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("button", {
									type: "button",
									className: "button button-small button-secondary",
									title: "Alterar PV máximos deste token",
									"aria-label": "Alterar PV máximos",
									onClick: () => {
										we("max");
									},
									children: "Max"
								}), /* @__PURE__ */ m("button", {
									type: "button",
									className: "button button-small button-secondary temp-hp",
									title: "Alterar PV temporários deste token",
									"aria-label": "Alterar PV temporários",
									onClick: () => {
										we("temp");
									},
									children: ["Temp ", _e]
								})] }) : _e > 0 ? /* @__PURE__ */ m("span", {
									className: "temp-hp font-data-medium color-text-gold",
									children: ["+", _e]
								}) : null]
							}), V && P && /* @__PURE__ */ m("div", {
								className: "hp-overlay-bar flexrow",
								children: [
									/* @__PURE__ */ m("label", { children: [P.kind === "max" ? "PV máximos" : "PV temporários", /* @__PURE__ */ p("input", {
										type: "text",
										inputMode: "numeric",
										autoFocus: !0,
										className: "hp-temp-input",
										value: P.text,
										onChange: (e) => {
											F({
												...P,
												text: e.target.value
											});
										},
										onKeyDown: (e) => {
											e.key === "Enter" ? (e.preventDefault(), Te()) : e.key === "Escape" && (e.preventDefault(), F(null));
										}
									})] }),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-small",
										onClick: Te,
										children: "Aplicar"
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-small",
										onClick: () => {
											F(null);
										},
										children: "Cancelar"
									})
								]
							})]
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
							"aria-selected": y === e.id,
							className: `tab-option item${y === e.id ? " active" : ""}`,
							onClick: () => {
								b(e.id);
							},
							children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.label
							})]
						}, e.id)), xe.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": y === e.id,
							className: `tab-option item${y === e.id ? " active" : ""}`,
							onClick: () => {
								b(e.id);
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
							children: [
								R.skills && Object.keys(R.skills).length > 0 && /* @__PURE__ */ m("div", {
									className: "skills card",
									children: [/* @__PURE__ */ m("div", {
										className: "use-ability-header flexrow",
										children: [/* @__PURE__ */ m("h3", {
											className: "font-label-medium flexrow",
											children: [/* @__PURE__ */ p("i", { className: "fas fa-briefcase" }), " Perícias"]
										}), /* @__PURE__ */ p("span", {
											className: "modifier-label color-text-lightest font-default-medium",
											children: "Mod."
										})]
									}), /* @__PURE__ */ p("ul", {
										className: "skill-list unlist use-ability-list",
										children: Object.entries(R.skills).map(([e, t]) => {
											if (t === void 0) return null;
											let n = bi[e] ?? Di(e);
											return /* @__PURE__ */ m("li", {
												className: "skill-list-item",
												children: [/* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-borderless use-ability-roll-button",
													onClick: () => {
														G(c.adapter.rollAbilityCheck(be, n, t));
													},
													onContextMenu: (e) => {
														ee(e, $i({
															label: n,
															canRoll: !0,
															onRollNormal: () => {
																G(c.adapter.rollAbilityCheck(be, n, t));
															}
														}), S);
													},
													children: n
												}), /* @__PURE__ */ p("span", {
													className: "modifier font-data-medium",
													children: Oi(t)
												})]
											}, e);
										})
									})]
								}),
								de?.senses && de.senses.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label",
										children: "Sentidos"
									}), /* @__PURE__ */ p("ul", {
										className: "pills",
										children: de.senses.map((e, t) => /* @__PURE__ */ p("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ p("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								de?.resistances && de.resistances.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label",
										children: "Resistências"
									}), /* @__PURE__ */ p("ul", {
										className: "pills",
										children: de.resistances.map((e, t) => /* @__PURE__ */ p("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ p("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								de?.immunities && de.immunities.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label",
										children: "Imunidades a Dano"
									}), /* @__PURE__ */ p("ul", {
										className: "pills",
										children: de.immunities.map((e, t) => /* @__PURE__ */ p("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ p("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								de?.conditionImmunities && de.conditionImmunities.length > 0 && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label",
										children: "Imunidades a Condições"
									}), /* @__PURE__ */ p("ul", {
										className: "pills",
										children: de.conditionImmunities.map((e, t) => /* @__PURE__ */ p("li", {
											className: "pill pill-medium trait-pill",
											children: /* @__PURE__ */ p("span", {
												className: "label font-label-medium",
												children: e
											})
										}, t))
									})]
								}),
								R.languages && /* @__PURE__ */ m("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ p("h4", {
										className: "font-weight-label color-text-gold",
										children: "Idiomas"
									}), /* @__PURE__ */ m("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: [R.languages, R.telepathy ? ` · Telepatia ${R.telepathy} ft` : ""]
									})]
								})
							]
						})
					}), /* @__PURE__ */ m("div", {
						className: "tidy-tab-contents",
						children: [
							y === "statblock" && /* @__PURE__ */ m("div", {
								className: "tidy-tab statblock active",
								"data-tab": "statblock",
								children: [/* @__PURE__ */ p("div", {
									className: "action-bar",
									children: /* @__PURE__ */ m("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
											type: "search",
											className: "search uninput",
											placeholder: "Filtrar traços e ações…",
											value: w,
											onChange: (e) => {
												E(e.target.value);
											}
										})]
									})
								}), /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ m("div", {
										className: "tidy-table-container",
										children: [R.traits && R.traits.length > 0 && /* @__PURE__ */ m("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ p("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ p("h3", { children: "Traços" }), /* @__PURE__ */ p("span", {
														className: "table-header-count",
														children: R.traits.length
													})]
												})
											}), /* @__PURE__ */ p("div", {
												className: "item-table-body",
												children: R.traits.filter((e) => De(e.name, e.description)).map(Oe)
											})]
										}), Hs.map(({ activation: e, title: t, icon: n }) => {
											let r = (R.actions ?? []).filter((t) => (t.activation ?? "action") === e && De(t.name, t.description));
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
													children: r.map(Oe)
												})]
											}, e);
										})]
									})
								})]
							}),
							y === "inventory" && /* @__PURE__ */ m("div", {
								className: "tidy-tab active",
								"data-tab": "inventory",
								children: [/* @__PURE__ */ m("div", {
									className: "action-bar flexrow",
									style: { gap: "0.5rem" },
									children: [/* @__PURE__ */ m("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ p("i", { className: "fas fa-search" }), /* @__PURE__ */ p("input", {
											type: "search",
											className: "search uninput",
											"aria-label": "Buscar equipamento",
											placeholder: "Filtrar equipamento…",
											value: D,
											onChange: (e) => O(e.target.value)
										})]
									}), /* @__PURE__ */ m("select", {
										"aria-label": "Ordenar equipamento",
										value: k,
										onChange: (e) => A(e.target.value === "quantity" ? "quantity" : "name"),
										children: [/* @__PURE__ */ p("option", {
											value: "name",
											children: "Nome"
										}), /* @__PURE__ */ p("option", {
											value: "quantity",
											children: "Quantidade"
										})]
									})]
								}), /* @__PURE__ */ m("div", {
									className: "tab-content",
									children: [i != null && /* @__PURE__ */ p("div", {
										className: "tidy5e-embedded-panel",
										children: i
									}), /* @__PURE__ */ m("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ p("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ m("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ p("h3", { children: i == null ? "Equipamento" : "Equipamento do bloco (referência)" }), /* @__PURE__ */ m("span", {
													className: "table-header-count",
													children: [
														ce.length,
														"/",
														R.gear?.length ?? 0
													]
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: ce.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter font-default-medium",
													children: R.gear?.length ? "Nenhum equipamento encontrado." : "Nenhum equipamento listado no bloco."
												})
											}) : ce.map(({ item: e, index: t }) => /* @__PURE__ */ m("div", {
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
									})]
								})]
							}),
							y === "spellbook" && /* @__PURE__ */ p("div", {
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
													children: ue.length
												})]
											})
										}), /* @__PURE__ */ p("div", {
											className: "item-table-body",
											children: ue.length === 0 ? /* @__PURE__ */ p("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ p("span", {
													className: "color-text-lighter font-default-medium",
													children: "Esta criatura não possui magias listadas."
												})
											}) : ue.map((e) => /* @__PURE__ */ m("div", {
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
												}), ye && /* @__PURE__ */ p("button", {
													type: "button",
													className: "button button-primary button-small",
													onClick: () => {
														G(c.adapter.monsterCast(z, e.spellId, e.action?.id));
													},
													children: "Conjurar"
												})]
											}, `${e.action?.id ?? ""}:${e.spellId}`))
										})]
									})
								})
							}),
							y === "effects" && /* @__PURE__ */ p("div", {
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
											children: [_i.map((e) => {
												let t = me.has(e);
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
														disabled: !ye,
														"aria-pressed": t,
														onClick: () => {
															z && G(c.adapter.toggleTokenCondition(z, e, t));
														},
														children: [/* @__PURE__ */ p("i", { className: `fas ${t ? "fa-circle-check color-text-gold" : "fa-circle color-text-lightest"}` }), /* @__PURE__ */ p("span", {
															className: "font-label-medium",
															children: Si[e]
														})]
													})
												}, e);
											}), /* @__PURE__ */ p("li", {
												className: `condition exhaustion${pe.exhaustion > 0 ? " active" : ""}`,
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
																pe.exhaustion,
																"/",
																6,
																")"
															]
														}),
														ye && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: pe.exhaustion <= 0,
															onClick: () => {
																G(c.adapter.setTokenExhaustion(z, pe.exhaustion - 1));
															},
															children: /* @__PURE__ */ p("i", { className: "fas fa-minus" })
														}), /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: pe.exhaustion >= 6,
															onClick: () => {
																G(c.adapter.setTokenExhaustion(z, pe.exhaustion + 1));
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
							y === "biography" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "biography",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: R.notes && R.notes.length > 0 ? /* @__PURE__ */ m("div", {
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
											children: R.notes.map((e, t) => /* @__PURE__ */ p("li", {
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
							y === "journal" && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": "journal",
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: z && e?.npcJournal !== void 0 ? /* @__PURE__ */ p(Vs, {
										tokenId: z,
										journal: e.npcJournal,
										canEdit: ye,
										legacy: I,
										storageKey: ne + ":draft",
										save: (e, t) => c.adapter.updateNpcJournal(z, e, t)
									}) : /* @__PURE__ */ p("textarea", {
										rows: 14,
										disabled: !n,
										placeholder: "Anotações do mestre sobre este PdM / Monstro…",
										value: I,
										onChange: (e) => {
											let t = e.target.value;
											re(t);
											try {
												globalThis.localStorage?.setItem(ne, t);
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
							Se && /* @__PURE__ */ p("div", {
								className: "tidy-tab active",
								"data-tab": Se.id,
								children: /* @__PURE__ */ p("div", {
									className: "tab-content",
									children: /* @__PURE__ */ p(T, {
										id: Se.id,
										render: Se.render,
										context: U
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
function Xs(e) {
	return {
		name: e?.name ?? "",
		type: e?.type ?? "",
		activation: e?.activation ?? "",
		damage: e?.damage ?? "",
		save: e?.save ?? "",
		description: e?.description ?? ""
	};
}
function Zs(e) {
	return {
		title: e?.title ?? "",
		type: e?.type ?? "",
		level: String(e?.level ?? 1),
		summary: e?.summary ?? ""
	};
}
function Qs(e, t) {
	let n = t.name.trim(), r = t.type.trim();
	if (!n || !r) return;
	let i = (e) => t[e].trim() ? { [e]: t[e].trim() } : {};
	return {
		id: e,
		name: n,
		type: r,
		...i("activation"),
		...i("damage"),
		...i("save"),
		...i("description")
	};
}
function $s(e, t) {
	let n = t.title.trim(), r = t.type.trim(), i = Number(t.level);
	if (!(!n || !r || !t.level.trim() || !Number.isInteger(i) || i < 0 || i > 20)) return {
		id: e,
		title: n,
		type: r,
		level: i,
		...t.summary.trim() ? { summary: t.summary.trim() } : {}
	};
}
function ec(e, t, n) {
	let r = e.find((e) => e.id === n.id);
	if (t === void 0) return r === void 0 ? [...e, n] : void 0;
	if (t.id === n.id && r !== void 0 && JSON.stringify(r) === JSON.stringify(t)) return e.map((e) => e.id === n.id ? n : e);
}
//#endregion
//#region src/projeto-rpg/sheets/item/DefinitionEditors.tsx
var tc = "A entrada mudou no Host. Cancele e abra novamente.";
function nc({ entries: e, entry: t, onSave: n, onCancel: r }) {
	let [i] = u(t), [a, o] = u(() => Xs(t)), [s, c] = u(""), l = (e, t) => /* @__PURE__ */ m("label", {
		className: "flexcol",
		children: [t, /* @__PURE__ */ p("input", {
			value: a[e],
			onChange: (t) => o((n) => ({
				...n,
				[e]: t.target.value
			}))
		})]
	});
	return /* @__PURE__ */ m("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ p("strong", { children: i ? "Editar atividade" : "Nova atividade" }),
			l("name", "Nome"),
			l("type", "Tipo"),
			l("activation", "Ativação"),
			l("damage", "Dano"),
			l("save", "Salvaguarda"),
			/* @__PURE__ */ m("label", {
				className: "flexcol",
				children: ["Descrição", /* @__PURE__ */ p("textarea", {
					value: a.description,
					onChange: (e) => o((t) => ({
						...t,
						description: e.target.value
					}))
				})]
			}),
			s && /* @__PURE__ */ p("p", {
				role: "alert",
				children: s
			}),
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-primary",
					onClick: () => {
						let t = Qs(i?.id ?? crypto.randomUUID(), a);
						if (!t) {
							c("Informe o nome e o tipo da atividade.");
							return;
						}
						let r = ec(e, i, t);
						r ? n(r) : c(tc);
					},
					children: "Salvar atividade"
				}), /* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-secondary",
					onClick: r,
					children: "Cancelar"
				})]
			})
		]
	});
}
function rc({ entries: e, entry: t, onSave: n, onCancel: r }) {
	let [i] = u(t), [a, o] = u(() => Zs(t)), [s, c] = u(""), l = (e, t) => /* @__PURE__ */ m("label", {
		className: "flexcol",
		children: [t, /* @__PURE__ */ p("input", {
			value: a[e],
			onChange: (t) => o((n) => ({
				...n,
				[e]: t.target.value
			}))
		})]
	});
	return /* @__PURE__ */ m("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ p("strong", { children: i ? "Editar progressão" : "Nova progressão" }),
			l("title", "Título"),
			l("type", "Tipo"),
			/* @__PURE__ */ m("label", {
				className: "flexcol",
				children: ["Nível", /* @__PURE__ */ p("input", {
					type: "number",
					min: 0,
					max: 20,
					step: 1,
					value: a.level,
					onChange: (e) => o((t) => ({
						...t,
						level: e.target.value
					}))
				})]
			}),
			/* @__PURE__ */ m("label", {
				className: "flexcol",
				children: ["Resumo", /* @__PURE__ */ p("textarea", {
					value: a.summary,
					onChange: (e) => o((t) => ({
						...t,
						summary: e.target.value
					}))
				})]
			}),
			s && /* @__PURE__ */ p("p", {
				role: "alert",
				children: s
			}),
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-primary",
					onClick: () => {
						let t = $s(i?.id ?? crypto.randomUUID(), a);
						if (!t) {
							c("Informe o título, o tipo e um nível inteiro de 0 a 20.");
							return;
						}
						let r = ec(e, i, t);
						r ? n(r) : c(tc);
					},
					children: "Salvar progressão"
				}), /* @__PURE__ */ p("button", {
					type: "button",
					className: "button button-secondary",
					onClick: r,
					children: "Cancelar"
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemSubtypeDetails.tsx
var ic = {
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
function ac({ subtype: e, details: t, editable: n, onChangeDetail: r }) {
	let i = ic[e], a = new Set(i.map((e) => e.key)), o = Object.entries(t).filter(([e, t]) => !a.has(e) && t !== void 0 && t !== ""), s = {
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
//#endregion
//#region src/projeto-rpg/sheets/TidyItemSheet.tsx
var oc = {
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
function sc(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.item.id,
		e.item.subtype,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(cc, { ...e }) }, n);
}
function cc({ item: e, canEdit: t = !1, onChange: n, instancePanel: r, advancementPanel: i, initialTab: a = "description", onUseActivity: o, renderActivityControls: s, floating: c = !1, onClose: l, api: d = mi }) {
	let [h, g] = u(a === "advancement" && (oc[e.subtype].hasAdvancement || e.advancements?.length || i != null) ? "advancement" : "description"), [_, v] = u(d.config.defaultTheme), [y, b] = u(!1), [S, C] = u(null), [w, E] = u(null), D = t && n !== void 0 && y, { openMenu: O } = Ji();
	fi({
		id: e.id,
		documentName: "Item",
		type: e.subtype
	});
	let k = oc[e.subtype], A = !!(k.hasAdvancement || e.advancements && e.advancements.length > 0 || i != null), j = {
		sheetKind: "item",
		item: e,
		canEdit: t,
		unlocked: D
	}, M = d.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, j)), N = d.getRegisteredItemTabs().filter((e) => x(e.id, e.enabled, j)), P = N.find((e) => e.id === h);
	return /* @__PURE__ */ m(rs, {
		floating: c,
		itemLayout: !0,
		sheetClass: `item ${e.subtype}`,
		sheetId: e.id,
		title: e.name,
		subtitle: k.label,
		iconClass: k.icon,
		theme: _,
		onToggleTheme: () => {
			v((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		canEdit: t && n !== void 0,
		unlocked: D,
		onToggleUnlocked: () => {
			C(null), E(null), b((e) => !e);
		},
		headerControls: M,
		controlContext: j,
		onClose: l,
		children: [/* @__PURE__ */ m("aside", {
			className: "sidebar theme-dark",
			children: [
				/* @__PURE__ */ p(is, {
					image: e.image,
					name: e.name,
					icon: k.icon,
					rarity: e.rarity
				}),
				/* @__PURE__ */ m("ul", {
					className: "pills stacked",
					children: [e.equipped !== void 0 && /* @__PURE__ */ m("li", {
						className: "pill centered",
						children: [
							/* @__PURE__ */ p("i", { className: e.equipped ? "fas fa-hand-fist" : "far fa-hand" }),
							" ",
							e.equipped ? "Equipado" : "Desequipado"
						]
					}), e.attunement && e.attunement !== "none" && /* @__PURE__ */ m("li", {
						className: "pill centered",
						children: [
							/* @__PURE__ */ p("i", { className: "fas fa-sun" }),
							" ",
							e.attunement === "attuned" ? "Sintonizado" : "Requer Sintonia"
						]
					})]
				}),
				e.properties && e.properties.length > 0 && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", { children: "Propriedades" }), /* @__PURE__ */ p("ul", {
					className: "pills stacked",
					children: e.properties.map((e) => /* @__PURE__ */ p("li", {
						className: "pill centered",
						children: Di(e)
					}, e))
				})] })
			]
		}), /* @__PURE__ */ m("main", {
			className: "item-content",
			children: [
				/* @__PURE__ */ p("div", {
					className: "item-name-wrapper flexrow",
					children: D && n ? /* @__PURE__ */ p("input", {
						type: "text",
						className: "document-name",
						"aria-label": "Nome do item",
						value: e.name,
						onChange: (e) => n({ name: e.target.value })
					}) : /* @__PURE__ */ p("h1", {
						className: "document-name",
						title: e.name,
						children: e.name
					})
				}),
				/* @__PURE__ */ p("div", {
					className: "subtitle",
					children: e.subtitle || k.label
				}),
				/* @__PURE__ */ m("div", {
					className: "item-header-summary",
					children: [
						e.price && /* @__PURE__ */ m("div", {
							className: "item-price",
							title: "Valor",
							children: [
								/* @__PURE__ */ p("i", { className: "fas fa-coins color-text-gold" }),
								/* @__PURE__ */ p("span", {
									className: "font-data-medium",
									children: e.price.value
								}),
								/* @__PURE__ */ p("span", {
									className: "item-price-denomination font-label-medium color-text-lighter",
									children: e.price.denomination
								})
							]
						}),
						e.weight !== void 0 && /* @__PURE__ */ m("div", {
							className: "item-weight",
							title: "Peso",
							children: [
								/* @__PURE__ */ p("i", { className: "fas fa-weight-hanging color-text-gold" }),
								/* @__PURE__ */ p("span", {
									className: "font-data-medium",
									children: e.weight
								}),
								/* @__PURE__ */ p("span", {
									className: "font-label-medium color-text-lighter",
									children: "lb"
								})
							]
						}),
						e.quantity !== void 0 && /* @__PURE__ */ m("div", {
							className: "item-quantity",
							title: "Quantidade",
							children: [/* @__PURE__ */ p("i", { className: "fas fa-boxes-stacked color-text-gold" }), /* @__PURE__ */ p("span", {
								className: "font-data-medium",
								children: e.quantity
							})]
						})
					]
				}),
				/* @__PURE__ */ m("nav", {
					className: "tidy-tabs item-tabs",
					role: "tablist",
					"aria-label": "Seções do item",
					children: [
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === "description",
							className: `tab-option item${h === "description" ? " active" : ""}`,
							onClick: () => {
								g("description");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-book-open" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === "details",
							className: `tab-option item${h === "details" ? " active" : ""}`,
							onClick: () => {
								g("details");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-sliders" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === "activities",
							className: `tab-option item${h === "activities" ? " active" : ""}`,
							onClick: () => {
								g("activities");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-dice-d20" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Atividades"
							})]
						}),
						A && /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === "advancement",
							className: `tab-option item${h === "advancement" ? " active" : ""}`,
							onClick: () => {
								g("advancement");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-arrow-up-right-dots" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Progressão"
							})]
						}),
						/* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === "effects",
							className: `tab-option item${h === "effects" ? " active" : ""}`,
							onClick: () => {
								g("effects");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-bolt" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Efeitos"
							})]
						}),
						N.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === e.id,
							className: `tab-option item${h === e.id ? " active" : ""}`,
							onClick: () => {
								g(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ p("i", { className: e.iconClass }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				}),
				/* @__PURE__ */ p("hr", { className: "golden-fade" }),
				/* @__PURE__ */ m("div", {
					className: "tidy-tab-contents",
					children: [
						h === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab description active",
							"data-tab": "description",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content item-descriptions",
								children: [
									r != null && /* @__PURE__ */ p("div", {
										className: "tidy5e-embedded-panel",
										children: r
									}),
									/* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição"
									}), D && n ? /* @__PURE__ */ p("textarea", {
										rows: 8,
										className: "item-description-editor",
										value: e.description ?? "",
										onChange: (e) => {
											n({ description: e.target.value });
										}
									}) : /* @__PURE__ */ p("div", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição cadastrada."
									})] }),
									(D || e.unidentifiedDescription && e.unidentifiedDescription.trim() !== "") && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição Não-Identificada"
									}), D && n ? /* @__PURE__ */ p("textarea", {
										rows: 3,
										className: "item-description-editor",
										value: e.unidentifiedDescription ?? "",
										onChange: (e) => {
											n({ unidentifiedDescription: e.target.value });
										}
									}) : /* @__PURE__ */ p("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.unidentifiedDescription
									})] }),
									(D || e.chatDescription && e.chatDescription.trim() !== "") && /* @__PURE__ */ m("div", { children: [/* @__PURE__ */ p("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição de Chat"
									}), D && n ? /* @__PURE__ */ p("textarea", {
										rows: 2,
										className: "item-description-editor",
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
						h === "details" && /* @__PURE__ */ p("div", {
							className: "tidy-tab details active",
							"data-tab": "details",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ p("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ m("h3", { children: ["Detalhes — ", k.label] })
										})
									}), /* @__PURE__ */ p(ac, {
										subtype: e.subtype,
										details: e.details ?? {},
										editable: D && t && n !== void 0,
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
						h === "activities" && /* @__PURE__ */ p("div", {
							className: "tidy-tab activities active",
							"data-tab": "activities",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Atividades" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.activities?.length ?? 0
											})]
										}), D && /* @__PURE__ */ p("button", {
											type: "button",
											className: "button button-small",
											onClick: () => C({}),
											children: "+ Atividade"
										})]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: [D && S && /* @__PURE__ */ p(nc, {
											entries: e.activities ?? [],
											entry: S.entry,
											onSave: (e) => {
												n?.({ activities: e }), C(null);
											},
											onCancel: () => C(null)
										}, S.entry?.id ?? "new"), !e.activities || e.activities.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhuma atividade configurada neste item."
											})
										}) : e.activities.map((t) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexcol",
											style: {
												padding: "0.45rem 0.65rem",
												gap: "0.25rem"
											},
											onContextMenu: (r) => {
												O(r, Qi({
													canEdit: D,
													onUse: !s && o ? () => o(t.id) : void 0,
													onEdit: () => C({ entry: t }),
													onDelete: () => {
														D && window.confirm("Remover esta atividade?") && n?.({ activities: (e.activities ?? []).filter((e) => e.id !== t.id) });
													}
												}), _);
											},
											children: [
												/* @__PURE__ */ m("div", {
													className: "flexrow",
													style: {
														gap: "0.5rem",
														width: "100%"
													},
													children: [
														/* @__PURE__ */ p("strong", {
															className: "font-label-medium color-text-default flex1",
															children: t.name
														}),
														/* @__PURE__ */ p("span", {
															className: "pill pill-small",
															children: Di(t.type)
														}),
														t.activation && /* @__PURE__ */ p("span", {
															className: "pill pill-small",
															children: t.activation
														}),
														t.damage && /* @__PURE__ */ p("span", {
															className: "font-data-small color-text-gold",
															children: t.damage
														}),
														t.save && /* @__PURE__ */ p("span", {
															className: "font-data-small color-text-lighter",
															children: t.save
														}),
														D && /* @__PURE__ */ m(f, { children: [
															/* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-small",
																onClick: () => C({ entry: t }),
																"aria-label": `Editar ${t.name}`,
																children: "Editar"
															}),
															/* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-small",
																onClick: () => {
																	n?.({ activities: [...e.activities ?? [], {
																		...t,
																		id: crypto.randomUUID(),
																		name: `${t.name} (cópia)`
																	}] });
																},
																"aria-label": `Duplicar ${t.name}`,
																children: "Duplicar"
															}),
															/* @__PURE__ */ p("button", {
																type: "button",
																className: "button button-small",
																onClick: () => {
																	window.confirm("Remover esta atividade?") && n?.({ activities: (e.activities ?? []).filter((e) => e.id !== t.id) });
																},
																"aria-label": `Remover ${t.name}`,
																children: "Remover"
															})
														] }),
														!s && o && /* @__PURE__ */ p("button", {
															type: "button",
															className: "button button-primary button-small",
															onClick: () => {
																o(t.id);
															},
															children: "Usar"
														})
													]
												}),
												t.description && /* @__PURE__ */ p("p", {
													className: "font-default-small color-text-lighter",
													style: { margin: 0 },
													children: t.description
												}),
												s?.(t)
											]
										}, t.id))]
									})]
								})
							})
						}),
						h === "advancement" && A && /* @__PURE__ */ p("div", {
							className: "tidy-tab advancement active",
							"data-tab": "advancement",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [i != null && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: i
								}), /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ m("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ p("h3", { children: "Progressão por Nível" }), /* @__PURE__ */ p("span", {
												className: "table-header-count",
												children: e.advancements?.length ?? 0
											})]
										}), D && /* @__PURE__ */ p("button", {
											type: "button",
											className: "button button-small",
											onClick: () => E({}),
											children: "+ Progressão"
										})]
									}), /* @__PURE__ */ m("div", {
										className: "item-table-body",
										children: [D && w && /* @__PURE__ */ p(rc, {
											entries: e.advancements ?? [],
											entry: w.entry,
											onSave: (e) => {
												n?.({ advancements: e }), E(null);
											},
											onCancel: () => E(null)
										}, w.entry?.id ?? "new"), !e.advancements || e.advancements.length === 0 ? /* @__PURE__ */ p("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ p("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhuma etapa de progressão listada."
											})
										}) : [...e.advancements].sort((e, t) => e.level - t.level).map((t) => /* @__PURE__ */ m("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.5rem"
											},
											children: [
												/* @__PURE__ */ m("span", {
													className: "pill pill-small color-text-gold",
													children: ["Nv. ", t.level]
												}),
												/* @__PURE__ */ m("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ p("strong", {
														className: "font-label-medium color-text-default",
														children: t.title
													}), t.summary && /* @__PURE__ */ p("span", {
														className: "font-default-small color-text-lighter",
														children: t.summary
													})]
												}),
												/* @__PURE__ */ p("span", {
													className: "font-default-small color-text-lighter",
													children: Di(t.type)
												}),
												D && /* @__PURE__ */ m(f, { children: [
													/* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-small",
														onClick: () => E({ entry: t }),
														"aria-label": `Editar ${t.title}`,
														children: "Editar"
													}),
													/* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-small",
														onClick: () => {
															n?.({ advancements: [...e.advancements ?? [], {
																...t,
																id: crypto.randomUUID(),
																title: `${t.title} (cópia)`
															}] });
														},
														"aria-label": `Duplicar ${t.title}`,
														children: "Duplicar"
													}),
													/* @__PURE__ */ p("button", {
														type: "button",
														className: "button button-small",
														onClick: () => {
															window.confirm("Remover esta progressão?") && n?.({ advancements: (e.advancements ?? []).filter((e) => e.id !== t.id) });
														},
														"aria-label": `Remover ${t.title}`,
														children: "Remover"
													})
												] })
											]
										}, t.id))]
									})]
								})]
							})
						}),
						h === "effects" && /* @__PURE__ */ p("div", {
							className: "tidy-tab effects active",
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
												O(i, Zi({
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
												}), _);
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
						P && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": P.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: P.id,
									render: P.render,
									context: j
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
function lc({ image: e, name: t, icon: n }) {
	return /* @__PURE__ */ p("div", {
		className: "actor-image round secondary-actor-image",
		children: e ? /* @__PURE__ */ p("img", {
			src: e,
			alt: t
		}) : /* @__PURE__ */ p("div", {
			className: "portrait-placeholder",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ p("i", {
				className: n,
				"aria-hidden": "true"
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyGroupSheet.tsx
function uc(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.group.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(dc, { ...e }) }, n);
}
function dc({ group: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onGroupRest: i, restDisabled: a = !1, supportsBastions: o = !0, memberPanel: s, inventoryPanel: c, floating: d = !1, onClose: h, api: g = mi }) {
	let [_, v] = u("members"), [y, b] = u(g.config.defaultTheme), [S, C] = u(null), [w, E] = u(!1), D = l(!1), O = _ === "bastions" && !o ? "members" : _, { openMenu: k } = Ji();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "group"
	});
	let A = e.members.filter((e) => e.isCharacter !== !1).map((e) => e.id), j = {
		sheetKind: "group",
		group: e,
		isGm: t
	}, M = g.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, j)), N = g.getRegisteredGroupTabs().filter((e) => x(e.id, e.enabled, j)), P = N.find((e) => e.id === _), F = async (e) => {
		if (!(!t || A.length === 0 || a || D.current) && window.confirm(e === "short" ? "Iniciar descanso curto do grupo?" : "Iniciar descanso longo do grupo?")) {
			D.current = !0, E(!0), C(null);
			try {
				C(await (i ? i(e) : g.adapter.startGroupRest(A, e)));
			} catch (e) {
				C(e instanceof Error ? e.message : String(e));
			} finally {
				D.current = !1, E(!1);
			}
		}
	};
	return /* @__PURE__ */ m(rs, {
		floating: d,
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
		errorBanner: S,
		onDismissError: () => {
			C(null);
		},
		onClose: h,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ m("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ m("div", {
					className: "actor-details-container flexcol flex1",
					children: [/* @__PURE__ */ m("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ p("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ p("span", { children: e.name })
						}), t && A.length > 0 && /* @__PURE__ */ m("div", {
							className: "sheet-header-actions flexrow",
							children: [/* @__PURE__ */ p("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso curto para todo o grupo",
								"aria-label": "Descanso curto do grupo",
								disabled: a || w,
								onClick: () => {
									F("short");
								},
								children: /* @__PURE__ */ p("i", { className: "fas fa-utensils" })
							}), /* @__PURE__ */ p("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso longo para todo o grupo",
								"aria-label": "Descanso longo do grupo",
								disabled: a || w,
								onClick: () => {
									F("long");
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
				}), /* @__PURE__ */ p("div", {
					className: "actor-vitals-container secondary-actor-portrait",
					children: /* @__PURE__ */ p(lc, {
						image: e.image,
						name: e.name,
						icon: "fas fa-users"
					})
				})]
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
					].filter((e) => e.id !== "bastions" || o).map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": O === e.id,
						className: `tab-option item${O === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), N.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": O === e.id,
						className: `tab-option item${O === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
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
						O === "members" && /* @__PURE__ */ p("div", {
							className: "tidy-tab members active",
							"data-tab": "members",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Membros do Grupo" })
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell group-hp-column",
												"data-tidy-column-key": "hp",
												children: /* @__PURE__ */ p(ns, {
													theme: y,
													content: /* @__PURE__ */ p(Jo, { members: e.members.filter((e) => e.hpKnown !== !1).map((e) => ({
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
												className: "tidy-table-header-cell group-ac-column",
												"data-tidy-column-key": "ac",
												children: "CA"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell group-passive-column",
												"data-tidy-column-key": "passives",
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
												className: "tidy-table-row secondary-member-row",
												onContextMenu: (i) => {
													k(i, ia({
														canEdit: t,
														onOpenSheet: n ? () => n(e.id) : void 0,
														onRemoveMember: r ? () => r(e.id) : void 0
													}), y);
												},
												children: [
													/* @__PURE__ */ m("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ p(lc, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ m("div", {
															className: "item-name flexcol flex1",
															children: [n ? /* @__PURE__ */ p("button", {
																type: "button",
																className: "unbutton cell-name font-label-medium color-text-default",
																style: { textAlign: "left" },
																onClick: () => {
																	n(e.id);
																},
																children: e.name
															}) : /* @__PURE__ */ p("span", {
																className: "cell-name font-label-medium color-text-default",
																children: e.name
															}), e.subtitle && /* @__PURE__ */ p("span", {
																className: "cell-context",
																children: e.subtitle
															})]
														})]
													}),
													/* @__PURE__ */ p("div", {
														className: "tidy-table-cell group-hp-column",
														"data-tidy-column-key": "hp",
														children: e.hpKnown === !1 ? /* @__PURE__ */ p("span", { children: "—" }) : /* @__PURE__ */ m("div", {
															className: "hit-points-container",
															role: "meter",
															"aria-label": "Pontos de vida",
															"aria-valuemin": 0,
															"aria-valuemax": e.hp.max,
															"aria-valuenow": e.hp.value,
															children: [/* @__PURE__ */ p("div", {
																className: `meter meter-small progress hit-points${i === 0 ? " empty" : ""}`,
																style: {
																	"--bar-percentage": `${i}%`,
																	...e.hp.temp && e.hp.max > 0 ? {
																		"--bar-adjusted": `${Math.min(100 - i, e.hp.temp / e.hp.max * 100)}%`,
																		"--bar-adjusted-background": "var(--t5e-color-hp-temp)",
																		"--bar-adjusted-content": "''"
																	} : {}
																}
															}), /* @__PURE__ */ m("div", {
																className: "flexrow hit-points font-data-small",
																children: [
																	/* @__PURE__ */ p("span", {
																		className: "value",
																		children: e.hp.value
																	}),
																	/* @__PURE__ */ p("span", {
																		className: "separator",
																		children: "/"
																	}),
																	/* @__PURE__ */ p("span", {
																		className: "max",
																		children: e.hp.max
																	}),
																	e.hp.temp ? /* @__PURE__ */ m("span", {
																		className: "color-text-gold",
																		children: ["+", e.hp.temp]
																	}) : null
																]
															})]
														})
													}),
													/* @__PURE__ */ p("span", {
														className: "tidy-table-cell group-ac-column font-data-medium",
														"data-tidy-column-key": "ac",
														children: e.ac ?? "—"
													}),
													/* @__PURE__ */ m("span", {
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
								}), s && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: s
								})]
							})
						}),
						O === "inventory" && /* @__PURE__ */ m("div", {
							className: "tidy-tab inventory active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ m("section", {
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
											className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
											children: [/* @__PURE__ */ p("span", {
												className: "tidy-table-cell primary item-label font-label-medium",
												children: /* @__PURE__ */ p("span", {
													className: "cell-name",
													children: e.name
												})
											}), /* @__PURE__ */ m("span", {
												className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								}), c && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: c
								})]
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
						O === "bastions" && /* @__PURE__ */ p("div", {
							className: "tidy-tab bastions active",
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
												children: [n && e.ownerId ? /* @__PURE__ */ p("button", {
													type: "button",
													className: "unbutton font-label-medium",
													onClick: () => n(e.ownerId),
													children: e.name
												}) : /* @__PURE__ */ p("strong", {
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
						O === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab description active",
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
						P && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": P.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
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
function fc(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function pc(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.encounter.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(mc, { ...e }) }, n);
}
function mc({ encounter: e, isGm: t = !1, onStartCombat: n, combatPanel: r, managementPanel: i, lootPanel: a, onOpenMember: o, onRollMemberInitiative: s, onRemoveMember: c, floating: l = !1, onClose: d, api: f = mi }) {
	let [h, g] = u("members"), [_, v] = u(f.config.defaultTheme), { openMenu: y } = Ji();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "encounter"
	});
	let b = e.members.reduce((e, t) => e + t.quantity, 0), S = `${e.members.reduce((e, t) => e + (t.xpKnown === !1 ? 0 : t.xp * t.quantity), 0).toLocaleString("pt-BR")}${e.members.some((e) => e.xpKnown === !1) ? "+" : ""} XP`, C = h === "inventory" && e.supportsTreasure === !1 ? "members" : h, w = e.round === void 0 ? [...e.members].sort((e, t) => (t.initiative ?? -99) - (e.initiative ?? -99)) : e.members, E = {
		sheetKind: "encounter",
		encounter: e,
		isGm: t
	}, D = f.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, E)), O = f.getRegisteredEncounterTabs().filter((e) => x(e.id, e.enabled, E)), k = O.find((e) => e.id === h);
	return /* @__PURE__ */ m(rs, {
		floating: l,
		sheetClass: "actor encounter",
		sheetId: e.id,
		title: e.name,
		subtitle: `${b} criatura${b === 1 ? "" : "s"} · ${S}`,
		iconClass: "fas fa-swords",
		theme: _,
		onToggleTheme: () => {
			v((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: D,
		controlContext: E,
		onClose: d,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ m("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [
					/* @__PURE__ */ m("div", {
						className: "actor-details-container flexcol flex1",
						children: [/* @__PURE__ */ m("div", {
							className: "actor-details-name-row",
							children: [/* @__PURE__ */ p("h1", {
								className: "actor-name flex1",
								children: /* @__PURE__ */ p("span", { children: e.name })
							}), t && n && !e.inCombat && !r && /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: n,
								children: [
									/* @__PURE__ */ p("i", { className: "fas fa-dice-d20" }),
									" ",
									e.inCombat ? "Em Combate" : "Iniciar Combate"
								]
							})]
						}), /* @__PURE__ */ p("div", {
							className: "actor-subtitle flexrow",
							style: { gap: "0.5rem" },
							children: /* @__PURE__ */ m("span", {
								className: "font-label-medium color-text-lighter",
								children: [
									b,
									" criaturas · ",
									S,
									e.round !== void 0 && ` · Rodada ${e.round}`
								]
							})
						})]
					}),
					e.difficulty && /* @__PURE__ */ p("div", {
						className: "difficulty-block theme-dark",
						children: /* @__PURE__ */ p("span", {
							className: "label difficulty font-label-medium color-text-default",
							children: e.difficulty
						})
					}),
					/* @__PURE__ */ p("div", {
						className: "actor-vitals-container secondary-actor-portrait",
						children: /* @__PURE__ */ p(lc, {
							image: e.image,
							name: e.name,
							icon: "fas fa-skull"
						})
					})
				]
			}), /* @__PURE__ */ p("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ m("nav", {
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
					].filter((t) => t.id !== "inventory" || e.supportsTreasure !== !1).map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": C === e.id,
						className: `tab-option item${C === e.id ? " active" : ""}`,
						onClick: () => {
							g(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), O.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": C === e.id,
						className: `tab-option item${C === e.id ? " active" : ""}`,
						onClick: () => {
							g(e.id);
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
						C === "members" && /* @__PURE__ */ p("div", {
							className: "tidy-tab members active",
							"data-tab": "members",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [t && i != null && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: i
								}), /* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Criaturas" })
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell secondary-quantity-column",
												"data-tidy-column-key": "quantity",
												children: "Qtd"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell encounter-cr-column",
												"data-tidy-column-key": "cr",
												children: "ND"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell encounter-vitals-column",
												"data-tidy-column-key": "vitals",
												children: "CA / PV"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell encounter-xp-column",
												"data-tidy-column-key": "xp",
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
											className: "tidy-table-row secondary-member-row",
											onContextMenu: (n) => {
												y(n, aa({
													canEdit: t,
													onOpenSheet: o ? () => o(e.id) : void 0,
													onRollInitiative: s ? () => s(e.id) : void 0,
													onRemoveMember: c ? () => c(e.id) : void 0
												}), _);
											},
											children: [
												/* @__PURE__ */ m("div", {
													className: "tidy-table-cell primary item-label secondary-member-name-cell",
													children: [/* @__PURE__ */ p(lc, {
														image: e.image,
														name: e.name,
														icon: "fas fa-user"
													}), /* @__PURE__ */ p("div", {
														className: "item-name flexcol flex1",
														children: o ? /* @__PURE__ */ p("button", {
															type: "button",
															className: "unbutton cell-name font-label-medium color-text-default",
															onClick: () => {
																o(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ p("span", {
															className: "cell-name font-label-medium color-text-default",
															children: e.name
														})
													})]
												}),
												/* @__PURE__ */ m("span", {
													className: "tidy-table-cell secondary-quantity-column font-data-medium",
													"data-tidy-column-key": "quantity",
													children: ["×", e.quantity]
												}),
												/* @__PURE__ */ p("span", {
													className: "tidy-table-cell encounter-cr-column font-data-medium color-text-gold",
													"data-tidy-column-key": "cr",
													children: e.crKnown === !1 ? "—" : fc(e.cr)
												}),
												/* @__PURE__ */ m("span", {
													className: "tidy-table-cell encounter-vitals-column font-default-small color-text-lighter",
													"data-tidy-column-key": "vitals",
													children: [
														e.ac ?? "—",
														" / ",
														e.hp ? `${e.hp.value}/${e.hp.max}` : "—"
													]
												}),
												/* @__PURE__ */ p("span", {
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
						C === "combat" && /* @__PURE__ */ p("div", {
							className: "tidy-tab combat active",
							"data-tab": "combat",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ p("h3", { children: "Ordem de Combate" })
										}), /* @__PURE__ */ p("div", {
											className: "tidy-table-header-cell encounter-initiative-column",
											"data-tidy-column-key": "initiative",
											children: "Iniciativa"
										})]
									}), /* @__PURE__ */ p("div", {
										className: "item-table-body",
										children: w.map((e) => /* @__PURE__ */ m("div", {
											className: `tidy-table-row secondary-member-row${e.current ? " current-turn" : ""}`,
											children: [/* @__PURE__ */ m("div", {
												className: "tidy-table-cell primary item-label secondary-member-name-cell",
												children: [/* @__PURE__ */ p(lc, {
													image: e.image,
													name: e.name,
													icon: "fas fa-user"
												}), /* @__PURE__ */ m("div", {
													className: "item-name flexcol flex1",
													children: [/* @__PURE__ */ p("span", {
														className: "cell-name font-label-medium",
														children: e.name
													}), e.current && /* @__PURE__ */ p("span", {
														className: "cell-context color-text-gold",
														children: "Turno atual"
													})]
												})]
											}), /* @__PURE__ */ p("span", {
												className: "tidy-table-cell encounter-initiative-column font-data-medium color-text-gold",
												"data-tidy-column-key": "initiative",
												children: e.initiative ?? "—"
											})]
										}, e.id))
									})]
								}), r && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: r
								})]
							})
						}),
						C === "inventory" && /* @__PURE__ */ m("div", {
							className: "tidy-tab inventory active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [t && a != null && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: a
								}), /* @__PURE__ */ m("section", {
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
											className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
											children: [/* @__PURE__ */ p("span", {
												className: "tidy-table-cell primary item-label font-label-medium",
												children: /* @__PURE__ */ p("span", {
													className: "cell-name",
													children: e.name
												})
											}), /* @__PURE__ */ m("span", {
												className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})]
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
						C === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab description active",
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
						k && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": k.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
									id: k.id,
									render: k.render,
									context: E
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
function hc(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.vehicle.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(gc, { ...e }) }, n);
}
function gc({ vehicle: e, isGm: t = !1, onSwitchMemberRole: n, onRemoveMember: r, hiredCrew: i = 0, supportsEffects: a = !0, statusPanel: o, crewPanel: s, cargoPanel: c, floating: d = !1, onClose: h, api: g = mi }) {
	let [_, v] = u("statblock"), y = l(null), b = Ri(y, hi.length, e.abilities !== void 0), S = _ === "effects" && !a ? "statblock" : _, [C, w] = u(g.config.defaultTheme), { openMenu: E } = Ji();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "vehicle"
	});
	let D = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0, O = (e.crewAndPassengers ?? []).filter((e) => e.role === "crew"), k = (e.crewAndPassengers ?? []).filter((e) => e.role === "passenger"), A = {
		sheetKind: "vehicle",
		vehicle: e,
		isGm: t
	}, j = g.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, A)), M = g.getRegisteredVehicleTabs().filter((e) => x(e.id, e.enabled, A)), N = M.find((e) => e.id === _);
	return /* @__PURE__ */ m(rs, {
		floating: d,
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
		onClose: h,
		children: [/* @__PURE__ */ m("header", {
			ref: y,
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
									children: Mi(e.size)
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
						!e.abilities && /* @__PURE__ */ m("span", {
							className: "font-label-medium",
							children: ["CA ", e.ac]
						}),
						e.abilities && /* @__PURE__ */ p("div", {
							className: `abilities-container ${b}`,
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
								}), hi.map((t) => {
									let n = e.abilities?.[t] ?? 10, r = pa(Math.floor((n - 10) / 2));
									return /* @__PURE__ */ m("div", {
										className: `ability ${t}`,
										children: [/* @__PURE__ */ m("div", {
											className: "ability-bonus-container",
											children: [/* @__PURE__ */ p("span", {
												className: "ability-abbr color-text-gold",
												children: yi[t].short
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
						className: "actor-vitals npc-vitals theme-dark view-only",
						children: /* @__PURE__ */ m("div", {
							className: "hp-row flexrow",
							children: [/* @__PURE__ */ p("div", {
								className: `meter progress hit-points${D === 0 ? " empty" : ""}`,
								style: { "--bar-percentage": `${D}%` },
								children: /* @__PURE__ */ m("span", {
									className: "label",
									children: [
										/* @__PURE__ */ p("span", {
											className: "value",
											children: e.hp.value
										}),
										/* @__PURE__ */ p("span", {
											className: "separator",
											children: "/"
										}),
										/* @__PURE__ */ p("span", {
											className: "max",
											children: e.hp.max
										})
									]
								})
							}), e.hp.temp ? /* @__PURE__ */ m("span", {
								className: "temp-hp label",
								children: ["+", e.hp.temp]
							}) : null]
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
					].filter((e) => e.id !== "effects" || a).map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": S === e.id,
						className: `tab-option item${S === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
						},
						children: [/* @__PURE__ */ p("i", { className: e.icon }), /* @__PURE__ */ p("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), M.map((e) => /* @__PURE__ */ m("button", {
						type: "button",
						role: "tab",
						"aria-selected": S === e.id,
						className: `tab-option item${S === e.id ? " active" : ""}`,
						onClick: () => {
							v(e.id);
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
						S === "statblock" && /* @__PURE__ */ m("div", {
							className: "tidy-tab statblock active vehicle-statblock-layout",
							"data-tab": "statblock",
							children: [/* @__PURE__ */ p("aside", {
								className: "sidebar flexcol expanded",
								children: /* @__PURE__ */ p("div", {
									className: "vehicle-sidebar flexcol",
									children: /* @__PURE__ */ m("div", {
										className: "traits list",
										children: [
											e.speed && /* @__PURE__ */ m("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "Deslocamento"
												}), /* @__PURE__ */ p("span", {
													className: "trait-values",
													children: e.speed
												})]
											}),
											/* @__PURE__ */ m("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "CA"
												}), /* @__PURE__ */ p("span", {
													className: "trait-values",
													children: e.ac
												})]
											}),
											e.damageThreshold !== void 0 && /* @__PURE__ */ m("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "Limiar de dano"
												}), /* @__PURE__ */ p("span", {
													className: "trait-values",
													children: e.damageThreshold
												})]
											}),
											e.mishapThreshold !== void 0 && /* @__PURE__ */ m("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "Avaria"
												}), /* @__PURE__ */ p("span", {
													className: "trait-values",
													children: e.mishapThreshold
												})]
											}),
											e.crewCapacity !== void 0 && /* @__PURE__ */ m("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "Tripulação"
												}), /* @__PURE__ */ m("span", {
													className: "trait-values",
													children: [
														O.length + i,
														"/",
														e.crewCapacity
													]
												})]
											}),
											e.passengerCapacity !== void 0 && /* @__PURE__ */ m("div", {
												className: "list-entry trait-horizontal",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "Passageiros"
												}), /* @__PURE__ */ m("span", {
													className: "trait-values",
													children: [
														k.length,
														"/",
														e.passengerCapacity
													]
												})]
											}),
											e.cargoCapacity && /* @__PURE__ */ m("div", {
												className: "list-entry",
												children: [/* @__PURE__ */ p("h4", {
													className: "list-label",
													children: "Carga"
												}), /* @__PURE__ */ m("span", {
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
							}), /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("div", {
									className: "tidy-table-container",
									children: [
										o && /* @__PURE__ */ p("div", {
											className: "tidy5e-embedded-panel",
											children: o
										}),
										e.traits && e.traits.length > 0 && /* @__PURE__ */ m("section", {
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
										}),
										(!o || (e.actions?.length ?? 0) > 0) && /* @__PURE__ */ m("section", {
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
										})
									]
								})
							})]
						}),
						S === "crew" && /* @__PURE__ */ p("div", {
							className: "tidy-tab crew-and-passengers active",
							"data-tab": "crew",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ m("div", {
									className: "tidy-table-container",
									children: [
										/* @__PURE__ */ m("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ p("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ p(ns, {
														theme: C,
														content: /* @__PURE__ */ p($o, {
															title: "Tripulação",
															occupants: O.map((e) => ({
																id: e.id,
																name: e.name,
																role: e.station
															})),
															capacity: e.crewCapacity
														}),
														children: /* @__PURE__ */ p("h3", { children: "Tripulação" })
													}), /* @__PURE__ */ m("span", {
														className: "table-header-count",
														children: [O.length + i, e.crewCapacity === void 0 ? "" : `/${e.crewCapacity} mínimo`]
													})]
												})
											}), /* @__PURE__ */ m("div", {
												className: "item-table-body",
												children: [i > 0 && /* @__PURE__ */ m("p", {
													className: "font-default-small",
													children: [i, " tripulante(s) contratado(s)"]
												}), O.length === 0 && i === 0 ? /* @__PURE__ */ p("div", {
													className: "empty-state-container",
													style: { padding: "0.75rem" },
													children: /* @__PURE__ */ p("span", {
														className: "color-text-lighter",
														children: "Nenhum tripulante designado."
													})
												}) : O.map((e) => /* @__PURE__ */ m("div", {
													className: "tidy-table-row flexrow",
													style: { padding: "0.4rem 0.65rem" },
													onContextMenu: (i) => {
														E(i, oa({
															canEdit: t,
															role: "crew",
															onSwitchRole: n ? () => n(e.id) : void 0,
															onRemove: r ? () => r(e.id) : void 0
														}), C);
													},
													children: [/* @__PURE__ */ m("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ p(lc, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ p("span", {
															className: "cell-name font-label-medium",
															children: e.name
														})]
													}), e.station && /* @__PURE__ */ p("span", {
														className: "pill pill-small",
														children: e.station
													})]
												}, e.id))]
											})]
										}),
										/* @__PURE__ */ m("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ p("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ m("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ p("h3", { children: "Passageiros" }), /* @__PURE__ */ m("span", {
														className: "table-header-count",
														children: [k.length, e.passengerCapacity === void 0 ? "" : `/${e.passengerCapacity}`]
													})]
												})
											}), /* @__PURE__ */ p("div", {
												className: "item-table-body",
												children: k.length === 0 ? /* @__PURE__ */ p("div", {
													className: "empty-state-container",
													style: { padding: "0.75rem" },
													children: /* @__PURE__ */ p("span", {
														className: "color-text-lighter",
														children: "Nenhum passageiro a bordo."
													})
												}) : k.map((e) => /* @__PURE__ */ p("div", {
													className: "tidy-table-row flexrow",
													style: { padding: "0.4rem 0.65rem" },
													children: /* @__PURE__ */ m("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ p(lc, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ p("span", {
															className: "cell-name font-label-medium",
															children: e.name
														})]
													})
												}, e.id))
											})]
										}),
										s && /* @__PURE__ */ p("div", {
											className: "tidy5e-embedded-panel",
											children: s
										})
									]
								})
							})
						}),
						S === "cargo" && /* @__PURE__ */ p("div", {
							className: "tidy-tab cargo active",
							"data-tab": "cargo",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ m("section", {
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
											className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
											children: [/* @__PURE__ */ p("span", {
												className: "tidy-table-cell primary item-label font-label-medium",
												children: /* @__PURE__ */ p("span", {
													className: "cell-name",
													children: e.name
												})
											}), /* @__PURE__ */ m("span", {
												className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								}), c && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: c
								})]
							})
						}),
						S === "effects" && /* @__PURE__ */ p("div", {
							className: "tidy-tab effects active",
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
										children: Ai(e)
									}, e))
								})
							})
						}),
						S === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab description active",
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
						N && /* @__PURE__ */ p("div", {
							className: "tidy-tab active",
							"data-tab": N.id,
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: /* @__PURE__ */ p(T, {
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
function _c(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.faction.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(vc, { ...e }) }, n);
}
function vc({ faction: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, managementPanel: i, relationshipsPanel: a, floating: o = !1, onClose: s, api: c = mi }) {
	let [l, d] = u("members"), f = l === "relationships" && a == null ? "members" : l, [h, g] = u(c.config.defaultTheme), { openMenu: _ } = Ji();
	fi({
		id: e.id,
		documentName: "Actor",
		type: "faction"
	});
	let v = {
		sheetKind: "faction",
		faction: e,
		isGm: t
	}, y = c.getRegisteredHeaderControls().filter((e) => x(e.id, e.visible, v)), b = c.getRegisteredFactionTabs().filter((e) => x(e.id, e.enabled, v)), S = b.find((e) => e.id === l);
	return /* @__PURE__ */ m(rs, {
		floating: o,
		sheetClass: "actor group faction",
		sheetId: e.id,
		title: e.name,
		subtitle: "Facção",
		iconClass: "fas fa-flag",
		theme: h,
		onToggleTheme: () => {
			g((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		onClose: s,
		children: [/* @__PURE__ */ m("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ m("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ m("div", {
					className: "actor-details-container flexcol flex1",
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
				}), /* @__PURE__ */ p("div", {
					className: "actor-vitals-container secondary-actor-portrait",
					children: /* @__PURE__ */ p(lc, {
						image: e.image,
						name: e.name,
						icon: "fas fa-flag"
					})
				})]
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
							"aria-selected": f === "members",
							className: `tab-option item${f === "members" ? " active" : ""}`,
							onClick: () => {
								d("members");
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
							"aria-selected": f === "description",
							className: `tab-option item${f === "description" ? " active" : ""}`,
							onClick: () => {
								d("description");
							},
							children: [/* @__PURE__ */ p("i", { className: "fas fa-book-open" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						a != null && /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": f === "relationships",
							className: `tab-option item${f === "relationships" ? " active" : ""}`,
							onClick: () => d("relationships"),
							children: [/* @__PURE__ */ p("i", { className: "fas fa-handshake" }), /* @__PURE__ */ p("span", {
								className: "tab-title",
								children: "Relações"
							})]
						}),
						b.map((e) => /* @__PURE__ */ m("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === e.id,
							className: `tab-option item${l === e.id ? " active" : ""}`,
							onClick: () => {
								d(e.id);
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
						f === "members" && /* @__PURE__ */ p("div", {
							className: "tidy-tab members active",
							"data-tab": "members",
							children: /* @__PURE__ */ m("div", {
								className: "tab-content",
								children: [/* @__PURE__ */ m("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ m("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ p("h3", { children: "Membros" })
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell faction-rank-column",
												"data-tidy-column-key": "rank",
												children: "Patente"
											}),
											/* @__PURE__ */ p("div", {
												className: "tidy-table-header-cell faction-renown-column",
												"data-tidy-column-key": "renown",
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
											className: "tidy-table-row secondary-member-row",
											onContextMenu: (i) => {
												_(i, ia({
													canEdit: t,
													onOpenSheet: n ? () => n(e.id) : void 0,
													onRemoveMember: r ? () => r(e.id) : void 0
												}), h);
											},
											children: [
												/* @__PURE__ */ m("div", {
													className: "tidy-table-cell primary item-label secondary-member-name-cell",
													children: [/* @__PURE__ */ p(lc, {
														image: e.image,
														name: e.name,
														icon: "fas fa-user"
													}), /* @__PURE__ */ p("div", {
														className: "item-name flexcol flex1",
														children: n ? /* @__PURE__ */ p("button", {
															type: "button",
															className: "unbutton cell-name font-label-medium color-text-default",
															onClick: () => {
																n(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ p("span", {
															className: "cell-name font-label-medium color-text-default",
															children: e.name
														})
													})]
												}),
												/* @__PURE__ */ p("span", {
													className: "tidy-table-cell faction-rank-column font-default-small color-text-lighter",
													"data-tidy-column-key": "rank",
													children: e.rank ?? "—"
												}),
												/* @__PURE__ */ p("span", {
													className: "tidy-table-cell faction-renown-column font-data-medium color-text-gold",
													"data-tidy-column-key": "renown",
													children: e.renown ?? "—"
												})
											]
										}, e.id))
									})]
								}), t && i != null && /* @__PURE__ */ p("div", {
									className: "tidy5e-embedded-panel",
									children: i
								})]
							})
						}),
						f === "description" && /* @__PURE__ */ p("div", {
							className: "tidy-tab description active",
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
						f === "relationships" && a != null && /* @__PURE__ */ p("div", {
							className: "tidy-tab relationships active",
							"data-tab": "relationships",
							children: /* @__PURE__ */ p("div", {
								className: "tab-content",
								children: a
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
//#endregion
//#region src/projeto-rpg/sheets/TidyActorLimitedSheet.tsx
function yc(e) {
	let { scope: t } = B(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.actor.id
	]);
	return /* @__PURE__ */ p(bc, { ...e }, n);
}
function bc({ actor: e, floating: t = !1, onClose: n, api: r = mi }) {
	let [i, a] = u(r.config.defaultTheme);
	return /* @__PURE__ */ p(rs, {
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
						e.sharedJournal === void 0 && /* @__PURE__ */ m("div", {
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
						}),
						e.sharedJournal !== void 0 && /* @__PURE__ */ m("section", {
							className: "tidy5e-embedded-panel",
							children: [
								/* @__PURE__ */ p("h4", {
									className: "font-title-small color-text-gold",
									children: "Diário compartilhado"
								}),
								e.sharedJournal.filter((e) => e.visibility === "shared").map((e) => /* @__PURE__ */ m("article", { children: [/* @__PURE__ */ p("h5", { children: e.title }), /* @__PURE__ */ p("p", {
									className: "font-default-longform",
									style: {
										whiteSpace: "pre-wrap",
										overflowWrap: "anywhere"
									},
									children: e.content || "—"
								})] }, e.id)),
								!e.sharedJournal.some((e) => e.visibility === "shared") && /* @__PURE__ */ p("p", { children: "Nenhuma anotação compartilhada." })
							]
						})
					]
				})]
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/applications/Dialogs.tsx
function xc({ title: e, subtitle: t, dialogClass: n = "", iconClass: r = "fas fa-window-maximize", confirmLabel: i, cancelLabel: a = "Fechar", onConfirm: o, onClose: s, api: c = mi, children: l }) {
	let [d, f] = u(c.config.defaultTheme);
	return /* @__PURE__ */ m(rs, {
		sheetClass: `dialog ${n}`,
		title: e,
		subtitle: t,
		iconClass: r,
		theme: d,
		onToggleTheme: () => {
			f((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: s,
		children: [/* @__PURE__ */ p("div", {
			className: "dialog-content-container flexcol",
			children: l
		}), /* @__PURE__ */ m("footer", {
			className: "button-bar",
			children: [/* @__PURE__ */ p("button", {
				type: "button",
				className: "button button-secondary",
				onClick: s,
				children: a
			}), o && i && /* @__PURE__ */ p("button", {
				type: "button",
				className: "button button-primary",
				onClick: o,
				children: i
			})]
		})]
	});
}
function Sc({ entry: e, canEdit: t = !0, onSave: n, onDelete: r, onClose: i }) {
	let [a, o] = u(e.title), [s, c] = u(e.content);
	return /* @__PURE__ */ p(xc, {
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
						className: "dialog-text-field"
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
						className: "dialog-textarea"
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
function Cc({ itemName: e, currentSection: t, availableSections: n, onSelectSection: r, onClose: i }) {
	let [a, o] = u(t ?? "");
	return /* @__PURE__ */ p(xc, {
		dialogClass: "tidy-section-selector-application",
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
					className: "dialog-text-field"
				})]
			}), n.length > 0 && /* @__PURE__ */ m("div", {
				className: "flexcol",
				style: { gap: "0.35rem" },
				children: [/* @__PURE__ */ p("span", {
					className: "font-label-small color-text-lighter",
					children: "Seções existentes"
				}), /* @__PURE__ */ m("div", {
					className: "existing-sections",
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
function wc({ className: e, currentFormula: t, derivedValue: n, onSave: r, onClose: i }) {
	let [a, o] = u(t);
	return /* @__PURE__ */ p(xc, {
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
				className: "dialog-text-field"
			})]
		})
	});
}
//#endregion
//#region src/projeto-rpg/theme/import-service.ts
function Tc() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 16) : Math.random().toString(36).slice(2, 18);
}
var Ec = class e {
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
			id: Tc(),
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
			id: Tc(),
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
		Dc(`${n}${D.THEME_EXTENSION_WITH_DOT}`, r);
	}
	static downloadBundle(t, n = "themes") {
		let r = e.serializeBundle(t);
		Dc(`${n}${D.THEME_BUNDLE_EXTENSION_WITH_DOT}`, r);
	}
};
function Dc(e, t) {
	if (typeof document > "u") return;
	let n = new Blob([t], { type: "application/json;charset=utf-8" }), r = URL.createObjectURL(n), i = document.createElement("a");
	i.href = r, i.download = e, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(r);
}
//#endregion
//#region src/projeto-rpg/applications/SettingsDialogs.tsx
function Oc(e) {
	let { scope: t } = B(), n = {
		...e.doc,
		scope: e.doc.scope ?? t
	};
	return /* @__PURE__ */ p(kc, {
		...e,
		doc: n
	}, JSON.stringify([
		n.scope?.campaignId,
		n.scope?.playerId,
		n.id
	]));
}
function kc({ doc: e, sheetTitle: t, onClose: n }) {
	let r = Q.getSheetThemeSettings({ doc: e }), [i, a] = u(r), o = Kr(i.accentColor), s = (e, t) => {
		a((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ p(xc, {
		dialogClass: "tidy-sheet-settings",
		title: "Configurações da Ficha",
		subtitle: t,
		iconClass: "fas fa-palette",
		confirmLabel: "Salvar Tema",
		onConfirm: () => {
			Q.saveSheetThemeSettings(e, i), n();
		},
		onClose: n,
		children: /* @__PURE__ */ m("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ m("div", {
					className: "settings-form-section flexcol",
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
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ p("h4", {
							className: "font-title-small color-text-gold",
							children: "Cabeçalho & Retrato"
						}),
						/* @__PURE__ */ p(Aa, {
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
								children: ui.getActorPortraitShapes().map((e) => /* @__PURE__ */ p("option", {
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
						Q.clearSheetThemeSettings(e), a(Q.getWorldTheme(e));
					},
					children: [/* @__PURE__ */ p("i", { className: "fas fa-rotate-left" }), " Restaurar Padrão da Mesa"]
				}) })
			]
		})
	});
}
function Ac(e) {
	return e.persistenceScope ? /* @__PURE__ */ p(he, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ p(jc, { ...e })
	}) : /* @__PURE__ */ p(jc, { ...e });
}
function jc({ onClose: e, preferenceSync: t }) {
	let { scope: n } = B();
	return /* @__PURE__ */ p(qi, { children: /* @__PURE__ */ p(Mc, {
		onClose: e,
		preferenceSync: t
	}) }, JSON.stringify([n?.campaignId, n?.playerId]));
}
function Mc({ onClose: e, preferenceSync: t }) {
	let n = B(), { scope: r } = n, i = ge(), [a, o] = u("general"), [s, c] = u(() => Object.values(Q.getWorldThemes(r)).sort((e, t) => e.sort - t.sort)), [l, d] = u(""), [f, h] = u("#741b2b"), { openMenu: g } = Ji(), _ = () => {
		c(Object.values(Q.getWorldThemes(r)).sort((e, t) => e.sort - t.sort));
	};
	return /* @__PURE__ */ p(xc, {
		dialogClass: "tidy-sheet-settings",
		title: "Configurações Globais Tidy 5e",
		subtitle: "Mesa & Preferências",
		iconClass: "fas fa-gears",
		onClose: e,
		children: /* @__PURE__ */ m("div", {
			className: "tidy-sheet-settings settings-layout",
			children: [/* @__PURE__ */ p("nav", {
				className: "settings-nav",
				"aria-label": "Configurações",
				children: /* @__PURE__ */ m("div", {
					className: "nav-tab-list",
					children: [/* @__PURE__ */ m("button", {
						type: "button",
						className: `button nav-tab icon-start${a === "general" ? " active" : ""}`,
						"aria-pressed": a === "general",
						onClick: () => {
							o("general");
						},
						children: [/* @__PURE__ */ p("i", { className: "fas fa-sliders nav-tab-icon" }), /* @__PURE__ */ p("span", {
							className: "nav-tab-title",
							children: "Geral"
						})]
					}), /* @__PURE__ */ m("button", {
						type: "button",
						className: `button nav-tab icon-start${a === "themes" ? " active" : ""}`,
						"aria-pressed": a === "themes",
						onClick: () => {
							o("themes");
						},
						children: [/* @__PURE__ */ p("i", { className: "fas fa-palette nav-tab-icon" }), /* @__PURE__ */ m("span", {
							className: "nav-tab-title",
							children: [
								"Temas da Mesa (",
								s.length,
								")"
							]
						})]
					})]
				})
			}), /* @__PURE__ */ m("div", {
				className: "settings-pane",
				children: [a === "general" && /* @__PURE__ */ m("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [
						t && /* @__PURE__ */ p(Nc, { sync: t }),
						/* @__PURE__ */ p(Aa, {
							checked: i.useContextMenu,
							label: "Ativar menus de contexto com botão direito",
							onChange: (e) => {
								n.set("useContextMenu", e);
							}
						}),
						/* @__PURE__ */ p(Aa, {
							checked: i.swapAbilityScoreAndBonus,
							label: "Inverter posição de Valor e Modificador nos atributos",
							onChange: (e) => {
								n.set("swapAbilityScoreAndBonus", e);
							}
						}),
						/* @__PURE__ */ p(Aa, {
							checked: i.applyThemeToEmbeddedDocuments,
							label: "Herdar tema da ficha para documentos embutidos (itens/magias)",
							onChange: (e) => {
								n.set("applyThemeToEmbeddedDocuments", e);
							}
						}),
						/* @__PURE__ */ p(Aa, {
							checked: i.referenceTooltipCondition,
							label: "Exibir tooltips de referência em condições",
							onChange: (e) => {
								n.set("referenceTooltipCondition", e);
							}
						}),
						/* @__PURE__ */ p(Aa, {
							checked: i.actionListIncludeConsumables,
							label: "Incluir consumíveis na aba de Ações",
							onChange: (e) => {
								n.set("actionListIncludeConsumables", e);
							}
						}),
						/* @__PURE__ */ p("div", {
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ m("button", {
								type: "button",
								className: "button button-secondary button-small",
								onClick: () => {
									n.reset();
								},
								children: [/* @__PURE__ */ p("i", { className: "fas fa-rotate-left" }), " Restaurar Padrões"]
							})
						})
					]
				}), a === "themes" && /* @__PURE__ */ m("div", {
					className: "flexcol",
					style: { gap: "0.75rem" },
					children: [/* @__PURE__ */ m("div", {
						className: "settings-form-section flexrow",
						style: {
							gap: "0.5rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ p("input", {
								type: "color",
								value: f,
								onChange: (e) => {
									h(e.target.value);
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
								value: l,
								onChange: (e) => {
									d(e.target.value);
								}
							}),
							/* @__PURE__ */ m("button", {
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
									Q.upsertWorldTheme(t, r), d(""), _();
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
											t && Ec.importFromFile(t).then((e) => {
												e && (Q.upsertWorldTheme(e, r), _());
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
							children: s.length === 0 ? /* @__PURE__ */ p("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ p("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhum tema personalizado cadastrado."
								})
							}) : s.map((e) => /* @__PURE__ */ m("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.4rem 0.65rem",
									gap: "0.5rem"
								},
								onContextMenu: (t) => {
									g(t, sa({
										isWorldDefault: e.isWorldDefault,
										onEdit: () => {},
										onExport: () => {
											Ec.downloadTheme(e, e.name || "theme");
										},
										onSetDefault: () => {
											let t = Q.getWorldThemes(r);
											for (let n of Object.values(t)) n.isWorldDefault = n.id === e.id;
											Q.saveWorldThemes(t, r), _();
										},
										onDelete: () => {
											Q.removeWorldTheme(e.id, r), _();
										}
									}), i.colorScheme);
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
											Ec.downloadTheme(e, e.name || "theme");
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-file-export color-text-lighter" })
									}),
									/* @__PURE__ */ p("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Excluir tema",
										onClick: () => {
											Q.removeWorldTheme(e.id, r), _();
										},
										children: /* @__PURE__ */ p("i", { className: "fas fa-trash color-text-lighter" })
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
function Nc({ sync: e }) {
	let t = B(), [n, r] = u(!1), [i, a] = u(null), o = l(!1), s = () => {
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
	return /* @__PURE__ */ m("section", {
		className: "settings-form-section flexcol",
		children: [
			/* @__PURE__ */ p("h4", { children: "Preferências entre dispositivos" }),
			/* @__PURE__ */ p("p", { children: "Perfil pessoal desta campanha: tema, menus, organização e tooltips. As alterações locais não são enviadas automaticamente." }),
			/* @__PURE__ */ p("p", { children: e.record ? `Perfil salvo · revisão ${e.record.revision}` : "Nenhum perfil salvo." }),
			/* @__PURE__ */ m("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ p("button", {
					type: "button",
					disabled: n,
					onClick: () => {
						c();
					},
					children: "Salvar na campanha"
				}), /* @__PURE__ */ p("button", {
					type: "button",
					disabled: n || !e.record,
					onClick: () => {
						e.record && window.confirm("Substituir as preferências visuais locais pelo perfil salvo?") && (t.update(e.record.settings), a("Preferências carregadas."));
					},
					children: "Carregar perfil"
				})]
			}),
			i && /* @__PURE__ */ p("p", {
				role: "status",
				children: i
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/features/filtering.ts
function Pc(e) {
	return e === null || e !== !0 && null;
}
function Fc(e) {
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
function Ic(e) {
	let [t, n] = u(""), [i, a] = u({}), [o, s] = u(e.initialSort ?? "manual");
	return {
		search: t,
		setSearch: n,
		filterStates: i,
		toggleFilter: r((e) => {
			a((t) => ({
				...t,
				[e]: Pc(t[e] ?? null)
			}));
		}, []),
		clearFilters: r(() => {
			n(""), a({});
		}, []),
		activeFilterCount: c(() => Object.values(i).filter((e) => e !== null).length, [i]),
		sortMode: o,
		setSortMode: s,
		visibleItems: c(() => Fc({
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
//#endregion
export { hi as ABILITIES, yi as ABILITY_LABEL, Da as ActionsTab, jo as AdjustmentPanel, to as AttributesTab, Go as AttunementSummaryTooltip, Fr as BASE_CARD_COLOR, Pr as BASE_THEME_FOREGROUNDS, yo as BastionTab, Oo as BiographyTab, Si as CONDITION_LABEL, ja as CollapsibleSection, Lo as CompendiumBrowser, Ko as ContainerCapacityTooltip, xi as DAMAGE_LABEL, se as DEFAULT_TIDY_SETTINGS, xc as DocumentSheetDialog, ma as EMPTY_BIO_STUB, Mo as EffectsTab, No as FeaturesTab, Fa as FiligreeDivider, re as FoundryBridgeAdapter, qo as GroupAbilityTooltip, Jo as GroupMemberHpTooltip, Yo as GroupSkillTooltip, Xo as GroupToolTooltip, Zo as GroupTraitTooltip, ic as ITEM_SUBTYPE_FIELDS, Ma as InlineDrawer, ps as InventoryTab, ac as ItemSubtypeDetails, Sc as JournalEntryDialog, ws as JournalTab, Qo as ListItemsTooltip, vi as MAX_EXHAUSTION_LEVEL, wc as MaxPreparedSpellsDialog, Oa as MeterBar, $o as OccupantSummaryTooltip, Na as PillList, Pa as PinCard, ka as PipTracker, pi as ProjetoRpgTidyApi, Ci as SENSE_LABEL, wi as SIZE_LABEL, gi as SKILLS, bi as SKILL_LABEL, Ia as SearchActionBar, Cc as SectionSelectorDialog, rs as SheetWindow, As as SpellbookTab, _i as TABLE_CONDITIONS, jr as TEXT_COLOR_DARK, Ar as TEXT_COLOR_LIGHT, Nr as THEME_CLASS_DARK, Mr as THEME_CLASS_LIGHT, Ro as TIDY_DRAG_MIME, Ec as ThemeImportService, Qr as ThemeStylesProvider, yc as TidyActorLimitedSheet, Fs as TidyCharacterSheet, ss as TidyContainerSheet, qi as TidyContextMenuProvider, pc as TidyEncounterSheet, _c as TidyFactionSheet, uc as TidyGroupSheet, Vi as TidyHeader, sc as TidyItemSheet, qs as TidyNpcSheet, he as TidySettingsScope, z as TidySettingsStore, Oc as TidySheetSettingsDialog, fa as TidySidebar, ui as TidyThemeEngine, Aa as TidyToggle, ns as TidyTooltip, hc as TidyVehicleSheet, Ac as TidyWorldSettingsDialog, es as WeightDistributionTooltip, Fc as applyTableFiltersAndSort, Pi as availableHitDice, ga as buildAbilities, Qi as buildActivityContextMenu, Zi as buildEffectContextMenu, aa as buildEncounterMemberContextMenu, ra as buildFacilityContextMenu, ea as buildFavoriteContextMenu, ia as buildGroupMemberContextMenu, Xi as buildItemContextMenu, na as buildJournalContextMenu, ta as buildSectionContextMenu, ya as buildSenses, $i as buildSkillRollContextMenu, _a as buildSkills, va as buildSpeeds, ba as buildSubtitleClasses, oa as buildVehicleMemberContextMenu, sa as buildWorldThemeContextMenu, Jr as checkContrastBoth, Ii as combatantOptions, xa as computeHitDiceSummary, Sa as computeHpSummary, Ai as conditionLabel, wa as createDefaultRoller, Ho as createDragHandlers, Uo as createDropZoneHandlers, Ea as createTidyActions, N as createWindowVttBridge, Ni as currentHitPoints, Pc as cycleTriState, ki as damageLabel, Ir as deriveDarkerAccent, Fi as formatVisionSummary, Kr as getColorWithContrast, qr as getForegroundAtContrast, Di as humanizeId, Ei as isTableCondition, Ga as loadCustomSections, Za as loadSheetPins, $ as nameOf, Vo as parseDragPayload, Wo as reorderArray, ha as resolveCharacterPortrait, Ca as resolveHeaderMetadata, Ra as resolveVisibleColumns, Ka as saveCustomSections, ae as scopedStorageKey, ji as senseLabel, zo as serializeDragPayload, Oi as signed, Mi as sizeLabel, pa as splitModifier, mi as tidy5eProjetoRpgApi, fe as tidySettingsStore, Q as tidyThemeEngine, qa as useCustomSections, $a as useExpansionTracker, La as useResizeWidth, Qa as useSheetPins, Ic as useTableFilterSort, Ji as useTidyContextMenu, _e as useTidySetting, ge as useTidySettings, B as useTidySettingsStore, fi as useTidyTheme };

//# sourceMappingURL=tidy-5e-projeto-rpg.js.map