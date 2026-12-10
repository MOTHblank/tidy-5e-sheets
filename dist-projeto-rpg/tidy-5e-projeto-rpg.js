import { Activity as e, Component as t, Fragment as n, createContext as r, createElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useLayoutEffect as l, useMemo as u, useRef as d, useState as f, useSyncExternalStore as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import { createPortal as _ } from "react-dom";
//#region src/projeto-rpg/sheets/window-escape.ts
var v = [];
function y(e) {
	let t = v.indexOf(e);
	t >= 0 && v.splice(t, 1), v.push(e);
}
function b(e, t, n) {
	if (t) return t;
	if (n) return [...e].reverse().find((e) => !e.floating);
}
function x(e) {
	if (e.key !== "Escape" || e.defaultPrevented || e.repeat || e.isComposing) return;
	let t = v.filter((e) => e.root.isConnected), n = e.target, r = n instanceof Element ? n : null, i = r?.closest("[data-tidy-window]"), a = b(t, t.find((e) => e.root === i), !r || r === document.body || r === document.documentElement);
	a && (e.preventDefault(), a.close());
}
function S(e, t, n) {
	let r = d(n);
	s(() => {
		r.current = n;
	}, [n]), s(() => {
		let n = e.current;
		if (!n) return;
		let i = {
			root: n,
			floating: t,
			close: () => r.current()
		}, a = (e) => {
			e.target instanceof Element && e.target.closest("[data-tidy-window]") === n && y(i);
		};
		return v.length === 0 && window.addEventListener("keydown", x), v.push(i), n.addEventListener("pointerdown", a), n.addEventListener("focusin", a), () => {
			n.removeEventListener("pointerdown", a), n.removeEventListener("focusin", a);
			let e = v.indexOf(i);
			e >= 0 && v.splice(e, 1), v.length === 0 && window.removeEventListener("keydown", x);
		};
	}, [e, t]);
}
//#endregion
//#region src/projeto-rpg/components/ExtensionBoundary.tsx
function C(e, t, n) {
	try {
		return !t || t(n);
	} catch (t) {
		return console.error("Tidy extension predicate failed:", e, t), !1;
	}
}
function w(e, t, n, r) {
	let i = (t) => {
		console.error("Tidy extension action failed:", e, t), r?.(t instanceof Error ? t.message : String(t));
	};
	try {
		Promise.resolve(t(n)).catch(i);
	} catch (e) {
		i(e);
	}
}
var T = class extends t {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e) {
		console.error("Tidy extension rendering failed:", this.props.id, e);
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ h("p", {
			role: "alert",
			className: "color-text-lighter",
			children: "Não foi possível carregar esta extensão."
		}) : this.props.children;
	}
};
function E({ render: e, context: t }) {
	return /* @__PURE__ */ h(m, { children: e?.(t) ?? null });
}
function D({ id: e, render: t, context: n }) {
	return /* @__PURE__ */ h(T, {
		id: e,
		children: /* @__PURE__ */ h(E, {
			render: t,
			context: n
		})
	}, e);
}
//#endregion
//#region src/constants.ts
var O = "tidy5e-sheet", k = {
	MODULE_ID: O,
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
	ROLL_REQUEST_ABILITY_KEY: `${O}.ability`,
	ROLL_REQUEST_SAVE_KEY: `${O}.save`,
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
}, A = {
	TAB_ID_CHARACTER_ATTRIBUTES: k.TAB_CHARACTER_ATTRIBUTES,
	TAB_ID_CHARACTER_INVENTORY: k.TAB_ACTOR_INVENTORY,
	TAB_ID_CHARACTER_SPELLBOOK: k.TAB_ACTOR_SPELLBOOK,
	TAB_ID_CHARACTER_FEATURES: k.TAB_CHARACTER_FEATURES,
	TAB_ID_CHARACTER_EFFECTS: k.TAB_EFFECTS,
	TAB_ID_CHARACTER_BIOGRAPHY: k.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_CHARACTER_JOURNAL: k.TAB_CHARACTER_JOURNAL,
	TAB_ID_GROUP_MEMBERS: k.TAB_MEMBERS,
	TAB_ID_GROUP_INVENTORY: k.TAB_ACTOR_INVENTORY,
	TAB_ID_GROUP_DESCRIPTION: k.TAB_DESCRIPTION,
	TAB_ID_GROUP_EFFECTS: k.TAB_EFFECTS,
	TAB_ID_NPC_ABILITIES: k.TAB_NPC_ABILITIES,
	TAB_ID_NPC_SPELLBOOK: k.TAB_ACTOR_SPELLBOOK,
	TAB_ID_NPC_EFFECTS: k.TAB_EFFECTS,
	TAB_ID_NPC_BIOGRAPHY: k.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_NPC_JOURNAL: k.TAB_NPC_JOURNAL,
	TAB_ID_VEHICLE_ATTRIBUTES: k.TAB_VEHICLE_ATTRIBUTES,
	TAB_ID_VEHICLE_CARGO_AND_CREW: k.TAB_VEHICLE_CARGO_LEGACY,
	TAB_ID_VEHICLE_EFFECTS: k.TAB_EFFECTS,
	TAB_ID_VEHICLE_DESCRIPTION: k.TAB_VEHICLE_DESCRIPTION_LEGACY,
	TAB_ID_ACTOR_ACTIONS: k.TAB_ACTOR_ACTIONS,
	SHEET_PART_ATTRIBUTE: k.SHEET_PART_ATTRIBUTE,
	SHEET_PARTS: k.SHEET_PARTS
}, j = {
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
}, M = [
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
], N = [
	"Craft",
	"Empower",
	"Harvest",
	"Maintain",
	"Recruit",
	"Research",
	"Trade"
];
async function P(e) {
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
function F() {
	let e = () => globalThis.vtt, t = (e) => ({
		ok: !1,
		error: {
			code: "NO_HOST",
			message: "window.vtt." + e + " not available"
		}
	});
	return {
		characterSheet(n) {
			return P(async () => {
				let r = e();
				return r?.characterSheet ? r.characterSheet(n) : t("characterSheet");
			});
		},
		monsterBlock(n) {
			return P(async () => {
				let r = e();
				return r?.monsterBlock ? r.monsterBlock(n) : t("monsterBlock");
			});
		},
		sendIntent(n) {
			return P(async () => {
				let r = e();
				return r?.sendIntent ? r.sendIntent(n) : t("sendIntent");
			});
		},
		searchItems(n) {
			return P(async () => {
				let r = e();
				return r?.searchItems ? r.searchItems(n) : t("searchItems");
			});
		},
		importAsset() {
			return P(async () => {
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
function ee(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function te(e) {
	return ee(e) && typeof e.id == "string" && e.id.length > 0 && typeof e.name == "string";
}
function ne(e) {
	return Array.isArray(e) && e.every(te);
}
function re(e) {
	return !ee(e) || !te(e) ? !1 : typeof e.kind == "string" && [
		"weapon",
		"armor",
		"tool",
		"gear",
		"magic_item"
	].includes(e.kind) && typeof e.attunement == "boolean" && ne(e.bases) && Array.isArray(e.variants) && e.variants.every((e) => ee(e) && te(e) && (e.spells === void 0 || ne(e.spells))) && (e.cost === void 0 || ee(e.cost) && typeof e.cost.amount == "number" && Number.isFinite(e.cost.amount) && typeof e.cost.coin == "string" && [
		"pp",
		"gp",
		"ep",
		"sp",
		"cp"
	].includes(e.cost.coin)) && (e.service === void 0 || ee(e.service) && (e.service.per === void 0 || e.service.per === "day" || e.service.per === "mile")) && (e.mount === void 0 || ee(e.mount) && typeof e.mount.monsterId == "string" && typeof e.mount.monsterName == "string" && typeof e.mount.carryingCapacity == "number" && Number.isFinite(e.mount.carryingCapacity));
}
function ie(e, t) {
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
var ae = "tidy5e:projeto-rpg:setting:", oe = class {
	bridge;
	isGmFlag = !1;
	pendingInventory = /* @__PURE__ */ new Map();
	localeMap;
	constructor(e = F()) {
		this.bridge = e, this.localeMap = se(j);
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
			let n = globalThis.localStorage?.getItem(`${ae}${e}`);
			return n == null ? t : JSON.parse(n);
		} catch {
			return t;
		}
	}
	setTidySetting(e, t) {
		try {
			globalThis.localStorage?.setItem(`${ae}${e}`, JSON.stringify(t));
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
	updateNpcBiography(e, t) {
		return this.dispatch({
			kind: "npc.biography",
			data: {
				tokenId: e,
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
		let e = this.bridge, t = await P(() => e.importAsset());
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
	monsterCast(e, t, n, r) {
		return this.dispatch({
			kind: "monster.cast",
			data: {
				tokenId: e,
				spellId: t,
				...n ? { actionId: n } : {},
				...r?.length ? { extraSpellIds: [...r] } : {}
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
		let r = await P(() => t.searchItems(n));
		return r.ok ? !Array.isArray(r.value) || !r.value.every(re) ? {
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
		let r = ie(t, n);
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
function se(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = t ? `${t}.${r}` : r;
		typeof i == "string" ? n[e] = i : typeof i == "object" && i && !Array.isArray(i) && se(i, e, n);
	}
	return n;
}
//#endregion
//#region src/projeto-rpg/persistence-scope.ts
function ce(e, t, ...n) {
	return `${e}:v2:${JSON.stringify([
		t.campaignId,
		t.playerId,
		...n
	])}`;
}
function le(e) {
	return JSON.stringify([e.campaignId, e.playerId]).split("").map((e) => e.charCodeAt(0).toString(16).padStart(4, "0")).join("");
}
//#endregion
//#region src/projeto-rpg/settings/store.ts
var ue = "tidy5e:projeto-rpg:settings:v1", de = {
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
	characterSidebarTabs: {},
	characterSidebarSelection: {},
	characterSkillsExpanded: {},
	npcSkillsExpanded: {},
	sidebarExpansionState: {},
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
function fe(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function pe(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function I(e, t) {
	return fe(e) && Object.values(e).every(t);
}
function me(e, t) {
	switch (e) {
		case "colorScheme": return t === "theme-light" || t === "theme-dark";
		case "defaultDeathSaveRoll": return t === "normal" || t === "advantage" || t === "disadvantage";
		case "itemIdentificationPermission": return t === "gm" || t === "owner" || t === "all";
		case "inlineActivitiesPosition": return t === "top" || t === "bottom";
		case "characterSheetTabOrganization": return t === "default" || t === "compact";
		case "performanceMode": return typeof t == "number" && Number.isSafeInteger(t);
		case "characterSidebarTabs": return I(t, pe);
		case "characterSidebarSelection": return I(t, (e) => typeof e == "string");
		case "npcSkillsExpanded":
		case "characterSkillsExpanded": return I(t, (e) => typeof e == "boolean");
		case "sidebarExpansionState":
		case "sectionExpansionState": return I(t, (e) => I(e, (e) => typeof e == "boolean"));
		case "headerControlConfiguration": return I(t, (e) => I(e, (e) => fe(e) && pe(e.header) && pe(e.menu)));
		case "tabConfiguration": return I(t, (e) => I(e, (e) => fe(e) && I(e.tabs, (e) => fe(e) && typeof e.key == "string" && typeof e.order == "number" && Number.isFinite(e.order) && typeof e.show == "boolean" && typeof e.visibilityLevel == "number" && Number.isFinite(e.visibilityLevel))));
		case "globalCustomSections": return Array.isArray(t) && t.every((e) => fe(e) && typeof e.section == "string" && typeof e.showWhenEmpty == "boolean" && I(e.showWhenEmptyFilters, pe));
		default: return Array.isArray(de[e]) ? pe(t) : typeof t == "boolean";
	}
}
function he(e) {
	if (!fe(e)) return {};
	let t = Object.keys(de).filter((t) => Object.hasOwn(e, t) && me(t, e[t])).map((t) => [t, e[t]]);
	return Object.fromEntries(t);
}
var ge = class e {
	static _instance;
	storage;
	state;
	listeners = /* @__PURE__ */ new Set();
	storageKey;
	scope;
	constructor(e, t) {
		this.scope = t ? { ...t } : void 0, this.storageKey = t ? ce(ue, t) : ue;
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
		this.state = { ...de }, this.persist(), this.notify();
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	load() {
		try {
			let e = this.storage?.getItem(this.storageKey);
			if (!e) return { ...de };
			let t = JSON.parse(e);
			return typeof t != "object" || !t ? { ...de } : {
				...de,
				...he(t)
			};
		} catch {
			return { ...de };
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
}, _e = ge.getInstance(), ve = r(_e), ye = /* @__PURE__ */ new Map();
function be({ scope: e, children: t }) {
	let { campaignId: n, playerId: r } = e, a = u(() => {
		let e = ce(ue, {
			campaignId: n,
			playerId: r
		}), t = ye.get(e);
		return t || (t = new ge(void 0, {
			campaignId: n,
			playerId: r
		}), ye.set(e, t)), t;
	}, [n, r]);
	return i(ve.Provider, { value: a }, t);
}
function L() {
	return o(ve);
}
function xe() {
	let e = L();
	return p(e.subscribe, e.getSnapshot, e.getSnapshot);
}
function Se(e) {
	let t = L();
	return [xe()[e], (n) => {
		t.set(e, n);
	}];
}
//#endregion
//#region node_modules/chroma-js/src/utils/limit.js
var { min: Ce, max: we } = Math, Te = (e, t = 0, n = 1) => Ce(we(t, e), n), Ee = (e) => {
	e._clipped = !1, e._unclipped = e.slice(0);
	for (let t = 0; t <= 3; t++) t < 3 ? ((e[t] < 0 || e[t] > 255) && (e._clipped = !0), e[t] = Te(e[t], 0, 255)) : t === 3 && (e[t] = Te(e[t], 0, 1));
	return e;
}, R = {};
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
]) R[`[object ${e}]`] = e.toLowerCase();
function z(e) {
	return R[Object.prototype.toString.call(e)] || "object";
}
//#endregion
//#region node_modules/chroma-js/src/utils/unpack.js
var B = (e, t = null) => e.length >= 3 ? Array.prototype.slice.call(e) : z(e[0]) == "object" && t ? t.split("").filter((t) => e[0][t] !== void 0).map((t) => e[0][t]) : e[0].slice(0), De = (e) => {
	if (e.length < 2) return null;
	let t = e.length - 1;
	return z(e[t]) == "string" ? e[t].toLowerCase() : null;
}, { PI: Oe, min: V, max: H } = Math, ke = (e) => Math.round(e * 100) / 100, Ae = (e) => Math.round(e * 100) / 100, je = Oe * 2, Me = Oe / 3, Ne = Oe / 180, Pe = 180 / Oe;
function U(e) {
	return [...e.slice(0, 3).reverse(), ...e.slice(3)];
}
//#endregion
//#region node_modules/chroma-js/src/io/input.js
var W = {
	format: {},
	autodetect: []
}, G = class {
	constructor(...e) {
		let t = this;
		if (z(e[0]) === "object" && e[0].constructor && e[0].constructor === this.constructor) return e[0];
		let n = De(e), r = !1;
		if (!n) {
			r = !0, W.sorted ||= (W.autodetect = W.autodetect.sort((e, t) => t.p - e.p), !0);
			for (let t of W.autodetect) if (n = t.test(...e), n) break;
		}
		if (W.format[n]) t._rgb = Ee(W.format[n].apply(null, r ? e : e.slice(0, -1)));
		else throw Error("unknown format: " + e);
		t._rgb.length === 3 && t._rgb.push(1);
	}
	toString() {
		return z(this.hex) == "function" ? this.hex() : `[${this._rgb.join(",")}]`;
	}
}, Fe = "3.2.0", K = (...e) => new G(...e);
K.version = Fe;
//#endregion
//#region node_modules/chroma-js/src/colors/w3cx11.js
var Ie = {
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
}, Le = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, Re = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/, ze = (e) => {
	if (e.match(Le)) {
		(e.length === 4 || e.length === 7) && (e = e.substr(1)), e.length === 3 && (e = e.split(""), e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]);
		let t = parseInt(e, 16);
		return [
			t >> 16,
			t >> 8 & 255,
			t & 255,
			1
		];
	}
	if (e.match(Re)) {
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
}, { round: q } = Math, Be = (...e) => {
	let [t, n, r, i] = B(e, "rgba"), a = De(e) || "auto";
	i === void 0 && (i = 1), a === "auto" && (a = i < 1 ? "rgba" : "rgb"), t = q(t), n = q(n), r = q(r);
	let o = "000000" + (t << 16 | n << 8 | r).toString(16);
	o = o.substr(o.length - 6);
	let s = "0" + q(i * 255).toString(16);
	switch (s = s.substr(s.length - 2), a.toLowerCase()) {
		case "rgba": return `#${o}${s}`;
		case "argb": return `#${s}${o}`;
		default: return `#${o}`;
	}
};
//#endregion
//#region node_modules/chroma-js/src/ops/clipped.js
G.prototype.name = function() {
	let e = Be(this._rgb, "rgb");
	for (let t of Object.keys(Ie)) if (Ie[t] === e) return t.toLowerCase();
	return e;
}, W.format.named = (e) => {
	if (e = e.toLowerCase(), Ie[e]) return ze(Ie[e]);
	throw Error("unknown color name: " + e);
}, W.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && z(e) === "string" && Ie[e.toLowerCase()]) return "named";
	}
}), G.prototype.alpha = function(e, t = !1) {
	return e !== void 0 && z(e) === "number" ? t ? (this._rgb[3] = e, this) : new G([
		this._rgb[0],
		this._rgb[1],
		this._rgb[2],
		e
	], "rgb") : this._rgb[3];
}, G.prototype.clipped = function() {
	return this._rgb._clipped || !1;
};
//#endregion
//#region node_modules/chroma-js/src/io/lab/lab-constants.js
var Ve = {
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
}, He = /* @__PURE__ */ new Map([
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
function Ue(e) {
	let t = He.get(String(e).toLowerCase());
	if (!t) throw Error("unknown Lab illuminant " + e);
	Ve.labWhitePoint = e, Ve.Xn = t[0], Ve.Zn = t[1];
}
function We() {
	return Ve.labWhitePoint;
}
//#endregion
//#region node_modules/chroma-js/src/io/lab/lab2rgb.js
var Ge = (...e) => {
	e = B(e, "lab");
	let [t, n, r] = e, [i, a, o] = Ke(t, n, r), [s, c, l] = Je(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, Ke = (e, t, n) => {
	let { kE: r, kK: i, kKE: a, Xn: o, Yn: s, Zn: c } = Ve, l = (e + 16) / 116, u = .002 * t + l, d = l - .005 * n, f = u * u * u, p = d * d * d, m = f > r ? f : (116 * u - 16) / i, h = e > a ? ((e + 16) / 116) ** 3 : e / i, g = p > r ? p : (116 * d - 16) / i;
	return [
		m * o,
		h * s,
		g * c
	];
}, qe = (e) => {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055) * t;
}, Je = (e, t, n) => {
	let { MtxAdaptMa: r, MtxAdaptMaI: i, MtxXYZ2RGB: a, RefWhiteRGB: o, Xn: s, Yn: c, Zn: l } = Ve, u = s * r.m00 + c * r.m10 + l * r.m20, d = s * r.m01 + c * r.m11 + l * r.m21, f = s * r.m02 + c * r.m12 + l * r.m22, p = o.X * r.m00 + o.Y * r.m10 + o.Z * r.m20, m = o.X * r.m01 + o.Y * r.m11 + o.Z * r.m21, h = o.X * r.m02 + o.Y * r.m12 + o.Z * r.m22, g = (e * r.m00 + t * r.m10 + n * r.m20) * (p / u), _ = (e * r.m01 + t * r.m11 + n * r.m21) * (m / d), v = (e * r.m02 + t * r.m12 + n * r.m22) * (h / f), y = g * i.m00 + _ * i.m10 + v * i.m20, b = g * i.m01 + _ * i.m11 + v * i.m21, x = g * i.m02 + _ * i.m12 + v * i.m22, S = qe(y * a.m00 + b * a.m10 + x * a.m20), C = qe(y * a.m01 + b * a.m11 + x * a.m21), w = qe(y * a.m02 + b * a.m12 + x * a.m22);
	return [
		S * 255,
		C * 255,
		w * 255
	];
}, Ye = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb"), [a, o, s] = Qe(t, n, r), [c, l, u] = Xe(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function Xe(e, t, n) {
	let { Xn: r, Yn: i, Zn: a, kE: o, kK: s } = Ve, c = e / r, l = t / i, u = n / a, d = c > o ? c ** (1 / 3) : (s * c + 16) / 116, f = l > o ? l ** (1 / 3) : (s * l + 16) / 116, p = u > o ? u ** (1 / 3) : (s * u + 16) / 116;
	return [
		116 * f - 16,
		500 * (d - f),
		200 * (f - p)
	];
}
function Ze(e) {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4) * t;
}
var Qe = (e, t, n) => {
	e = Ze(e / 255), t = Ze(t / 255), n = Ze(n / 255);
	let { MtxRGB2XYZ: r, MtxAdaptMa: i, MtxAdaptMaI: a, Xn: o, Yn: s, Zn: c, As: l, Bs: u, Cs: d } = Ve, f = e * r.m00 + t * r.m10 + n * r.m20, p = e * r.m01 + t * r.m11 + n * r.m21, m = e * r.m02 + t * r.m12 + n * r.m22, h = o * i.m00 + s * i.m10 + c * i.m20, g = o * i.m01 + s * i.m11 + c * i.m21, _ = o * i.m02 + s * i.m12 + c * i.m22, v = f * i.m00 + p * i.m10 + m * i.m20, y = f * i.m01 + p * i.m11 + m * i.m21, b = f * i.m02 + p * i.m12 + m * i.m22;
	return v *= h / l, y *= g / u, b *= _ / d, f = v * a.m00 + y * a.m10 + b * a.m20, p = v * a.m01 + y * a.m11 + b * a.m21, m = v * a.m02 + y * a.m12 + b * a.m22, [
		f,
		p,
		m
	];
};
//#endregion
//#region node_modules/chroma-js/src/ops/get.js
G.prototype.lab = function() {
	return Ye(this._rgb);
}, Object.assign(K, {
	lab: (...e) => new G(...e, "lab"),
	getLabWhitePoint: We,
	setLabWhitePoint: Ue
}), W.format.lab = Ge, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "lab"), z(e) === "array" && e.length === 3) return "lab";
	}
}), G.prototype.darken = function(e = 1) {
	let t = this, n = t.lab();
	return n[0] -= Ve.Kn * e, new G(n, "lab").alpha(t.alpha(), !0);
}, G.prototype.brighten = function(e = 1) {
	return this.darken(-e);
}, G.prototype.darker = G.prototype.darken, G.prototype.brighter = G.prototype.brighten, G.prototype.get = function(e) {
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
var { pow: $e } = Math, et = 1e-7, tt = 20;
G.prototype.luminance = function(e, t = "rgb") {
	if (e !== void 0 && z(e) === "number") {
		if (e === 0) return new G([
			0,
			0,
			0,
			this._rgb[3]
		], "rgb");
		if (e === 1) return new G([
			255,
			255,
			255,
			this._rgb[3]
		], "rgb");
		let n = this.luminance(), r = tt, i = (n, a) => {
			let o = n.interpolate(a, .5, t), s = o.luminance();
			return Math.abs(e - s) < et || !r-- ? o : s > e ? i(n, o) : i(o, a);
		};
		return new G([...(n > e ? i(new G([
			0,
			0,
			0
		]), this) : i(this, new G([
			255,
			255,
			255
		]))).rgb(), this._rgb[3]]);
	}
	return nt(...this._rgb.slice(0, 3));
};
var nt = (e, t, n) => (e = rt(e), t = rt(t), n = rt(n), .2126 * e + .7152 * t + .0722 * n), rt = (e) => (e /= 255, e <= .03928 ? e / 12.92 : $e((e + .055) / 1.055, 2.4)), it = {}, at = (e, t, n = .5, ...r) => {
	let i = r[0] || "lrgb";
	if (!it[i] && !r.length && (i = Object.keys(it)[0]), !it[i]) throw Error(`interpolation mode ${i} is not defined`);
	return z(e) !== "object" && (e = new G(e)), z(t) !== "object" && (t = new G(t)), it[i](e, t, n).alpha(e.alpha() + n * (t.alpha() - e.alpha()));
};
//#endregion
//#region node_modules/chroma-js/src/ops/premultiply.js
G.prototype.mix = G.prototype.interpolate = function(e, t = .5, ...n) {
	return at(this, e, t, ...n);
}, G.prototype.premultiply = function(e = !1) {
	let t = this._rgb, n = t[3];
	return e ? (this._rgb = [
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], this) : new G([
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], "rgb");
};
//#endregion
//#region node_modules/chroma-js/src/io/lch/lch2lab.js
var { sin: ot, cos: st } = Math, ct = (...e) => {
	let [t, n, r] = B(e, "lch");
	return isNaN(r) && (r = 0), r *= Ne, [
		t,
		st(r) * n,
		ot(r) * n
	];
}, lt = (...e) => {
	e = B(e, "lch");
	let [t, n, r] = e, [i, a, o] = ct(t, n, r), [s, c, l] = Ge(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, ut = (...e) => lt(...U(B(e, "hcl"))), { sqrt: dt, atan2: ft, round: pt } = Math, mt = (...e) => {
	let [t, n, r] = B(e, "lab"), i = dt(n * n + r * r), a = (ft(r, n) * Pe + 360) % 360;
	return pt(i * 1e4) === 0 && (a = NaN), [
		t,
		i,
		a
	];
}, ht = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb"), [a, o, s] = Ye(t, n, r), [c, l, u] = mt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
G.prototype.lch = function() {
	return ht(this._rgb);
}, G.prototype.hcl = function() {
	return U(ht(this._rgb));
}, Object.assign(K, {
	lch: (...e) => new G(...e, "lch"),
	hcl: (...e) => new G(...e, "hcl")
}), W.format.lch = lt, W.format.hcl = ut, ["lch", "hcl"].forEach((e) => W.autodetect.push({
	p: 2,
	test: (...t) => {
		if (t = B(t, e), z(t) === "array" && t.length === 3) return e;
	}
})), G.prototype.saturate = function(e = 1) {
	let t = this, n = t.lch();
	return n[1] += Ve.Kn * e, n[1] < 0 && (n[1] = 0), new G(n, "lch").alpha(t.alpha(), !0);
}, G.prototype.desaturate = function(e = 1) {
	return this.saturate(-e);
}, G.prototype.set = function(e, t, n = !1) {
	let [r, i] = e.split("."), a = this[r]();
	if (i) {
		let e = r.indexOf(i) - (r.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) {
			if (z(t) == "string") switch (t.charAt(0)) {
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
			else if (z(t) === "number") a[e] = t;
			else throw Error("unsupported value for Color.set");
			let i = new G(a, r);
			return n ? (this._rgb = i._rgb, this) : i;
		}
		throw Error(`unknown channel ${i} in mode ${r}`);
	}
	return a;
}, G.prototype.tint = function(e = .5, ...t) {
	return at(this, "white", e, ...t);
}, G.prototype.shade = function(e = .5, ...t) {
	return at(this, "black", e, ...t);
}, it.rgb = (e, t, n) => {
	let r = e._rgb, i = t._rgb;
	return new G(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "rgb");
};
//#endregion
//#region node_modules/chroma-js/src/interpolator/lrgb.js
var { sqrt: gt, pow: _t } = Math;
it.lrgb = (e, t, n) => {
	let [r, i, a] = e._rgb, [o, s, c] = t._rgb;
	return new G(gt(_t(r, 2) * (1 - n) + _t(o, 2) * n), gt(_t(i, 2) * (1 - n) + _t(s, 2) * n), gt(_t(a, 2) * (1 - n) + _t(c, 2) * n), "rgb");
}, it.lab = (e, t, n) => {
	let r = e.lab(), i = t.lab();
	return new G(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "lab");
};
//#endregion
//#region node_modules/chroma-js/src/interpolator/_hsx.js
var vt = (e, t, n, r) => {
	let i, a;
	r === "hsl" ? (i = e.hsl(), a = t.hsl()) : r === "hsv" ? (i = e.hsv(), a = t.hsv()) : r === "hcg" ? (i = e.hcg(), a = t.hcg()) : r === "hsi" ? (i = e.hsi(), a = t.hsi()) : r === "lch" || r === "hcl" ? (r = "hcl", i = e.hcl(), a = t.hcl()) : r === "oklch" && (i = e.oklch().reverse(), a = t.oklch().reverse());
	let o, s, c, l, u, d;
	(r.substr(0, 1) === "h" || r === "oklch") && ([o, c, u] = i, [s, l, d] = a);
	let f, p, m, h;
	return !isNaN(o) && !isNaN(s) ? (h = s > o && s - o > 180 ? s - (o + 360) : s < o && o - s > 180 ? s + 360 - o : s - o, p = o + n * h) : isNaN(o) ? isNaN(s) ? p = NaN : (p = s, (u == 1 || u == 0) && r != "hsv" && (f = l)) : (p = o, (d == 1 || d == 0) && r != "hsv" && (f = c)), f === void 0 && (f = c + n * (l - c)), m = u + n * (d - u), r === "oklch" ? new G([
		m,
		f,
		p
	], r) : new G([
		p,
		f,
		m
	], r);
}, yt = (e, t, n) => vt(e, t, n, "lch");
it.lch = yt, it.hcl = yt;
//#endregion
//#region node_modules/chroma-js/src/io/num/num2rgb.js
var bt = (e) => {
	if (z(e) == "number" && e >= 0 && e <= 16777215) return [
		e >> 16,
		e >> 8 & 255,
		e & 255,
		1
	];
	throw Error("unknown num color: " + e);
}, xt = (...e) => {
	let [t, n, r] = B(e, "rgb");
	return (t << 16) + (n << 8) + r;
};
G.prototype.num = function() {
	return xt(this._rgb);
}, Object.assign(K, { num: (...e) => new G(...e, "num") }), W.format.num = bt, W.autodetect.push({
	p: 5,
	test: (...e) => {
		if (e.length === 1 && z(e[0]) === "number" && e[0] >= 0 && e[0] <= 16777215) return "num";
	}
}), it.num = (e, t, n) => {
	let r = e.num();
	return new G(r + n * (t.num() - r), "num");
};
//#endregion
//#region node_modules/chroma-js/src/io/hcg/hcg2rgb.js
var { floor: St } = Math, Ct = (...e) => {
	e = B(e, "hcg");
	let [t, n, r] = e, i, a, o;
	r *= 255;
	let s = n * 255;
	if (n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = St(t), c = t - e, l = r * (1 - n), u = l + s * (1 - c), d = l + s * c, f = l + s;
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
}, wt = (...e) => {
	let [t, n, r] = B(e, "rgb"), i = V(t, n, r), a = H(t, n, r), o = a - i, s = o * 100 / 255, c = i / (255 - o) * 100, l;
	return o === 0 ? l = NaN : (t === a && (l = (n - r) / o), n === a && (l = 2 + (r - t) / o), r === a && (l = 4 + (t - n) / o), l *= 60, l < 0 && (l += 360)), [
		l,
		s,
		c
	];
};
G.prototype.hcg = function() {
	return wt(this._rgb);
}, K.hcg = (...e) => new G(...e, "hcg"), W.format.hcg = Ct, W.autodetect.push({
	p: 1,
	test: (...e) => {
		if (e = B(e, "hcg"), z(e) === "array" && e.length === 3) return "hcg";
	}
}), it.hcg = (e, t, n) => vt(e, t, n, "hcg");
//#endregion
//#region node_modules/chroma-js/src/io/hsi/hsi2rgb.js
var { cos: Tt } = Math, Et = (...e) => {
	e = B(e, "hsi");
	let [t, n, r] = e, i, a, o;
	return isNaN(t) && (t = 0), isNaN(n) && (n = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 360, t < 1 / 3 ? (o = (1 - n) / 3, i = (1 + n * Tt(je * t) / Tt(Me - je * t)) / 3, a = 1 - (o + i)) : t < 2 / 3 ? (t -= 1 / 3, i = (1 - n) / 3, a = (1 + n * Tt(je * t) / Tt(Me - je * t)) / 3, o = 1 - (i + a)) : (t -= 2 / 3, a = (1 - n) / 3, o = (1 + n * Tt(je * t) / Tt(Me - je * t)) / 3, i = 1 - (a + o)), i = Te(r * i * 3), a = Te(r * a * 3), o = Te(r * o * 3), [
		i * 255,
		a * 255,
		o * 255,
		e.length > 3 ? e[3] : 1
	];
}, { min: Dt, sqrt: Ot, acos: kt } = Math, At = (...e) => {
	let [t, n, r] = B(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i, a = Dt(t, n, r), o = (t + n + r) / 3, s = o > 0 ? 1 - a / o : 0;
	return s === 0 ? i = NaN : (i = (t - n + (t - r)) / 2, i /= Ot((t - n) * (t - n) + (t - r) * (n - r)), i = kt(i), r > n && (i = je - i), i /= je), [
		i * 360,
		s,
		o
	];
};
G.prototype.hsi = function() {
	return At(this._rgb);
}, K.hsi = (...e) => new G(...e, "hsi"), W.format.hsi = Et, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "hsi"), z(e) === "array" && e.length === 3) return "hsi";
	}
}), it.hsi = (e, t, n) => vt(e, t, n, "hsi");
//#endregion
//#region node_modules/chroma-js/src/io/hsl/hsl2rgb.js
var jt = (...e) => {
	e = B(e, "hsl");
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
}, Mt = (...e) => {
	e = B(e, "rgba");
	let [t, n, r] = e;
	t /= 255, n /= 255, r /= 255;
	let i = V(t, n, r), a = H(t, n, r), o = (a + i) / 2, s, c;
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
G.prototype.hsl = function() {
	return Mt(this._rgb);
}, K.hsl = (...e) => new G(...e, "hsl"), W.format.hsl = jt, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "hsl"), z(e) === "array" && e.length === 3) return "hsl";
	}
}), it.hsl = (e, t, n) => vt(e, t, n, "hsl");
//#endregion
//#region node_modules/chroma-js/src/io/hsv/hsv2rgb.js
var { floor: Nt } = Math, Pt = (...e) => {
	e = B(e, "hsv");
	let [t, n, r] = e, i, a, o;
	if (r *= 255, n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = Nt(t), s = t - e, c = r * (1 - n), l = r * (1 - n * s), u = r * (1 - n * (1 - s));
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
}, { min: Ft, max: It } = Math, Lt = (...e) => {
	e = B(e, "rgb");
	let [t, n, r] = e, i = Ft(t, n, r), a = It(t, n, r), o = a - i, s, c, l;
	return l = a / 255, a === 0 ? (s = NaN, c = 0) : (c = o / a, t === a && (s = (n - r) / o), n === a && (s = 2 + (r - t) / o), r === a && (s = 4 + (t - n) / o), s *= 60, s < 0 && (s += 360)), [
		s,
		c,
		l
	];
};
G.prototype.hsv = function() {
	return Lt(this._rgb);
}, K.hsv = (...e) => new G(...e, "hsv"), W.format.hsv = Pt, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "hsv"), z(e) === "array" && e.length === 3) return "hsv";
	}
}), it.hsv = (e, t, n) => vt(e, t, n, "hsv");
//#endregion
//#region node_modules/chroma-js/src/utils/multiply-matrices.js
function Rt(e, t) {
	let n = e.length;
	Array.isArray(e[0]) || (e = [e]), Array.isArray(t[0]) || (t = t.map((e) => [e]));
	let r = t[0].length, i = t[0].map((e, n) => t.map((e) => e[n])), a = e.map((e) => i.map((t) => Array.isArray(e) ? e.reduce((e, n, r) => e + n * (t[r] || 0), 0) : t.reduce((t, n) => t + n * e, 0)));
	return n === 1 && (a = a[0]), r === 1 ? a.map((e) => e[0]) : a;
}
//#endregion
//#region node_modules/chroma-js/src/io/oklab/oklab2rgb.js
var zt = (...e) => {
	e = B(e, "lab");
	let [t, n, r, ...i] = e, [a, o, s] = Bt([
		t,
		n,
		r
	]), [c, l, u] = Je(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function Bt(e) {
	return Rt([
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
	], Rt([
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
var Vt = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb");
	return [...Ht(Qe(t, n, r)), ...i.length > 0 && i[0] < 1 ? [i[0]] : []];
};
function Ht(e) {
	return Rt([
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
	], Rt([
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
G.prototype.oklab = function() {
	return Vt(this._rgb);
}, Object.assign(K, { oklab: (...e) => new G(...e, "oklab") }), W.format.oklab = zt, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "oklab"), z(e) === "array" && e.length === 3) return "oklab";
	}
}), it.oklab = (e, t, n) => {
	let r = e.oklab(), i = t.oklab();
	return new G(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "oklab");
}, it.oklch = (e, t, n) => vt(e, t, n, "oklch");
//#endregion
//#region node_modules/chroma-js/src/generator/average.js
var { pow: Ut, sqrt: Wt, PI: Gt, cos: Kt, sin: qt, atan2: Jt } = Math, Yt = (e, t = "lrgb", n = null) => {
	let r = e.length;
	n ||= Array.from(Array(r)).map(() => 1);
	let i = r / n.reduce(function(e, t) {
		return e + t;
	});
	if (n.forEach((e, t) => {
		n[t] *= i;
	}), e = e.map((e) => new G(e)), t === "lrgb") return Xt(e, n);
	let a = e.shift(), o = a.get(t), s = [], c = 0, l = 0;
	for (let e = 0; e < o.length; e++) if (o[e] = (o[e] || 0) * n[0], s.push(isNaN(o[e]) ? 0 : n[0]), t.charAt(e) === "h" && !isNaN(o[e])) {
		let t = o[e] / 180 * Gt;
		c += Kt(t) * n[0], l += qt(t) * n[0];
	}
	let u = a.alpha() * n[0];
	e.forEach((e, r) => {
		let i = e.get(t);
		u += e.alpha() * n[r + 1];
		for (let e = 0; e < o.length; e++) if (!isNaN(i[e])) {
			if (s[e] += n[r + 1], t.charAt(e) === "h") {
				let t = i[e] / 180 * Gt;
				c += Kt(t) * n[r + 1], l += qt(t) * n[r + 1];
			} else o[e] += i[e] * n[r + 1];
		}
	});
	for (let e = 0; e < o.length; e++) if (t.charAt(e) === "h") {
		let t = Jt(l / s[e], c / s[e]) / Gt * 180;
		for (; t < 0;) t += 360;
		for (; t >= 360;) t -= 360;
		o[e] = t;
	} else o[e] = o[e] / s[e];
	return u /= r, new G(o, t).alpha(u > .99999 ? 1 : u, !0);
}, Xt = (e, t) => {
	let n = e.length, r = [
		0,
		0,
		0,
		0
	];
	for (let i = 0; i < e.length; i++) {
		let a = e[i], o = t[i] / n, s = a._rgb;
		r[0] += Ut(s[0], 2) * o, r[1] += Ut(s[1], 2) * o, r[2] += Ut(s[2], 2) * o, r[3] += s[3] * o;
	}
	return r[0] = Wt(r[0]), r[1] = Wt(r[1]), r[2] = Wt(r[2]), r[3] > .9999999 && (r[3] = 1), new G(Ee(r));
}, { pow: Zt } = Math;
function Qt(e) {
	let t = "rgb", n = K("#ccc"), r = 0, i = [0, 1], a = [0, 1], o = [], s = [0, 0], c = !1, l = [], u = !1, d = 0, f = 1, p = !1, m = {}, h = !0, g = 1, _ = function(e) {
		if (e ||= ["#fff", "#000"], e && z(e) === "string" && K.brewer && K.brewer[e.toLowerCase()] && (e = K.brewer[e.toLowerCase()]), z(e) === "array") {
			e.length === 1 && (e = [e[0], e[0]]), e = e.slice(0);
			for (let t = 0; t < e.length; t++) e[t] = K(e[t]);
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
		a = r ? e : c && c.length > 2 ? v(e) / (c.length - 2) : f === d ? 1 : (e - d) / (f - d), a = b(a), r || (a = y(a)), g !== 1 && (a = Zt(a, g)), a = s[0] + a * (1 - s[0] - s[1]), a = Te(a, 0, 1);
		let u = Math.floor(a * 1e4);
		if (h && m[u]) i = m[u];
		else {
			if (z(l) === "array") for (let e = 0; e < o.length; e++) {
				let n = o[e];
				if (a <= n || a >= n && e === o.length - 1) {
					i = l[e];
					break;
				}
				if (a > n && a < o[e + 1]) {
					a = (a - n) / (o[e + 1] - n), i = K.interpolate(l[e], l[e + 1], a, t);
					break;
				}
			}
			else z(l) === "function" && (i = l(a));
			h && (m[u] = i);
		}
		return i;
	};
	var S = () => m = {};
	_(e);
	let C = function(e) {
		let t = K(x(e));
		return u && t[u] ? t[u]() : t;
	};
	return C.classes = function(e) {
		if (e != null) {
			if (z(e) === "array") c = e, i = [e[0], e[e.length - 1]];
			else {
				let t = K.analyze(i);
				c = e === 0 ? [t.min, t.max] : K.limits(t, "e", e);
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
		return e == null ? s : (z(e) === "number" && (e = [e, e]), s = e, C);
	}, C.colors = function(t, n) {
		arguments.length < 2 && (n = "hex");
		let r = [];
		if (arguments.length === 0) r = l.slice(0);
		else if (t === 1) r = [C(.5)];
		else if (t > 1) {
			let e = i[0], n = i[1] - e;
			r = $t(0, t, !1).map((r) => C(e + r / (t - 1) * n));
		} else {
			e = [];
			let t = [];
			if (c && c.length > 2) for (let e = 1, n = c.length, r = 1 <= n; r ? e < n : e > n; r ? e++ : e--) t.push((c[e - 1] + c[e]) * .5);
			else t = i;
			r = t.map((e) => C(e));
		}
		return K[n] && (r = r.map((e) => e[n]())), r;
	}, C.cache = function(e) {
		return e == null ? h : (h = e, C);
	}, C.gamma = function(e) {
		return e == null ? g : (g = e, C);
	}, C.nodata = function(e) {
		return e == null ? n : (n = K(e), C);
	}, C;
}
function $t(e, t, n) {
	let r = [], i = e < t, a = n ? i ? t + 1 : t - 1 : t;
	for (let t = e; i ? t < a : t > a; i ? t++ : t--) r.push(t);
	return r;
}
//#endregion
//#region node_modules/chroma-js/src/generator/bezier.js
var en = function(e) {
	let t = [1, 1];
	for (let n = 1; n < e; n++) {
		let e = [1];
		for (let n = 1; n <= t.length; n++) e[n] = (t[n] || 0) + t[n - 1];
		t = e;
	}
	return t;
}, tn = function(e) {
	let t, n, r, i;
	if (e = e.map((e) => new G(e)), e.length === 2) [n, r] = e.map((e) => e.lab()), t = function(e) {
		return new G([
			0,
			1,
			2
		].map((t) => n[t] + e * (r[t] - n[t])), "lab");
	};
	else if (e.length === 3) [n, r, i] = e.map((e) => e.lab()), t = function(e) {
		return new G([
			0,
			1,
			2
		].map((t) => (1 - e) * (1 - e) * n[t] + 2 * (1 - e) * e * r[t] + e * e * i[t]), "lab");
	};
	else if (e.length === 4) {
		let a;
		[n, r, i, a] = e.map((e) => e.lab()), t = function(e) {
			return new G([
				0,
				1,
				2
			].map((t) => (1 - e) * (1 - e) * (1 - e) * n[t] + 3 * (1 - e) * (1 - e) * e * r[t] + 3 * (1 - e) * e * e * i[t] + e * e * e * a[t]), "lab");
		};
	} else if (e.length >= 5) {
		let n, r, i;
		n = e.map((e) => e.lab()), i = e.length - 1, r = en(i), t = function(e) {
			let t = 1 - e;
			return new G([
				0,
				1,
				2
			].map((a) => n.reduce((n, o, s) => n + r[s] * t ** (i - s) * e ** s * o[a], 0)), "lab");
		};
	} else throw RangeError("No point in running bezier with only one color.");
	return t;
}, nn = (e) => {
	let t = tn(e);
	return t.scale = () => Qt(t), t;
}, { round: rn } = Math;
G.prototype.rgb = function(e = !0) {
	return e === !1 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(rn);
}, G.prototype.rgba = function(e = !0) {
	return this._rgb.slice(0, 4).map((t, n) => n < 3 ? e === !1 ? t : rn(t) : t);
}, Object.assign(K, { rgb: (...e) => new G(...e, "rgb") }), W.format.rgb = (...e) => {
	let t = B(e, "rgba");
	return t[3] === void 0 && (t[3] = 1), t;
}, W.autodetect.push({
	p: 3,
	test: (...e) => {
		if (e = B(e, "rgba"), z(e) === "array" && (e.length === 3 || e.length === 4 && z(e[3]) == "number" && e[3] >= 0 && e[3] <= 1)) return "rgb";
	}
});
//#endregion
//#region node_modules/chroma-js/src/generator/blend.js
var an = (e, t, n) => {
	if (!an[n]) throw Error("unknown blend mode " + n);
	return an[n](e, t);
}, on = (e) => (t, n) => {
	let r = K(n).rgb(), i = K(t).rgb();
	return K.rgb(e(r, i));
}, sn = (e) => (t, n) => {
	let r = [];
	return r[0] = e(t[0], n[0]), r[1] = e(t[1], n[1]), r[2] = e(t[2], n[2]), r;
};
an.normal = on(sn((e) => e)), an.multiply = on(sn((e, t) => e * t / 255)), an.screen = on(sn((e, t) => 255 * (1 - (1 - e / 255) * (1 - t / 255)))), an.overlay = on(sn((e, t) => t < 128 ? 2 * e * t / 255 : 255 * (1 - 2 * (1 - e / 255) * (1 - t / 255)))), an.darken = on(sn((e, t) => e > t ? t : e)), an.lighten = on(sn((e, t) => e > t ? e : t)), an.dodge = on(sn((e, t) => e === 255 ? 255 : (e = t / 255 * 255 / (1 - e / 255), e > 255 ? 255 : e))), an.burn = on(sn((e, t) => 255 * (1 - (1 - t / 255) / (e / 255))));
//#endregion
//#region node_modules/chroma-js/src/generator/cubehelix.js
var { pow: cn, sin: ln, cos: un } = Math;
function dn(e = 300, t = -1.5, n = 1, r = 1, i = [0, 1]) {
	let a = 0, o;
	z(i) === "array" ? o = i[1] - i[0] : (o = 0, i = [i, i]);
	let s = function(s) {
		let c = je * ((e + 120) / 360 + t * s), l = cn(i[0] + o * s, r), u = (a === 0 ? n : n[0] + s * a) * l * (1 - l) / 2, d = un(c), f = ln(c), p = l + u * (-.14861 * d + 1.78277 * f), m = l + u * (-.29227 * d - .90649 * f), h = l + 1.97294 * d * u;
		return K(Ee([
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
	}, s.scale = () => K.scale(s), s.hue(n), s;
}
//#endregion
//#region node_modules/chroma-js/src/generator/random.js
var fn = "0123456789abcdef", { floor: pn, random: mn } = Math, hn = (e = mn) => {
	let t = "#";
	for (let n = 0; n < 6; n++) t += fn.charAt(pn(e() * 16));
	return new G(t, "hex");
}, { log: gn, pow: _n, floor: vn, abs: yn } = Math;
function bn(e, t = null) {
	let n = {
		min: Number.MAX_VALUE,
		max: Number.MAX_VALUE * -1,
		sum: 0,
		values: [],
		count: 0
	};
	return z(e) === "object" && (e = Object.values(e)), e.forEach((e) => {
		t && z(e) === "object" && (e = e[t]), e != null && !isNaN(e) && (n.values.push(e), n.sum += e, e < n.min && (n.min = e), e > n.max && (n.max = e), n.count += 1);
	}), n.domain = [n.min, n.max], n.limits = (e, t) => xn(n, e, t), n;
}
function xn(e, t = "equal", n = 7) {
	z(e) == "array" && (e = bn(e));
	let { min: r, max: i } = e, a = e.values.sort((e, t) => e - t);
	if (n === 1) return [r, i];
	let o = [];
	if (t.substr(0, 1) === "c" && (o.push(r), o.push(i)), t.substr(0, 1) === "e") {
		o.push(r);
		for (let e = 1; e < n; e++) o.push(r + e / n * (i - r));
		o.push(i);
	} else if (t.substr(0, 1) === "l") {
		if (r <= 0) throw Error("Logarithmic scales are only possible for values > 0");
		let e = Math.LOG10E * gn(r), t = Math.LOG10E * gn(i);
		o.push(r);
		for (let r = 1; r < n; r++) o.push(_n(10, e + r / n * (t - e)));
		o.push(i);
	} else if (t.substr(0, 1) === "q") {
		o.push(r);
		for (let e = 1; e < n; e++) {
			let t = (a.length - 1) * e / n, r = vn(t);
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
					let n = yn(d[a] - t);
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
var Sn = (e, t) => {
	e = new G(e), t = new G(t);
	let n = e.luminance(), r = t.luminance();
	return n > r ? (n + .05) / (r + .05) : (r + .05) / (n + .05);
}, Cn = .027, wn = 5e-4, Tn = .1, En = 1.14, Dn = .022, On = 1.414, kn = (e, t) => {
	e = new G(e), t = new G(t), e.alpha() < 1 && (e = at(t, e, e.alpha(), "rgb"));
	let n = An(...e.rgb()), r = An(...t.rgb()), i = n >= Dn ? n : n + (Dn - n) ** +On, a = r >= Dn ? r : r + (Dn - r) ** +On, o = a ** .56 - i ** .57, s = a ** .65 - i ** .62, c = Math.abs(a - i) < wn ? 0 : i < a ? o * En : s * En;
	return (Math.abs(c) < Tn ? 0 : c > 0 ? c - Cn : c + Cn) * 100;
};
function An(e, t, n) {
	return .2126729 * (e / 255) ** 2.4 + .7151522 * (t / 255) ** 2.4 + .072175 * (n / 255) ** 2.4;
}
//#endregion
//#region node_modules/chroma-js/src/utils/delta-e.js
var { sqrt: jn, pow: Mn, min: Nn, max: Pn, atan2: Fn, abs: In, cos: Ln, sin: Rn, exp: zn, PI: Bn } = Math;
function Vn(e, t, n = 1, r = 1, i = 1) {
	var a = function(e) {
		return 360 * e / (2 * Bn);
	}, o = function(e) {
		return 2 * Bn * e / 360;
	};
	e = new G(e), t = new G(t);
	let [s, c, l] = Array.from(e.lab()), [u, d, f] = Array.from(t.lab()), p = (s + u) / 2, m = (jn(Mn(c, 2) + Mn(l, 2)) + jn(Mn(d, 2) + Mn(f, 2))) / 2, h = .5 * (1 - jn(Mn(m, 7) / (Mn(m, 7) + Mn(25, 7)))), g = c * (1 + h), _ = d * (1 + h), v = jn(Mn(g, 2) + Mn(l, 2)), y = jn(Mn(_, 2) + Mn(f, 2)), b = (v + y) / 2, x = a(Fn(l, g)), S = a(Fn(f, _)), C = x >= 0 ? x : x + 360, w = S >= 0 ? S : S + 360, T = In(C - w) > 180 ? (C + w + 360) / 2 : (C + w) / 2, E = 1 - .17 * Ln(o(T - 30)) + .24 * Ln(o(2 * T)) + .32 * Ln(o(3 * T + 6)) - .2 * Ln(o(4 * T - 63)), D = w - C;
	D = In(D) <= 180 ? D : w <= C ? D + 360 : D - 360, D = 2 * jn(v * y) * Rn(o(D) / 2);
	let O = u - s, k = y - v, A = 1 + .015 * Mn(p - 50, 2) / jn(20 + Mn(p - 50, 2)), j = 1 + .045 * b, M = 1 + .015 * b * E, N = 30 * zn(-Mn((T - 275) / 25, 2)), P = -(2 * jn(Mn(b, 7) / (Mn(b, 7) + Mn(25, 7)))) * Rn(2 * o(N));
	return Pn(0, Nn(100, jn(Mn(O / (n * A), 2) + Mn(k / (r * j), 2) + Mn(D / (i * M), 2) + P * (k / (r * j)) * (D / (i * M)))));
}
//#endregion
//#region node_modules/chroma-js/src/utils/distance.js
function Hn(e, t, n = "lab") {
	e = new G(e), t = new G(t);
	let r = e.get(n), i = t.get(n), a = 0;
	for (let e in r) {
		let t = (r[e] || 0) - (i[e] || 0);
		a += t * t;
	}
	return Math.sqrt(a);
}
//#endregion
//#region node_modules/chroma-js/src/utils/valid.js
var Un = (...e) => {
	try {
		return new G(...e), !0;
	} catch {
		return !1;
	}
}, Wn = {
	cool() {
		return Qt([K.hsl(180, 1, .9), K.hsl(250, .7, .4)]);
	},
	hot() {
		return Qt([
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
}, Gn = {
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
}, Kn = Object.keys(Gn), qn = new Map(Kn.map((e) => [e.toLowerCase(), e])), Jn = typeof Proxy == "function" ? new Proxy(Gn, {
	get(e, t) {
		let n = t.toLowerCase();
		if (qn.has(n)) return e[qn.get(n)];
	},
	getOwnPropertyNames() {
		return Object.getOwnPropertyNames(Kn);
	}
}) : Gn, Yn = (...e) => {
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
}, { max: Xn } = Math, Zn = (...e) => {
	let [t, n, r] = B(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i = 1 - Xn(t, Xn(n, r)), a = i < 1 ? 1 / (1 - i) : 0;
	return [
		(1 - t - i) * a,
		(1 - n - i) * a,
		(1 - r - i) * a,
		i
	];
};
G.prototype.cmyk = function() {
	return Zn(this._rgb);
}, Object.assign(K, { cmyk: (...e) => new G(...e, "cmyk") }), W.format.cmyk = Yn, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "cmyk"), z(e) === "array" && e.length === 4) return "cmyk";
	}
});
//#endregion
//#region node_modules/chroma-js/src/io/css/hsl2css.js
var Qn = (...e) => {
	let t = B(e, "hsla"), n = De(e) || "lsa";
	return t[0] = ke(t[0] || 0) + "deg", t[1] = ke(t[1] * 100) + "%", t[2] = ke(t[2] * 100) + "%", n === "hsla" || t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "hsla") : t.length = 3, `${n.substr(0, 3)}(${t.join(" ")})`;
}, $n = (...e) => {
	let t = B(e, "lab"), n = De(e) || "lab";
	return t[0] = ke(t[0]) + "%", t[1] = ke(t[1]), t[2] = ke(t[2]), n === "laba" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lab(${t.join(" ")})`;
}, er = (...e) => {
	let t = B(e, "lch"), n = De(e) || "lab";
	return t[0] = ke(t[0]) + "%", t[1] = ke(t[1]), t[2] = isNaN(t[2]) ? "none" : ke(t[2]) + "deg", n === "lcha" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lch(${t.join(" ")})`;
}, tr = (...e) => {
	let t = B(e, "lab");
	return t[0] = ke(t[0] * 100) + "%", t[1] = Ae(t[1]), t[2] = Ae(t[2]), t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklab(${t.join(" ")})`;
}, nr = (...e) => {
	let [t, n, r, ...i] = B(e, "rgb"), [a, o, s] = Vt(t, n, r), [c, l, u] = mt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, rr = (...e) => {
	let t = B(e, "lch");
	return t[0] = ke(t[0] * 100) + "%", t[1] = Ae(t[1]), t[2] = isNaN(t[2]) ? "none" : ke(t[2]) + "deg", t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklch(${t.join(" ")})`;
}, { round: ir } = Math, ar = (...e) => {
	let t = B(e, "rgba"), n = De(e) || "rgb";
	if (n.substr(0, 3) === "hsl") return Qn(Mt(t), n);
	if (n.substr(0, 3) === "lab") {
		let e = We();
		Ue("d50");
		let r = $n(Ye(t), n);
		return Ue(e), r;
	}
	if (n.substr(0, 3) === "lch") {
		let e = We();
		Ue("d50");
		let r = er(ht(t), n);
		return Ue(e), r;
	}
	return n.substr(0, 5) === "oklab" ? tr(Vt(t)) : n.substr(0, 5) === "oklch" ? rr(nr(t)) : (t[0] = ir(t[0]), t[1] = ir(t[1]), t[2] = ir(t[2]), (n === "rgba" || t.length > 3 && t[3] < 1) && (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "rgba"), `${n.substr(0, 3)}(${t.slice(0, n === "rgb" ? 3 : 4).join(" ")})`);
}, or = (...e) => {
	e = B(e, "lch");
	let [t, n, r, ...i] = e, [a, o, s] = ct(t, n, r), [c, l, u] = zt(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, sr = "((?:-?\\d+)|(?:-?\\d+(?:\\.\\d+)?)%|none)", cr = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%?)|none)", lr = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%)|none)", ur = "\\s*", dr = "\\s+", fr = "\\s*,\\s*", pr = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:deg)?)|none)", mr = "\\s*(?:\\/\\s*((?:[01]|[01]?\\.\\d+)|\\d+(?:\\.\\d+)?%))?", hr = RegExp("^rgba?\\(" + ur + [
	sr,
	sr,
	sr
].join(dr) + mr + "\\)$"), gr = RegExp("^rgb\\(" + ur + [
	sr,
	sr,
	sr
].join(fr) + ur + "\\)$"), _r = RegExp("^rgba\\(" + ur + [
	sr,
	sr,
	sr,
	cr
].join(fr) + ur + "\\)$"), vr = RegExp("^hsla?\\(" + ur + [
	pr,
	lr,
	lr
].join(dr) + mr + "\\)$"), yr = RegExp("^hsl?\\(" + ur + [
	pr,
	lr,
	lr
].join(fr) + ur + "\\)$"), br = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, xr = RegExp("^lab\\(" + ur + [
	cr,
	cr,
	cr
].join(dr) + mr + "\\)$"), Sr = RegExp("^lch\\(" + ur + [
	cr,
	cr,
	pr
].join(dr) + mr + "\\)$"), Cr = RegExp("^oklab\\(" + ur + [
	cr,
	cr,
	cr
].join(dr) + mr + "\\)$"), wr = RegExp("^oklch\\(" + ur + [
	cr,
	cr,
	pr
].join(dr) + mr + "\\)$"), { round: Tr } = Math, Er = (e) => e.map((e, t) => t <= 2 ? Te(Tr(e), 0, 255) : e), Dr = (e, t = 0, n = 100, r = !1) => (typeof e == "string" && e.endsWith("%") && (e = parseFloat(e.substring(0, e.length - 1)) / 100, e = r ? t + (e + 1) * .5 * (n - t) : t + e * (n - t)), +e), Or = (e, t) => e === "none" ? t : e, kr = (e) => {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t;
	if (W.format.named) try {
		return W.format.named(e);
	} catch {}
	if ((t = e.match(hr)) || (t = e.match(gr))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +Dr(Or(e[t], 0), 0, 255);
		e = Er(e);
		let n = t[4] === void 0 ? 1 : +Dr(t[4], 0, 1);
		return e[3] = n, e;
	}
	if (t = e.match(_r)) {
		let e = t.slice(1, 5);
		for (let t = 0; t < 4; t++) e[t] = +Dr(e[t], 0, 255);
		return e;
	}
	if ((t = e.match(vr)) || (t = e.match(yr))) {
		let e = t.slice(1, 4);
		e[0] = +Or(e[0].replace("deg", ""), 0), e[1] = Dr(Or(e[1], 0), 0, 100) * .01, e[2] = Dr(Or(e[2], 0), 0, 100) * .01;
		let n = Er(jt(e));
		return n[3] = t[4] === void 0 ? 1 : +Dr(t[4], 0, 1), n;
	}
	if (t = e.match(br)) {
		let e = t.slice(1, 4);
		e[1] *= .01, e[2] *= .01;
		let n = jt(e);
		for (let e = 0; e < 3; e++) n[e] = Tr(n[e]);
		return n[3] = +t[4], n;
	}
	if (t = e.match(xr)) {
		let e = t.slice(1, 4);
		e[0] = Dr(Or(e[0], 0), 0, 100), e[1] = Dr(Or(e[1], 0), -125, 125, !0), e[2] = Dr(Or(e[2], 0), -125, 125, !0);
		let n = We();
		Ue("d50");
		let r = Er(Ge(e));
		return Ue(n), r[3] = t[4] === void 0 ? 1 : +Dr(t[4], 0, 1), r;
	}
	if (t = e.match(Sr)) {
		let e = t.slice(1, 4);
		e[0] = Dr(e[0], 0, 100), e[1] = Dr(Or(e[1], 0), 0, 150, !1), e[2] = +Or(e[2].replace("deg", ""), 0);
		let n = We();
		Ue("d50");
		let r = Er(lt(e));
		return Ue(n), r[3] = t[4] === void 0 ? 1 : +Dr(t[4], 0, 1), r;
	}
	if (t = e.match(Cr)) {
		let e = t.slice(1, 4);
		e[0] = Dr(Or(e[0], 0), 0, 1), e[1] = Dr(Or(e[1], 0), -.4, .4, !0), e[2] = Dr(Or(e[2], 0), -.4, .4, !0);
		let n = Er(zt(e));
		return n[3] = t[4] === void 0 ? 1 : +Dr(t[4], 0, 1), n;
	}
	if (t = e.match(wr)) {
		let e = t.slice(1, 4);
		e[0] = Dr(Or(e[0], 0), 0, 1), e[1] = Dr(Or(e[1], 0), 0, .4, !1), e[2] = +Or(e[2].replace("deg", ""), 0);
		let n = Er(or(e));
		return n[3] = t[4] === void 0 ? 1 : +Dr(t[4], 0, 1), n;
	}
};
kr.test = (e) => hr.test(e) || vr.test(e) || xr.test(e) || Sr.test(e) || Cr.test(e) || wr.test(e) || gr.test(e) || _r.test(e) || yr.test(e) || br.test(e) || e === "transparent", G.prototype.css = function(e) {
	return ar(this._rgb, e);
}, K.css = (...e) => new G(...e, "css"), W.format.css = kr, W.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && z(e) === "string" && kr.test(e)) return "css";
	}
}), W.format.gl = (...e) => {
	let t = B(e, "rgba");
	return t[0] *= 255, t[1] *= 255, t[2] *= 255, t;
}, K.gl = (...e) => new G(...e, "gl"), G.prototype.gl = function() {
	let e = this._rgb;
	return [
		e[0] / 255,
		e[1] / 255,
		e[2] / 255,
		e[3]
	];
}, G.prototype.hex = function(e) {
	return Be(this._rgb, e);
}, K.hex = (...e) => new G(...e, "hex"), W.format.hex = ze, W.autodetect.push({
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
//#endregion
//#region node_modules/chroma-js/src/io/temp/temperature2rgb.js
var { log: Ar } = Math, jr = (e) => {
	let t = e / 100, n, r, i;
	return t < 66 ? (n = 255, r = t < 6 ? 0 : -155.25485562709179 - .44596950469579133 * (r = t - 2) + 104.49216199393888 * Ar(r), i = t < 20 ? 0 : -254.76935184120902 + .8274096064007395 * (i = t - 10) + 115.67994401066147 * Ar(i)) : (n = 351.97690566805693 + .114206453784165 * (n = t - 55) - 40.25366309332127 * Ar(n), r = 325.4494125711974 + .07943456536662342 * (r = t - 50) - 28.0852963507957 * Ar(r), i = 255), [
		n,
		r,
		i,
		1
	];
}, { round: Mr } = Math, Nr = (...e) => {
	let t = B(e, "rgb"), n = t[0], r = t[2], i = 1e3, a = 4e4, o;
	for (; a - i > .4;) {
		o = (a + i) * .5;
		let e = jr(o);
		e[2] / e[0] >= r / n ? a = o : i = o;
	}
	return Mr(o);
};
//#endregion
//#region node_modules/chroma-js/src/io/temp/index.js
G.prototype.temp = G.prototype.kelvin = G.prototype.temperature = function() {
	return Nr(this._rgb);
};
var Pr = (...e) => new G(...e, "temp");
//#endregion
//#region node_modules/chroma-js/index.js
Object.assign(K, {
	temp: Pr,
	kelvin: Pr,
	temperature: Pr
}), W.format.temp = W.format.kelvin = W.format.temperature = jr, G.prototype.oklch = function() {
	return nr(this._rgb);
}, Object.assign(K, { oklch: (...e) => new G(...e, "oklch") }), W.format.oklch = or, W.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = B(e, "oklch"), z(e) === "array" && e.length === 3) return "oklch";
	}
}), Object.assign(K, {
	analyze: bn,
	average: Yt,
	bezier: nn,
	blend: an,
	brewer: Jn,
	Color: G,
	colors: Ie,
	contrast: Sn,
	contrastAPCA: kn,
	cubehelix: dn,
	deltaE: Vn,
	distance: Hn,
	input: W,
	interpolate: at,
	limits: xn,
	mix: at,
	random: hn,
	scale: Qt,
	scales: Wn,
	valid: Un
});
var Fr = K, Ir = "#ffffff", Lr = "#000000", Rr = "theme-light", zr = "theme-dark", Br = {
	foreground: "rgb(255, 255, 255)",
	foregroundDiminished: "rgb(178, 178, 178)",
	foregroundDisabled: "rgb(122, 122, 122)",
	foregroundDarker: "rgb(255, 255, 255)",
	foregroundDarkerDiminished: "rgb(178, 178, 178)",
	foregroundDarkerDisabled: "rgb(122, 122, 122)"
}, Vr = {
	[Rr]: "rgb(248, 244, 241)",
	[zr]: "rgb(40, 42, 48)"
};
function Hr(e) {
	try {
		let [t, n, r] = Fr(e).oklch();
		return Fr.oklch(t * .85, n * 1.2, Number.isNaN(r) ? 0 : r).css("rgb");
	} catch {
		return e;
	}
}
var Ur = 90, Wr = 75, Gr = 60, Kr = 45, qr = 30;
function Jr(e) {
	switch (e) {
		case "body-high-contrast": return Ur;
		case "headline": return Kr;
		case "large": return Gr;
		case "minimum": return qr;
		default: return Wr;
	}
}
function Yr(e, t) {
	try {
		let n = Fr.contrastAPCA(e, t);
		return Math.abs(n);
	} catch {
		return 0;
	}
}
function Xr(e, t = Lr, n = Ir) {
	let r = Yr(n, e), i = Yr(t, e);
	return r >= i ? {
		foregroundColor: n,
		themeClass: zr,
		contrastLc: r
	} : {
		foregroundColor: t,
		themeClass: Rr,
		contrastLc: i
	};
}
function Zr(e, t, n, r = !1) {
	try {
		let i = Fr(e), [a, o, s] = i.lch(), c = (e) => r ? Yr(e.hex(), t) : Yr(t, e.hex()), l = (e) => {
			let t = e ? a : 0, r = e ? 100 : a, l = i, u = c(i);
			for (let i = 0; i < 20; i++) {
				let i = (t + r) / 2, a = Number.isNaN(s) ? Fr.lch(i, o, 0) : Fr.lch(i, o, s), d = c(a);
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
			m = Number.isNaN(s) ? Fr.lch(t, e, 0) : Fr.lch(t, e, s);
		}
		return m.css("rgb");
	} catch {
		try {
			return Fr(e).css("rgb");
		} catch {
			return e;
		}
	}
}
function Qr(e, t = Lr, n = {}) {
	let { level: r = "body", adjustBackgroundColor: i = !0, adjustForegroundColor: a = !1 } = n;
	if (!Fr.valid(e)) return {
		backgroundColor: e,
		foregroundColor: t,
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: 0,
		themeClass: Rr,
		passesContrast: !1
	};
	let o = Jr(r), { foregroundColor: s, themeClass: c, contrastLc: l } = Xr(e, t), u = l >= o;
	if (u || !i && !a) return {
		backgroundColor: Fr(e).css("rgb"),
		foregroundColor: Fr(s).css("rgb"),
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: l,
		themeClass: c,
		passesContrast: u
	};
	let d = e, f = s;
	i && (d = Zr(e, s, o, !1)), a && (f = Zr(s, e, o, !0));
	let p = Yr(f, d);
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
function $r(e, t, n, r) {
	let i = Jr(n);
	try {
		if (!Fr.valid(e) || !Fr.valid(t)) return t;
		if (Yr(t, e) >= i) return Fr(t).css("rgb");
		let n = Zr(t, e, i, !0);
		if (r) {
			let [, e, r] = Fr(t).oklch(), [i] = Fr(n).oklch();
			n = Fr.oklch(i, e, Number.isNaN(r) ? 0 : r).css("rgb");
		}
		return n;
	} catch {
		return t;
	}
}
function ei(e, t = Lr, n = Ir, r = {}) {
	let { level: i = "body" } = r, a = Jr(i);
	if (!Fr.valid(e)) return {
		passesWithLightText: !1,
		passesWithDarkText: !1,
		contrastWithLight: 0,
		contrastWithDark: 0,
		minRequired: a
	};
	let o = Yr(n, e), s = Yr(t, e);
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
var ti = {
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
function ni(e) {
	return e == null || e.trim() === "";
}
function ri(e) {
	return `url("${e.replaceAll("\"", "\\\"")}")`;
}
var ii = class {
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
		if (ni(t.accentColor)) return [];
		let i = Qr(t.accentColor), a = this.getDeclarationKeyRule("accentColor", n, r), o = t.accentColor, s = i.themeClass === "theme-dark" ? zr : Rr, c = Hr(o), l = Vr[s], u = [
			a,
			{
				property: ti.themeColor,
				value: o
			},
			{
				property: ti.themeColorHighlight,
				value: $r(l, t.accentColor, "minimum", !0)
			},
			{
				property: ti.themeForeground,
				value: $r(o, Br.foreground, "body")
			},
			{
				property: ti.themeForegroundDiminished,
				value: $r(o, Br.foregroundDiminished, "headline")
			},
			{
				property: ti.themeForegroundDisabled,
				value: $r(o, Br.foregroundDisabled, "minimum")
			},
			{
				property: ti.themeForegroundDarker,
				value: $r(c, Br.foregroundDarker, "body")
			},
			{
				property: ti.themeForegroundDarkerDiminished,
				value: $r(c, Br.foregroundDarkerDiminished, "headline")
			},
			{
				property: ti.themeForegroundDarkerDisabled,
				value: $r(c, Br.foregroundDarkerDisabled, "minimum")
			}
		];
		return [{
			identifier: `${a.property}: "${a.value}"`,
			selector: e,
			ruleset: u
		}];
	}
	static getHeaderBackgroundColorDeclarations(e, t, n, r) {
		if (ni(t.headerBackgroundColor)) return [];
		let i = this.getDeclarationKeyRule("headerBackgroundColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: ti.themeHeaderColor,
				value: t.headerBackgroundColor
			}]
		}];
	}
	static getActorHeaderBackgroundDeclarations(e, t, n, r) {
		if (!t.useHeaderBackground || ni(t.actorHeaderBackground)) return [];
		let i = this.getDeclarationKeyRule("actorHeaderBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sheet-header-bg",
				value: ri(t.actorHeaderBackground)
			}]
		}];
	}
	static getItemSidebarBackgroundDeclarations(e, t, n, r) {
		if (ni(t.itemSidebarBackground)) return [];
		let i = this.getDeclarationKeyRule("itemSidebarBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sidebar-bg",
				value: ri(t.itemSidebarBackground)
			}]
		}];
	}
	static getHeaderColorDeclarations(e, t, n, r) {
		if (ni(t.headerColor)) return [];
		let i = this.getDeclarationKeyRule("headerColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: ti.themeHeaderColor,
				value: t.headerColor
			}]
		}];
	}
	static getRarityColorsDeclarations(e, t, n, r) {
		return Object.entries(t.rarityColors ?? {}).filter(([, e]) => !ni(e)).map(([t, i]) => {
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
		return Object.entries(t.spellPreparationMethodColors ?? {}).filter(([, e]) => !ni(e)).map(([t, i]) => {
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
		let r = (e) => Array.from(e).map((e) => /^[a-zA-Z0-9_-]$/.test(e) ? e : "\\" + e.codePointAt(0).toString(16) + " ").join(""), i = n ? "[data-tidy-theme-scope=\"" + le(n) + "\"]" : ":not([data-tidy-theme-scope])";
		return t ? "[id=\"" + r(t) + "\"][id]" + i : e?.sheetElementId ? "[id=\"" + r(e.sheetElementId) + "\"][id]" + i : e ? ".tidy5e-sheet[data-tidy-sheet-id=\"" + r(e.id) + "\"]" + i : ".tidy5e-sheet.application:where(" + i + ")";
	}
};
//#endregion
//#region src/projeto-rpg/theme/validation.ts
function ai(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function oi(e) {
	return typeof e == "string" && (e === "" || !/[;{}\\]/.test(e) && Fr.valid(e));
}
function si(e) {
	return typeof e == "string" && !/["\\\u0000-\u001f\u007f]/.test(e);
}
function ci(e) {
	return ai(e) ? Object.fromEntries(Object.entries(e).filter((e) => /^[a-zA-Z0-9_-]+$/.test(e[0]) && oi(e[1]))) : {};
}
function li(e) {
	if (!ai(e)) return {};
	let t = {};
	for (let n of [
		"accentColor",
		"headerColor",
		"headerBackgroundColor"
	]) oi(e[n]) && (t[n] = e[n]);
	for (let n of ["actorHeaderBackground", "itemSidebarBackground"]) si(e[n]) && (t[n] = e[n]);
	for (let n of ["useBasicTheme", "useHeaderBackground"]) typeof e[n] == "boolean" && (t[n] = e[n]);
	let n = e.portraitShape;
	return (n === "round" || n === "transparent" || n === "square" || n === "token") && (t.portraitShape = n), ai(e.rarityColors) && (t.rarityColors = ci(e.rarityColors)), ai(e.spellPreparationMethodColors) && (t.spellPreparationMethodColors = ci(e.spellPreparationMethodColors)), t;
}
function ui(e, t) {
	if (!ai(e)) return t;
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
		settings: li(e.settings)
	};
}
//#endregion
//#region src/projeto-rpg/theme/engine.ts
var di = "tidy5e:projeto-rpg:world-themes", fi = "tidy5e:projeto-rpg:sheet-theme", pi = [
	"common",
	"uncommon",
	"rare",
	"veryrare",
	"legendary",
	"artifact"
], mi = [
	"spell",
	"pact",
	"atwill",
	"innate",
	"ritual",
	"always"
];
function hi(e, t, n) {
	return t ? ce(e, t, ...n === void 0 ? [] : [n]) : n === void 0 ? e : `${e}:${n}`;
}
var gi = class e {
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
			let t = globalThis.localStorage?.getItem(hi(di, e));
			if (!t) return {};
			let n = JSON.parse(t);
			return ai(n) ? Object.fromEntries(Object.entries(n).filter(([, e]) => ai(e)).map(([e, t]) => [e, ui(t, {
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
			globalThis.localStorage?.setItem(hi(di, t), JSON.stringify(e));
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
		for (let e of r) if (!e.isWorldDefault && !(e.documentNames && e.documentNames.length > 0 && t.documentName && !e.documentNames.includes(t.documentName)) && !(e.types && e.types.length > 0 && t.type && !e.types.includes(t.type))) return _i(a, e.settings);
		return a;
	}
	getRawSheetThemeSettings(e, t) {
		try {
			let n = globalThis.localStorage?.getItem(hi(fi, t, e));
			return n ? li(JSON.parse(n)) : {};
		} catch {
			return {};
		}
	}
	saveSheetThemeSettings(e, t) {
		try {
			globalThis.localStorage?.setItem(hi(fi, e.scope, e.id), JSON.stringify(li(t)));
		} catch {}
		this.applySheetTheme({ doc: e }), this.notify(e.id);
	}
	clearSheetThemeSettings(e) {
		try {
			globalThis.localStorage?.removeItem(hi(fi, e.scope, e.id));
		} catch {}
		this.declarationsByScope.delete(hi("sheet", e.scope, e.id)), this.flushStylesheet(), this.notify(e.id);
	}
	getSheetThemeSettings(t = {}) {
		let n = t.scope ?? t.doc?.scope, r = t.applyWorldThemeSetting ?? !0 ? this.getWorldTheme(t.doc, n) : e.getDefaultThemeSettings(t.alternateDefaults);
		if (t.doc?.parentId) {
			let e = this.getRawSheetThemeSettings(t.doc.parentId, n);
			r = _i(r, e);
		}
		let i = t.settingsOverride ?? (t.doc ? this.getRawSheetThemeSettings(t.doc.id, n) : {});
		return _i(r, li(i));
	}
	applyWorldTheme(e) {
		let t = this.getWorldTheme(void 0, e), n = ii.create(t, { scope: e });
		this.declarationsByScope.set(hi("world", e), n), this.flushStylesheet();
	}
	applySheetTheme(e) {
		let t = this.getSheetThemeSettings(e), n = ii.create(t, e), r = hi("sheet", e.scope ?? e.doc?.scope, e.idOverride ?? e.doc?.id ?? "__world__");
		this.declarationsByScope.set(r, n), this.flushStylesheet();
	}
	buildCssText() {
		let e = [];
		for (let t of pi) e.push(`.tidy5e-sheet .rarity.${t} { --t5e-item-color: var(--t5e-color-rarity-${t}); }`);
		for (let t of mi) e.push(`.tidy5e-sheet .method-${t} { --t5e-method-color: var(--t5e-color-spellcasting-${t}); }`);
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
function _i(e, t) {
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
var J = gi.getInstance();
function vi(e) {
	let { scope: t } = L(), n = e?.scope ?? t, r = e ? {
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
	]), [a, o] = f(() => ({
		identity: i,
		settings: J.getSheetThemeSettings({
			doc: r,
			scope: n
		})
	}));
	return s(() => {
		J.ensureInitialized();
		let e = () => {
			r ? J.applySheetTheme({
				doc: r,
				scope: n
			}) : J.applyWorldTheme(n), o({
				identity: i,
				settings: J.getSheetThemeSettings({
					doc: r,
					scope: n
				})
			});
		};
		return e(), J.subscribe((t) => {
			(!t || !r || t === r.id || t === r.parentId) && e();
		});
	}, [i]), a.identity === i ? a.settings : J.getSheetThemeSettings({
		doc: r,
		scope: n
	});
}
//#endregion
//#region src/projeto-rpg/ProjetoRpgTidyApi.ts
var yi = class e {
	static _instance;
	constants = A;
	adapter;
	theme = J;
	settings = _e;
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
	constructor(e = F()) {
		this.adapter = new oe(e);
	}
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	static create(t = F()) {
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
		return `[${k.SHEET_PART_ATTRIBUTE}="${e}"]`;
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
		return P(() => this.adapter.getHostBridge().characterSheet(e));
	}
	loadMonsterBlock(e) {
		let t = this.adapter.getHostBridge();
		return t.monsterBlock ? P(() => t.monsterBlock(e)) : Promise.resolve({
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
}, bi = yi.getInstance();
//#endregion
//#region src/projeto-rpg/components/ActorSidebarToggle.tsx
function xi(e, t) {
	let [n] = Se("sidebarExpansionState"), r = L(), i = e === "character" && t !== "attributes", a = (n) => {
		let r = Object.hasOwn(n, e) ? n[e] : void 0;
		return r && Object.hasOwn(r, t) ? r[t] ?? i : i;
	};
	return {
		expanded: a(n),
		toggle: () => {
			let n = r.get("sidebarExpansionState");
			r.set("sidebarExpansionState", {
				...n,
				[e]: {
					...n[e],
					[t]: !a(n)
				}
			});
		}
	};
}
function Si({ expanded: e, onToggle: t }) {
	let n = e ? "Recolher barra lateral" : "Expandir barra lateral";
	return /* @__PURE__ */ h("button", {
		type: "button",
		className: "sidebar-toggle button button-borderless",
		title: n,
		"aria-label": n,
		"aria-expanded": e,
		onClick: t,
		children: e ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("i", {
			className: "fa-solid fa-caret-left",
			"aria-hidden": "true"
		}), /* @__PURE__ */ h("i", {
			className: "fa-solid fa-sidebar-flip",
			"aria-hidden": "true"
		})] }) : /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("i", {
			className: "fa-solid fa-sidebar",
			"aria-hidden": "true"
		}), /* @__PURE__ */ h("i", {
			className: "fa-solid fa-caret-right",
			"aria-hidden": "true"
		})] })
	});
}
//#endregion
//#region src/projeto-rpg/labels.ts
var Ci = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
], wi = [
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
], Ti = [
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
], Ei = 6, Di = {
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
}, Oi = {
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
}, ki = {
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
}, Ai = {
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
}, ji = {
	blindsight: "Percepção às Cegas",
	darkvision: "Visão no Escuro",
	tremorsense: "Sentido Sísmico",
	truesight: "Visão Verdadeira"
}, Mi = {
	tiny: "Miúdo",
	small: "Pequeno",
	medium: "Médio",
	large: "Grande",
	huge: "Enorme",
	gargantuan: "Imenso"
}, Ni = {
	simple: "Armas simples",
	martial: "Armas marciais",
	light: "Armaduras leves",
	medium: "Armaduras médias",
	heavy: "Armaduras pesadas",
	shield: "Escudos",
	shields: "Escudos"
};
function Pi(e) {
	return Ti.includes(e);
}
function Fi(e) {
	let t = e.replaceAll("_", " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function Ii(e, t) {
	return t[e] ?? Ni[e] ?? Fi(e);
}
function Li(e) {
	return e < 0 ? `−${-e}` : `+${e}`;
}
function Ri(e) {
	return ki[e] ?? Fi(e);
}
function zi(e) {
	return Ai[e] ?? Fi(e);
}
function Bi(e) {
	return ji[e] ?? Fi(e);
}
function Vi(e) {
	return Mi[e] ?? Fi(e);
}
function Hi(e, t) {
	return Math.max(0, e - t.damage);
}
function Ui(e, t) {
	return e.map(({ die: e, count: n }) => {
		let r = Math.max(0, t[String(e)] ?? 0);
		return {
			die: e,
			count: n,
			available: Math.max(0, n - r)
		};
	});
}
function Wi(e) {
	if (!e) return [];
	if (e.blinded) {
		let t = ["Cego (sentidos visuais desativados)"];
		return e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), t;
	}
	let t = [e.normalRangeFeet === null ? "Visão normal: ilimitada (na luz)" : `Visão normal: ${e.normalRangeFeet} ft`];
	return e.darkvisionFeet > 0 && t.push(`Visão no Escuro: ${e.darkvisionFeet} ft (P&B na escuridão)`), e.magicalDarknessVisionFeet > 0 && t.push(`Escuridão mágica: ${e.magicalDarknessVisionFeet} ft`), e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), e.truesightFeet > 0 && t.push(`Visão Verdadeira: ${e.truesightFeet} ft`), t;
}
function Gi(e) {
	return (e.combat?.combatants ?? []).map((t) => ({
		tokenId: t.tokenId,
		name: e.tokens[t.tokenId]?.name ?? "Fora da visão"
	}));
}
//#endregion
//#region src/projeto-rpg/components/character-ability-layout.ts
function Ki(e, t) {
	if (!Number.isFinite(e) || e <= 0) return "";
	let n = t * 3.5 + 20.5, r = t * 4 + 20.5;
	return e < n ? "abilities-size-compact" : e < r ? "abilities-size-small" : "";
}
function qi(e, t, n = !0) {
	let [r, i] = f("");
	return s(() => {
		if (!n) return;
		let r = e.current?.closest(".tidy5e-sheet");
		if (!r) return;
		let a = () => {
			let e = parseFloat(getComputedStyle(r.ownerDocument.documentElement).fontSize) || 16;
			i(Ki(r.getBoundingClientRect().width / e, t));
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
function Ji({ ctx: e, ability: t, swap: n, inlineEditable: r, pending: i, sourceSnapshot: a, onScoreChanged: o, onOpenScoreEditor: l }) {
	let { canEdit: u, unlocked: p, actions: _, setDetail: v } = e, y = c(), b = `ability-score-${t.key}-${y}`, x = e.character.baseScores?.scores[t.key] ?? t.score, [S, C] = f(String(x)), [w, T] = f(!1), E = d(null), D = w && r && !i;
	s(() => {
		(!r || i) && (E.current = null, T(!1));
	}, [r, i]);
	let O = u && e.slots.abilityScoresEditor !== void 0, k = D ? " invisible" : "", A = `${t.label}: ${t.score}`, j = () => {
		p && O && !i ? l() : v({
			title: t.label,
			stat: t.stat,
			signedTotal: !1
		});
	}, M = `Rolar teste de ${t.label} (clique direito para ver a conta)`, N = () => _.rollAbility(t.key), P = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
		className: "ability-abbr color-text-gold",
		children: t.abbr
	}), /* @__PURE__ */ h("span", {
		className: "ability-label-container",
		children: /* @__PURE__ */ h("span", {
			className: "value bonus font-data-xlarge color-text-default",
			"data-tidy-sheet-part": "ability-value",
			children: t.score
		})
	})] }), F = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
		className: "font-title-small color-text-default",
		children: t.score
	}), t.saveProficient && /* @__PURE__ */ h("span", { className: `ability-proficiency-indicator${p && u ? " config-button-visible" : ""}` })] });
	return /* @__PURE__ */ g("div", {
		className: `ability aux-config ${t.key}${t.saveProficient ? " has-proficiency" : ""}`,
		"data-tidy-sheet-part": "ability-container",
		"aria-busy": i,
		children: [
			/* @__PURE__ */ g("div", {
				className: `ability-bonus-container${t.saveProficient ? " proficient" : ""}`,
				"data-tidy-sheet-part": "ability-mod-container",
				children: [
					n ? r ? /* @__PURE__ */ h("label", {
						className: "button-borderless ability-roll-button modifier-swapped",
						htmlFor: b,
						title: A,
						"data-tidy-sheet-part": "ability-score",
						children: P
					}) : /* @__PURE__ */ h("button", {
						type: "button",
						className: "button-borderless ability-roll-button modifier-swapped",
						"data-tidy-sheet-part": "ability-score",
						title: A,
						onClick: j,
						children: P
					}) : /* @__PURE__ */ g("button", {
						type: "button",
						className: "button-borderless ability-roll-button",
						"data-tidy-sheet-part": "ability-roller",
						title: M,
						disabled: !u,
						onClick: N,
						onContextMenu: (e) => {
							e.preventDefault(), v({
								title: t.label,
								stat: t.stat,
								signedTotal: !1
							});
						},
						children: [/* @__PURE__ */ h("span", {
							className: "ability-abbr color-text-gold",
							children: t.abbr
						}), /* @__PURE__ */ g("span", {
							className: "ability-label-container",
							children: [/* @__PURE__ */ h("span", {
								className: "modifier font-label-xlarge color-text-lightest",
								"data-tidy-sheet-part": "ability-mod",
								children: t.mod.sign
							}), /* @__PURE__ */ h("span", {
								className: "value bonus font-data-xlarge color-text-default",
								"data-tidy-sheet-part": "ability-value",
								children: t.mod.value
							})]
						})]
					}),
					r && /* @__PURE__ */ h("input", {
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
							E.current = null, T(!1), n !== null && r && !i && o(t.key, e.currentTarget.value, n);
						},
						onKeyDown: (e) => {
							e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), E.current = null, e.currentTarget.blur()) : e.key === "Enter" && (e.preventDefault(), e.currentTarget.blur());
						}
					}),
					D && /* @__PURE__ */ h("span", {
						className: "editing-score-label font-label-medium color-text-default",
						children: "Editar valor base"
					})
				]
			}),
			/* @__PURE__ */ g("div", {
				className: `ability-score-container${n ? " modifier-swapped" : ""}`,
				children: [n ? /* @__PURE__ */ g("button", {
					type: "button",
					className: `button-borderless ability-score modifier-swapped${k}`,
					"data-tidy-sheet-part": "ability-roller",
					title: M,
					disabled: !u || D,
					onClick: N,
					onContextMenu: (e) => {
						e.preventDefault(), v({
							title: t.label,
							stat: t.stat,
							signedTotal: !1
						});
					},
					children: [
						/* @__PURE__ */ h("span", {
							className: "modifier font-default-large color-text-lightest",
							"data-tidy-sheet-part": "ability-mod",
							children: t.mod.sign
						}),
						/* @__PURE__ */ h("span", {
							className: "font-label-large color-text-default",
							"data-tidy-sheet-part": "ability-value",
							children: t.mod.value
						}),
						t.saveProficient && /* @__PURE__ */ h("span", { className: `ability-proficiency-indicator${p && u ? " config-button-visible" : ""}` })
					]
				}) : r ? /* @__PURE__ */ h("label", {
					className: `ability-score${k}`,
					htmlFor: b,
					title: A,
					"data-tidy-sheet-part": "ability-score",
					children: F
				}) : /* @__PURE__ */ h("button", {
					type: "button",
					className: "ability-score unbutton",
					title: A,
					"data-tidy-sheet-part": "ability-score",
					onClick: j,
					children: F
				}), O && /* @__PURE__ */ h("button", {
					type: "button",
					"aria-label": `Editar atributos (${t.label})`,
					title: "Abrir editor de atributos base",
					className: `button button-borderless button-icon-only button-config aux-config-target${k}${p ? "" : " hidden"}`,
					"data-tidy-sheet-part": "ability-configuration-control",
					disabled: i || D,
					onClick: l,
					children: /* @__PURE__ */ h("i", { className: "fas fa-cog" })
				})]
			}),
			/* @__PURE__ */ h("div", {
				className: "ability-save-container",
				children: /* @__PURE__ */ g("button", {
					type: "button",
					"aria-label": `Rolar salvaguarda de ${t.label}`,
					title: `Rolar salvaguarda de ${t.label} (clique direito para ver a conta)`,
					className: `button-borderless ability-save flexrow saving-throw${k}`,
					"data-tidy-sheet-part": "ability-save-roller",
					disabled: !u || D,
					onClick: () => _.rollSave(t.key),
					onContextMenu: (e) => {
						e.preventDefault(), v({
							title: `Salvaguarda de ${t.label}`,
							stat: t.saveStat,
							signedTotal: !0
						});
					},
					children: [
						/* @__PURE__ */ h("span", {
							className: "modifier font-label-medium color-text-lightest",
							children: t.save.sign
						}),
						/* @__PURE__ */ h("span", {
							className: "value save font-data-medium color-text-default",
							children: t.save.value
						}),
						/* @__PURE__ */ h("span", {
							className: "icon",
							children: /* @__PURE__ */ h("i", { className: "fas fa-shield-heart" })
						})
					]
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/TidyActorPortrait.tsx
var Yi = {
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
function Xi(e) {
	return e !== null && (/^data:video\//i.test(e) || /\.(webm|mp4|m4v|ogv|ogg)(?:[?#]|$)/i.test(e));
}
function Zi({ src: e, name: t, shape: n, isVideo: r = Xi(e), dead: i = !1, showDeathSaves: a = !1, onEdit: o, onRemove: l, onShapeChange: u, placeholderIcon: p = "fas fa-user-shield", children: _ }) {
	let v = d(null), y = d(null), b = c(), [x, S] = f(!1), [C, w] = f(null), [T, E] = f(!1), D = e !== null && e !== C, O = o !== void 0 || D, k = o ? "editImage" : D ? "showArtwork" : void 0, A = o ? "Escolher retrato" : `Ver arte de ${t}`;
	s(() => {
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
	s(() => {
		v.current?.close(), S(!1), w(null);
	}, [e, r]);
	let M = () => {
		o ? o() : D && v.current && !v.current.open && (E(!1), v.current.showModal(), S(!0));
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
	return /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ g("div", {
			className: [
				"actor-image",
				n,
				a && "death-saves-open",
				i && "dead",
				r && n !== "transparent" && "transparent"
			].filter(Boolean).join(" "),
			style: { position: "relative" },
			children: [D && e !== null ? r ? /* @__PURE__ */ h("video", {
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
			}) : /* @__PURE__ */ h("img", {
				src: e,
				alt: t,
				className: P,
				...F,
				onError: () => w(e)
			}) : /* @__PURE__ */ h("div", {
				className: `portrait-placeholder${O ? " pointer" : ""}`,
				...F,
				children: /* @__PURE__ */ h("i", {
					className: p,
					"aria-hidden": "true"
				})
			}), i && /* @__PURE__ */ h("div", { className: "dead-overlay" })]
		}),
		_,
		u && /* @__PURE__ */ g("div", {
			className: "portrait-shape-config",
			children: [/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless button-icon-only button-config",
				title: `Formato do retrato: ${Yi[n].label}`,
				"aria-label": `Formato do retrato: ${Yi[n].label}`,
				children: /* @__PURE__ */ h("i", { className: "fas fa-gear" })
			}), /* @__PURE__ */ g("div", {
				className: "portrait-shape-options",
				role: "group",
				"aria-label": "Formato do retrato",
				children: [gi.getActorPortraitShapes().map((e) => /* @__PURE__ */ h("button", {
					type: "button",
					className: `button button-borderless button-icon-only button-config${e === n ? " active" : ""}`,
					"aria-pressed": e === n,
					"aria-label": Yi[e].label,
					title: Yi[e].label,
					onClick: () => u(e),
					children: /* @__PURE__ */ h("i", { className: `fas ${Yi[e].icon}` })
				}, e)), l && e && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless button-icon-only button-config",
					"aria-label": "Remover retrato",
					title: "Remover retrato",
					onClick: l,
					children: /* @__PURE__ */ h("i", { className: "fas fa-trash" })
				})]
			})]
		}),
		/* @__PURE__ */ g("dialog", {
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
			children: [/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("h2", {
					id: b,
					className: "flex1",
					children: t
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Fechar arte",
					title: "Fechar arte",
					onClick: j,
					children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
				})]
			}), x && e && (T ? /* @__PURE__ */ h("p", {
				role: "alert",
				children: "Não foi possível carregar a arte."
			}) : r ? /* @__PURE__ */ h("video", {
				src: e,
				controls: !0,
				autoPlay: !i,
				loop: !0,
				muted: !0,
				playsInline: !0,
				disablePictureInPicture: !0,
				onError: () => E(!0)
			}) : /* @__PURE__ */ h("img", {
				src: e,
				alt: t,
				onError: () => E(!0)
			}))]
		})
	] });
}
//#endregion
//#region src/projeto-rpg/components/TidyHitDice.tsx
var Qi = "Dados de Vida";
function $i(e) {
	return e === 6 || e === 8 || e === 10 || e === 12;
}
function ea({ ctx: e }) {
	let { character: t, sheet: n, view: r, canEdit: i, adapter: a } = e, o = Ui(n.hitDice, t.hitDiceSpent), s = r.state.rest?.kind === "short" && r.state.rest.characterIds.includes(t.id), c = d(!1), [l, u] = f(!1), [p, _] = f(null), v = async (e) => {
		if (!c.current && i && s && $i(e) && o.some((t) => t.die === e && t.available > 0)) {
			c.current = !0, u(!0), _(null);
			try {
				_(await a.spendHitDie(t.id, e));
			} catch (e) {
				_(e instanceof Error ? e.message : String(e));
			} finally {
				c.current = !1, u(!1);
			}
		}
	};
	return /* @__PURE__ */ g(m, { children: [o.length === 0 ? /* @__PURE__ */ h("p", {
		className: "color-text-lighter",
		children: "Nenhum Dado de Vida."
	}) : /* @__PURE__ */ g("table", {
		className: "breakdown",
		children: [/* @__PURE__ */ h("thead", { children: /* @__PURE__ */ g("tr", { children: [
			/* @__PURE__ */ h("th", { children: "Dado" }),
			/* @__PURE__ */ h("th", { children: "Disponíveis" }),
			/* @__PURE__ */ h("th", { children: "Máximo" }),
			s && i && /* @__PURE__ */ h("th", { children: "Ação" })
		] }) }), /* @__PURE__ */ h("tbody", { children: o.map((e) => /* @__PURE__ */ g("tr", { children: [
			/* @__PURE__ */ g("td", { children: ["d", e.die] }),
			/* @__PURE__ */ h("td", { children: e.available }),
			/* @__PURE__ */ h("td", { children: e.count }),
			s && i && /* @__PURE__ */ h("td", { children: $i(e.die) && /* @__PURE__ */ h("button", {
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
	}), p && /* @__PURE__ */ h("p", {
		role: "alert",
		children: p
	})] });
}
function ta({ ctx: e }) {
	let { hd: t, canEdit: n, unlocked: r, slots: i } = e, a = d(null), o = c(), [s, l] = f(!1), u = () => {
		a.current && !a.current.open && (a.current.showModal(), l(!0));
	}, p = () => {
		a.current?.close(), l(!1);
	};
	return /* @__PURE__ */ g("div", {
		className: "hd-row-container aux-config",
		children: [
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "unbutton hd-row aux-config-target",
				"aria-label": Qi,
				title: Qi,
				"aria-haspopup": "dialog",
				"aria-expanded": s,
				"data-action": "showConfiguration",
				"data-config": "hitDice",
				onClick: u,
				children: /* @__PURE__ */ h("div", {
					className: "meter progress hit-die view-only",
					style: { "--bar-percentage": `${t.pct}%` },
					children: /* @__PURE__ */ g("span", {
						className: "label",
						children: [
							/* @__PURE__ */ h("div", {
								className: "value",
								title: "Dados de Vida disponíveis",
								children: t.current
							}),
							/* @__PURE__ */ h("div", {
								className: "separator color-text-gold",
								children: "/"
							}),
							/* @__PURE__ */ h("div", {
								className: "max",
								title: "Dados de Vida máximos",
								children: t.max
							}),
							/* @__PURE__ */ h("div", {
								className: "hd-label",
								title: Qi,
								children: "DV"
							})
						]
					})
				})
			}),
			r && n && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless button-icon-only button-config",
				"aria-label": Qi,
				title: Qi,
				"aria-haspopup": "dialog",
				"aria-expanded": s,
				"data-action": "showConfiguration",
				"data-config": "hitDice",
				onClick: u,
				children: /* @__PURE__ */ h("i", { className: "fas fa-cog" })
			}),
			/* @__PURE__ */ g("dialog", {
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
				children: [/* @__PURE__ */ g("div", {
					className: "flexrow",
					children: [/* @__PURE__ */ h("h2", {
						id: o,
						className: "flex1",
						children: Qi
					}), /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Fechar Dados de Vida",
						title: "Fechar",
						onClick: p,
						children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
					})]
				}), s && /* @__PURE__ */ h("div", {
					className: "flexcol",
					children: i.hitDiceControl ? /* @__PURE__ */ h(D, {
						id: "hit-dice-config",
						context: e,
						render: () => i.hitDiceControl?.({ ctx: e })
					}) : /* @__PURE__ */ h(ea, { ctx: e })
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/TidyTabs.tsx
function na(e, t) {
	try {
		let n = e.itemCount?.(t) ?? 0;
		return Number.isSafeInteger(n) && n > 0 ? n : 0;
	} catch (t) {
		return console.error("Tidy tab count failed:", e.id, t), 0;
	}
}
function ra({ tabs: e, selectedTabId: t, extraTabs: n, onTabSelected: r, onExtraTab: i, cssClass: a, label: o, tabContext: c, tabCssClass: l, showIcons: u = !0 }) {
	let d = e.some((e) => e.id === t) ? t : e[0]?.id;
	return s(() => {
		d !== void 0 && d !== t && r(d);
	}, [
		d,
		t,
		r
	]), /* @__PURE__ */ h("div", {
		className: `tidy-tabs ${a}`,
		role: "tablist",
		"aria-label": o,
		"aria-multiselectable": i !== void 0 || void 0,
		children: e.map((t, a) => {
			let o = d === t.id || !!n?.has(t.id), s = na(t, c), f = [
				"tab-option",
				"item",
				o && "active",
				a === 0 && "first-tab",
				a === e.length - 1 && "no-border-on-last-tab",
				l,
				u && t.iconClass && "icon-start"
			].filter(Boolean).join(" ");
			return /* @__PURE__ */ g("button", {
				type: "button",
				role: "tab",
				"aria-selected": o,
				tabIndex: o ? 0 : -1,
				className: f,
				"data-tab": t.id,
				"data-tab-id": t.id,
				title: t.title,
				onClick: (e) => {
					e.ctrlKey && i && d !== t.id ? i(t.id) : r(t.id);
				},
				onKeyDown: (t) => {
					let n = t.key === "ArrowRight" || t.key === "ArrowDown" ? 1 : t.key === "ArrowLeft" || t.key === "ArrowUp" ? -1 : 0;
					if (!n) return;
					t.preventDefault();
					let i = (a + n + e.length) % e.length, o = e[i];
					o && (r(o.id), t.currentTarget.parentElement?.querySelectorAll("[role=\"tab\"]")[i]?.focus());
				},
				children: [
					u && t.iconClass && /* @__PURE__ */ h("i", {
						className: `tab-icon ${t.iconClass}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ h("span", {
						className: "tab-title",
						children: t.title
					}),
					s > 0 && /* @__PURE__ */ h("span", {
						className: "tab-title-count font-label-medium theme-dark",
						children: s
					})
				]
			}, t.id);
		})
	});
}
//#endregion
//#region src/projeto-rpg/TidyHeader.tsx
var ia = [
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
function aa({ ctx: e, activeTab: t, onSelectTab: r, extraTabs: i, onExtraTab: a, customTabs: o = [], sidebarExpanded: c, onToggleSidebar: l, onOpenScoreEditor: u }) {
	let { character: p, sheet: _, canEdit: v, unlocked: y, actions: b, setDetail: x } = e, [S] = Se("swapAbilityScoreAndBonus"), C = d(null), w = qi(C, e.abilities.length), T = [...ia.map((e) => ({
		id: e.id,
		title: e.label,
		iconClass: e.icon
	})), ...o], E = p.baseScores, D = JSON.stringify(E), O = v && y && (E?.method === "point_buy" || E?.method === "manual" && e.isGm), k = d(!1), [A, j] = f(null);
	s(() => {
		A?.accepted && A.before !== D && (k.current = !1, j(null));
	}, [A, D]);
	let M = async (t, n, r) => {
		if (!O || !E || k.current) return;
		let i = E.method;
		if (i !== "manual" && i !== "point_buy" || i === "manual" && !e.isGm) return;
		if (r !== D) {
			e.setErrorBanner("Os atributos mudaram durante a edição. Tente novamente.");
			return;
		}
		let a = /^\d+$/.test(n.trim()) ? Number(n.trim()) : NaN, o = i === "point_buy" ? 8 : 1, s = i === "point_buy" ? 15 : 30;
		if (!Number.isSafeInteger(a) || a < o || a > s) {
			e.setErrorBanner(`Informe um valor inteiro entre ${o} e ${s}.`);
			return;
		}
		if (a === E.scores[t]) return;
		k.current = !0, j({
			before: D,
			accepted: !1
		});
		let c;
		try {
			c = await e.adapter.updateBaseScores(p.id, {
				method: i,
				scores: {
					...E.scores,
					[t]: a
				}
			});
		} catch (e) {
			c = e instanceof Error ? e.message : String(e);
		}
		e.setErrorBanner(c), c === null ? j({
			before: D,
			accepted: !0
		}) : (k.current = !1, j(null));
	}, [N, P] = f(p.name), [F, ee] = f(p.name);
	F !== p.name && (ee(p.name), P(p.name));
	let [te, ne] = f(!1), [re, ie] = f(String(e.hp.value)), ae = d(null), [oe, se] = f(!1), [ce, le] = f(String(e.hp.temp)), [ue, de] = f(String(e.hp.max)), fe = d(null), pe = d(null), [I, me] = f("temp"), [he, ge] = f(!1), _e = () => {
		ie(String(e.hp.value)), ne(!0);
	}, ve = (t = "temp") => {
		me(t === "max" && e.isGm ? "max" : "temp"), le(String(e.hp.temp)), de(String(e.hp.max)), se(!0);
	};
	s(() => {
		te && (ae.current?.focus(), ae.current?.select());
	}, [te]), s(() => {
		if (oe) {
			let e = I === "max" ? pe.current : fe.current;
			e?.focus(), e?.select();
		}
	}, [oe, I]);
	let ye = () => {
		ne(!1), re.trim() !== String(e.hp.value) && b.applyHpValue(re);
	}, be = () => {
		ce.trim() !== String(e.hp.temp) && b.applyTempHp(ce), se(!1);
	}, L = p.deathSaves.dead || e.hp.value === 0 && e.hp.max > 0 && p.deathSaves.failures >= 3 && p.deathSaves.successes < 3, xe = p.inspiration !== null, Ce = p.heroicInspiration === !0;
	return /* @__PURE__ */ g("header", {
		ref: C,
		className: "sheet-header flexcol",
		children: [/* @__PURE__ */ g("div", {
			className: "sheet-header-content flexrow",
			children: [/* @__PURE__ */ g("div", {
				className: "actor-details-container flexcol",
				children: [/* @__PURE__ */ g("div", {
					className: "actor-context-row flexrow",
					children: [/* @__PURE__ */ g("div", {
						className: "flexcol flex1",
						children: [/* @__PURE__ */ g("div", {
							className: "actor-details-name-row",
							"data-tidy-sheet-part": "name-header-row",
							children: [y && v ? /* @__PURE__ */ h("input", {
								type: "text",
								className: "actor-name flex1 h1",
								"data-tidy-sheet-part": "actor-name",
								"aria-label": "Nome do personagem",
								maxLength: 100,
								value: N,
								onChange: (e) => {
									P(e.target.value);
								},
								onBlur: () => {
									b.rename(N);
								},
								onKeyDown: (e) => {
									e.key === "Enter" ? e.currentTarget.blur() : e.key === "Escape" && (P(p.name), e.currentTarget.blur());
								}
							}) : /* @__PURE__ */ h("h1", {
								className: "actor-name flex1",
								"data-tidy-sheet-part": "actor-name",
								title: p.name,
								children: /* @__PURE__ */ h("a", {
									className: "cursor highlight-on-hover",
									role: "button",
									tabIndex: 0,
									"aria-label": "Copiar nome do personagem",
									onClick: () => {
										(async () => {
											try {
												await navigator.clipboard.writeText(p.name);
											} catch {
												e.setErrorBanner("Não foi possível copiar o nome.");
											}
										})();
									},
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.click());
									},
									children: p.name
								})
							}), v && /* @__PURE__ */ g("div", {
								className: "sheet-header-actions flexrow",
								"data-tidy-sheet-part": "sheet-header-actions-container",
								children: [/* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso curto" : "Descanso curto (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso curto",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										b.startRest("short");
									},
									children: /* @__PURE__ */ h("i", { className: "fas fa-utensils" })
								}), /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso longo" : "Descanso longo (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso longo",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										b.startRest("long");
									},
									children: /* @__PURE__ */ h("i", { className: "fas fa-campground" })
								})]
							})]
						}), /* @__PURE__ */ h("div", {
							className: "actor-details-subtitle-row",
							"data-tidy-sheet-part": "actor-details-row",
							children: /* @__PURE__ */ g("div", {
								className: "actor-subtitle flexrow",
								"data-tidy-sheet-part": "subtitle-row",
								children: [
									e.speeds.map((e) => /* @__PURE__ */ g(n, { children: [/* @__PURE__ */ h("span", {
										className: "speed main-speed",
										children: /* @__PURE__ */ g("button", {
											type: "button",
											className: "unbutton",
											title: "Ver origem do deslocamento",
											onClick: () => {
												e.stat && x({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [
												/* @__PURE__ */ h("span", {
													className: "color-text-gold font-label-medium",
													children: e.label
												}),
												" ",
												/* @__PURE__ */ h("span", {
													className: "color-text-default font-data-medium",
													children: e.value
												}),
												" ",
												/* @__PURE__ */ h("span", {
													className: "color-text-lighter font-label-medium",
													children: e.units
												})
											]
										})
									}), /* @__PURE__ */ h("div", { className: "divider-dot" })] }, e.key)),
									e.senses.map((e) => /* @__PURE__ */ g(n, { children: [/* @__PURE__ */ g("span", {
										className: "sense main-sense hide-under-600",
										children: [
											/* @__PURE__ */ h("span", {
												className: "color-text-gold font-label-medium",
												children: e.label
											}),
											" ",
											/* @__PURE__ */ h("span", {
												className: "color-text-default font-data-medium",
												children: e.value
											}),
											" ",
											/* @__PURE__ */ h("span", {
												className: "color-text-lighter font-label-medium",
												children: e.units
											})
										]
									}), /* @__PURE__ */ h("div", { className: "divider-dot hide-under-600" })] }, e.key)),
									e.sizeLabel && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
										className: "size",
										children: /* @__PURE__ */ h("span", {
											className: "font-label-medium color-text-gold",
											children: e.sizeLabel
										})
									}), /* @__PURE__ */ h("div", { className: "divider-dot" })] }),
									e.speciesName && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
										className: "species hide-under-600",
										children: /* @__PURE__ */ h("span", {
											className: "font-label-medium color-text-gold",
											children: e.speciesName
										})
									}), /* @__PURE__ */ h("div", { className: "divider-dot hide-under-600" })] }),
									e.bioStub.alignment && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
										className: "alignment hide-under-700",
										children: /* @__PURE__ */ h("span", {
											className: "font-label-medium color-text-gold",
											children: e.bioStub.alignment
										})
									}), /* @__PURE__ */ h("div", { className: "divider-dot hide-under-700" })] }),
									e.classes.map((t, r) => /* @__PURE__ */ g(n, { children: [/* @__PURE__ */ g("span", {
										className: "class",
										children: [
											/* @__PURE__ */ h("span", {
												className: "color-text-gold font-label-medium",
												children: t.name
											}),
											" ",
											/* @__PURE__ */ h("span", {
												className: "color-text-default font-data-medium",
												children: t.levels
											}),
											t.spellcasting && /* @__PURE__ */ g(m, { children: [
												/* @__PURE__ */ g("span", {
													className: "color-text-lighter font-label-medium dc",
													children: [t.spellcasting.ability, " CD"]
												}),
												" ",
												/* @__PURE__ */ h("span", {
													className: "color-text-default font-data-medium",
													children: t.spellcasting.dc
												})
											] })
										]
									}), r < e.classes.length - 1 && /* @__PURE__ */ h("div", { className: "divider-dot" })] }, t.classId))
								]
							})
						})]
					}), /* @__PURE__ */ g("div", {
						className: "level-container flex0 flexrow",
						children: [/* @__PURE__ */ h("div", {
							className: `inspiration-badge theme-dark ${xe ? "stacked" : "single"}`,
							"data-tidy-sheet-part": "inspiration-tracker-container",
							children: /* @__PURE__ */ h("button", {
								type: "button",
								className: `inspiration button button-borderless button-icon-only ${xe ? "stacked" : "single"}${Ce || xe ? " inspired" : ""}`,
								"aria-label": "Inspiração Heroica",
								"aria-pressed": Ce,
								disabled: !v && !xe,
								title: Ce ? "Inspiração Heroica ativa — clique para gastar/desativar" : p.inspiration ? `${p.inspiration.name} (${p.inspiration.dice}) — clique para ativar Inspiração Heroica` : "Inspiração Heroica — clique para ativar",
								onClick: () => {
									v ? b.setHeroicInspiration(!Ce) : p.inspiration && x({
										title: p.inspiration.name,
										text: `Dado guardado: ${p.inspiration.dice} (concedido por ${p.inspiration.giverName}).`
									});
								},
								children: xe && /* @__PURE__ */ h("span", {
									className: "inspiration-level theme-dark",
									children: /* @__PURE__ */ h("span", {
										className: "level font-data-small color-text-inverse",
										children: p.inspiration?.dice
									})
								})
							})
						}), /* @__PURE__ */ g("div", {
							className: "level-block",
							children: [/* @__PURE__ */ h("span", {
								className: "level bonus font-data-xlarge color-text-default",
								title: "Nível do personagem",
								children: _.level
							}), /* @__PURE__ */ g("div", {
								className: "proficiency-bonus flexrow",
								title: "Bônus de Proficiência",
								children: [
									/* @__PURE__ */ h("span", {
										className: "label font-label-medium color-text-gold",
										children: "BP"
									}),
									/* @__PURE__ */ h("span", {
										className: "modifier font-label-medium color-text-lightest",
										children: e.proficiencyBonus.sign
									}),
									/* @__PURE__ */ h("span", {
										className: "value font-data-medium color-text-default",
										children: e.proficiencyBonus.value
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ h("div", {
					className: `abilities-container${w ? ` ${w}` : ""}${e.abilities.length > 6 ? " abilities-overflow" : ""}`,
					children: /* @__PURE__ */ g("div", {
						className: "abilities-container-inner",
						children: [
							/* @__PURE__ */ g("div", {
								className: "ac-container flexcol aux-config",
								children: [/* @__PURE__ */ g("div", {
									className: "shield pointer",
									role: "button",
									tabIndex: 0,
									title: "Classe de Armadura — clique para ver a conta",
									onClick: () => {
										x({
											title: "Classe de Armadura",
											stat: _.ac,
											signedTotal: !1
										});
									},
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), x({
											title: "Classe de Armadura",
											stat: _.ac,
											signedTotal: !1
										}));
									},
									children: [/* @__PURE__ */ h("span", {
										className: "ac-value color-text-default",
										children: _.ac.total
									}), /* @__PURE__ */ h("span", {
										className: "ac-label font-label-medium color-text-gold",
										children: "CA"
									})]
								}), /* @__PURE__ */ g("div", {
									className: "ability-labels flexcol",
									children: [
										/* @__PURE__ */ h("span", {
											className: "label font-label-medium color-text-gold",
											children: S ? "Mod." : "Valor"
										}),
										/* @__PURE__ */ h("span", { className: "divider" }),
										/* @__PURE__ */ h("span", {
											className: "label font-label-medium color-text-gold",
											children: "Salv."
										})
									]
								})]
							}),
							e.abilities.map((t) => /* @__PURE__ */ h(Ji, {
								ctx: e,
								ability: t,
								swap: S,
								inlineEditable: O,
								pending: A !== null,
								sourceSnapshot: D,
								onScoreChanged: M,
								onOpenScoreEditor: u
							}, t.key)),
							/* @__PURE__ */ g("div", {
								className: "ability initiative flexcol aux-config",
								children: [/* @__PURE__ */ h("div", {
									className: `initiative-score-container${Number(e.initiative.value) >= 10 ? " double-digit" : ""}`,
									title: "Iniciativa — clique para rolar, clique direito para ver a conta",
									children: /* @__PURE__ */ g("button", {
										type: "button",
										className: "ability-roll-button button-borderless",
										disabled: !v,
										onClick: () => {
											b.rollInitiative();
										},
										onContextMenu: (e) => {
											e.preventDefault(), x({
												title: "Iniciativa",
												stat: _.initiative,
												signedTotal: !0
											});
										},
										children: [/* @__PURE__ */ h("span", {
											className: "ability-abbr color-text-gold",
											children: "INI"
										}), /* @__PURE__ */ g("span", {
											className: "ability-label-container initiative-bonus",
											children: [/* @__PURE__ */ h("span", {
												className: "modifier color-text-lightest",
												children: e.initiative.sign
											}), /* @__PURE__ */ h("span", {
												className: "bonus color-text-default",
												children: e.initiative.value
											})]
										})]
									})
								}), /* @__PURE__ */ g("div", {
									className: "concentration flexcol aux-config",
									children: [/* @__PURE__ */ g("div", {
										className: "flexrow concentration-bonus",
										children: [
											e.isConcentrating ? /* @__PURE__ */ h("i", {
												className: "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse color-text-gold-emphasis",
												title: `Concentrando em ${p.concentration?.name ?? "magia"}`
											}) : /* @__PURE__ */ h("i", { className: "fas fa-head-side-brain color-text-gold" }),
											/* @__PURE__ */ h("span", {
												className: "modifier font-label-medium color-text-lightest",
												children: e.concentrationSave.sign
											}),
											/* @__PURE__ */ h("span", {
												className: "value font-data-medium color-text-default",
												children: e.concentrationSave.value
											})
										]
									}), /* @__PURE__ */ h("button", {
										type: "button",
										className: "unbutton concentration-roll-button",
										disabled: !v,
										title: "Rolar salvaguarda de Concentração (CON)",
										onClick: () => {
											b.rollConcentration();
										},
										children: /* @__PURE__ */ h("span", {
											className: "label font-label-medium color-text-gold",
											children: "Concentração"
										})
									})]
								})]
							})
						]
					})
				})]
			}), /* @__PURE__ */ g("div", {
				className: "actor-vitals-container",
				"data-tidy-sheet-part": "actor-vitals-container",
				children: [/* @__PURE__ */ h(Zi, {
					src: e.portraitSrc,
					name: p.name,
					shape: e.portraitShape,
					dead: L,
					showDeathSaves: e.showDeathSaves,
					onEdit: v && y ? () => {
						b.choosePortrait();
					} : void 0,
					onRemove: v && y && p.portrait ? () => {
						b.removePortrait();
					} : void 0,
					onShapeChange: v && y ? e.setPortraitShape : void 0,
					children: e.showDeathSaves && /* @__PURE__ */ g("div", {
						className: "death-saves-overlay",
						children: [
							/* @__PURE__ */ h("div", {
								className: "failures flexcol",
								"data-tidy-sheet-part": "death-save-failures",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = p.deathSaves.failures >= t + 1;
									return /* @__PURE__ */ h("button", {
										type: "button",
										"aria-label": "Falha na salvaguarda contra a morte",
										title: "Falha na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										"aria-pressed": n,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? Math.max(0, p.deathSaves.failures - 1) : Math.min(3, p.deathSaves.failures + 1);
											b.setDeathSaves(p.deathSaves.successes, e);
										},
										children: /* @__PURE__ */ h("i", { className: "fas fa-skull" })
									}, `fail-${t}`);
								})
							}),
							/* @__PURE__ */ h("button", {
								type: "button",
								"aria-label": "Rolar salvaguarda contra a morte",
								title: "Rolar salvaguarda contra a morte (clique direito para zerar, se mestre)",
								className: "death-save-roll-button button button-borderless button-icon-only",
								"data-tidy-sheet-part": "death-save-roller",
								disabled: !v,
								onClick: () => {
									b.rollDeathSave();
								},
								onContextMenu: (t) => {
									t.preventDefault(), e.isGm && b.resetDeathSaves();
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-dice-d20" })
							}),
							/* @__PURE__ */ h("div", {
								className: "successes flexcol",
								"data-tidy-sheet-part": "death-save-successes",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = p.deathSaves.successes >= t + 1;
									return /* @__PURE__ */ h("button", {
										type: "button",
										"aria-label": "Sucesso na salvaguarda contra a morte",
										title: "Sucesso na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										"aria-pressed": n,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? Math.max(0, p.deathSaves.successes - 1) : Math.min(3, p.deathSaves.successes + 1);
											b.setDeathSaves(e, p.deathSaves.failures);
										},
										children: /* @__PURE__ */ h("i", { className: "fas fa-heart" })
									}, `succ-${t}`);
								})
							})
						]
					})
				}), /* @__PURE__ */ g("div", {
					className: "actor-vitals theme-dark",
					children: [/* @__PURE__ */ g("div", {
						className: "hp-row flexrow aux-config",
						children: [
							/* @__PURE__ */ h("div", {
								className: `meter progress hit-points${e.hp.pct === 0 ? " empty" : ""}`,
								style: { "--bar-percentage": `${e.hp.pct}%` },
								children: te ? /* @__PURE__ */ h("input", {
									ref: ae,
									type: "text",
									className: "hp-input",
									"aria-label": "Alterar pontos de vida (aceita +N, -N ou valor)",
									value: re,
									onChange: (e) => {
										ie(e.target.value);
									},
									onBlur: ye,
									onKeyDown: (t) => {
										t.key === "Enter" ? (t.preventDefault(), ye()) : t.key === "Escape" && (t.preventDefault(), ie(String(e.hp.value)), ne(!1));
									}
								}) : /* @__PURE__ */ g("button", {
									type: "button",
									className: "label pointer",
									disabled: !v,
									title: "Clique para alterar PV (ex.: -5, +10 ou valor exato). Clique direito para PV temporários.",
									onClick: _e,
									onContextMenu: (e) => {
										e.preventDefault(), v && ve("max");
									},
									children: [
										/* @__PURE__ */ h("div", {
											className: "value",
											"aria-label": "PV atuais",
											children: e.hp.value
										}),
										/* @__PURE__ */ h("div", {
											className: "separator",
											children: "/"
										}),
										/* @__PURE__ */ h("div", {
											className: "max",
											"aria-label": "PV máximos",
											children: e.hp.max
										})
									]
								})
							}),
							!y && (e.hp.temp > 0 ? /* @__PURE__ */ g("button", {
								type: "button",
								className: "temp-hp label pointer",
								title: "PV temporários — clique para editar",
								disabled: !v,
								onClick: () => ve(),
								onContextMenu: (e) => {
									e.preventDefault(), v && ve("max");
								},
								children: [/* @__PURE__ */ h("span", {
									className: "modifier font-label-large color-text-lighter",
									children: "+"
								}), /* @__PURE__ */ h("span", {
									className: "value font-data-large color-text-default",
									children: e.hp.temp
								})]
							}) : v ? /* @__PURE__ */ h("button", {
								type: "button",
								"aria-label": "PV temporários",
								title: "Definir PV temporários",
								className: "button button-borderless button-icon-only temp-hp",
								onClick: () => ve(),
								onContextMenu: (e) => {
									e.preventDefault(), ve("max");
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-hand-holding-heart" })
							}) : null),
							y && v && /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-borderless button-icon-only button-config aux-config-target editMode",
								"aria-label": "Configurar pontos de vida",
								title: "Configurar pontos de vida",
								onClick: () => ve("max"),
								children: /* @__PURE__ */ h("i", { className: "fas fa-cog" })
							}),
							oe && v && /* @__PURE__ */ g("div", {
								className: "hp-overlay-bar flexrow",
								role: "group",
								"aria-label": "Configurar pontos de vida",
								children: [
									e.isGm && v && /* @__PURE__ */ g(m, { children: [
										/* @__PURE__ */ h("span", {
											className: "font-label-medium color-text-gold",
											children: "Max"
										}),
										/* @__PURE__ */ h("input", {
											type: "text",
											ref: pe,
											inputMode: "numeric",
											className: "hp-temp-input",
											"aria-label": "PV máximos",
											title: "Cria um ajuste removível na aba Efeitos; não altera a ficha base.",
											value: ue,
											onChange: (e) => {
												de(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), b.applyMaxHp(ue).then((e) => {
													e || se(!1);
												})) : e.key === "Escape" && (e.preventDefault(), se(!1));
											}
										}),
										/* @__PURE__ */ h("button", {
											type: "button",
											className: "button-borderless button-icon-only",
											"aria-label": "Aplicar ajuste de PV máximos",
											title: "Aplicar ajuste de PV máximos",
											onClick: () => {
												b.applyMaxHp(ue).then((e) => {
													e || se(!1);
												});
											},
											children: /* @__PURE__ */ h("i", { className: "fas fa-check" })
										})
									] }),
									/* @__PURE__ */ h("span", {
										className: "font-label-medium color-text-gold",
										children: "Temp"
									}),
									/* @__PURE__ */ h("input", {
										ref: fe,
										type: "text",
										className: "hp-temp-input",
										"aria-label": "PV temporários",
										value: ce,
										onChange: (e) => {
											le(e.target.value);
										},
										onKeyDown: (e) => {
											e.key === "Enter" ? (e.preventDefault(), be()) : e.key === "Escape" && se(!1);
										}
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										"aria-label": "Aplicar PV temporários",
										title: "Aplicar",
										className: "button-borderless button-icon-only",
										onClick: be,
										children: /* @__PURE__ */ h("i", { className: "fas fa-check" })
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										"aria-label": "Fechar",
										className: "button-borderless button-icon-only",
										onClick: () => {
											se(!1);
										},
										children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
									})
								]
							})
						]
					}), /* @__PURE__ */ h("div", {
						className: "actor-vitals-row",
						children: he && v && e.api.config.showExhaustionBar ? /* @__PURE__ */ g("div", {
							className: "exhaustion-bar flexrow",
							children: [Array.from({ length: 7 }, (t, n) => /* @__PURE__ */ h("button", {
								type: "button",
								"aria-label": `Exaustão nível ${n}`,
								"aria-pressed": n === e.exhaustion,
								title: `Exaustão nível ${n}`,
								className: `button button-borderless button-icon-only button-config${n === e.exhaustion ? " active" : ""}`,
								onClick: () => {
									b.setExhaustion(n), ge(!1);
								},
								children: n
							}, n)), /* @__PURE__ */ h("button", {
								type: "button",
								"aria-label": "Fechar barra de exaustão",
								className: "button button-borderless button-icon-only button-config",
								onClick: () => {
									ge(!1);
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
							})]
						}) : /* @__PURE__ */ g(m, { children: [
							/* @__PURE__ */ h(ta, { ctx: e }),
							e.api.config.showExhaustionBar && (v || e.exhaustion > 0) && /* @__PURE__ */ h("div", {
								className: `exhaustion${e.exhaustion > 0 ? " exhausted" : ""}`,
								children: /* @__PURE__ */ g("button", {
									type: "button",
									className: "button button-borderless button-icon-only",
									"aria-label": "Exaustão",
									title: `Exaustão: nível ${e.exhaustion}`,
									disabled: !v,
									onClick: () => {
										ge(!0);
									},
									children: [/* @__PURE__ */ h("i", { className: "fas fa-heart-pulse" }), /* @__PURE__ */ h("span", {
										className: "value",
										children: e.exhaustion
									})]
								})
							}),
							e.api.config.showDeathSavesToggle && (v || y) && /* @__PURE__ */ h("div", {
								className: `death-saves aux-config${e.showDeathSaves ? " dying" : ""}`,
								children: /* @__PURE__ */ h("button", {
									type: "button",
									className: y ? "button button-borderless button-icon-only button-config aux-config-target" : `button button-borderless button-icon-only button-death-saves${p.deathSaves.failures >= 3 ? " dead" : ""}`,
									disabled: !v,
									"aria-pressed": e.showDeathSaves,
									"aria-label": e.showDeathSaves ? "Ocultar salvaguardas contra a morte" : "Mostrar salvaguardas contra a morte",
									title: "Alternar salvaguardas contra a morte no retrato (clique direito para zerar, se mestre)",
									onClick: () => {
										e.setShowDeathSaves(!e.showDeathSaves);
									},
									onContextMenu: (t) => {
										t.preventDefault(), v && e.isGm && b.resetDeathSaves();
									},
									children: /* @__PURE__ */ h("i", { className: y ? "fas fa-cog" : "fas fa-skull" })
								})
							})
						] })
					})]
				})]
			})]
		}), /* @__PURE__ */ g("div", {
			className: "tabs-row",
			children: [/* @__PURE__ */ h(Si, {
				expanded: c,
				onToggle: l
			}), /* @__PURE__ */ h(ra, {
				tabs: T,
				selectedTabId: t,
				extraTabs: i,
				onTabSelected: r,
				onExtraTab: a,
				cssClass: "actor-tabs",
				label: "Seções da ficha",
				tabContext: e
			})]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/context-menu/FloatingContextMenu.tsx
function oa(e, t, n, r, i, a) {
	return {
		left: Math.max(8, Math.min(e, i - n - 8)),
		top: Math.max(8, Math.min(t, a - r - 8))
	};
}
var sa = r(null), ca;
function la({ children: e }) {
	let { useContextMenu: t } = xe(), n = d(null), [r, i] = f(null), [o, c] = f({
		left: 0,
		top: 0
	}), u = d(null), p = a(() => {
		ca === p && (ca = void 0), i(null);
	}, []), m = a((e, r, a = "theme-dark") => {
		if (!t) return;
		let o = r.filter((e) => e.visible !== !1);
		o.length !== 0 && (ca && ca !== p && ca(), ca = p, n.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, e.preventDefault(), e.stopPropagation(), c({
			left: e.clientX,
			top: e.clientY
		}), i({
			x: e.clientX,
			y: e.clientY,
			items: o,
			theme: a
		}));
	}, [t, p]);
	l(() => {
		if (!r || !u.current) return;
		let e = u.current, t = () => {
			let t = e.getBoundingClientRect(), n = oa(r.x, r.y, t.width, t.height, window.innerWidth, window.innerHeight);
			c((e) => e.left === n.left && e.top === n.top ? e : n);
		};
		t(), window.addEventListener("resize", t);
		let n = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t);
		return n?.observe(e), () => {
			n?.disconnect(), window.removeEventListener("resize", t);
		};
	}, [r]), s(() => (t || p(), () => {
		ca === p && (ca = void 0);
	}), [t, p]), s(() => {
		if (!r) return;
		let e = (e) => {
			u.current && !u.current.contains(e.target) && p();
		}, t = (e) => {
			if (ca === p) {
				if (e.key === "Escape") e.preventDefault(), e.stopImmediatePropagation(), p(), n.current?.focus();
				else if (e.key === "Tab") p(), n.current?.focus();
				else if ([
					"ArrowDown",
					"ArrowUp",
					"Home",
					"End"
				].includes(e.key)) {
					let t = Array.from(u.current?.querySelectorAll("button[role=\"menuitem\"]:not(:disabled)") ?? []);
					if (!t.length) return;
					e.preventDefault(), e.stopImmediatePropagation();
					let n = t.findIndex((e) => e === document.activeElement);
					t[e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : n === -1 ? e.key === "ArrowDown" ? 0 : t.length - 1 : (n + (e.key === "ArrowDown" ? 1 : -1) + t.length) % t.length]?.focus();
				}
			}
		};
		window.addEventListener("pointerdown", e, !0), u.current?.querySelector("button[role=\"menuitem\"]:not(:disabled)")?.focus(), window.addEventListener("keydown", t, !0);
		let i = (e) => {
			e.target instanceof Node && u.current?.contains(e.target) || p();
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
	return /* @__PURE__ */ g(sa.Provider, {
		value: {
			openMenu: m,
			closeMenu: p
		},
		children: [e, r && typeof document < "u" && _(/* @__PURE__ */ h("div", {
			ref: u,
			className: `tidy5e-sheet floating-context-menu themed ${r.theme}`,
			role: "menu",
			style: {
				position: "fixed",
				left: `${o.left}px`,
				top: `${o.top}px`,
				zIndex: 9999,
				maxWidth: "calc(100vw - 16px)",
				maxHeight: "calc(100vh - 16px)"
			},
			children: /* @__PURE__ */ h("menu", {
				className: "unlist context-items",
				role: "presentation",
				children: v.map((e, t) => /* @__PURE__ */ h("li", {
					className: "context-group",
					role: "none",
					children: /* @__PURE__ */ h("ol", {
						className: "unlist",
						role: "presentation",
						children: e.items.map((e) => /* @__PURE__ */ h("li", {
							role: "none",
							children: /* @__PURE__ */ g("button", {
								type: "button",
								role: "menuitem",
								disabled: e.disabled,
								className: `context-item${e.danger ? " danger" : ""}`,
								tabIndex: -1,
								onClick: () => {
									p(), n.current?.focus(), e.disabled || e.onSelect();
								},
								children: [e.icon && /* @__PURE__ */ h("i", {
									className: e.icon,
									"aria-hidden": "true"
								}), /* @__PURE__ */ h("span", {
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
function ua() {
	return o(sa) || {
		openMenu: () => {},
		closeMenu: () => {}
	};
}
function da({ children: e }) {
	return o(sa) ? /* @__PURE__ */ h(m, { children: e }) : /* @__PURE__ */ h(la, { children: e });
}
//#endregion
//#region src/projeto-rpg/components/TidyPersistentTab.tsx
var fa = r(!0);
function pa() {
	return o(fa);
}
function Y(e, t, n = "tidy-tab " + e) {
	return {
		className: n + (t ? " active" : ""),
		"data-tab": e,
		"data-tab-contents-for": e,
		"data-tidy-sheet-part": "tab-content",
		role: "tabpanel",
		hidden: !t,
		inert: !t
	};
}
function ma(e, t) {
	return Y(e, pa(), t);
}
function X({ active: e, available: t = !0, children: n }) {
	return t ? /* @__PURE__ */ h(ha, {
		active: e,
		children: n
	}) : null;
}
function ha({ active: t, children: n }) {
	let [r, i] = f(t), { closeMenu: a } = ua();
	return s(() => {
		if (t) return i(!0), a;
	}, [t, a]), !r && !t ? null : /* @__PURE__ */ h(fa.Provider, {
		value: t,
		children: /* @__PURE__ */ h(e, {
			mode: t ? "visible" : "hidden",
			children: n
		})
	});
}
//#endregion
//#region src/projeto-rpg/assets/condition-icons.ts
var ga = {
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
}, _a = {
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
}, va = {
	...ga,
	..._a
};
function ya({ name: e, className: t = "" }) {
	if (!Object.hasOwn(va, e)) return null;
	let n = va[e];
	return /* @__PURE__ */ h("svg", {
		"aria-hidden": "true",
		focusable: "false",
		viewBox: "0 0 512 512",
		className: `tidy-game-icon ${t}`,
		fill: "currentColor",
		children: n.paths.map((e, t) => /* @__PURE__ */ h("path", { d: e }, t))
	});
}
//#endregion
//#region src/projeto-rpg/components/LevelUpDropdown.tsx
function ba(e, t) {
	let { sheet: n, character: r } = e, i = n.levelUp?.find((e) => e.classId === t.classId && !e.multiclass), a = r.steps?.at(-1), o = n.level > 1 && a?.kind === "class_level" && a.classId === t.classId, s = n.level >= 20 ? "Nível máximo." : n.complete === !0 ? i ? i.problems.join(" ") : "Elegibilidade não disponibilizada pelo Host." : "Resolva as escolhas pendentes ou confira a elegibilidade no Host.";
	return [
		{
			delta: -1,
			level: t.level - 1,
			disabled: !o,
			reason: o ? "" : "Somente o último nível do personagem pode ser desfeito."
		},
		{
			delta: 0,
			level: t.level,
			disabled: !1,
			reason: ""
		},
		{
			delta: 1,
			level: t.level + 1,
			disabled: !!s,
			reason: s
		}
	];
}
function xa({ ctx: e, entry: t, className: n = "level-selector flex0" }) {
	let r = ba(e, t), i = e.sheetView.progressionSources?.some((e) => e.kind === "class" && e.id === t.classId), a = e.canEdit && !!e.slots.buildPanel && !!e.openProgression && !!i, o = e.sheetView.names[t.classId] ?? t.classId, s = (n) => {
		a && r.find((e) => e.delta === n)?.disabled === !1 && e.openProgression?.({
			kind: "class",
			id: t.classId,
			levelDelta: n
		});
	}, c = r.find((e) => e.delta === 1);
	return !e.canEdit || !e.slots.buildPanel ? null : e.unlocked ? /* @__PURE__ */ g("div", {
		className: "list-controls flexrow",
		children: [/* @__PURE__ */ h("select", {
			className: n,
			"aria-label": `Nível de ${o}`,
			value: "0",
			disabled: !a || r.every((e) => e.delta === 0 || e.disabled),
			onChange: (e) => {
				let t = e.currentTarget.value;
				(t === "-1" || t === "1") && s(t === "-1" ? -1 : 1);
			},
			children: r.filter((e) => e.level >= 0).map((e) => /* @__PURE__ */ g("option", {
				value: e.delta,
				disabled: e.disabled,
				title: e.reason || void 0,
				children: [
					"Nível ",
					e.level,
					e.delta === 0 ? "" : e.delta > 0 ? " (+1)" : " (-1)"
				]
			}, e.delta))
		}), /* @__PURE__ */ g("button", {
			type: "button",
			className: "button button-primary button-level-up flexshrink",
			"aria-label": `Subir nível de ${o}`,
			title: c?.reason || "Abrir confirmação de nível",
			disabled: !a || c?.disabled !== !1,
			onClick: () => s(1),
			children: [/* @__PURE__ */ h("i", {
				className: "fa-solid fa-square-up",
				"aria-hidden": "true"
			}), " Subir de nível"]
		})]
	}) : e.sheet.level < 20 ? /* @__PURE__ */ h("div", {
		className: "list-controls flexshrink",
		children: /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			"aria-label": `Subir nível de ${o}`,
			title: c?.reason || "Abrir confirmação de nível",
			disabled: !a || c?.disabled !== !1,
			onClick: () => s(1),
			children: /* @__PURE__ */ h("i", {
				className: "fa-solid fa-square-up",
				"aria-hidden": "true"
			})
		})
	}) : null;
}
//#endregion
//#region src/projeto-rpg/components/CharacterIdentityRows.tsx
function Sa({ ctx: e }) {
	let { sheet: t, sheetView: r, character: i } = e, a = e.canEdit && !!e.selectTab && !!e.slots.buildPanel, o = a && e.unlocked, s = (e, t) => r.progressionSources?.find((n) => n.kind === e && n.id === t), c = (e, t) => s(e, t)?.name ?? Ii(t, r.names), l = (t, n) => {
		let i = s(t, n);
		if (a && i && e.openProgression) {
			e.openProgression({
				kind: t,
				id: n
			});
			return;
		}
		let o = i?.description ?? r.details?.[n], l = i?.advancements.map((e) => [`Nível ${e.level} · ${e.title}`, e.summary].filter(Boolean).join(": ")).join("\n");
		e.setDetail({
			title: c(t, n),
			text: [o, l].filter(Boolean).join("\n\n") || "Descrição não disponibilizada pelo Host."
		});
	}, u = () => {
		a && e.selectTab?.("features");
	}, d = (t, n) => {
		o && (s(t, n) && e.openProgression ? e.openProgression({
			kind: t,
			id: n
		}) : u());
	}, f = (e, t) => o ? /* @__PURE__ */ h("div", {
		className: "list-controls",
		children: /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			"data-action": "editDocument",
			"aria-label": `Configurar ${c(e, t)}`,
			title: "Abrir progressão",
			onClick: () => d(e, t),
			children: /* @__PURE__ */ h("i", {
				className: "fa-solid fa-edit",
				"aria-hidden": "true"
			})
		})
	}) : null, p = (e, t, n = !0) => a ? /* @__PURE__ */ g("button", {
		type: "button",
		className: `button ${n ? "button-primary" : "button-secondary"}`,
		"data-action": "findItem",
		"data-item-type": e,
		onClick: u,
		children: [
			/* @__PURE__ */ h("i", {
				className: "fa-solid fa-book-atlas",
				"aria-hidden": "true"
			}),
			" ",
			t
		]
	}) : /* @__PURE__ */ h("span", {
		className: "color-text-lighter",
		children: "Não definido"
	}), _ = (e, t, n, r = !1) => /* @__PURE__ */ g("a", {
		role: "button",
		tabIndex: 0,
		"data-keyboard-focus": "",
		className: `list-values ${e === "class" ? "trait-class " : ""}trait-item`,
		"data-action": "showDocument",
		"aria-label": `Ver ${c(e, t)}`,
		onClick: () => l(e, t),
		onKeyDown: (n) => {
			(n.key === "Enter" || n.key === " ") && (n.preventDefault(), l(e, t));
		},
		children: [
			r && /* @__PURE__ */ h("i", {
				className: "sub-entry-icon fa-solid fa-arrow-turn-down-right color-text-lighter",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ h("span", {
				className: "item-image-link",
				children: /* @__PURE__ */ h(ya, {
					name: e === "subclass" ? "class" : e,
					className: "item-image flex0"
				})
			}),
			/* @__PURE__ */ h("span", {
				className: "trait-name font-label-medium",
				children: c(e, t)
			}),
			n
		]
	}), v = i.steps?.find((e) => e.kind === "class_level")?.classId;
	return /* @__PURE__ */ g(m, { children: [
		t.classes.length === 0 && /* @__PURE__ */ g("div", {
			className: "list-entry",
			children: [/* @__PURE__ */ h("div", {
				className: "list-label",
				children: /* @__PURE__ */ h("h4", {
					className: "font-weight-label",
					children: "Classe"
				})
			}), /* @__PURE__ */ h("div", {
				className: "list-content",
				children: p("class", "Adicionar classe")
			})]
		}),
		t.classes.map((t, r) => /* @__PURE__ */ g(n, { children: [/* @__PURE__ */ g("div", {
			className: "list-entry",
			role: "listitem",
			"data-item-id": t.classId,
			children: [/* @__PURE__ */ h("div", {
				className: "list-label",
				children: r === 0 && /* @__PURE__ */ h("h4", {
					className: "font-weight-label",
					children: "Classe"
				})
			}), /* @__PURE__ */ h("div", {
				className: "list-content",
				children: /* @__PURE__ */ g("div", {
					className: "class-item",
					children: [/* @__PURE__ */ g("div", {
						className: "flexrow",
						children: [
							_("class", t.classId, /* @__PURE__ */ g(m, { children: [!e.unlocked && /* @__PURE__ */ g(m, { children: [
								/* @__PURE__ */ h("span", { className: "divider-dot" }),
								/* @__PURE__ */ h("span", {
									className: "trait-class-level color-text-lighter font-label-medium",
									children: "Nível"
								}),
								/* @__PURE__ */ h("span", {
									className: "font-data-medium color-text-default",
									children: t.level
								})
							] }), v === t.classId && /* @__PURE__ */ h("i", {
								className: "flex0 fa-solid fa-chess-queen color-text-gold-emphasis icon-class-original",
								title: "Classe inicial",
								"aria-label": "Classe inicial"
							})] })),
							f("class", t.classId),
							!e.unlocked && /* @__PURE__ */ h(xa, {
								ctx: e,
								entry: t
							})
						]
					}), e.unlocked && /* @__PURE__ */ h(xa, {
						ctx: e,
						entry: t
					})]
				})
			})]
		}), t.subclassId && /* @__PURE__ */ g("div", {
			className: "list-entry list-sub-entry",
			role: "listitem",
			"data-item-id": t.subclassId,
			children: [/* @__PURE__ */ h("div", { className: "list-label" }), /* @__PURE__ */ g("div", {
				className: "list-content",
				children: [_("subclass", t.subclassId, void 0, !0), f("subclass", t.subclassId)]
			})]
		})] }, t.classId)),
		o && t.classes.length > 0 && t.level < 20 && /* @__PURE__ */ g("div", {
			className: "list-entry",
			children: [/* @__PURE__ */ h("div", { className: "list-label" }), /* @__PURE__ */ h("div", {
				className: "list-content",
				children: p("class", "Adicionar classe", !1)
			})]
		}),
		["species", "background"].map((e) => {
			let n = e === "species" ? t.speciesId : t.backgroundId;
			return /* @__PURE__ */ g("div", {
				className: "list-entry",
				role: "listitem",
				"data-item-id": n,
				children: [/* @__PURE__ */ h("div", {
					className: "list-label",
					children: /* @__PURE__ */ h("h4", {
						className: "font-weight-label",
						children: e === "species" ? "Espécie" : "Antecedente"
					})
				}), /* @__PURE__ */ h("div", {
					className: "list-content",
					children: n ? /* @__PURE__ */ g(m, { children: [_(e, n), f(e, n)] }) : p(e, e === "species" ? "Adicionar espécie" : "Adicionar antecedente")
				})]
			}, e);
		})
	] });
}
//#endregion
//#region src/projeto-rpg/components/FiligreeCard.tsx
var Ca = {
	corner: "M 3 21.7 C 5.383 14.227 9.646 7.066 18.1 3.2 L 12.2 3.2 L 3 12.8 Z M 6.9 15.7 C 5.088 19.235 3.776 23.004 3 26.9 L 2.999 30 L 0 30 L 0 11.5 L 11 0 L 25 0 L 25 3.1 L 22.4 3.1 C 16.737 4.586 11.822 8.112 8.6 13 L 8.6 30 L 6.9 30 Z",
	block: "M 0 0 L 10 0 L 10 3.1 L 0 3.1 L 0 0 Z",
	inline: "M 0 10 L 0 0 L 2.99 0 L 2.989 10 L 0 10 Z M 6.9 10 L 6.9 0 L 8.6 0 L 8.6 10 L 6.9 10 Z"
};
function wa({ className: e, children: t }) {
	return /* @__PURE__ */ g("div", {
		className: `filigree-card ${e}`,
		children: [
			/* @__PURE__ */ h("div", { className: "backdrop" }),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree corner top left",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.corner })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree corner top right",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.corner })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree corner bottom left",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.corner })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree corner bottom right",
				viewBox: "0 0 25 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.corner })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree block top",
				viewBox: "0 0 10 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.block })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree block bottom",
				viewBox: "0 0 10 30",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.block })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree inline left",
				viewBox: "0 0 25 10",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.inline })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "filigree inline right",
				viewBox: "0 0 25 10",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", { d: Ca.inline })
			}),
			t
		]
	});
}
//#endregion
//#region src/projeto-rpg/context-menu/builders.ts
function Ta(e) {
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
function Ea(e) {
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
function Da(e) {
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
function Oa(e) {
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
	}), e.onToggleFavorite && t.push({
		id: "favorite",
		label: e.isFavorite ? "Remover dos Favoritos" : "Fixar nos Favoritos",
		icon: e.isFavorite ? "fas fa-star" : "far fa-star",
		group: "organize",
		onSelect: e.onToggleFavorite
	}), t;
}
function ka(e) {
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
function Aa(e) {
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
function ja(e) {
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
function Ma(e) {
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
function Na(e) {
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
function Pa(e) {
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
function Fa(e) {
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
function Ia(e) {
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
//#region src/projeto-rpg/components/CharacterSidebarTabs.tsx
var La = [
	{
		id: "favorites",
		title: "Favoritos",
		iconClass: "fa-solid fa-star"
	},
	{
		id: "skills-and-traits",
		title: "Perícias e Traços",
		iconClass: "fa-solid fa-briefcase"
	},
	{
		id: "skills",
		title: "Perícias",
		iconClass: "fa-solid fa-briefcase"
	},
	{
		id: "traits",
		title: "Traços",
		iconClass: "fa-solid fa-user-tag"
	}
], Ra = ["favorites", "skills-and-traits"];
function za(e) {
	return La.some((t) => t.id === e);
}
function Ba(e) {
	let t = Array.isArray(e) ? [...new Set(e.filter(za))] : [];
	return t.length ? t : [...Ra];
}
function Va(e) {
	let t = L(), [n] = Se("characterSidebarTabs"), [r] = Se("characterSidebarSelection"), i = Ba(Object.hasOwn(n, e) ? n[e] : void 0), a = Object.hasOwn(r, e) ? r[e] : void 0, o = za(a) && i.includes(a) ? a : i[0];
	return {
		tabs: i.flatMap((e) => La.filter((t) => t.id === e)),
		ids: i,
		selectedTabId: o,
		select: (n) => {
			za(n) && i.includes(n) && t.set("characterSidebarSelection", {
				...t.get("characterSidebarSelection"),
				[e]: n
			});
		},
		configure: (n) => {
			let r = Ba(n), i = t.get("characterSidebarSelection"), a = Object.hasOwn(i, e) ? i[e] : void 0;
			t.update({
				characterSidebarTabs: {
					...t.get("characterSidebarTabs"),
					[e]: r
				},
				characterSidebarSelection: {
					...i,
					[e]: za(a) && r.includes(a) ? a : r[0]
				}
			});
		}
	};
}
function Ha({ ids: e, onSave: t }) {
	let n = d(null), r = c(), [i, a] = f([]), o = () => {
		a([...e]), n.current?.open || n.current?.showModal();
	}, s = (e, t) => {
		a((n) => {
			let r = [...n], i = e + t;
			if (i < 0 || i >= r.length) return n;
			let a = r.splice(e, 1)[0];
			return a === void 0 ? n : (r.splice(i, 0, a), r);
		});
	};
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("button", {
		type: "button",
		className: "flexshrink button button-borderless button-icon-only button-config",
		"data-action": "openSidebarTabConfiguration",
		title: "Configurar abas da barra lateral",
		"aria-label": "Configurar abas da barra lateral",
		"aria-haspopup": "dialog",
		onClick: o,
		children: /* @__PURE__ */ h("i", {
			className: "fas fa-cog",
			"aria-hidden": "true"
		})
	}), /* @__PURE__ */ g("dialog", {
		ref: n,
		className: "tidy-sidebar-config",
		"aria-labelledby": r,
		onCancel: (e) => {
			e.preventDefault(), e.stopPropagation(), n.current?.close();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), n.current?.close());
		},
		children: [/* @__PURE__ */ h("h2", {
			id: r,
			children: "Abas da barra lateral"
		}), /* @__PURE__ */ g("div", {
			className: "flexcol",
			children: [
				La.map((e) => /* @__PURE__ */ g("label", {
					className: "flexrow",
					children: [/* @__PURE__ */ h("input", {
						type: "checkbox",
						checked: i.includes(e.id),
						onChange: (t) => a((n) => t.target.checked ? [...n, e.id] : n.filter((t) => t !== e.id))
					}), /* @__PURE__ */ h("span", { children: e.title })]
				}, e.id)),
				/* @__PURE__ */ h("h3", { children: "Ordem das abas" }),
				i.map((e, t) => /* @__PURE__ */ g("div", {
					className: "flexrow",
					children: [
						/* @__PURE__ */ h("span", {
							className: "flex1",
							children: La.find((t) => t.id === e)?.title
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							disabled: t === 0,
							"aria-label": "Mover para cima",
							onClick: () => s(t, -1),
							children: /* @__PURE__ */ h("i", {
								className: "fas fa-arrow-up",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							disabled: t === i.length - 1,
							"aria-label": "Mover para baixo",
							onClick: () => s(t, 1),
							children: /* @__PURE__ */ h("i", {
								className: "fas fa-arrow-down",
								"aria-hidden": "true"
							})
						})
					]
				}, e)),
				/* @__PURE__ */ g("div", {
					className: "flexrow",
					children: [
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-secondary",
							onClick: () => a([...Ra]),
							children: "Restaurar padrão"
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-secondary",
							onClick: () => n.current?.close(),
							children: "Cancelar"
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-primary",
							disabled: !i.length,
							onClick: () => {
								i.length && (t(i), n.current?.close());
							},
							children: "Salvar"
						})
					]
				})
			]
		})]
	})] });
}
//#endregion
//#region src/projeto-rpg/features/sections-and-columns.ts
function Ua(e, t, n = 220) {
	if (t <= 0) return [...e];
	let r = Math.max(0, t - n), i = e.filter((e) => e.required), a = e.filter((e) => !e.required).sort((e, t) => t.priority - e.priority), o = i.reduce((e, t) => e + t.widthPx, 0), s = new Set(i.map((e) => e.key));
	for (let e of a) o + e.widthPx <= r && (s.add(e.key), o += e.widthPx);
	return e.filter((e) => s.has(e.key));
}
function Wa(e, t, n) {
	return n ? ce(e, n, t) : `${e}:${t}`;
}
function Ga(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		return t ? JSON.parse(t) : void 0;
	} catch {
		return;
	}
}
function Ka(e, t) {
	try {
		globalThis.localStorage?.setItem(e, JSON.stringify(t));
	} catch {}
}
function qa(e, t) {
	let [n, r] = f(() => ({
		key: e,
		value: t(e),
		dirty: !1
	})), i = n.key === e ? n : {
		key: e,
		value: t(e),
		dirty: !1
	};
	i !== n && r(i), s(() => {
		n.key === e && n.dirty && Ka(e, n.value);
	}, [e, n]);
	let o = a((t) => {
		r((n) => n.key === e ? {
			key: e,
			value: t(n.value),
			dirty: !0
		} : n);
	}, [e]);
	return [i.value, o];
}
var Ja = "tidy5e:projeto-rpg:custom-sections";
function Ya(e) {
	let t = Ga(e);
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
function Xa(e, t) {
	return Ya(Wa(Ja, e, t));
}
function Za(e, t, n) {
	Ka(Wa(Ja, e, n), t);
}
function Qa(e) {
	let { scope: t } = L(), [n, r] = qa(Wa(Ja, e, t), Ya), i = a((e, t) => {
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
	}, [r]), o = a((e) => {
		r((t) => ({
			...t,
			sectionOrder: [...e]
		}));
	}, [r]);
	return {
		assignments: n.assignments,
		sectionOrder: n.sectionOrder,
		assignSection: i,
		setSectionOrder: o
	};
}
var $a = "tidy5e:projeto-rpg:pins";
function eo(e) {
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
function to(e) {
	let t = Ga(e);
	return Array.isArray(t) ? t.filter(eo) : [];
}
function no(e, t) {
	return to(Wa($a, e, t));
}
function ro(e) {
	let { scope: t } = L(), [n, r] = qa(Wa($a, e, t), to);
	return {
		pins: n,
		togglePin: a((e) => {
			r((t) => t.some((t) => t.id === e.id) ? t.filter((t) => t.id !== e.id) : [...t, e]);
		}, [r]),
		reorderPins: a((e) => {
			r(() => [...e]);
		}, [r]),
		isPinned: a((e) => n.some((t) => t.id === e), [n])
	};
}
function io(e) {
	let t = L(), [n] = Se("sectionExpansionState"), r = Object.hasOwn(n, e) ? n[e] ?? {} : {}, i = a((e, t = !0) => Object.hasOwn(r, e) ? r[e] ?? t : t, [r]), o = a((n) => {
		let r = t.get("sectionExpansionState"), i = Object.hasOwn(r, e) ? r[e] ?? {} : {};
		t.set("sectionExpansionState", {
			...r,
			[e]: n(i)
		});
	}, [t, e]);
	return {
		isExpanded: i,
		toggle: a((e, t = !0) => {
			o((n) => ({
				...n,
				[e]: !(Object.hasOwn(n, e) ? n[e] ?? t : t)
			}));
		}, [o]),
		expandAll: a((e) => {
			o((t) => ({
				...t,
				...Object.fromEntries(e.map((e) => [e, !0]))
			}));
		}, [o]),
		collapseAll: a((e) => {
			o((t) => ({
				...t,
				...Object.fromEntries(e.map((e) => [e, !1]))
			}));
		}, [o])
	};
}
//#endregion
//#region src/projeto-rpg/features/table-layout.ts
var ao = () => ({
	order: [],
	hidden: []
}), oo = () => ({
	sections: ao(),
	columns: {},
	actions: {}
}), so = [
	"attack",
	"inventory",
	"spell",
	"feature",
	"container"
];
function co(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function lo(e) {
	return Array.isArray(e) ? [...new Set(e.filter((e) => typeof e == "string"))] : [];
}
function uo(e) {
	return co(e) ? {
		order: lo(e.order),
		hidden: lo(e.hidden)
	} : ao();
}
function fo(e) {
	if (!co(e)) return oo();
	let t = (e) => Object.fromEntries(co(e) ? so.filter((t) => Object.hasOwn(e, t)).map((t) => [t, uo(e[t])]) : []);
	return {
		sections: uo(e.sections),
		columns: t(e.columns),
		actions: t(e.actions)
	};
}
function po(e) {
	try {
		return fo(JSON.parse(globalThis.localStorage?.getItem(e) ?? "null"));
	} catch {
		return oo();
	}
}
function mo(e, t) {
	let { scope: n } = L(), r = "tidy5e:projeto-rpg:table-layout", i = JSON.stringify([e, t]);
	return qa(n ? ce(r, n, i) : r + ":" + i, po);
}
function ho(e, t, n = !1) {
	if (!t) return [...e];
	let r = new Map(t.order.map((e, t) => [e, t]));
	return e.filter((e) => n || !t.hidden.includes(e.key)).sort((e, t) => (r.get(e.key) ?? Infinity) - (r.get(t.key) ?? Infinity));
}
function go(e, t) {
	return ho(e.map((e) => ({ key: e })), t, !0).map((e) => e.key);
}
function _o(e) {
	return e.startsWith("custom:attack:") ? "attack" : e.startsWith("custom:spell:") ? "spell" : e.startsWith("custom:feature:") ? "feature" : e === "attacks" ? "attack" : e.startsWith("spell:") ? "spell" : e.startsWith("feature:") ? "feature" : e.startsWith("containers:") || e.startsWith("container-items:") ? "container" : "inventory";
}
var vo = {
	attack: "Ataques",
	inventory: "Inventário",
	spell: "Magias",
	feature: "Características",
	container: "Recipientes"
}, yo = {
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
}, bo = {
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
//#region src/projeto-rpg/components/GoldHeaderUnderline.tsx
function xo() {
	return /* @__PURE__ */ g("div", {
		role: "presentation",
		className: "gold-header-underline",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ h("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "14",
				height: "9",
				viewBox: "0 0 14 9",
				fill: "none",
				children: /* @__PURE__ */ h("path", {
					d: "M0.5 4.42259V7.42259C0.5 7.42259 6 4.42297 14 4.42259C22 4.42221 0.5 4.42259 0.5 4.42259Z",
					stroke: "var(--line-color)"
				})
			}),
			/* @__PURE__ */ h("svg", {
				className: "middle",
				xmlns: "http://www.w3.org/2000/svg",
				height: "9",
				viewBox: "0 0 1 9",
				fill: "none",
				preserveAspectRatio: "none",
				children: /* @__PURE__ */ h("path", {
					d: "M0 4.42259H1",
					stroke: "var(--line-color)"
				})
			}),
			/* @__PURE__ */ h("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "14",
				height: "9",
				viewBox: "0 0 14 9",
				fill: "none",
				children: /* @__PURE__ */ h("path", {
					d: "M 0.00338251,4.42259 H 13.5 V 1.42242 C 8.5,3.03931 5.2033825,4.42259 0.00338251,4.42259 Z",
					stroke: "var(--line-color)"
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/SheetWindow.tsx
function So({ sheetClass: e, itemLayout: t = !1, sheetId: n, floating: r = !1, title: i, subtitle: a, iconClass: o = "fas fa-scroll", theme: s, onToggleTheme: c, canEdit: l = !1, unlocked: u = !1, onToggleUnlocked: f, headerControls: p = [], controlContext: _, extraHeaderActions: v, errorBanner: y, onDismissError: b, onClose: x, children: C }) {
	let { scope: T } = L(), E = d(null);
	S(E, r, x);
	let D = /* @__PURE__ */ g("div", {
		className: `tidy5e-sheet application quadrone ${e}${t ? " item-layout" : ""} themed ${s}${r ? " floating" : ""}`,
		...n ? { "data-tidy-sheet-id": n } : {},
		"data-tidy-theme-scope": T ? le(T) : void 0,
		ref: E,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !r,
		"aria-label": i,
		children: [/* @__PURE__ */ g("div", {
			className: "window-header",
			children: [/* @__PURE__ */ h("div", {
				className: "window-header-left",
				children: t ? /* @__PURE__ */ g("div", {
					className: "header-over-sidebar theme-dark",
					children: [/* @__PURE__ */ h("i", {
						className: `${o} color-text-gold`,
						"aria-hidden": "true"
					}), /* @__PURE__ */ h("span", {
						className: "header-item-type-label truncate",
						title: a,
						children: a
					})]
				}) : /* @__PURE__ */ g(m, { children: [
					/* @__PURE__ */ h("i", { className: `${o} color-text-gold` }),
					/* @__PURE__ */ h("h2", {
						className: "window-title",
						children: i
					}),
					a && /* @__PURE__ */ g("span", {
						className: "font-default-small color-text-lighter",
						children: [
							"(",
							a,
							")"
						]
					})
				] })
			}), /* @__PURE__ */ g("div", {
				className: "window-controls",
				children: [
					p.map((e) => /* @__PURE__ */ g("button", {
						type: "button",
						className: "header-control",
						title: e.label,
						"aria-label": e.label,
						onClick: () => {
							w(e.id, e.onClick, _);
						},
						children: [/* @__PURE__ */ h("i", { className: e.icon }), /* @__PURE__ */ h("span", { children: e.label })]
					}, e.id)),
					v,
					l && f && /* @__PURE__ */ g("button", {
						type: "button",
						className: `header-control${u ? " active" : ""}`,
						title: u ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						onClick: f,
						children: [/* @__PURE__ */ h("i", { className: `fas fa-${u ? "lock-open" : "lock"}` }), /* @__PURE__ */ h("span", { children: u ? "Edição" : "Jogo" })]
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "header-control",
						title: s === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
						onClick: c,
						children: /* @__PURE__ */ h("i", { className: `fas fa-${s === "theme-dark" ? "sun" : "moon"}` })
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "header-control",
						"aria-label": "Fechar ficha",
						title: "Fechar ficha (Esc)",
						onClick: x,
						children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
					})
				]
			})]
		}), /* @__PURE__ */ g("div", {
			className: "window-content",
			children: [y && /* @__PURE__ */ g("div", {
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
					/* @__PURE__ */ h("i", { className: "fas fa-triangle-exclamation" }),
					/* @__PURE__ */ h("span", {
						className: "flex1 font-default-small",
						children: y
					}),
					b && /* @__PURE__ */ h("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Dispensar aviso",
						onClick: b,
						children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
					})
				]
			}), C]
		})]
	});
	return /* @__PURE__ */ h(da, { children: r ? D : /* @__PURE__ */ h("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && x();
		},
		children: D
	}) });
}
//#endregion
//#region src/projeto-rpg/applications/Dialogs.tsx
function Co({ title: e, subtitle: t, dialogClass: n = "", iconClass: r = "fas fa-window-maximize", confirmLabel: i, cancelLabel: a = "Fechar", onConfirm: o, onClose: s, api: c = bi, children: l }) {
	let [u, d] = f(c.config.defaultTheme);
	return /* @__PURE__ */ g(So, {
		sheetClass: `dialog ${n}`,
		title: e,
		subtitle: t,
		iconClass: r,
		theme: u,
		onToggleTheme: () => {
			d((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: s,
		children: [/* @__PURE__ */ h("div", {
			className: "dialog-content-container flexcol",
			children: l
		}), /* @__PURE__ */ g("footer", {
			className: "button-bar",
			children: [/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-secondary",
				onClick: s,
				children: a
			}), o && i && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-primary",
				onClick: o,
				children: i
			})]
		})]
	});
}
function wo({ entry: e, canEdit: t = !0, onSave: n, onDelete: r, onClose: i }) {
	let [a, o] = f(e.title), [s, c] = f(e.content);
	return /* @__PURE__ */ h(Co, {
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
		children: /* @__PURE__ */ g("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [
				/* @__PURE__ */ g("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ h("span", {
						className: "font-label-medium color-text-gold",
						children: "Título"
					}), /* @__PURE__ */ h("input", {
						type: "text",
						disabled: !t,
						value: a,
						onChange: (e) => {
							o(e.target.value);
						},
						className: "dialog-text-field"
					})]
				}),
				/* @__PURE__ */ g("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ h("span", {
						className: "font-label-medium color-text-gold",
						children: "Conteúdo"
					}), /* @__PURE__ */ h("textarea", {
						rows: 14,
						disabled: !t,
						value: s,
						onChange: (e) => {
							c(e.target.value);
						},
						className: "dialog-textarea"
					})]
				}),
				t && r && /* @__PURE__ */ h("div", { children: /* @__PURE__ */ g("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						r(), i();
					},
					children: [/* @__PURE__ */ h("i", { className: "fas fa-trash" }), " Excluir Anotação"]
				}) })
			]
		})
	});
}
function To({ itemName: e, currentSection: t, availableSections: n, onSelectSection: r, onClose: i }) {
	let [a, o] = f(t ?? ""), [s, c] = f(""), l = (e) => {
		r(e), i();
	};
	return /* @__PURE__ */ g(Co, {
		dialogClass: "tidy-section-selector-application scrollable-window-content",
		title: "Escolher seção",
		subtitle: e,
		iconClass: "fas fa-folder-open",
		onClose: i,
		children: [
			/* @__PURE__ */ h("h2", { children: "Seções" }),
			/* @__PURE__ */ h("form", {
				onSubmit: (e) => {
					e.preventDefault(), e.stopPropagation(), a.trim() && l(a.trim());
				},
				children: /* @__PURE__ */ g("fieldset", { children: [/* @__PURE__ */ g("legend", { children: ["Criar nova", /* @__PURE__ */ h(xo, {})] }), /* @__PURE__ */ g("div", {
					className: "flexrow button-bar",
					children: [/* @__PURE__ */ h("input", {
						type: "text",
						className: "flex2",
						"aria-label": "Nome da nova seção",
						placeholder: "Nome da seção",
						value: a,
						onFocus: (e) => e.currentTarget.select(),
						onChange: (e) => o(e.target.value)
					}), /* @__PURE__ */ h("button", {
						type: "submit",
						className: "button flex1",
						disabled: !a.trim(),
						children: "Salvar"
					})]
				})] })
			}),
			/* @__PURE__ */ g("fieldset", { children: [
				/* @__PURE__ */ g("legend", { children: ["Seções existentes", /* @__PURE__ */ h(xo, {})] }),
				/* @__PURE__ */ g("search", {
					className: "clearable-input",
					children: [/* @__PURE__ */ g("span", {
						className: "icon-and-input",
						children: [/* @__PURE__ */ h("i", { className: "fa-fw fa-solid fa-magnifying-glass" }), /* @__PURE__ */ h("input", {
							type: "text",
							"aria-label": "Buscar seção",
							value: s,
							onChange: (e) => c(e.target.value)
						})]
					}), s && /* @__PURE__ */ h("button", {
						type: "button",
						className: "unbutton clear-input",
						"aria-label": "Limpar busca",
						onClick: () => c(""),
						children: /* @__PURE__ */ h("i", { className: "fas fa-xmark fa-fw" })
					})]
				}),
				/* @__PURE__ */ g("section", {
					className: "existing-sections",
					children: [/* @__PURE__ */ g("button", {
						type: "button",
						className: `button button-toggle${t ? "" : " button-primary"}`,
						onClick: () => l(null),
						children: [!t && /* @__PURE__ */ h("i", { className: "fa-solid fa-check" }), " Usar padrão"]
					}), n.filter((e) => e.toLocaleLowerCase("pt-BR").includes(s.trim().toLocaleLowerCase("pt-BR"))).map((e) => /* @__PURE__ */ g("button", {
						type: "button",
						className: `button button-toggle${t === e ? " active" : ""}`,
						onClick: () => l(e),
						children: [
							t === e && /* @__PURE__ */ h("i", { className: "fa-solid fa-check" }),
							" ",
							e
						]
					}, e))]
				})
			] })
		]
	});
}
function Eo({ className: e, currentFormula: t, derivedValue: n, onSave: r, onClose: i }) {
	let [a, o] = f(t);
	return /* @__PURE__ */ h(Co, {
		title: "Máximo de Magias Preparadas",
		subtitle: e,
		iconClass: "fas fa-wand-sparkles",
		confirmLabel: "Salvar",
		onConfirm: () => {
			r(a.trim()), i();
		},
		onClose: i,
		children: /* @__PURE__ */ g("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [/* @__PURE__ */ g("p", {
				className: "font-default-small color-text-lighter",
				style: { margin: 0 },
				children: [
					"Valor calculado pelas regras: ",
					/* @__PURE__ */ h("strong", { children: n }),
					". Informe uma fórmula ou número personalizado (deixe em branco para usar o valor padrão)."
				]
			}), /* @__PURE__ */ h("input", {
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
//#region src/projeto-rpg/components/FieldToggle.tsx
function Do({ checked: e, disabled: t, label: n, onChange: r }) {
	return /* @__PURE__ */ g("label", {
		className: `field-toggle${t ? " disabled" : ""}`,
		children: [
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "checked-icon",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 448 512",
				children: /* @__PURE__ */ h("path", { d: "M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "unchecked-icon",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 384 512",
				children: /* @__PURE__ */ h("path", { d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" })
			}),
			/* @__PURE__ */ h("svg", {
				"aria-hidden": "true",
				className: "thumb",
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 512 512",
				children: /* @__PURE__ */ h("path", { d: "M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512z" })
			}),
			/* @__PURE__ */ h("input", {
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
//#region src/projeto-rpg/features/row-actions.ts
function Oo(e, t, n = e.map((e) => e.key)) {
	let r = new Map(e.map((e) => [e.key, e]));
	return [...new Set(n)].filter((e) => {
		let n = r.get(e);
		return n !== void 0 && (n.condition?.(t) ?? !0);
	});
}
function ko(e) {
	return 1.5 * e + .1875;
}
function Ao(e, t, n = []) {
	return ko(e.reduce((e, n) => Math.max(e, t(n).length), Math.max(1, n.length)));
}
var jo = [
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
], Mo = [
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
], No = [
	{ key: "favorite" },
	{ key: "inspect" },
	{ key: "section" }
], Po = [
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
], Fo = {
	attack: Mo.map(({ key: e }) => ({
		key: e,
		label: bo[e] ?? e
	})),
	inventory: jo.map(({ key: e }) => ({
		key: e,
		label: bo[e] ?? e
	})),
	feature: No.map(({ key: e }) => ({
		key: e,
		label: bo[e] ?? e
	})),
	spell: Po.map(({ key: e }) => ({
		key: e,
		label: bo[e] ?? e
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
	let [i, a] = f(null), [o, s] = f(null), c = ho(e, t, !0), l = c.findIndex((e) => e.key === i), u = (e, r) => {
		if (e < 0 || r < 0 || e >= c.length || r >= c.length || e === r) return;
		let i = c.map((e) => e.key), [a] = i.splice(e, 1);
		a !== void 0 && (i.splice(r, 0, a), n({
			...t,
			order: [...i, ...t.order.filter((e) => !i.includes(e))]
		}));
	};
	return /* @__PURE__ */ g("fieldset", {
		className: "sortable-listbox",
		children: [/* @__PURE__ */ g("div", {
			className: "sortable-listbox-header",
			children: [/* @__PURE__ */ h("span", {
				className: "sortable-listbox-header-label font-label-medium tabs-label",
				children: "Nome"
			}), r && /* @__PURE__ */ h("span", {
				className: "sortable-listbox-header-label font-label-medium visibility-label",
				children: "Mostrar"
			})]
		}), /* @__PURE__ */ g("div", {
			className: "sortable-listbox-body",
			children: [/* @__PURE__ */ g("div", {
				className: "controls",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary button-icon-only",
					"aria-label": "Mover para cima",
					disabled: l <= 0,
					onClick: () => u(l, l - 1),
					children: /* @__PURE__ */ h("i", { className: "fas fa-arrow-up" })
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary button-icon-only",
					"aria-label": "Mover para baixo",
					disabled: l < 0 || l >= c.length - 1,
					onClick: () => u(l, l + 1),
					children: /* @__PURE__ */ h("i", { className: "fas fa-arrow-down" })
				})]
			}), /* @__PURE__ */ h("ul", {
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
				children: c.map((e) => /* @__PURE__ */ g("li", {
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
						/* @__PURE__ */ h("i", {
							className: "drag-grip fa-solid fa-grip-lines fa-fw",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ h("span", {
							className: "tabs-label flex1",
							children: e.label
						}),
						r && /* @__PURE__ */ h("div", {
							className: "tab-visibility-switch",
							children: /* @__PURE__ */ h(Do, {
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
	let [a, o] = f(n);
	return /* @__PURE__ */ g(Co, {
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
			/* @__PURE__ */ g("fieldset", {
				className: "section-config-container",
				children: [/* @__PURE__ */ g("legend", { children: ["Seções", /* @__PURE__ */ h(xo, {})] }), /* @__PURE__ */ h(Lo, {
					entries: t,
					value: a.sections,
					visibility: !0,
					onChange: (e) => o((t) => ({
						...t,
						sections: e
					}))
				})]
			}),
			(Io[e] ?? []).map((e) => /* @__PURE__ */ g("fieldset", { children: [
				/* @__PURE__ */ g("legend", { children: [vo[e], /* @__PURE__ */ h(xo, {})] }),
				yo[e].length > 0 && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("h3", {
					className: "font-title-small",
					children: "Colunas"
				}), /* @__PURE__ */ h(Lo, {
					entries: yo[e],
					value: a.columns[e] ?? ao(),
					visibility: !0,
					onChange: (t) => o((n) => ({
						...n,
						columns: {
							...n.columns,
							[e]: t
						}
					}))
				})] }),
				Fo[e].length > 0 && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("h3", {
					className: "font-title-small",
					children: "Ordem das ações"
				}), /* @__PURE__ */ h(Lo, {
					entries: Fo[e],
					value: a.actions[e] ?? ao(),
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
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-secondary",
				onClick: () => o(oo()),
				children: "Restaurar padrões"
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/QuadronePrimitives.tsx
function zo({ value: e, max: t, variant: n = "hit-points", label: r, title: i, onClick: a }) {
	let o = t > 0 ? Math.max(0, Math.min(100, Math.round(e / t * 100))) : 0;
	return /* @__PURE__ */ h("div", {
		className: `meter progress ${n}`,
		style: { "--bar-percentage": `${o}%` },
		title: i,
		children: a ? /* @__PURE__ */ h("button", {
			type: "button",
			className: "label pointer",
			onClick: a,
			children: r ?? /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ h("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ h("div", {
					className: "max",
					children: t
				})
			] })
		}) : /* @__PURE__ */ h("span", {
			className: "label",
			children: r ?? /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ h("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ h("div", {
					className: "max",
					children: t
				})
			] })
		})
	});
}
function Bo({ current: e, max: t, canEdit: n = !1, label: r, onChange: i }) {
	return t <= 0 ? null : /* @__PURE__ */ h("div", {
		className: "pips flexrow",
		role: "group",
		"aria-label": r ?? "Usos",
		style: { gap: "0.2rem" },
		children: Array.from({ length: t }, (a, o) => {
			let s = o < e;
			return /* @__PURE__ */ h("button", {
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
	return /* @__PURE__ */ g("label", {
		className: "tidy-switch flexrow",
		style: {
			gap: "0.45rem",
			cursor: n ? "default" : "pointer"
		},
		children: [/* @__PURE__ */ h("input", {
			type: "checkbox",
			checked: e,
			disabled: n,
			onChange: (e) => {
				r(e.target.checked);
			}
		}), t && /* @__PURE__ */ h("span", {
			className: "font-label-medium",
			children: t
		})]
	});
}
function Ho({ sectionKey: e, title: t, icon: n, count: r, open: i, onToggle: a, onContextMenu: o, headerColumns: s, children: c }) {
	return /* @__PURE__ */ g("section", {
		className: "tidy-table",
		"data-tidy-section-key": e,
		children: [/* @__PURE__ */ g("header", {
			className: "tidy-table-header-row theme-dark",
			onContextMenu: o,
			children: [/* @__PURE__ */ g("button", {
				type: "button",
				className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
				style: {
					gap: "0.4rem",
					flex: "1 1 0%"
				},
				"aria-expanded": i,
				onClick: a,
				children: [
					/* @__PURE__ */ h("i", { className: `fas fa-chevron-${i ? "down" : "right"} font-default-small` }),
					n && /* @__PURE__ */ h("i", { className: n }),
					/* @__PURE__ */ h("h3", { children: t }),
					r !== void 0 && /* @__PURE__ */ h("span", {
						className: "table-header-count",
						children: r
					})
				]
			}), s]
		}), i && /* @__PURE__ */ h("div", {
			className: "item-table-body",
			children: c
		})]
	});
}
function Uo({ open: e, children: t }) {
	return e ? /* @__PURE__ */ h("div", {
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
	return e.length === 0 ? null : /* @__PURE__ */ h("ul", {
		className: "pills",
		children: e.map((e) => /* @__PURE__ */ h("li", {
			className: `pill pill-${t}`,
			children: /* @__PURE__ */ h("span", {
				className: "label font-label-small",
				children: e
			})
		}, e))
	});
}
function Go({ title: e, subtitle: t, badge: n, icon: r = "fas fa-star", onClick: i, onUnpin: a, onContextMenu: o }) {
	return /* @__PURE__ */ g("div", {
		className: "pin-card flexrow",
		style: {
			padding: "0.35rem 0.55rem",
			gap: "0.45rem",
			borderRadius: "5px",
			background: "var(--t5e-component-card-default, rgba(0,0,0,0.2))",
			border: "1px solid rgba(159, 146, 117, 0.3)"
		},
		onContextMenu: o,
		children: [/* @__PURE__ */ g("button", {
			type: "button",
			className: "unbutton flexrow flex1",
			style: {
				gap: "0.45rem",
				textAlign: "left",
				minWidth: 0
			},
			onClick: i,
			children: [
				/* @__PURE__ */ h("i", { className: `${r} color-text-gold` }),
				/* @__PURE__ */ g("div", {
					className: "flexcol flex1",
					style: { minWidth: 0 },
					children: [/* @__PURE__ */ h("span", {
						className: "font-label-medium color-text-default truncate",
						children: e
					}), t && /* @__PURE__ */ h("span", {
						className: "font-default-small color-text-lighter truncate",
						children: t
					})]
				}),
				n && /* @__PURE__ */ h("strong", {
					className: "font-data-medium color-text-gold",
					children: n
				})
			]
		}), a && /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			title: "Desafixar",
			"aria-label": "Desafixar",
			onClick: a,
			children: /* @__PURE__ */ h("i", { className: "fas fa-times font-default-small color-text-lighter" })
		})]
	});
}
function Ko() {
	return /* @__PURE__ */ h("div", {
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
	return /* @__PURE__ */ g("div", {
		className: "action-bar flexrow",
		style: { gap: "0.5rem" },
		children: [/* @__PURE__ */ g("div", {
			className: "search-container flex1",
			children: [
				/* @__PURE__ */ h("i", { className: "fas fa-search" }),
				/* @__PURE__ */ h("input", {
					type: "search",
					className: "search uninput",
					placeholder: t,
					value: e,
					onChange: (e) => {
						n(e.target.value);
					}
				}),
				e !== "" && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Limpar busca",
					onClick: () => {
						n("");
					},
					children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
				})
			]
		}), r]
	});
}
function Jo(e) {
	let [t, n] = f(0);
	return s(() => {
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
	let [n, r] = mo(e, t), i = Qa(JSON.stringify([e, t])), [a, o] = f(""), [s, c] = f("original"), [l, u] = f(/* @__PURE__ */ new Set());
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
		orderSections: (e) => ho(e, n.sections),
		actionKeys: (e, t) => go(t, n.actions[e])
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
	let [a, o] = f(!1), s = t.filter((t) => !e.layout.sections.hidden.includes(t)), c = e.allCollapsed(s);
	return /* @__PURE__ */ g("section", {
		className: "action-bar tidy-shared-action-bar",
		"data-tidy-sheet-part": "action-bar",
		children: [
			/* @__PURE__ */ h("button", {
				type: "button",
				className: `button button-secondary button-icon-only expand-button button-toggle ${c ? "collapsed" : "expanded"}`,
				"aria-label": c ? "Expandir todas as seções" : "Recolher todas as seções",
				title: c ? "Expandir todas as seções" : "Recolher todas as seções",
				disabled: s.length === 0,
				onClick: () => e.toggleAll(s),
				children: /* @__PURE__ */ h("i", {
					className: "expand-button-indicator fas fa-angles-down fa-fw",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ g("search", {
				className: "clearable-input",
				children: [/* @__PURE__ */ g("span", {
					className: "icon-and-input",
					children: [/* @__PURE__ */ h("i", {
						className: "fa-fw fa-solid fa-magnifying-glass",
						"aria-hidden": "true"
					}), /* @__PURE__ */ h("input", {
						type: "text",
						"aria-label": i,
						placeholder: i,
						value: e.search,
						onChange: (t) => e.setSearch(t.target.value)
					})]
				}), e.search && /* @__PURE__ */ h("button", {
					type: "button",
					className: "unbutton clear-input",
					"aria-label": "Limpar busca",
					onClick: () => e.setSearch(""),
					children: /* @__PURE__ */ h("i", { className: "fas fa-xmark fa-fw" })
				})]
			}),
			r,
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-secondary button-icon-only",
				"aria-label": e.sort === "name" ? "Restaurar ordem original" : "Ordenar por nome",
				title: e.sort === "name" ? "Restaurar ordem original" : "Ordenar por nome",
				onClick: () => e.setSort((e) => e === "name" ? "original" : "name"),
				children: /* @__PURE__ */ h("i", {
					className: `fas ${e.sort === "name" ? "fa-arrow-down-a-z" : "fa-arrow-down-1-9"}`,
					"aria-hidden": "true"
				})
			}),
			n && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-icon-only",
				"aria-label": "Configurar aba",
				title: "Configurar aba",
				onClick: () => o(!0),
				children: /* @__PURE__ */ h("i", { className: "fas fa-gear" })
			}),
			a && n && typeof document < "u" && _(/* @__PURE__ */ h(Ro, {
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
	let u = d(null), f = Jo(u), p = typeof document > "u" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, m = Yo(ho(r, a.layout.columns[_o(e)]), f, p, i), _ = !a.collapsed.has(e);
	return a.layout.sections.hidden.includes(e) ? null : /* @__PURE__ */ g("section", {
		ref: u,
		className: `tidy-table ${s}`,
		"data-tidy-sheet-part": "item-table",
		"data-tidy-section-key": e,
		children: [/* @__PURE__ */ g("header", {
			className: "tidy-table-header-row toggleable theme-dark",
			"data-tidy-sheet-part": "table-header-row",
			children: [
				/* @__PURE__ */ g("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [
						/* @__PURE__ */ h("button", {
							type: "button",
							className: `button button-borderless button-icon-only expand-button${_ ? " expanded" : ""}`,
							"aria-label": _ ? "Recolher seção" : "Expandir seção",
							"aria-expanded": _,
							onClick: () => a.toggle(e),
							children: /* @__PURE__ */ h("i", {
								className: "fas fa-angle-right",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ h("h3", { children: t }),
						/* @__PURE__ */ h("span", {
							className: "table-header-count",
							children: n.length
						}),
						l
					]
				}),
				m.map((e) => /* @__PURE__ */ h("div", {
					className: "tidy-table-header-cell",
					"data-tidy-column-key": e.key,
					style: es(e.widthRems),
					children: e.label
				}, e.key)),
				i > 0 && /* @__PURE__ */ h("div", {
					className: "tidy-table-header-cell header-cell-actions",
					"data-tidy-column-key": "row-actions",
					style: es(i)
				})
			]
		}), _ && /* @__PURE__ */ h("div", {
			className: "item-table-body",
			children: n.length ? n.map((e, t) => o(e, m, t)) : c
		})]
	});
}
function ns({ id: e, kind: t, name: n, icon: r, image: i, subtitle: a, equipped: o, expanded: s, onExpand: c, onUse: l, onOpen: u, onDragStart: d, state: f, columns: p = [], cell: m, actions: _, actionWidthRems: v = 0, summary: y, afterRow: b, className: x = "" }) {
	return /* @__PURE__ */ g("div", {
		className: "tidy-table-row-container",
		"data-item-id": e,
		children: [
			/* @__PURE__ */ g("div", {
				className: `tidy-table-row tidy-table-row-v2${s ? " expanded" : ""}${o ? " equipped" : ""} ${x}`,
				"data-tidy-table-row": "",
				"data-tidy-sheet-part": "item-table-row",
				"data-tidy-item-type": t,
				children: [
					/* @__PURE__ */ h("div", { className: "highlight" }),
					/* @__PURE__ */ g("button", {
						type: "button",
						className: "tidy-table-row-use-button",
						"aria-label": l ? `Usar ${n}` : u ? `Abrir ficha: ${n}` : `Ver ${n}`,
						disabled: !l && !u && !c,
						onClick: l ?? u ?? c,
						children: [i ? /* @__PURE__ */ h("img", {
							className: "item-image",
							src: i,
							alt: ""
						}) : /* @__PURE__ */ h(ya, {
							name: r,
							className: "item-image"
						}), /* @__PURE__ */ h("span", {
							className: "roll-prompt",
							children: /* @__PURE__ */ h("i", {
								className: l ? "fa-solid fa-dice-d20" : "fa-solid fa-book-open",
								"aria-hidden": "true"
							})
						})]
					}),
					/* @__PURE__ */ h("div", {
						className: "tidy-table-cell primary item-label text-cell",
						children: c ? /* @__PURE__ */ g("button", {
							type: "button",
							className: "unbutton item-name",
							title: n,
							"aria-expanded": s,
							draggable: !!d,
							onDragStart: d,
							onClick: c,
							children: [/* @__PURE__ */ g("span", {
								className: "cell-text",
								children: [/* @__PURE__ */ h("span", {
									className: "cell-name",
									children: n
								}), a && /* @__PURE__ */ h("span", {
									className: "cell-context",
									children: a
								})]
							}), /* @__PURE__ */ h("span", {
								className: `row-detail-expand-indicator ${s ? "expanded" : "collapsed"}`,
								children: /* @__PURE__ */ h("i", { className: "fa-solid fa-angle-right expand-indicator" })
							})]
						}) : /* @__PURE__ */ h("span", {
							className: "item-name",
							children: /* @__PURE__ */ g("span", {
								className: "cell-text",
								children: [/* @__PURE__ */ h("span", {
									className: "cell-name",
									children: n
								}), a && /* @__PURE__ */ h("span", {
									className: "cell-context",
									children: a
								})]
							})
						})
					}),
					f,
					p.map((e) => /* @__PURE__ */ h("div", {
						className: "tidy-table-cell",
						"data-tidy-column-key": e.key,
						style: es(e.widthRems),
						children: m?.(e.key)
					}, e.key)),
					v > 0 && /* @__PURE__ */ h("div", {
						className: "tidy-table-cell tidy-table-actions",
						"data-tidy-column-key": "row-actions",
						style: es(v),
						children: _
					})
				]
			}),
			s && y != null && /* @__PURE__ */ h("div", {
				className: "editor-rendered-content",
				"data-tidy-sheet-part": "item-summary",
				children: /* @__PURE__ */ h("div", {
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
	return /* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless button-icon-only",
		"aria-pressed": e,
		"aria-label": e ? "Remover dos favoritos" : "Fixar nos favoritos",
		onClick: t,
		children: /* @__PURE__ */ h("i", { className: `${e ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
	});
}
//#endregion
//#region src/projeto-rpg/spellbook.ts
function is(e, t, n, r, i, a = {}) {
	let o = new Map((e.castable ?? []).map((e) => [e.spellId, e])), s = n.trim().toLocaleLowerCase("pt-BR"), c = (n, r = !1, i) => {
		let s = o.get(n), c = a[n];
		return {
			id: n,
			name: Ii(n, t),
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
	for (let n of e.classes) d("class:" + n.classId, Ii(n.classId, t), [...n.cantrips.map((e) => c(e, !0)), ...n.spells.map((e) => c(e, !1, n.preparedSpellIds?.includes(e)))]);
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
		value: Li(e.attack.total)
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
	let [i, a] = f(null), [o, s] = f(null), { openMenu: c } = ua(), l = ls(e, t, n), { sheet: u, slots: d, canEdit: p, actions: _ } = e, v = u.inventory.find((e) => e.instanceId === i), y = u.inventory.find((e) => e.instanceId === o);
	function b(t) {
		let n = t.id.slice(t.kind.length + 1);
		if (t.kind === "attack") {
			let t = u.attacks.find((e) => e.instanceId === n);
			if (t) return {
				use: p && e.roller ? () => e.roller?.attack(t) : void 0,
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
				use: p && e.scroll?.spell != null ? () => {
					_.readItem(n);
				} : p && e.use !== void 0 && d.itemUseForm ? () => s((e) => e === n ? null : n) : void 0,
				inspect: d.inventoryItemSheet ? () => a(n) : void 0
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
				use: p && i && u.spellcasting.canCast !== !1 && d.castSpellForm && r ? () => r(n) : void 0,
				inspect: () => e.setDetail({
					title: t.name,
					text: e.sheetView.details?.[n] ?? "Descrição não disponibilizada pelo Host."
				})
			};
		}
		return {};
	}
	return /* @__PURE__ */ g(m, { children: [
		l.length > 0 && /* @__PURE__ */ h("div", {
			className: "sheet-pins",
			"data-tidy-sheet-part": "sheet-pins",
			children: l.map((t) => {
				let { use: n, inspect: r } = b(t), i = () => e.toggleFavorite(t.id), a = n ?? r, o = (t) => c(t, ka({
					onUse: a,
					onRemoveFavorite: i
				}), e.theme);
				return /* @__PURE__ */ g("div", {
					className: `sheet-pin${t.kind === "attack" ? " attribute-pin" : ""}`,
					"data-pin-id": t.id,
					onContextMenu: o,
					children: [
						/* @__PURE__ */ h("div", {
							className: "pin-document-image",
							children: /* @__PURE__ */ g("button", {
								type: "button",
								className: "tidy-table-row-use-button",
								disabled: !a,
								"aria-label": n ? "Usar " + t.name : "Ver " + t.name,
								onClick: a,
								children: [t.image ? /* @__PURE__ */ h("img", {
									className: "item-image",
									src: t.image,
									alt: ""
								}) : /* @__PURE__ */ h(ya, {
									name: t.icon,
									className: "item-image"
								}), /* @__PURE__ */ h("span", {
									className: "roll-prompt",
									children: /* @__PURE__ */ h("i", {
										className: n ? "fas fa-dice-d20" : "fas fa-book-open",
										"aria-hidden": "true"
									})
								})]
							})
						}),
						/* @__PURE__ */ g("div", {
							className: "pin-details",
							children: [/* @__PURE__ */ h("div", {
								className: "pin-name-container flexrow",
								title: t.name,
								children: /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-borderless font-label-medium pin-name truncate flex1",
									disabled: !r,
									onClick: r,
									children: t.name
								})
							}), t.value === void 0 ? t.subtitle && /* @__PURE__ */ h("div", {
								className: "pin-context",
								children: /* @__PURE__ */ h("span", {
									className: "subtitle font-default-medium color-text-lighter truncate",
									children: t.subtitle
								})
							}) : /* @__PURE__ */ h("div", {
								className: "pin-counter",
								children: /* @__PURE__ */ h("span", {
									className: "font-data-medium",
									children: t.value
								})
							})]
						}),
						e.unlocked && /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-icon-only button-borderless",
							"aria-label": "Opções de " + t.name,
							onClick: o,
							children: /* @__PURE__ */ h("i", { className: "fas fa-ellipsis-vertical" })
						})
					]
				}, t.id);
			})
		}),
		p && y && d.itemUseForm && /* @__PURE__ */ g("div", {
			className: "tidy5e-embedded-panel",
			children: [/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless button-icon-only",
				"aria-label": "Fechar uso de item",
				onClick: () => s(null),
				children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
			}), d.itemUseForm({
				ctx: e,
				line: y,
				onDone: () => s(null)
			})]
		}),
		v && d.inventoryItemSheet?.({
			ctx: e,
			line: v,
			onClose: () => a(null)
		})
	] });
}
//#endregion
//#region src/projeto-rpg/components/SpellSlotTracker.tsx
function ds({ pool: e, canEdit: t, busy: n, onChange: r }) {
	let i = e.available + "/" + e.total;
	return /* @__PURE__ */ g("div", {
		className: "spell-slot-tracker flexrow flexshrink",
		role: "group",
		"aria-label": e.label,
		"aria-busy": n,
		title: e.label + ": " + i + (e.created ? " (" + e.created + " criado(s))" : ""),
		children: [
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "spell-slot-tracker-button button button-borderless button-icon-only flexshrink",
				disabled: !t || n || e.available <= 0,
				"aria-label": "Gastar espaço: " + e.label,
				onClick: () => r("spend"),
				children: /* @__PURE__ */ h("i", {
					className: "fa-solid fa-circle-minus",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ h("span", {
				className: "value" + (e.available <= 0 ? " color-text-lightest" : ""),
				"aria-live": "polite",
				children: e.available
			}),
			/* @__PURE__ */ h("span", {
				className: "separator color-text-lightest",
				children: "/"
			}),
			/* @__PURE__ */ h("span", {
				className: "max color-text-lighter",
				children: e.total
			}),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "spell-slot-tracker-button button button-borderless button-icon-only flexshrink",
				disabled: !t || n || e.available >= e.total,
				"aria-label": "Recuperar espaço: " + e.label,
				onClick: () => r("restore"),
				children: /* @__PURE__ */ h("i", {
					className: "fa-solid fa-circle-plus",
					"aria-hidden": "true"
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/spell-slots.ts
function fs(e, t) {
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
function ps(e, t) {
	return e.map((e) => {
		let n = e.slot === "pact" ? [] : t.filter((t) => t.key.startsWith("spell:class:") && t.key.endsWith(":" + e.level) && t.rows.length > 0 && t.rows.every((t) => t.level === e.level)), r = n.length === 1 ? n[0] : void 0;
		return r ? {
			pool: e,
			sectionKey: r.key
		} : { pool: e };
	});
}
function ms(e, t, n, r) {
	if (!(!r || (n === "spend" ? t.available <= 0 : t.available >= t.total))) return {
		kind: n === "spend" ? "spell_slot.spend" : "spell_slot.restore",
		data: {
			characterId: e,
			slot: t.slot
		}
	};
}
//#endregion
//#region src/projeto-rpg/components/InlineSpellCasting.tsx
function hs({ spellName: e, onClose: t, children: n }) {
	return /* @__PURE__ */ g("div", {
		className: "tidy5e-embedded-panel",
		"data-tidy-sheet-part": "spell-casting-row",
		role: "group",
		"aria-label": "Opções de conjuração: " + e,
		children: [/* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			"aria-label": "Fechar conjuração: " + e,
			onClick: t,
			children: /* @__PURE__ */ h("i", {
				className: "fas fa-times",
				"aria-hidden": "true"
			})
		}), n]
	});
}
//#endregion
//#region src/projeto-rpg/components/CharacterFavorites.tsx
function gs({ row: e }) {
	let t = e.use ?? e.inspect, n = "button button-borderless favorite-button" + (e.type === "effect" ? " favorite-effect" : ""), r = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("span", {
		className: e.type === "effect" ? "effect-use-icon" : "tidy-table-row-use-button item-use-button",
		children: [e.image ? /* @__PURE__ */ h("img", {
			src: e.image,
			alt: "",
			className: "item-image"
		}) : /* @__PURE__ */ h(ya, {
			name: e.icon,
			className: "item-image"
		}), t && e.type !== "effect" && /* @__PURE__ */ h("span", {
			className: "roll-prompt",
			children: /* @__PURE__ */ h("i", {
				className: e.use ? "fa fa-dice-d20" : "fas fa-book-open",
				"aria-hidden": "true"
			})
		})]
	}), /* @__PURE__ */ h("span", {
		className: "item-name-container",
		children: /* @__PURE__ */ g("span", {
			className: "item-name stacked",
			children: [/* @__PURE__ */ h("span", {
				className: "title",
				children: e.name
			}), /* @__PURE__ */ h("span", {
				className: `subtitle flexrow color-text-lighter font-default-small${e.subtitle ? "" : " hidden"}`,
				children: e.subtitle
			})]
		})
	})] });
	return t ? /* @__PURE__ */ h("button", {
		type: "button",
		className: n,
		onClick: t,
		"aria-label": (e.use ? "Usar " : "Ver ") + e.name,
		title: [e.name, e.subtitle].filter(Boolean).join(" · "),
		children: r
	}) : /* @__PURE__ */ h("div", {
		className: n + " view-only",
		title: [e.name, e.subtitle].filter(Boolean).join(" · "),
		children: r
	});
}
function _s({ total: e }) {
	return /* @__PURE__ */ g("span", {
		className: "modifier",
		children: [/* @__PURE__ */ h("span", {
			className: "sign font-label-medium color-text-lighter",
			children: e < 0 ? "-" : "+"
		}), /* @__PURE__ */ h("span", {
			className: "value font-data-medium color-text-default",
			children: Math.abs(e)
		})]
	});
}
function vs({ ctx: e, visible: t }) {
	let { sheet: r, sheetView: i, character: a, canEdit: o, slots: c, actions: l } = e, { openMenu: u, closeMenu: p } = ua(), [_] = Se("useContextMenu");
	s(() => {
		if (t) return p;
	}, [t, p]);
	let [v, y] = f(null), [b, x] = f(null), [S, C] = f(/* @__PURE__ */ new Set()), w = d(/* @__PURE__ */ new Set());
	!t && (v !== null || b !== null) && (y(null), x(null));
	let T = (e) => y((t) => t === e ? null : e), E = async (n, r) => {
		let i = ms(a.id, n, r, o);
		if (t && i && !w.current.has(n.key)) {
			w.current.add(n.key), C((e) => /* @__PURE__ */ new Set([...e, n.key]));
			try {
				let t = await e.adapter.dispatch(i);
				t && e.setErrorBanner(t);
			} catch (t) {
				e.setErrorBanner(t instanceof Error ? t.message : String(t));
			} finally {
				w.current.delete(n.key), C((e) => {
					let t = new Set(e);
					return t.delete(n.key), t;
				});
			}
		}
	}, D = /* @__PURE__ */ new Map();
	for (let n of ls(e, "actions", "")) {
		let a = n.id.slice(n.kind.length + 1), s = {
			id: n.id,
			type: n.kind,
			name: n.name,
			icon: n.icon,
			subtitle: n.subtitle,
			image: n.image
		};
		if (n.kind === "attack") {
			let t = r.attacks.find((e) => e.instanceId === a);
			if (!t) continue;
			s.type = "activity", s.subtitle = "Ataque", s.use = o && e.roller ? () => e.roller?.attack(t) : void 0, s.inspect = () => e.setDetail({
				title: t.name,
				stat: t.attack,
				signedTotal: !0
			}), s.primary = /* @__PURE__ */ h(_s, { total: t.attack.total }), s.secondary = /* @__PURE__ */ g("span", {
				className: "range",
				children: [t.range ? t.range.normal + "/" + t.range.long : t.reach, /* @__PURE__ */ h("span", {
					className: "units",
					children: "ft"
				})]
			});
		} else if (n.kind === "item") {
			let i = r.inventory.find((e) => e.instanceId === a);
			if (!i) continue;
			s.type = i.kind ?? "generic", s.primary = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
				className: "sign font-default-medium color-text-lightest",
				children: "×"
			}), /* @__PURE__ */ h("span", {
				className: "value",
				children: i.quantity
			})] }), s.inspect = c.inventoryItemSheet ? () => x(a) : void 0;
			let u = o && i.use != null && c.itemUseForm, d = o && (i.charges != null || i.spells != null) && c.itemChargesControl;
			s.use = o && i.scroll?.spell != null ? () => {
				l.readItem(a);
			} : u || d ? () => T(n.id) : void 0, t && v === n.id && (u || d) && (s.after = /* @__PURE__ */ g("div", {
				className: "tidy5e-embedded-panel",
				children: [
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Fechar uso de item",
						onClick: () => y(null),
						children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
					}),
					d && c.itemChargesControl?.({
						ctx: e,
						line: i
					}),
					u && c.itemUseForm?.({
						ctx: e,
						line: i,
						onDone: () => y(null)
					})
				]
			}));
		} else if (n.kind === "feature") {
			let t = r.features.find((e) => "feature:" + e.source.id + ":" + e.feature.id === n.id);
			if (!t) continue;
			s.inspect = () => e.setDetail({
				title: t.feature.name,
				text: t.feature.description
			});
		} else {
			let l = r.spellcasting.castable?.some((e) => e.spellId === a), u = o && l && r.spellcasting.canCast !== !1 && !!c.castSpellForm;
			s.use = u ? () => T(n.id) : void 0, s.inspect = () => e.setDetail({
				title: n.name,
				text: i.details?.[a] ?? "Descrição não disponibilizada pelo Host."
			}), t && v === n.id && u && (s.after = /* @__PURE__ */ h(hs, {
				spellName: n.name,
				onClose: () => y(null),
				children: c.castSpellForm?.({
					ctx: e,
					spellId: a
				})
			}));
		}
		D.set(s.id, s);
	}
	for (let t of e.skills) {
		let n = "skill:" + t.key;
		D.set(n, {
			id: n,
			type: "skill",
			name: t.label,
			icon: "feature",
			subtitle: t.abilityAbbr,
			use: o ? () => l.rollSkill(t.key) : void 0,
			inspect: () => e.setDetail({
				title: t.label,
				stat: t.stat,
				signedTotal: !0
			}),
			primary: /* @__PURE__ */ h(_s, { total: t.stat.total }),
			secondary: /* @__PURE__ */ g("span", {
				className: "passive",
				children: [
					"(",
					t.passive,
					")"
				]
			})
		});
	}
	for (let e of r.proficiencies.tools) {
		let t = "tool:" + e.id;
		D.set(t, {
			id: t,
			type: "tool",
			name: Ii(e.id, i.names),
			icon: "tool",
			subtitle: e.level === "expertise" ? "Especialização" : "Proficiente"
		});
	}
	for (let e of Ti) {
		let n = "condition:" + e, r = a.conditions.active.some((t) => t.condition === e);
		D.set(n, {
			id: n,
			type: "effect",
			name: Ai[e],
			icon: e,
			subtitle: "Condição",
			disabledEffect: !r,
			primary: /* @__PURE__ */ h(Do, {
				checked: r,
				disabled: !o,
				label: Ai[e],
				onChange: () => {
					o && t && l.toggleCondition(e, r);
				}
			})
		});
	}
	let O = c.actorEffectFavorites?.({ ctx: e }) ?? [];
	for (let t of O) {
		if (!t.id || O.filter((e) => e.id === t.id).length !== 1) continue;
		let n = "effect:" + t.id, r = [t.source, t.duration].filter(Boolean).join(" · ");
		D.set(n, {
			id: n,
			type: "effect",
			name: t.name,
			icon: "spell",
			subtitle: r,
			inspect: () => e.setDetail({
				title: t.name,
				text: [r, t.description].filter(Boolean).join("\n") || "Efeito ativo gerenciado pelo Host."
			})
		});
	}
	for (let e of fs(r.spellcasting, a.spellSlotsSpent)) {
		let n = "slot:" + e.key;
		D.set(n, {
			id: n,
			type: "slot",
			name: e.slot === "pact" ? "Magia de Pacto" : e.level + "º círculo",
			icon: "spell",
			subtitle: e.slot === "pact" ? e.level + "º círculo" : "Espaços compartilhados",
			primary: /* @__PURE__ */ h(ds, {
				pool: e,
				canEdit: o && t,
				busy: S.has(e.key),
				onChange: (t) => {
					E(e, t);
				}
			})
		});
	}
	let k = [...e.favorites].flatMap((e) => {
		let t = D.get(e);
		return t ? [t] : [];
	}), A = t && b !== null && e.favorites.has("item:" + b) ? r.inventory.find((e) => e.instanceId === b) : void 0;
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("div", {
		className: "favorites list",
		children: [k.length === 0 && /* @__PURE__ */ h("div", {
			className: "empty-state-container empty-state-description",
			children: "Fixe itens, ataques, magias, perícias, ferramentas, condições, efeitos ou espaços de magia nos favoritos."
		}), k.map((t) => {
			let r = (n) => u(n, [...ka({
				onUse: t.use,
				onRemoveFavorite: () => e.toggleFavorite(t.id)
			}), ...t.inspect ? [{
				id: "inspect-favorite",
				label: "Ver detalhes",
				icon: "fas fa-book-open",
				group: "info",
				onSelect: t.inspect
			}] : []], e.theme);
			return /* @__PURE__ */ g(n, { children: [/* @__PURE__ */ g("div", {
				className: `list-entry favorite${t.disabledEffect ? " effect-disabled" : ""}`,
				"data-favorite-id": t.id,
				"data-favorite-type": t.type,
				"data-tidy-sheet-part": "favorite-entry",
				onContextMenu: r,
				children: [
					/* @__PURE__ */ h(gs, { row: t }),
					(t.primary || t.secondary) && /* @__PURE__ */ g("div", {
						className: "favorite-context stacked",
						children: [t.primary && /* @__PURE__ */ h("span", {
							className: "primary",
							children: t.primary
						}), t.secondary && /* @__PURE__ */ h("span", {
							className: "secondary font-default-medium",
							children: t.secondary
						})]
					}),
					_ ? /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						title: "Opções",
						"aria-label": "Opções de " + t.name,
						onClick: r,
						children: /* @__PURE__ */ h("i", {
							className: "fas fa-ellipsis-vertical",
							"aria-hidden": "true"
						})
					}) : /* @__PURE__ */ h(rs, {
						active: !0,
						toggle: () => e.toggleFavorite(t.id)
					})
				]
			}), t.after] }, t.id);
		})]
	}), A && c.inventoryItemSheet?.({
		ctx: e,
		line: A,
		onClose: () => x(null)
	})] });
}
//#endregion
//#region src/projeto-rpg/components/ProficiencyIndicator.tsx
var ys = {
	0: {
		icon: "fa-regular fa-circle",
		label: "Sem proficiência"
	},
	.5: {
		icon: "fa-solid fa-circle-half-stroke",
		label: "Meia proficiência"
	},
	1: {
		icon: "fa-solid fa-circle",
		label: "Proficiente"
	},
	2: {
		icon: "fa-solid fa-star",
		label: "Especialização"
	}
};
function bs(e) {
	return e === "expertise" ? 2 : e === "proficient" ? 1 : e === "half" ? .5 : 0;
}
function xs({ value: e, name: t }) {
	let n = ys[e];
	return /* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless button-icon-only proficiency",
		"data-proficiency": String(e),
		disabled: !0,
		"aria-label": t + ": " + n.label,
		title: n.label + " — derivada das fontes do personagem",
		children: /* @__PURE__ */ h("i", {
			className: n.icon,
			"aria-hidden": "true"
		})
	});
}
//#endregion
//#region src/projeto-rpg/components/SkillConfiguration.tsx
function Ss({ ctx: e, skill: t, ability: n, visible: r = !0 }) {
	let i = d(null), a = c(), [o, l] = f(!1), u = pa(), p = !!e.selectTab && !!e.slots.buildPanel, _ = (!!t || !!n) && !!e.selectTab && e.isGm && !!e.slots.adjustments, v = e.canEdit && e.unlocked && r && u && (p || _), y = () => {
		i.current?.close(), l(!1);
	};
	if (s(() => {
		let e = i.current;
		return v || (e?.close(), l(!1)), () => {
			e?.close(), l(!1);
		};
	}, [v]), !v) return null;
	let b = n ? "Configurar salvaguarda de " + n.label : t ? "Configurar " + t.label : "Configurar ferramentas", x = (t) => {
		y(), e.selectTab?.(t);
	};
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("button", {
		type: "button",
		className: t || n ? "button button-borderless button-icon-only aux-config-target" : "button button-borderless button-icon-only button-config",
		title: b,
		"aria-label": b,
		"aria-haspopup": "dialog",
		"aria-expanded": o,
		"data-action": "showConfiguration",
		"data-config": n ? "ability" : t ? "skill" : void 0,
		"data-ability": n?.key,
		"data-key": t?.key,
		"data-trait": t || n ? void 0 : "tool",
		onClick: () => {
			i.current?.open || (i.current?.showModal(), l(!0));
		},
		children: /* @__PURE__ */ h("i", {
			className: "fa-solid fa-cog",
			"aria-hidden": "true"
		})
	}), /* @__PURE__ */ g("dialog", {
		ref: i,
		className: "tidy-skill-config",
		"aria-labelledby": a,
		onClose: () => l(!1),
		onCancel: (e) => {
			e.preventDefault(), e.stopPropagation(), y();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), y());
		},
		children: [
			/* @__PURE__ */ h("h2", {
				id: a,
				children: b
			}),
			t && /* @__PURE__ */ g("p", { children: [
				"Atributo: ",
				t.abilityAbbr,
				" · Modificador: ",
				t.modifier.sign,
				t.modifier.value,
				" · Passiva: ",
				t.passive
			] }),
			n && /* @__PURE__ */ g("p", { children: [
				"Modificador de salvaguarda: ",
				n.save.sign,
				n.save.value
			] }),
			/* @__PURE__ */ h("p", { children: "As proficiências vêm das escolhas de construção e dos efeitos. Não é possível alterar diretamente o valor derivado ou o atributo associado." }),
			/* @__PURE__ */ g("div", {
				className: "flexcol",
				children: [
					p && /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-primary",
						onClick: () => x("features"),
						children: "Abrir construção do personagem"
					}),
					_ && /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-secondary",
						onClick: () => x("effects"),
						children: "Abrir ajustes do mestre"
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-secondary",
						onClick: y,
						children: "Fechar"
					})
				]
			})
		]
	})] });
}
//#endregion
//#region src/projeto-rpg/components/ActorTraitListEntry.tsx
function Cs(e, t) {
	if (e.canEdit && e.unlocked && e.selectTab) {
		if (t && e.isGm && e.slots.adjustments) return "effects";
		if (e.slots.buildPanel) return "features";
	}
}
function ws({ entries: e, pillClass: t = "" }) {
	return /* @__PURE__ */ h("ul", {
		className: "pills",
		children: e.map((e, n) => {
			let r = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
				className: "label font-label-medium",
				children: e.label
			}), (e.sign !== void 0 || e.value !== void 0 || e.units !== void 0) && /* @__PURE__ */ g("span", { children: [
				e.sign !== void 0 && /* @__PURE__ */ h("span", {
					className: "sign font-label-medium",
					children: e.sign
				}),
				e.value !== void 0 && /* @__PURE__ */ h("span", {
					className: "value font-data-medium",
					children: e.value
				}),
				e.units !== void 0 && /* @__PURE__ */ h("span", {
					className: "units font-default-medium color-text-lighter",
					children: e.units
				})
			] })] });
			return /* @__PURE__ */ h("li", {
				className: `pill pill-medium trait-pill${t ? " " + t : ""}`,
				"data-tooltip-direction": "UP",
				title: e.title,
				children: e.onClick ? /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					"aria-label": e.label,
					onClick: e.onClick,
					children: r
				}) : r
			}, e.key ?? e.label + ":" + n);
		})
	});
}
function Z({ ctx: e, label: t, icon: n, entries: r, pillClass: i, traitClass: a, configButtonLocation: o, config: s, trait: c, preferAdjustments: l = !1, visible: u = !0 }) {
	let d = e && (s || c) ? Cs(e, l) : void 0;
	if (!r.length && !d) return null;
	let f = d === "effects" ? "ajustes do mestre" : "construção do personagem", p = d && u ? /* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless button-icon-only button-config flexshrink aux-config-target",
		"aria-label": `Configurar ${t} — abrir ${f}`,
		title: `Configurar ${t} — abrir ${f}`,
		"data-action": "showConfiguration",
		"data-config": s,
		"data-trait": c,
		onClick: () => {
			e?.canEdit && e.unlocked && e.selectTab?.(d);
		},
		children: /* @__PURE__ */ h("i", {
			className: "fa-solid fa-cog",
			"aria-hidden": "true"
		})
	}) : null;
	return /* @__PURE__ */ g("div", {
		className: `list-entry aux-config${r.length ? "" : " empty"}${a ? " " + a : ""}`,
		children: [/* @__PURE__ */ g("div", {
			className: "list-label flexrow",
			children: [/* @__PURE__ */ g("h4", {
				className: "font-weight-label",
				children: [
					/* @__PURE__ */ h("i", {
						className: n,
						"aria-hidden": "true"
					}),
					" ",
					t
				]
			}), o === "label" && p]
		}), /* @__PURE__ */ g("div", {
			className: "list-content",
			children: [/* @__PURE__ */ h("div", {
				className: "list-values",
				children: r.length > 0 && /* @__PURE__ */ h(ws, {
					entries: r,
					pillClass: i
				})
			}), o === "end" && p]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/TidySidebar.tsx
function Ts({ ctx: e, showFiligree: t = !1, visible: n = !0 }) {
	let [r] = Se("characterSkillsExpanded"), [i] = Se("useContextMenu"), a = L(), o = e.character.id, s = (e) => !Object.hasOwn(e, o) || e[o] !== !1, c = !s(r), l = () => {
		let e = a.get("characterSkillsExpanded");
		a.set("characterSkillsExpanded", {
			...e,
			[o]: !s(e)
		});
	}, { openMenu: u } = ua(), { sheet: d, sheetView: f, canEdit: p, actions: _, setDetail: v, theme: y } = e, { names: b } = f, { proficiencies: x } = d, S = e.canEdit && e.unlocked && !!e.selectTab && (!!e.slots.buildPanel || e.isGm && !!e.slots.adjustments), C = c ? e.skills.filter((e) => e.proficiency !== "none") : e.skills, w = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", {
		className: "use-ability-header flexrow",
		children: /* @__PURE__ */ g("button", {
			type: "button",
			className: "button button-borderless skill-expand-button",
			"aria-expanded": !c,
			title: c ? "Mostrar todas as perícias" : "Mostrar só perícias proficientes",
			onClick: l,
			children: [
				/* @__PURE__ */ h("i", { className: "fa-solid fa-briefcase" }),
				/* @__PURE__ */ g("h3", {
					className: "font-label-medium",
					children: ["Perícias", /* @__PURE__ */ h("i", { className: `fa-solid fa-angle-right${c ? "" : " expanded"}` })]
				}),
				/* @__PURE__ */ h("span", {
					className: "modifier-label color-text-lightest font-default-medium",
					children: "Mod / Pass."
				})
			]
		})
	}), /* @__PURE__ */ h("ul", {
		className: "skill-list unlist use-ability-list",
		"data-tidy-sheet-part": "skills-list",
		children: C.map((r) => /* @__PURE__ */ g("li", {
			className: "skill-list-item aux-config",
			"data-key": r.key,
			"data-tidy-sheet-part": "skill-container",
			"data-tooltip-direction": t ? void 0 : "RIGHT",
			children: [
				/* @__PURE__ */ h(xs, {
					value: bs(r.proficiency),
					name: r.label
				}),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless skill-ability font-label-medium color-text-gold-emphasis",
					"aria-label": `Opções de ${r.label}`,
					title: `Opções de ${r.label}`,
					onClick: (t) => u(t, Oa({
						label: r.label,
						canRoll: p,
						isFavorite: e.favorites.has("skill:" + r.key),
						onToggleFavorite: () => e.toggleFavorite("skill:" + r.key),
						onRollNormal: () => _.rollSkill(r.key),
						onInspect: () => v({
							title: r.label,
							stat: r.stat,
							signedTotal: !0
						})
					}), y),
					children: r.abilityAbbr
				}),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless use-ability-roll-button",
					"data-tidy-sheet-part": "skill-roller",
					"data-action": "roll",
					"data-type": "skill",
					"data-key": r.key,
					"data-has-roll-modes": "",
					disabled: !p,
					"aria-label": `Rolar ${r.label}`,
					title: `Rolar ${r.label} (clique direito para ver a conta)`,
					onClick: () => {
						_.rollSkill(r.key);
					},
					onContextMenu: (t) => {
						u(t, Oa({
							label: r.label,
							canRoll: p,
							isFavorite: e.favorites.has("skill:" + r.key),
							onToggleFavorite: () => e.toggleFavorite("skill:" + r.key),
							onRollNormal: () => {
								_.rollSkill(r.key);
							},
							onInspect: () => {
								v({
									title: r.label,
									stat: r.stat,
									signedTotal: !0
								});
							}
						}), y);
					},
					children: r.label
				}),
				/* @__PURE__ */ g("button", {
					type: "button",
					className: "modifier button button-borderless",
					title: "Ver a conta",
					onClick: () => {
						v({
							title: r.label,
							stat: r.stat,
							signedTotal: !0
						});
					},
					children: [/* @__PURE__ */ h("span", {
						className: "color-text-lightest font-label-medium",
						children: r.modifier.sign
					}), /* @__PURE__ */ h("span", {
						className: "font-data-medium",
						children: r.modifier.value
					})]
				}),
				S ? /* @__PURE__ */ h(Ss, {
					ctx: e,
					skill: r,
					visible: n
				}) : /* @__PURE__ */ h("span", {
					className: "passive color-text-lighter",
					title: `Passiva: ${r.passive}`,
					children: r.passive
				}),
				!i && /* @__PURE__ */ h(rs, {
					active: e.favorites.has("skill:" + r.key),
					toggle: () => e.toggleFavorite("skill:" + r.key)
				})
			]
		}, r.key))
	})] }), T = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("div", {
		className: "use-ability-header flexrow",
		children: [/* @__PURE__ */ g("div", {
			className: "button button-borderless skill-expand-button view-only",
			children: [
				/* @__PURE__ */ h("i", { className: `fa-solid fa-hammer${t ? "" : " color-icon-diminished"}` }),
				/* @__PURE__ */ h("h3", {
					className: "font-label-medium",
					children: /* @__PURE__ */ h("span", { children: "Ferramentas" })
				}),
				/* @__PURE__ */ h("span", {
					className: "modifier-label color-text-lightest font-default-medium",
					children: "Mod."
				})
			]
		}), /* @__PURE__ */ h(Ss, {
			ctx: e,
			visible: n
		})]
	}), x.tools.length > 0 ? /* @__PURE__ */ h("ul", {
		className: "tool-list unlist use-ability-list",
		children: x.tools.map((n) => /* @__PURE__ */ g("li", {
			className: "aux-config",
			"data-key": n.id,
			"data-tooltip-direction": t ? void 0 : "RIGHT",
			children: [
				/* @__PURE__ */ h(xs, {
					value: bs(n.level),
					name: Ii(n.id, b)
				}),
				/* @__PURE__ */ h("span", {
					className: "use-ability-roll-button",
					title: "O host não disponibiliza rolagem de ferramenta",
					children: Ii(n.id, b)
				}),
				/* @__PURE__ */ h("span", {
					className: "modifier color-text-lighter",
					title: "Modificador de ferramenta não disponibilizado pelo host",
					children: "—"
				}),
				/* @__PURE__ */ h(rs, {
					active: e.favorites.has("tool:" + n.id),
					toggle: () => e.toggleFavorite("tool:" + n.id)
				})
			]
		}, n.id))
	}) : /* @__PURE__ */ h("div", {
		className: "tools-empty",
		children: "Nenhuma ferramenta proficiente."
	})] });
	return /* @__PURE__ */ g(m, { children: [h(t ? wa : "div", {
		className: "skills card",
		children: w
	}), h(t ? wa : "div", {
		className: "tools card",
		children: T
	})] });
}
function Es({ ctx: e, includeIdentity: t = !1, visible: n = !0 }) {
	let { sheet: r, sheetView: i } = e, { names: a } = i, { defenses: o, proficiencies: s } = r, c = Wi(r.vision), l = {
		ctx: e,
		visible: n,
		configButtonLocation: t ? "end" : "label"
	}, u = (e) => e.map((e) => ({ label: e })), d = (e) => e?.map((e) => e.name).join(" · ") || void 0, f = (e) => e.map((e) => ({
		label: Ri(e.damageType),
		key: e.damageType,
		title: d(e.sources)
	}));
	return /* @__PURE__ */ g("div", {
		className: "list traits",
		children: [
			t && /* @__PURE__ */ h(Sa, { ctx: e }),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-ruler-combined",
				label: "Tamanho",
				config: "size",
				entries: r.size ? [{ label: Vi(r.size) }] : []
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-rabbit-running",
				label: "Deslocamentos",
				config: "movement",
				preferAdjustments: !0,
				entries: e.speeds.map((t) => ({
					key: t.key,
					label: t.label,
					value: t.value,
					units: t.units,
					onClick: t.stat ? () => e.setDetail({
						title: t.label,
						stat: t.stat,
						signedTotal: !1
					}) : void 0
				}))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-eye",
				label: "Sentidos",
				config: "senses",
				preferAdjustments: !0,
				entries: e.senses.map((e) => ({
					key: e.key,
					label: e.label,
					value: e.value,
					units: e.units
				}))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-shield-halved",
				label: "Resistências",
				trait: "dr",
				pillClass: "positive",
				preferAdjustments: !0,
				entries: f(o.resistances)
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-shield",
				label: "Imunidades a dano",
				trait: "di",
				pillClass: "positive",
				preferAdjustments: !0,
				entries: f(o.damageImmunities)
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-shield-virus",
				label: "Imunidades a condições",
				trait: "ci",
				pillClass: "positive",
				preferAdjustments: !0,
				entries: o.conditionImmunities.map((e) => ({
					key: e.condition,
					label: zi(e.condition),
					title: d(e.sources)
				}))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-heart-crack",
				label: "Vulnerabilidades",
				trait: "dv",
				pillClass: "negative",
				preferAdjustments: !0,
				entries: f(o.vulnerabilities)
			}),
			o.damageReductions !== void 0 && /* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-heart-circle-plus",
				label: "Modificação de dano",
				trait: "dm",
				preferAdjustments: !0,
				entries: o.damageReductions.map((e) => ({
					label: Ri(e.damageType),
					sign: "−",
					value: e.amount,
					title: e.source?.name
				}))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-shield-quartered",
				label: "Armaduras",
				trait: "armor",
				entries: u(s.armor.map((e) => Ii(e, a)))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-swords",
				label: "Armas",
				trait: "weapon",
				entries: u(s.weapons.map((e) => Ii(e, a)))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-comments",
				label: "Idiomas",
				trait: "languages",
				entries: u(s.languages.map((e) => Ii(e, a)))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-eye",
				label: "Visão",
				entries: u(c)
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-award",
				label: "Maestrias",
				entries: u(r.weaponMasteries.map((e) => Ii(e, a)))
			}),
			/* @__PURE__ */ h(Z, {
				...l,
				icon: "fas fa-star",
				label: "Talentos",
				entries: u(r.feats.map((e) => e.source.name))
			})
		]
	});
}
function Ds({ ctx: e, expanded: t }) {
	let { tabs: n, ids: r, selectedTabId: i, select: a, configure: o } = Va(e.character.id);
	return /* @__PURE__ */ g("div", {
		className: `sidebar flexcol${t ? " expanded" : ""}`,
		"data-tidy-sheet-part": "sidebar-container",
		inert: !t,
		children: [/* @__PURE__ */ h("div", {
			className: "sidebar-header",
			"data-tidy-sheet-part": "sidebar-header",
			children: /* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h(ra, {
					tabs: n,
					selectedTabId: i,
					onTabSelected: a,
					cssClass: "sidebar-tab-strip button-group wrap",
					tabCssClass: "button button-secondary button-toggle",
					showIcons: n.length < 3,
					label: "Barra lateral",
					tabContext: e
				}), e.canEdit && e.unlocked && /* @__PURE__ */ h(Ha, {
					ids: r,
					onSave: o
				})]
			})
		}), n.map((n) => /* @__PURE__ */ h(X, {
			active: i === n.id,
			children: /* @__PURE__ */ g("div", {
				...Y(n.id, i === n.id, `tidy-tab ${n.id} sidebar-tab-contents flexcol`),
				"aria-label": n.title,
				children: [
					(n.id === "skills" || n.id === "skills-and-traits") && /* @__PURE__ */ h(Ts, {
						ctx: e,
						visible: t && i === n.id
					}),
					(n.id === "traits" || n.id === "skills-and-traits") && /* @__PURE__ */ h(Es, {
						ctx: e,
						visible: t && i === n.id
					}),
					n.id === "favorites" && /* @__PURE__ */ h(vs, {
						ctx: e,
						visible: t && i === n.id
					})
				]
			})
		}, n.id))]
	});
}
//#endregion
//#region src/projeto-rpg/adapter.ts
function Os(e) {
	return {
		sign: e < 0 ? "-" : "+",
		value: String(Math.abs(e))
	};
}
var ks = {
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
function As(e, t) {
	let n = e.state.characters[t];
	if (n?.portrait) return `vtt-asset://${n.portrait}`;
	for (let n of Object.values(e.state.tokens)) if (n.characterId === t && n.image) return `vtt-asset://${n.image}`;
	return null;
}
function js(e) {
	return Ci.map((t) => {
		let n = e.abilities[t], r = e.saves[t];
		return {
			key: t,
			abbr: Di[t].short.toUpperCase(),
			label: Di[t].long,
			score: n.total,
			mod: Os(n.modifier),
			save: Os(r.total),
			saveProficient: r.proficient,
			stat: n,
			saveStat: r
		};
	});
}
function Ms(e) {
	return [...wi].sort((e, t) => Oi[e].localeCompare(Oi[t], "pt-BR")).map((t) => {
		let n = e.skills[t];
		return {
			key: t,
			label: Oi[t],
			ability: n.ability,
			abilityAbbr: Di[n.ability].short.toUpperCase(),
			proficiency: n.proficiency,
			modifier: Os(n.total),
			passive: n.passive.total,
			stat: n
		};
	});
}
function Ns(e) {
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
function Ps(e) {
	return e.senses.map((e) => ({
		key: e.sense,
		label: Bi(e.sense),
		value: e.range,
		units: "ft"
	}));
}
function Fs(e, t) {
	return e.classes.map((n) => {
		let r = e.spellcasting.classes.find((e) => e.classId === n.classId);
		return {
			classId: n.classId,
			name: Ii(n.classId, t),
			...n.subclassId ? { subclassName: Ii(n.subclassId, t) } : {},
			levels: n.level,
			...r ? { spellcasting: {
				ability: Di[r.ability].short.toUpperCase(),
				dc: r.saveDc.total
			} } : {}
		};
	});
}
function Is(e, t) {
	let n = Ui(e.hitDice, t.hitDiceSpent), r = n.reduce((e, t) => e + t.available, 0), i = n.reduce((e, t) => e + t.count, 0);
	return {
		current: r,
		max: i,
		pct: i > 0 ? Math.round(r / i * 100) : 0
	};
}
function Ls(e, t) {
	let n = e.hpMax.total, r = Hi(n, t.hp), i = n > 0 ? Math.max(0, Math.min(100, Math.round(r / n * 100))) : 0;
	return {
		value: r,
		max: n,
		temp: t.hp.temp,
		pct: i
	};
}
function Rs(e, t) {
	return {
		speciesName: t.speciesId ? Ii(t.speciesId, e.names) : null,
		backgroundName: t.backgroundId ? Ii(t.backgroundId, e.names) : null,
		sizeLabel: t.size ? Vi(t.size) : null
	};
}
function zs(e, t, n) {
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
		rollWithMode: (n, i) => {
			r(t.dispatch({
				kind: "roll.d20",
				data: {
					characterId: e,
					target: n,
					visibility: "public",
					...i === "advantage" ? { advantage: !0 } : i === "disadvantage" ? { disadvantage: !0 } : {}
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
function Bs(e, t) {
	let n = e.trim();
	if (!/^[+-]?\d+$/.test(n)) return null;
	if (n.startsWith("+") || n.startsWith("-")) {
		let e = Number(n);
		return Number.isSafeInteger(e) ? { delta: e } : null;
	}
	let r = Number(n);
	return !Number.isSafeInteger(r) || r < 0 ? null : Number.isSafeInteger(r - t) ? { delta: r - t } : null;
}
function Vs(e) {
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
			let i = Bs(e, Hi(n.hpMax.total, t.hp));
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
		toggleCondition: async (e, t) => Pi(e) ? s(r.toggleCondition(o, e, t)) : null,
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
function Hs(e, t) {
	return Object.hasOwn(e, t) && e[t]?.trim() || void 0;
}
function Us(e, t, n, r) {
	let i = [], a = /* @__PURE__ */ new Map();
	for (let o of e) {
		let e = [];
		for (let i of o.rows) {
			let o = Hs(n, r(i));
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
//#region src/projeto-rpg/components/SectionAssignmentAction.tsx
function Ws({ controls: e, id: t, name: n }) {
	let [r, i] = f(!1), a = Hs(e.customSections.assignments, t), o = [...new Set(Object.values(e.customSections.assignments).map((e) => e.trim()).filter(Boolean))].sort((e, t) => e.localeCompare(t, "pt-BR"));
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless button-icon-only",
		"aria-label": "Escolher seção: " + n,
		title: "Escolher seção",
		onClick: () => i(!0),
		children: /* @__PURE__ */ h("i", { className: "fas fa-folder-open" })
	}), r && typeof document < "u" && _(/* @__PURE__ */ h(To, {
		itemName: n,
		currentSection: a,
		availableSections: o,
		onSelectSection: (n) => e.customSections.assignSection(t, n),
		onClose: () => i(!1)
	}), document.body)] });
}
//#endregion
//#region src/projeto-rpg/components/RowActionsColumn.tsx
function Gs({ keys: e, renderers: t }) {
	return /* @__PURE__ */ h(m, { children: e.map((e) => {
		let r = Object.hasOwn(t, e) ? t[e] : void 0;
		return r ? /* @__PURE__ */ h(n, { children: r() }, e) : null;
	}) });
}
//#endregion
//#region src/projeto-rpg/spell-casting-row.ts
function Ks(e, t) {
	return JSON.stringify([
		e,
		t.sourceKey,
		t.id
	]);
}
function qs(e, t, n, r) {
	return e.castable && t && n && r !== !1;
}
function Js(e, t, n, r, i, a, o) {
	return t.some((t) => !n.includes(t.key) && !r.has(t.key) && t.rows.some((n) => Ks(t.key, n) === e && qs(n, i, a, o)));
}
//#endregion
//#region src/projeto-rpg/features/use-inline-spell-casting.ts
function Ys(e, t, n) {
	let [r, i] = f(), a = r !== void 0 && Js(r, n, t.layout.sections.hidden, t.collapsed, e.canEdit, !!e.slots.castSpellForm, e.sheet.spellcasting.canCast);
	return s(() => {
		r !== void 0 && !a && i(void 0);
	}, [r, a]), {
		key: a ? r : void 0,
		toggle: (e) => i((t) => t === e ? void 0 : e),
		clear: () => i(void 0)
	};
}
//#endregion
//#region src/projeto-rpg/tabs/FeaturesTab.tsx
function Xs(e, t) {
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
	return Us([...n.values()].sort((e, t) => i(e.key) - i(t.key)), "feature", t.customSections.assignments, (e) => "feature:" + e.source.id + ":" + e.feature.id).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((n) => Qo(t.search, n.feature.name, n.source.name, e.title)), t.sort, (e) => e.feature.name)
	})).filter((e) => e.rows.length);
}
function Zs({ ctx: e, controls: t, sections: n }) {
	let [r, i] = f(/* @__PURE__ */ new Set()), a = t.actionKeys("feature", Oo(No, void 0)), o = Ao([void 0], () => a);
	return /* @__PURE__ */ h(m, { children: t.orderSections(n).map((n) => /* @__PURE__ */ h(ts, {
		sectionKey: n.key,
		title: n.title,
		rows: n.rows,
		controls: t,
		actionWidthRems: o,
		renderRow: (n, s, c) => {
			let l = "feature:" + n.source.id + ":" + n.feature.id, u = l + ":" + c, d = r.has(u);
			return /* @__PURE__ */ h(ns, {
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
				actions: /* @__PURE__ */ h(Gs, {
					keys: a,
					renderers: {
						section: () => /* @__PURE__ */ h(Ws, {
							controls: t,
							id: l,
							name: n.feature.name
						}),
						favorite: () => /* @__PURE__ */ h(rs, {
							active: e.favorites.has(l),
							toggle: () => e.toggleFavorite(l)
						}),
						inspect: () => /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Abrir descrição no painel de detalhes",
							onClick: () => e.setDetail({
								title: n.feature.name,
								text: n.feature.description
							}),
							children: /* @__PURE__ */ h("i", { className: "fas fa-circle-info" })
						})
					}
				})
			}, u);
		}
	}, n.key)) });
}
function Qs({ ctx: e }) {
	let t = ma("features"), n = pa(), { sheet: r, canEdit: i, slots: a } = e, o = Xo(e.character.id, "features"), s = Xs(e, o), c = r.pending ?? [], l = r.issues ?? [];
	return /* @__PURE__ */ g("div", {
		...t,
		children: [/* @__PURE__ */ h($o, {
			controls: o,
			sectionKeys: s.map((e) => e.key),
			configSections: Xs(e, {
				...o,
				search: ""
			}).map((e) => ({
				key: e.key,
				label: e.title
			})),
			placeholder: "Filtrar características e talentos…"
		}), /* @__PURE__ */ g("div", {
			className: "tab-content",
			children: [
				/* @__PURE__ */ h(us, {
					ctx: e,
					tab: "features",
					search: o.search
				}),
				!i && (c.length > 0 || l.length > 0) && /* @__PURE__ */ g("div", {
					className: "tidy5e-embedded-panel",
					children: [c.length > 0 && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("h4", {
						className: "font-title-small color-text-gold",
						children: "Escolhas pendentes"
					}), /* @__PURE__ */ h("ul", {
						className: "unlist",
						children: c.map((e, t) => /* @__PURE__ */ g("li", {
							className: "font-default-small",
							children: [
								e.source.name,
								": ",
								Fi(e.choiceId),
								" (",
								e.count,
								")"
							]
						}, t))
					})] }), l.map((e, t) => /* @__PURE__ */ h("p", {
						className: e.severity === "error" ? "error" : "color-text-lighter font-default-small",
						children: e.message
					}, t))]
				}),
				i && a.buildPanel && /* @__PURE__ */ h("div", {
					className: "tidy5e-embedded-panel",
					children: a.buildPanel({
						ctx: e,
						progressionRequest: n ? e.progressionRequest : void 0,
						onProgressionRequestHandled: e.onProgressionRequestHandled,
						panelActive: n
					})
				}),
				/* @__PURE__ */ h("div", {
					className: "tidy-table-container",
					children: s.length ? /* @__PURE__ */ h(Zs, {
						ctx: e,
						controls: o,
						sections: s
					}) : /* @__PURE__ */ h("div", {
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
function $s(e, t) {
	if (e[t.key] !== t.original || !/^\d*$/.test(t.text)) return null;
	let n = t.text === "" ? 0 : Number(t.text);
	return !Number.isSafeInteger(n) || n < 0 || n === e[t.key] ? null : {
		...e,
		[t.key]: n
	};
}
//#endregion
//#region src/projeto-rpg/components/ActorInventoryFooter.tsx
var ec = [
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
function tc({ ctx: e, variant: t, draft: n, setDraft: r, onBrowse: i }) {
	let { character: a, sheet: o, canEdit: s, actions: l, unlocked: u } = e, d = c(), f = a.inventory.currency, p = o.attunement.used, m = o.attunement.limit, _ = o.inventory.filter((e) => e.attuned).map((e) => e.name).sort((e, t) => e.localeCompare(t, "pt-BR"));
	return /* @__PURE__ */ g("div", {
		className: `sheet-footer flexrow inventory-footer footer-${t}`,
		children: [
			t === "pinned" && /* @__PURE__ */ h("div", {
				className: "footer-content-left flexrow flexshrink",
				children: /* @__PURE__ */ g("div", {
					className: `attunement-tracker flexshrink${u ? " flexrow" : " pill pill-medium interactive"}${p > 0 ? " attuned" : ""}${p > m ? " overattuned" : ""}`,
					role: "region",
					"aria-label": "Itens sintonizados",
					title: _.join(", ") || "Nenhum item sintonizado",
					tabIndex: 0,
					children: [
						/* @__PURE__ */ h("i", { className: `fa-sun ${p > 0 ? "fas highlighted color-icon-theme-highlight" : "far color-text-lighter"}` }),
						/* @__PURE__ */ h("span", {
							className: "value font-data-medium",
							children: p
						}),
						/* @__PURE__ */ h("span", {
							className: "separator",
							children: "/"
						}),
						/* @__PURE__ */ h("span", {
							className: "max font-label-medium",
							children: m
						}),
						/* @__PURE__ */ h("span", {
							className: "font-label-medium color-text-lighter",
							children: "Sinton."
						})
					]
				})
			}),
			/* @__PURE__ */ h("div", {
				className: "currency-container flexrow flex1",
				children: ec.map(({ key: e, abbr: t, label: i }) => /* @__PURE__ */ g("label", {
					className: "input-group",
					title: i,
					children: [
						/* @__PURE__ */ h(ya, {
							name: "coin",
							className: `currency ${e}`
						}),
						/* @__PURE__ */ h("input", {
							type: "text",
							inputMode: "numeric",
							id: d + "-" + e,
							"aria-label": i,
							className: `currency-item uninput currency-${e}`,
							placeholder: "0",
							value: n?.key === e ? n.text : f[e],
							disabled: !s,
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
								if (n?.key !== e || (r(null), !s)) return;
								let t = $s(f, n);
								t && l.updateCurrency(t);
							},
							onKeyDown: (e) => {
								e.key === "Enter" && e.currentTarget.blur();
							}
						}),
						/* @__PURE__ */ h("span", {
							className: `denomination ${e}`,
							"data-denom": e,
							children: t
						})
					]
				}, e))
			}),
			t === "pinned" && s && i && /* @__PURE__ */ h("div", {
				className: "footer-content-right flexrow flexshrink",
				children: /* @__PURE__ */ h("button", {
					type: "button",
					"aria-label": "Adicionar item",
					title: "Adicionar item do compêndio",
					className: "button button-icon-only button-primary item-create flexshrink",
					onClick: i,
					children: /* @__PURE__ */ h("i", { className: "fas fa-plus" })
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/EncumbranceBar.tsx
var nc = (e) => e.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
function rc({ load: e }) {
	let { capacity: t, weight: n, unknownItems: r, status: i } = e, a = t !== void 0 && t > 0 ? Math.min(100, n / t * 100) : void 0;
	return /* @__PURE__ */ g("section", {
		className: "tidy5e-embedded-panel flexcol",
		"aria-label": "Carga transportada",
		style: { gap: "0.35rem" },
		children: [
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				style: {
					justifyContent: "space-between",
					gap: "0.5rem"
				},
				children: [/* @__PURE__ */ h("strong", {
					className: "font-label-medium",
					children: "Carga transportada"
				}), /* @__PURE__ */ g("span", {
					className: i === "overloaded" ? "font-data-medium color-text-warning" : "font-data-medium",
					children: [
						nc(n),
						r > 0 ? "+" : "",
						" / ",
						t === void 0 ? "—" : nc(t),
						" lb"
					]
				})]
			}),
			a !== void 0 && /* @__PURE__ */ h("div", {
				role: "meter",
				"aria-label": r > 0 ? "Carga conhecida" : "Capacidade de carga usada",
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				"aria-valuenow": a,
				"aria-valuetext": `${nc(n)} libras de ${nc(t ?? 0)}${r ? ", total parcial" : ""}`,
				style: {
					background: "rgba(128,128,128,0.2)",
					height: "0.65rem",
					borderRadius: "0.3rem",
					overflow: "hidden"
				},
				children: /* @__PURE__ */ h("div", { style: {
					width: `${a}%`,
					height: "100%",
					background: i === "overloaded" ? "#b54c40" : "var(--t5e-primary-accent-color, #77946b)"
				} })
			}),
			/* @__PURE__ */ g("span", {
				className: "font-default-small color-text-lighter",
				children: [
					"Itens: ",
					nc(e.itemWeight),
					" lb · Moedas: ",
					nc(e.coinWeight),
					" lb",
					e.pushDragLift !== void 0 && ` · Empurrar/arrastar/erguer: ${nc(e.pushDragLift)} lb`
				]
			}),
			e.movementPenalty !== void 0 && /* @__PURE__ */ g("span", {
				className: "font-default-small color-text-lighter",
				children: [
					"Regra opcional de carga: −",
					e.movementPenalty,
					" ft de deslocamento."
				]
			}),
			i === "overloaded" && /* @__PURE__ */ h("span", {
				role: "status",
				className: "font-label-medium color-text-warning",
				children: "Carga acima da capacidade."
			}),
			r > 0 && /* @__PURE__ */ g("span", {
				className: "font-default-small color-text-lighter",
				children: [r, " entrada(s) sem peso conhecido; total parcial."]
			}),
			t === void 0 && /* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: "Tamanho do personagem não definido."
			}),
			e.melded && /* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: "Equipamento e moedas fundidos à forma; não contam como carga."
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/CompendiumBrowser.tsx
function ic({ label: e, values: t, value: n, onChange: r }) {
	return /* @__PURE__ */ g("label", { children: [e, /* @__PURE__ */ h("select", {
		value: n,
		onChange: (e) => r(e.target.value),
		children: t.map((e) => /* @__PURE__ */ h("option", {
			value: e.id,
			children: e.name
		}, e.id))
	})] });
}
function ac({ ctx: e }) {
	let { adapter: t, character: n, canEdit: r } = e, [i, a] = f(""), [o, c] = f(null), [l, u] = f(null), [p, _] = f(""), [v, y] = f(""), [b, x] = f(""), [S, C] = f("1"), [w, T] = f(!1), E = d(!1), [D, O] = f(null), k = i.trim(), A = l?.variants.find((e) => e.id === p)?.spells ?? [], j = A.find((e) => e.id === b) ?? A[0], M = o?.query === k ? o : null;
	if (s(() => {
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
		u(e), _(e.variants[0]?.id ?? ""), y(e.bases[0]?.id ?? ""), x(""), C("1"), O(null);
	}, P = async () => {
		if (!l || E.current || !r) return;
		let e = /^\d+$/.test(S) ? Number(S) : NaN;
		if (!Number.isSafeInteger(e) || e < 1 || e > (l.service ? 1e3 : 9999)) O("Quantidade inválida.");
		else {
			E.current = !0, T(!0), O(null);
			try {
				let r = await t.addCompendiumItem(n.id, l, {
					quantity: e,
					...l.variants.length ? { variantId: p } : {},
					...l.bases.length > 1 ? { baseItemId: v } : {},
					...j ? { spellId: j.id } : {}
				});
				O(r), r === null && (u(null), a(""), c(null));
			} catch (e) {
				O(e instanceof Error ? e.message : String(e));
			} finally {
				E.current = !1, T(!1);
			}
		}
	};
	return /* @__PURE__ */ g("section", {
		className: "flexcol",
		"aria-label": "Compêndio de itens",
		style: { gap: "0.5rem" },
		children: [
			/* @__PURE__ */ h("h3", { children: "Compêndio de itens" }),
			l ? /* @__PURE__ */ g("form", {
				className: "flexcol",
				style: { gap: "0.4rem" },
				onSubmit: (e) => {
					e.preventDefault(), P();
				},
				children: [
					/* @__PURE__ */ h("strong", { children: l.name }),
					l.cost && /* @__PURE__ */ g("span", { children: [
						"Preço: ",
						l.cost.amount,
						" ",
						l.cost.coin.toUpperCase()
					] }),
					l.mount && /* @__PURE__ */ g("span", { children: [
						"Montaria: ",
						l.mount.monsterName,
						" · Capacidade: ",
						l.mount.carryingCapacity,
						" lb"
					] }),
					/* @__PURE__ */ g("fieldset", {
						disabled: w,
						className: "flexcol",
						children: [
							!l.service && l.variants.length > 0 && /* @__PURE__ */ h(ic, {
								label: "Variante",
								values: l.variants,
								value: p,
								onChange: (e) => {
									_(e), x("");
								}
							}),
							!l.service && l.bases.length > 1 && /* @__PURE__ */ h(ic, {
								label: "Item base",
								values: l.bases,
								value: v,
								onChange: y
							}),
							!l.service && j && /* @__PURE__ */ h(ic, {
								label: "Magia",
								values: A,
								value: j.id,
								onChange: x
							}),
							/* @__PURE__ */ g("label", { children: [l.service?.per === "day" ? "Dias" : l.service?.per === "mile" ? "Milhas" : "Quantidade", /* @__PURE__ */ h("input", {
								type: "number",
								min: "1",
								max: l.service ? 1e3 : 9999,
								step: "1",
								value: S,
								onChange: (e) => C(e.target.value),
								required: !0
							})] }),
							/* @__PURE__ */ g("div", {
								className: "flexrow",
								children: [/* @__PURE__ */ h("button", {
									type: "submit",
									className: "button button-primary",
									children: w ? "Enviando…" : l.service ? "Pagar serviço" : "Adicionar ao inventário"
								}), /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-secondary",
									onClick: () => {
										u(null), O(null);
									},
									children: "Trocar item"
								})]
							})
						]
					})
				]
			}) : /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ g("label", { children: ["Buscar item", /* @__PURE__ */ h("input", {
					type: "search",
					value: i,
					placeholder: "Nome do item",
					onChange: (e) => {
						a(e.target.value), c(null), O(null);
					}
				})] }),
				k && !M && /* @__PURE__ */ h("p", {
					role: "status",
					children: "Buscando…"
				}),
				M?.error && /* @__PURE__ */ h("p", {
					role: "alert",
					children: M.error
				}),
				M && !M.error && M.items.length === 0 && /* @__PURE__ */ h("p", { children: "Nenhum item encontrado." }),
				/* @__PURE__ */ h("ul", { children: M?.items.map((e) => /* @__PURE__ */ g("li", { children: [
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => N(e),
						children: e.name
					}),
					e.cost && /* @__PURE__ */ g("span", { children: [
						" · ",
						e.cost.amount,
						" ",
						e.cost.coin.toUpperCase()
					] }),
					e.attunement && /* @__PURE__ */ h("span", { children: " · Sintonização" })
				] }, e.id)) })
			] }),
			D && /* @__PURE__ */ h("p", {
				role: "alert",
				children: D
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/features/drag-and-drop.ts
var oc = "application/x-tidy5e-drag";
function sc(e) {
	return JSON.stringify(e);
}
var cc = 16384;
function lc(e) {
	if (!e || e.length > cc) return null;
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
function uc(e) {
	return {
		draggable: !0,
		onDragStart: (t) => {
			t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData(oc, sc(e)), t.dataTransfer.setData("text/plain", sc(e));
		}
	};
}
function dc(e) {
	return {
		onDragOver: (t) => {
			Array.from(t.dataTransfer.types).some((e) => e === "application/x-tidy5e-drag" || e === "text/plain") && (t.preventDefault(), t.dataTransfer.dropEffect = "move", e.onDragStateChange?.(!0));
		},
		onDragLeave: () => {
			e.onDragStateChange?.(!1);
		},
		onDrop: (t) => {
			e.onDragStateChange?.(!1);
			let n = lc(t.dataTransfer.getData("application/x-tidy5e-drag") || t.dataTransfer.getData("text/plain"));
			n && (!e.accept || e.accept.includes(n.kind)) && (t.preventDefault(), t.stopPropagation(), e.onDrop(n, t));
		}
	};
}
function fc(e, t, n) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= e.length || n >= e.length || t === n) return [...e];
	let r = [...e], i = r.splice(t, 1);
	return r.splice(n, 0, ...i), r;
}
//#endregion
//#region src/projeto-rpg/tooltips/QuadroneTooltips.tsx
function pc({ attunedItems: e, max: t }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip",
		children: [
			/* @__PURE__ */ g("h3", {
				className: "font-title-small",
				children: [
					"Itens Sintonizados (",
					e.length,
					"/",
					t,
					")"
				]
			}),
			/* @__PURE__ */ h("hr", {}),
			e.length === 0 ? /* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: "Nenhum item sintonizado."
			}) : /* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ g("li", {
					className: "font-default-small",
					children: [/* @__PURE__ */ h("i", {
						className: "fas fa-sun color-text-gold",
						style: { marginRight: "0.35rem" }
					}), e.name]
				}, e.id))
			})
		]
	});
}
function mc({ value: e, max: t, units: n, itemCount: r }) {
	let i = t > 0 ? Math.round(e / t * 100) : 0;
	return /* @__PURE__ */ g("div", {
		className: "container-capacity-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: "Capacidade do Recipiente"
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("div", {
				className: "meter progress capacity",
				style: { "--bar-percentage": `${Math.max(0, Math.min(100, i))}%` },
				children: /* @__PURE__ */ g("span", {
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
			/* @__PURE__ */ g("div", {
				className: "font-default-small color-text-lighter",
				children: [
					"Uso: ",
					i,
					"%"
				]
			}),
			/* @__PURE__ */ g("div", {
				className: "font-default-small color-text-lighter",
				children: ["Itens armazenados: ", r]
			})
		]
	});
}
function hc({ abilityLabel: e, members: t }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ g("h3", {
				className: "font-title-small",
				children: [e, " do Grupo"]
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ g("span", {
						className: "font-data-small",
						children: [
							e.score,
							" (",
							Li(e.mod),
							") · Salv ",
							Li(e.save)
						]
					})]
				}, e.id))
			})
		]
	});
}
function gc({ members: e }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: "Pontos de Vida do Grupo"
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ g("span", {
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
function _c({ skillLabel: e, members: t }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ g("span", {
						className: "font-data-small",
						children: [
							Li(e.total),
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
function vc({ toolLabel: e, members: t }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ h("span", {
						className: "font-default-small color-text-gold",
						children: e.level
					})]
				}, e.id))
			})
		]
	});
}
function yc({ traitLabel: e, members: t }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip group-tooltip",
		children: [
			/* @__PURE__ */ h("h3", {
				className: "font-title-small",
				children: e
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), e.value && /* @__PURE__ */ h("span", {
						className: "font-data-small color-text-lighter",
						children: e.value
					})]
				}, e.id))
			})
		]
	});
}
function bc({ title: e, items: t }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip",
		children: [
			/* @__PURE__ */ g("h3", {
				className: "font-title-small",
				children: [
					e,
					" (",
					t.length,
					")"
				]
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), e.detail && /* @__PURE__ */ h("span", {
						className: "font-default-small color-text-lighter",
						children: e.detail
					})]
				}, e.id))
			})
		]
	});
}
function xc({ title: e, occupants: t, capacity: n }) {
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip occupant-summary-tooltip",
		children: [
			/* @__PURE__ */ g("h3", {
				className: "font-title-small",
				children: [
					e,
					" (",
					t.length,
					n === void 0 ? "" : `/${n}`,
					")"
				]
			}),
			/* @__PURE__ */ h("hr", {}),
			t.length === 0 ? /* @__PURE__ */ h("span", {
				className: "font-default-small color-text-lighter",
				children: "Nenhum ocupante."
			}) : /* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: t.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), e.role && /* @__PURE__ */ h("span", {
						className: "font-default-small color-text-lighter",
						children: e.role
					})]
				}, e.id))
			})
		]
	});
}
function Sc({ entries: e, units: t = "lb" }) {
	let n = e.reduce((e, t) => e + t.weight, 0);
	return /* @__PURE__ */ g("div", {
		className: "document-list-summary-tooltip weight-distribution-tooltip",
		children: [
			/* @__PURE__ */ g("h3", {
				className: "font-title-small",
				children: [
					"Distribuição de Peso (",
					n.toFixed(1),
					" ",
					t,
					")"
				]
			}),
			/* @__PURE__ */ h("hr", {}),
			/* @__PURE__ */ h("ul", {
				className: "unlist tooltip-list",
				children: e.map((e) => /* @__PURE__ */ g("li", {
					className: "flexrow tooltip-list-row",
					children: [/* @__PURE__ */ h("span", {
						className: "font-default-small",
						children: e.name
					}), /* @__PURE__ */ g("span", {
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
function Cc(e, t, n, r) {
	let i = Math.max(8, Math.min(e.left + (e.width - t.width) / 2, n - t.width - 8)), a = e.top - t.height - 8, o = e.bottom + 8;
	return {
		left: i,
		top: Math.max(8, Math.min(a >= 8 ? a : o, r - t.height - 8))
	};
}
function wc({ content: e, theme: t = "theme-dark", delayMs: n = 220, disabled: r = !1, children: i }) {
	let o = c(), u = d(!1), p = d(!1), [m, v] = f(!1), [y, b] = f({
		left: 0,
		top: 0
	}), x = d(null), S = d(null), C = d(null), w = a(() => {
		C.current !== null && (window.clearTimeout(C.current), C.current = null);
	}, []), T = a(() => {
		r || (w(), C.current = window.setTimeout(() => {
			C.current = null, v(!0);
		}, n));
	}, [
		w,
		n,
		r
	]), E = a(() => {
		w(), v(!1);
	}, [w]);
	return s(() => w, [w]), s(() => {
		r && E();
	}, [r, E]), l(() => {
		if (!m || r) return;
		let e = x.current, t = S.current;
		if (!e || !t) return;
		let n = () => {
			let n = Cc(e.getBoundingClientRect(), t.getBoundingClientRect(), window.innerWidth, window.innerHeight);
			b((e) => e.left === n.left && e.top === n.top ? e : n);
		};
		n(), window.addEventListener("resize", n), window.addEventListener("scroll", n, !0);
		let i = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(n);
		return i?.observe(e), i?.observe(t), () => {
			window.removeEventListener("resize", n), window.removeEventListener("scroll", n, !0), i?.disconnect();
		};
	}, [m, r]), s(() => {
		if (!m || r) return;
		let e = (e) => {
			e.key !== "Escape" || e.defaultPrevented || document.querySelector(".floating-context-menu[role=\"menu\"]") || x.current?.contains(document.activeElement) && (e.preventDefault(), E());
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, [
		m,
		r,
		E
	]), /* @__PURE__ */ g("span", {
		ref: x,
		style: {
			display: "inline-flex",
			alignItems: "center"
		},
		"aria-describedby": m && !r ? o : void 0,
		onMouseEnter: () => {
			u.current = !0, T();
		},
		onMouseLeave: () => {
			u.current = !1, p.current || E();
		},
		onFocus: () => {
			p.current = !0, T();
		},
		onBlur: (e) => {
			e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget) || (p.current = !1, u.current || E());
		},
		children: [i, m && !r && typeof document < "u" && _(/* @__PURE__ */ h("div", {
			ref: S,
			id: o,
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
function Tc({ image: e, name: t, icon: n, rarity: r }) {
	let i = r ? ` rarity ${r.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : "";
	return /* @__PURE__ */ g("div", { children: [/* @__PURE__ */ g("div", {
		className: `item-image-container${i}`,
		children: [e ? /* @__PURE__ */ h("img", {
			className: "item-image",
			src: e,
			alt: t
		}) : /* @__PURE__ */ h("div", {
			className: "item-image item-artwork-placeholder",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ h("i", {
				className: n,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ h("div", {
			className: "item-image-border",
			"aria-hidden": "true",
			children: /* @__PURE__ */ g("svg", {
				viewBox: "0 0 112 107",
				preserveAspectRatio: "xMidYMid meet",
				fill: "none",
				stroke: "var(--filigree-border-color, var(--t5e-color-gold))",
				children: [
					/* @__PURE__ */ h("path", { d: "M111.5 98.5V7.5L105 1H102" }),
					/* @__PURE__ */ h("path", { d: "M0.5 98.5V7.5L7 1H10" }),
					/* @__PURE__ */ h("path", { d: "M0.500009 8.5L0.500001 99.5L7 106L10 106" }),
					/* @__PURE__ */ h("path", { d: "M111.5 8.5L111.5 99.5L105 106L102 106" }),
					/* @__PURE__ */ h("path", {
						d: "M3 8.5L10 1.5H102L109 8.5V98.5L102 105.5H10L3 98.5V8.5Z",
						strokeWidth: "2"
					}),
					/* @__PURE__ */ h("path", { d: "M101.5 1C105.5 4 110.5 2.5 110.5 2.5C110.5 2.5 109.5 5 109.5 10" }),
					/* @__PURE__ */ h("path", { d: "M10.5 1C6.5 4 1.5 2.5 1.5 2.5C1.5 2.5 2.5 5 2.5 10" }),
					/* @__PURE__ */ h("path", { d: "M101.5 106C105.5 103 110.5 104.5 110.5 104.5C110.5 104.5 109.5 102 109.5 97" }),
					/* @__PURE__ */ h("path", { d: "M10.5 106C6.5 103 1.5 104.5 1.5 104.5C1.5 104.5 2.5 102 2.5 97" })
				]
			})
		})]
	}), r && /* @__PURE__ */ h("div", {
		className: "item-rarity-container",
		children: /* @__PURE__ */ h("div", {
			className: `item-rarity-text${i}`,
			children: Fi(r)
		})
	})] });
}
//#endregion
//#region src/projeto-rpg/sheets/TidyContainerSheet.tsx
var Ec = [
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
function Dc(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.container.id,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(Oc, { ...e }) }, n);
}
function Oc({ container: e, canEdit: t = !1, onRemoveItem: n, onOpenItem: r, onDropItem: i, onUpdateCurrency: a, floating: o = !1, onClose: s, api: c = bi }) {
	let [l, u] = f("contents"), [d, p] = f(c.config.defaultTheme), [m, _] = f(""), [v, y] = f(null), [b, x] = f(!1), { openMenu: S } = ua();
	vi({
		id: e.id,
		documentName: "Item",
		type: "container"
	});
	let w = t && i ? dc({
		accept: ["item", "compendium-item"],
		onDrop: (e) => {
			i(e);
		},
		onDragStateChange: x
	}) : {}, T = m.trim().toLowerCase(), E = e.items.filter((e) => T === "" || e.name.toLowerCase().includes(T)), O = e.capacity, k = O && O.max > 0 ? Math.max(0, Math.min(100, Math.round(O.value / O.max * 100))) : 0, A = {
		sheetKind: "container",
		container: e,
		canEdit: t
	}, j = c.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, A)), M = c.getRegisteredContainerTabs().filter((e) => C(e.id, e.enabled, A)), N = [{
		id: "contents",
		title: `Conteúdo (${e.items.length})`,
		iconClass: "fas fa-box-open"
	}, {
		id: "details",
		title: "Detalhes",
		iconClass: "fas fa-sliders"
	}], P = M.filter((e) => !N.some((t) => t.id === e.id)), F = [...N, ...P], ee = F.some((e) => e.id === l) ? l : "contents";
	return /* @__PURE__ */ g(So, {
		floating: o,
		itemLayout: !0,
		sheetClass: "container item",
		sheetId: e.id,
		title: e.name,
		subtitle: "Recipiente",
		iconClass: "fas fa-backpack",
		theme: d,
		onToggleTheme: () => {
			p((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: j,
		controlContext: A,
		onClose: s,
		children: [/* @__PURE__ */ g("aside", {
			className: "sidebar theme-dark",
			children: [
				/* @__PURE__ */ h(Tc, {
					image: e.image,
					name: e.name,
					icon: "fas fa-backpack"
				}),
				/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h4", { children: "Recipiente" }), /* @__PURE__ */ g("ul", {
					className: "pills stacked",
					children: [/* @__PURE__ */ g("li", {
						className: "pill centered",
						children: [e.items.length, " itens"]
					}), e.weightlessContents && /* @__PURE__ */ h("li", {
						className: "pill centered",
						children: "Conteúdo sem peso"
					})]
				})] }),
				/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h4", {
					className: "currency-header",
					children: "Moedas"
				}), /* @__PURE__ */ h("div", {
					className: "currencies",
					children: Ec.map(({ key: n, abbr: r, label: i }) => /* @__PURE__ */ g("label", {
						className: "input-group",
						title: i,
						children: [
							/* @__PURE__ */ h(ya, {
								name: "coin",
								className: `currency ${n}`
							}),
							/* @__PURE__ */ h("input", {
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
									let r = $s(e.currency, v);
									r && a(r);
								}
							}),
							/* @__PURE__ */ h("span", {
								className: `denomination ${n}`,
								children: r
							})
						]
					}, n))
				})] })
			]
		}), /* @__PURE__ */ g("main", {
			className: "item-content",
			children: [
				/* @__PURE__ */ h("div", {
					className: "item-name-wrapper flexrow",
					children: /* @__PURE__ */ h("h1", {
						className: "document-name",
						title: e.name,
						children: e.name
					})
				}),
				O && /* @__PURE__ */ h("div", {
					className: "item-header-summary",
					children: /* @__PURE__ */ h(wc, {
						theme: d,
						content: /* @__PURE__ */ h(mc, {
							value: O.value,
							max: O.max,
							units: O.units ?? (O.type === "weight" ? "lb" : "itens"),
							itemCount: e.items.length
						}),
						children: /* @__PURE__ */ g("div", {
							className: "item-capacity",
							children: [/* @__PURE__ */ h("i", { className: "fas fa-scale-unbalanced color-text-gold" }), /* @__PURE__ */ g("span", {
								className: "item-capacity-counter",
								children: [
									/* @__PURE__ */ h("span", {
										className: "font-data-medium",
										children: O.value
									}),
									/* @__PURE__ */ h("span", {
										className: "separator",
										children: "/"
									}),
									/* @__PURE__ */ h("span", {
										className: "font-data-medium",
										children: O.max
									}),
									/* @__PURE__ */ h("span", {
										className: "capacity-units color-text-lighter",
										children: O.units ?? (O.type === "weight" ? "lb" : "itens")
									})
								]
							})]
						})
					})
				}),
				/* @__PURE__ */ h(ra, {
					tabs: F,
					selectedTabId: l,
					onTabSelected: u,
					cssClass: "item-tabs",
					label: "Seções do recipiente",
					tabContext: A
				}),
				/* @__PURE__ */ h("hr", { className: "golden-fade" }),
				/* @__PURE__ */ g("div", {
					className: "tidy-tab-contents",
					children: [
						/* @__PURE__ */ h(X, {
							active: ee === "contents",
							children: /* @__PURE__ */ g("div", {
								...Y("contents", ee === "contents", "tidy-tab contents"),
								children: [
									/* @__PURE__ */ h("div", {
										className: "action-bar",
										children: /* @__PURE__ */ g("div", {
											className: "search-container flex1",
											children: [/* @__PURE__ */ h("i", { className: "fas fa-search" }), /* @__PURE__ */ h("input", {
												type: "search",
												className: "search uninput",
												placeholder: "Filtrar conteúdo…",
												value: m,
												onChange: (e) => {
													_(e.target.value);
												}
											})]
										})
									}),
									/* @__PURE__ */ h("div", {
										className: "tab-content",
										...w,
										style: b ? {
											outline: "2px dashed var(--t5e-color-gold, #9f9275)",
											outlineOffset: "-4px"
										} : void 0,
										children: /* @__PURE__ */ g("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ g("header", {
												className: "tidy-table-header-row theme-dark",
												children: [
													/* @__PURE__ */ g("div", {
														className: "tidy-table-header-cell header-label-cell primary",
														children: [/* @__PURE__ */ h("h3", { children: "Itens" }), /* @__PURE__ */ h("span", {
															className: "table-header-count",
															children: E.length
														})]
													}),
													/* @__PURE__ */ h("div", {
														className: "tidy-table-header-cell container-quantity-column",
														children: "Qtd"
													}),
													/* @__PURE__ */ h("div", {
														className: "tidy-table-header-cell container-weight-column",
														children: "Peso"
													}),
													t && n && /* @__PURE__ */ h("div", { className: "tidy-table-header-cell header-cell-actions container-actions-column" })
												]
											}), /* @__PURE__ */ h("div", {
												className: "item-table-body",
												children: E.length === 0 ? /* @__PURE__ */ h("div", {
													className: "empty-state-container",
													style: { padding: "1rem" },
													children: /* @__PURE__ */ h("span", {
														className: "color-text-lighter font-default-medium",
														children: "O recipiente está vazio."
													})
												}) : E.map((e) => /* @__PURE__ */ g("div", {
													className: `tidy-table-row container-item-row${e.equipped ? " equipped" : ""}`,
													onContextMenu: (i) => {
														S(i, Ta({
															canEdit: t,
															onInspect: r ? () => r(e.id) : void 0,
															onDelete: n ? () => n(e.id) : void 0
														}), d);
													},
													children: [
														/* @__PURE__ */ g("div", {
															className: "tidy-table-cell primary item-label container-name-cell",
															children: [r ? /* @__PURE__ */ h("button", {
																type: "button",
																className: "button-borderless cell-name font-label-medium color-text-default",
																onClick: () => {
																	r(e.id);
																},
																children: e.name
															}) : /* @__PURE__ */ h("span", {
																className: "cell-name font-label-medium color-text-default",
																children: e.name
															}), e.kind && /* @__PURE__ */ h("span", {
																className: "pill pill-small",
																children: Fi(e.kind)
															})]
														}),
														/* @__PURE__ */ h("span", {
															className: "tidy-table-cell container-quantity-column font-data-medium",
															children: e.quantity
														}),
														/* @__PURE__ */ h("span", {
															className: "tidy-table-cell container-weight-column font-default-small color-text-lighter",
															children: e.weight === void 0 ? "—" : `${e.weight} lb`
														}),
														t && n && /* @__PURE__ */ h("div", {
															className: "tidy-table-cell tidy-table-actions container-actions-column",
															children: /* @__PURE__ */ h("button", {
																type: "button",
																className: "button button-borderless button-icon-only",
																"aria-label": "Remover item",
																onClick: () => {
																	n(e.id);
																},
																children: /* @__PURE__ */ h("i", { className: "fas fa-trash color-text-lighter" })
															})
														})
													]
												}, e.id))
											})]
										})
									}),
									O && /* @__PURE__ */ h("div", {
										className: "contents-footer",
										children: /* @__PURE__ */ h("div", {
											className: `meter progress capacity${k === 0 ? " empty" : ""}${O.value > O.max ? " exceeded" : ""}`,
											style: { "--bar-percentage": `${k}%` },
											children: /* @__PURE__ */ g("span", {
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
							})
						}),
						/* @__PURE__ */ h(X, {
							active: ee === "details",
							children: /* @__PURE__ */ h("div", {
								...Y("details", ee === "details", "tidy-tab details"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									...w,
									style: b ? {
										outline: "2px dashed var(--t5e-color-gold, #9f9275)",
										outlineOffset: "-4px"
									} : void 0,
									children: [/* @__PURE__ */ g("div", {
										className: "tidy5e-embedded-panel flexcol",
										style: { gap: "0.4rem" },
										children: [/* @__PURE__ */ g("div", {
											className: "flexrow",
											style: { justifyContent: "space-between" },
											children: [/* @__PURE__ */ h("span", {
												className: "font-label-medium color-text-gold",
												children: "Conteúdo sem peso"
											}), /* @__PURE__ */ h("span", {
												className: "font-data-medium",
												children: e.weightlessContents ? "Sim" : "Não"
											})]
										}), O && /* @__PURE__ */ g("div", {
											className: "flexrow",
											style: { justifyContent: "space-between" },
											children: [/* @__PURE__ */ h("span", {
												className: "font-label-medium color-text-gold",
												children: "Capacidade máxima"
											}), /* @__PURE__ */ g("span", {
												className: "font-data-medium",
												children: [
													O.max,
													" ",
													O.units ?? (O.type === "weight" ? "lb" : "itens")
												]
											})]
										})]
									}), /* @__PURE__ */ h("p", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição."
									})]
								})
							})
						}),
						P.map((e) => /* @__PURE__ */ h(X, {
							active: ee === e.id,
							children: /* @__PURE__ */ h("div", {
								...Y(e.id, ee === e.id),
								"aria-label": e.title,
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									...w,
									style: b ? {
										outline: "2px dashed var(--t5e-color-gold, #9f9275)",
										outlineOffset: "-4px"
									} : void 0,
									children: /* @__PURE__ */ h(D, {
										id: e.id,
										render: e.render,
										context: A
									})
								})
							})
						}, e.id))
					]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/components/InlineContainerTables.tsx
function kc(e) {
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
function Ac(e, t) {
	return e.flatMap((e) => {
		if (Qo(t, e.container.name)) return [e];
		let n = Ac(e.children, t), r = e.container.items.filter((e) => Qo(t, e.name));
		return r.length || n.length ? [{
			container: {
				...e.container,
				items: r
			},
			children: n
		}] : [];
	});
}
var jc = [{
	key: "quantity",
	label: "Qtd",
	widthRems: 5,
	priority: 2
}, {
	key: "weight",
	label: "Peso (lb)",
	widthRems: 5,
	priority: 1
}], Mc = [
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
], Nc = [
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
function Pc(e) {
	return Nc.find((t) => t.key === e.kind)?.key ?? "other";
}
function Fc(e, t = "root", n = "") {
	return e.length ? [{
		key: "containers:" + t,
		label: n ? n + " — Recipientes" : "Recipientes"
	}, ...e.flatMap((e) => [...Nc.filter((t) => e.container.items.some((e) => Pc(e) === t.key)).map((t) => ({
		key: "container-items:" + e.container.id + ":" + t.key,
		label: e.container.name + " — " + t.label
	})), ...Fc(e.children, e.container.id, e.container.name)])] : [];
}
function Ic(e, t = "root") {
	return e.length ? ["containers:" + t, ...e.flatMap((e) => [...Nc.filter((t) => e.container.items.some((e) => Pc(e) === t.key)).map((t) => "container-items:" + e.container.id + ":" + t.key), ...Ic(e.children, e.container.id)])] : [];
}
function Lc({ ctx: e, controls: t, nodes: r }) {
	let [i, a] = f(/* @__PURE__ */ new Set()), [o, s] = f(null), c = e.sheet.containers?.find((e) => e.id === o), l = t.search.trim() !== "";
	function u(e, r) {
		return e.length ? /* @__PURE__ */ h(ts, {
			sectionKey: "containers:" + r,
			title: "Recipientes",
			rows: Zo(e, t.sort, (e) => e.container.name),
			columns: jc,
			controls: t,
			renderRow: (e, r) => {
				let o = e.container, c = l || i.has(o.id);
				return /* @__PURE__ */ h(ns, {
					id: o.id,
					kind: "container",
					name: o.name,
					icon: "other",
					subtitle: nc(o.contentWeight) + (o.unknownItems ? "+" : "") + (o.capacity === void 0 ? "" : " / " + nc(o.capacity)) + " lb",
					columns: r,
					cell: (e) => e === "quantity" ? "1" : nc(o.carriedWeight) + (o.carriedUnknown ? "+" : ""),
					expanded: c,
					onExpand: () => a((e) => {
						let t = new Set(e);
						return t.has(o.id) ? t.delete(o.id) : t.add(o.id), t;
					}),
					onOpen: () => s(o.id),
					afterRow: c && /* @__PURE__ */ g("div", {
						className: "inline-content-view full-height",
						"data-item-id": o.id,
						children: [/* @__PURE__ */ g("div", {
							role: "region",
							"aria-label": o.name,
							className: "flex-column extra-small-gap flex-1 inline-container-view",
							"data-tidy-container-id": o.id,
							children: [t.orderSections([...Nc.flatMap((e) => {
								let n = Zo(o.items.filter((t) => Pc(t) === e.key), t.sort, (e) => e.name), r = "container-items:" + o.id + ":" + e.key;
								return n.length ? [{
									key: r,
									content: /* @__PURE__ */ h(ts, {
										sectionKey: r,
										title: e.label,
										rows: n,
										controls: t,
										columns: jc,
										renderRow: (e, t) => /* @__PURE__ */ h(ns, {
											id: e.id,
											kind: e.kind ?? "other",
											icon: Pc(e),
											name: e.name,
											columns: t,
											cell: (t) => t === "quantity" ? e.quantity : e.weight === void 0 ? "—" : nc(e.weight)
										}, e.id)
									})
								}] : [];
							}), ...e.children.length ? [{
								key: "containers:" + o.id,
								content: u(e.children, o.id)
							}] : []]).map((e) => /* @__PURE__ */ h(n, { children: e.content }, e.key)), o.items.length === 0 && e.children.length === 0 && /* @__PURE__ */ h("div", {
								className: "empty-container",
								children: /* @__PURE__ */ h("span", {
									className: "empty-container-text",
									children: "Recipiente vazio"
								})
							})]
						}), /* @__PURE__ */ h("div", {
							className: "currency-container flexrow flex1 extra-small-gap align-items-center",
							children: Mc.map(({ key: e, abbr: t }) => /* @__PURE__ */ g("label", {
								className: "input-group",
								children: [
									/* @__PURE__ */ h(ya, {
										name: "coin",
										className: "currency " + e
									}),
									/* @__PURE__ */ h("input", {
										type: "text",
										className: "currency-item uninput currency-" + e,
										"aria-label": t,
										value: o.currency[e],
										disabled: !0
									}),
									/* @__PURE__ */ h("span", {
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
	return /* @__PURE__ */ g(m, { children: [u(r, "root"), c && /* @__PURE__ */ h(Dc, {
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
var Rc = [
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
], zc = (e) => e.kind === "weapon" || e.kind === "armor" || e.kind === "magic_item";
function Bc({ ctx: e }) {
	let t = ma("inventory"), { sheet: r, canEdit: i, slots: a } = e, o = Xo(e.character.id, "inventory"), [s, c] = f(!1), [l, u] = f("all"), [d, p] = f(null), m = Vc(e, o, r.inventory.filter((e) => l === "all" || e[l])), _ = l === "all" ? Ac(kc(r.containers ?? []), o.search) : [], v = [...m.map((e) => e.key), ...Ic(_)];
	return /* @__PURE__ */ g("div", {
		...t,
		"aria-label": "Inventário",
		children: [
			/* @__PURE__ */ g($o, {
				controls: o,
				sectionKeys: v,
				configSections: [...Vc(e, {
					...o,
					search: ""
				}).map((e) => ({
					key: e.key,
					label: e.title
				})), ...Fc(kc(r.containers ?? []))],
				placeholder: "Filtrar inventário…",
				children: [/* @__PURE__ */ g("div", {
					className: "button-group",
					role: "group",
					"aria-label": "Filtros de inventário",
					children: [/* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "equipped" ? " active" : ""}`,
						"aria-pressed": l === "equipped",
						onClick: () => u((e) => e === "equipped" ? "all" : "equipped"),
						children: "Equipados"
					}), /* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "attuned" ? " active" : ""}`,
						"aria-pressed": l === "attuned",
						onClick: () => u((e) => e === "attuned" ? "all" : "attuned"),
						children: "Sintonizados"
					})]
				}), i && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-icon-only button-secondary",
					"aria-label": "Adicionar item do compêndio",
					"aria-expanded": s,
					onClick: () => c((e) => !e),
					children: /* @__PURE__ */ h("i", { className: "fas fa-book-atlas" })
				})]
			}),
			/* @__PURE__ */ g("div", {
				className: "tab-content",
				children: [
					/* @__PURE__ */ h(us, {
						ctx: e,
						tab: "inventory",
						search: o.search
					}),
					s && i && /* @__PURE__ */ h("div", {
						className: "tidy5e-embedded-panel",
						children: a.inventoryDrawer ? a.inventoryDrawer({ ctx: e }) : /* @__PURE__ */ h(ac, { ctx: e })
					}),
					r.inventoryLoad && /* @__PURE__ */ h(rc, { load: r.inventoryLoad }),
					!(s && i && a.inventoryDrawer) && a.inventoryContainers?.({ ctx: e }),
					/* @__PURE__ */ g("div", {
						className: "tidy-table-container",
						children: [o.orderSections([...m.map((t) => ({
							key: t.key,
							content: /* @__PURE__ */ h(Hc, {
								ctx: e,
								controls: o,
								sections: [t]
							})
						})), ..._.length ? [{
							key: "containers:root",
							content: /* @__PURE__ */ h(Lc, {
								ctx: e,
								controls: o,
								nodes: _
							})
						}] : []]).map((e) => /* @__PURE__ */ h(n, { children: e.content }, e.key)), !v.length && /* @__PURE__ */ h("div", {
							className: "empty-state-container",
							children: r.inventory.length === 0 && !r.containers?.length ? "O inventário está vazio. Use Adicionar item para buscar no compêndio." : "Nenhum item corresponde à busca."
						})]
					}),
					/* @__PURE__ */ h(tc, {
						ctx: e,
						variant: "inline",
						draft: d,
						setDraft: p
					})
				]
			}),
			/* @__PURE__ */ h(tc, {
				ctx: e,
				variant: "pinned",
				draft: d,
				setDraft: p,
				onBrowse: () => c((e) => !e)
			})
		]
	});
}
function Vc(e, t, n = e.sheet.inventory) {
	return Us(Rc.map(({ kind: e, label: r }) => ({
		key: "inventory:" + e,
		title: r,
		rows: Zo(n.filter((t) => e === "other" ? !Rc.some((e) => e.kind !== "other" && e.kind === t.kind) : t.kind === e), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length), "inventory", t.customSections.assignments, (e) => "item:" + e.instanceId).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((n) => Qo(t.search, n.name, e.title)), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length);
}
function Hc({ ctx: e, controls: t, sections: n }) {
	let { character: r, sheet: i, canEdit: a, actions: o, slots: s } = e, c = a && s.inventoryContainers !== void 0 && e.view.state.combat === null && !r.form, l = pa(), [u, d] = f(null);
	!l && u !== null && d(null);
	let p = i.inventory.find((e) => e.instanceId === u), [_, v] = f(null), [y, b] = f(/* @__PURE__ */ new Set()), x = [{
		key: "quantity",
		label: "Qtd",
		widthRems: 5,
		priority: 2
	}];
	return i.inventoryLoad && x.push({
		key: "weight",
		label: "Peso (lb)",
		widthRems: 5,
		priority: 1
	}), /* @__PURE__ */ g(m, { children: [t.orderSections(n).map((n) => {
		let l = (e) => t.actionKeys("inventory", Oo(jo, {
			editable: a,
			inspect: s.inventoryItemSheet !== void 0,
			read: e.scroll?.spell != null,
			use: e.use !== void 0 && s.itemUseForm !== void 0,
			equip: zc(e),
			attune: e.requiresAttunement
		})), u = Ao(n.rows, l);
		return /* @__PURE__ */ h(ts, {
			sectionKey: n.key,
			title: n.title,
			rows: n.rows,
			columns: x,
			actionWidthRems: u,
			controls: t,
			renderRow: (n, f) => {
				let p = "item:" + n.instanceId, x = c && !n.equipped && !n.attuned && i.pactWeapon?.instanceId !== n.instanceId, S = s.inventoryItemSheet ? () => d(n.instanceId) : void 0, C = a && n.scroll?.spell != null ? () => {
					o.readItem(n.instanceId);
				} : a && n.use !== void 0 && s.itemUseForm ? () => v((e) => e === n.instanceId ? null : n.instanceId) : void 0, w = /* @__PURE__ */ g(m, { children: [
					a && /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Diminuir quantidade",
						disabled: n.quantity <= 1,
						onClick: () => {
							o.setQuantity(n.instanceId, n.quantity - 1);
						},
						children: /* @__PURE__ */ h("i", { className: "fas fa-minus" })
					}),
					/* @__PURE__ */ g("span", {
						className: "font-data-medium",
						children: ["× ", n.quantity]
					}),
					a && /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless button-icon-only",
						"aria-label": "Aumentar quantidade",
						onClick: () => {
							o.setQuantity(n.instanceId, n.quantity + 1);
						},
						children: /* @__PURE__ */ h("i", { className: "fas fa-plus" })
					})
				] }), T = y.has(n.instanceId), E = () => b((e) => {
					let t = new Set(e);
					return t.has(n.instanceId) ? t.delete(n.instanceId) : t.add(n.instanceId), t;
				}), D = n.name + (n.scroll?.spell == null ? "" : ": " + n.scroll.spell), O = [n.scroll?.problem, n.scroll?.checkDc === void 0 ? void 0 : "teste CD " + n.scroll.checkDc].filter(Boolean).join(" · ");
				return /* @__PURE__ */ h(ns, {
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
					summary: /* @__PURE__ */ g("div", {
						className: "flexrow",
						children: [
							/* @__PURE__ */ h("span", { children: "Quantidade:" }),
							w,
							S && /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								"aria-label": "Abrir ficha do item",
								onClick: S,
								children: /* @__PURE__ */ h("i", { className: "fas fa-edit" })
							}),
							n.totalWeight !== void 0 && /* @__PURE__ */ g("span", { children: [
								"Peso: ",
								nc(n.totalWeight),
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
					state: n.requiresAttunement ? /* @__PURE__ */ h("i", {
						title: n.attuned ? "Sintonizado" : "Não sintonizado",
						className: `item-state-indicator ${n.attuned ? "fas fa-sun color-icon-theme-highlight highlighted" : "far fa-sun color-text-lightest"}`
					}) : n.equipped ? /* @__PURE__ */ h("i", {
						className: "fa-solid fa-hand-fist equip-icon color-text-lightest item-state-indicator",
						title: "Equipado"
					}) : void 0,
					columns: f,
					actionWidthRems: u,
					cell: (e) => e === "quantity" ? w : /* @__PURE__ */ h("span", {
						className: "font-data-small",
						title: n.unitWeight === void 0 ? "Peso não informado" : `${nc(n.unitWeight)} lb por unidade`,
						children: n.totalWeight === void 0 ? "—" : nc(n.totalWeight)
					}),
					actions: /* @__PURE__ */ h(Gs, {
						keys: l(n),
						renderers: {
							section: () => /* @__PURE__ */ h(Ws, {
								controls: t,
								id: p,
								name: n.name
							}),
							favorite: () => /* @__PURE__ */ h(rs, {
								active: e.favorites.has(p),
								toggle: () => e.toggleFavorite(p)
							}),
							inspect: () => /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								"aria-label": "Abrir ficha do item",
								onClick: S,
								children: /* @__PURE__ */ h("i", { className: "fas fa-edit" })
							}),
							read: () => /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								title: "Ler pergaminho",
								"aria-label": "ler",
								onClick: () => {
									o.readItem(n.instanceId);
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-scroll color-text-gold" })
							}),
							use: () => /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								title: "Usar item",
								"aria-label": "usar",
								onClick: () => v((e) => e === n.instanceId ? null : n.instanceId),
								children: /* @__PURE__ */ h("i", { className: `fas fa-bolt ${_ === n.instanceId ? "color-text-gold" : "color-text-lightest"}` })
							}),
							equip: () => /* @__PURE__ */ h("button", {
								type: "button",
								role: "checkbox",
								"aria-checked": n.equipped,
								className: "button button-borderless button-icon-only",
								title: n.equipped ? "Desequipar" : "Equipar",
								"aria-label": "equipado",
								onClick: () => {
									o.toggleEquip(n.instanceId, !n.equipped);
								},
								children: /* @__PURE__ */ h("i", { className: `fas fa-shield-alt ${n.equipped ? "color-text-gold" : "color-text-lightest"}` })
							}),
							attune: () => /* @__PURE__ */ h("button", {
								type: "button",
								role: "checkbox",
								"aria-checked": n.attuned,
								className: "button button-borderless button-icon-only",
								title: n.attuned ? "Encerrar sintonia" : "Sintonizar",
								"aria-label": "sintonizado",
								onClick: () => {
									o.toggleAttune(n.instanceId, !n.attuned);
								},
								children: /* @__PURE__ */ h("i", { className: `fas fa-sun ${n.attuned ? "color-text-gold" : "color-text-lightest"}` })
							}),
							remove: () => /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-borderless button-icon-only",
								title: "Remover item",
								"aria-label": "Remover item",
								onClick: () => {
									o.removeItem(n.instanceId);
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-trash color-text-lighter" })
							})
						}
					}),
					afterRow: /* @__PURE__ */ h(m, { children: a && ((n.charges !== void 0 || n.spells !== void 0) && s.itemChargesControl !== void 0 || n.use !== void 0 && _ === n.instanceId && s.itemUseForm !== void 0) && /* @__PURE__ */ g("div", {
						className: "tidy5e-embedded-panel inventory-inline-controls flexrow",
						children: [(n.charges !== void 0 || n.spells !== void 0) && s.itemChargesControl?.({
							ctx: e,
							line: n
						}), n.use !== void 0 && _ === n.instanceId && s.itemUseForm?.({
							ctx: e,
							line: n,
							onDone: () => {
								v(null);
							}
						})]
					}) })
				}, n.instanceId);
			}
		}, n.key);
	}), l && p && s.inventoryItemSheet?.({
		ctx: e,
		line: p,
		onClose: () => d(null)
	})] });
}
//#endregion
//#region src/projeto-rpg/tabs/SpellbookTab.tsx
var Uc = [
	{
		key: "components",
		label: "Componentes",
		widthRems: 5.625,
		priority: 2
	},
	{
		key: "school",
		label: /* @__PURE__ */ h("i", {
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
], Wc = [
	"abjuration",
	"conjuration",
	"divination",
	"enchantment",
	"evocation",
	"illusion",
	"necromancy",
	"transmutation"
], Gc = {
	abj: "abjuration",
	con: "conjuration",
	div: "divination",
	enc: "enchantment",
	evo: "evocation",
	ill: "illusion",
	nec: "necromancy",
	trs: "transmutation"
};
function Kc(e) {
	let t = e.trim().toLowerCase();
	return Wc.find((e) => e === t) ?? (Object.hasOwn(Gc, t) ? Gc[t] : void 0);
}
function qc({ column: e, value: t, concentration: n, ritual: r }) {
	if (e === "school") {
		let e = Kc(t);
		return e ? /* @__PURE__ */ h("span", {
			className: "spell-school-icon",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ h(ya, { name: e })
		}) : t;
	}
	if (e === "components") {
		let e = /^[VSM]+$/i.test(t);
		return /* @__PURE__ */ g("span", {
			className: "spell-components",
			"aria-label": [
				t,
				n ? "Concentração" : "",
				r ? "Ritual" : ""
			].filter(Boolean).join(" · "),
			children: [
				e ? t.toUpperCase().split("").map((e, t) => /* @__PURE__ */ h("span", {
					className: "spell-component",
					children: e
				}, t)) : /* @__PURE__ */ h("span", { children: t }),
				n && /* @__PURE__ */ h("span", {
					className: "spell-component spell-component-special",
					title: "Concentração",
					children: "C"
				}),
				r && /* @__PURE__ */ h("span", {
					className: "spell-component spell-component-special",
					title: "Ritual",
					children: "R"
				})
			]
		});
	}
	return t;
}
function Jc({ ctx: e }) {
	let t = ma("spellbook"), { sheet: n, sheetView: r, canEdit: i, setDetail: a, slots: o } = e, { names: s } = r, c = Xo(e.character.id, "spellbook"), [l, u] = f("all"), d = c.sort === "name" ? "name" : "level", [p, _] = f(!1), [v, y] = f(!1), [b, x] = f(), S = n.spellcasting, { classes: C, granted: w } = S, T = C.length > 0 || w.length > 0 || !!S.castable?.length, E = i && T && (o.concentrationControl !== void 0 || o.spellSlotsControl !== void 0 || o.castSpellForm !== void 0), D = Yc(e, c, l, d), O = Ys(e, c, D), k = (e) => {
		_(!1), x(void 0), O.toggle(e);
	}, A = C.some((e) => e.preparedSpellIds !== void 0);
	return /* @__PURE__ */ g("div", {
		...t,
		children: [/* @__PURE__ */ g($o, {
			controls: c,
			sectionKeys: D.map((e) => e.key),
			configSections: Yc(e, {
				...c,
				search: ""
			}, "all", d).map((e) => ({
				key: e.key,
				label: e.title
			})),
			placeholder: "Filtrar magias…",
			children: [/* @__PURE__ */ g("div", {
				className: "button-group flexrow spellbook-filters",
				role: "group",
				"aria-label": "Filtrar tipo de magia",
				children: [
					/* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "all" ? " active" : ""}`,
						"aria-pressed": l === "all",
						onClick: () => u("all"),
						children: "Todas"
					}),
					S.castable !== void 0 && /* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "ritual" ? " active" : ""}`,
						"aria-pressed": l === "ritual",
						onClick: () => u("ritual"),
						children: "Ritual"
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "concentration" ? " active" : ""}`,
						"aria-pressed": l === "concentration",
						onClick: () => u("concentration"),
						children: "Concentração"
					}),
					A && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "prepared" ? " active" : ""}`,
						"aria-pressed": l === "prepared",
						onClick: () => u("prepared"),
						children: "Preparadas"
					}), /* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === "unprepared" ? " active" : ""}`,
						"aria-pressed": l === "unprepared",
						onClick: () => u("unprepared"),
						children: "Não preparadas"
					})] })
				]
			}), E && /* @__PURE__ */ g("button", {
				type: "button",
				className: `button button-secondary button-toggle spellbook-casting-toggle${p ? " active" : ""}`,
				"aria-expanded": p,
				onClick: () => {
					O.clear(), _((e) => !e), x(void 0);
				},
				children: [
					/* @__PURE__ */ h("i", { className: `fas fa-${p ? "times" : "wand-sparkles"}` }),
					" ",
					/* @__PURE__ */ h("span", { children: p ? "Fechar espaços" : "Espaços & Conjurar" })
				]
			})]
		}), /* @__PURE__ */ g("div", {
			className: "tab-content",
			children: [
				/* @__PURE__ */ h(us, {
					ctx: e,
					tab: "spellbook",
					search: c.search,
					onCast: (e) => {
						O.clear(), x(e), _(!0);
					}
				}),
				p && E && /* @__PURE__ */ g(m, { children: [(o.concentrationControl || o.spellSlotsControl) && /* @__PURE__ */ g("div", {
					className: "tidy5e-embedded-panel",
					children: [o.concentrationControl?.({ ctx: e }), o.spellSlotsControl?.({ ctx: e })]
				}), o.castSpellForm && /* @__PURE__ */ h("div", {
					className: "tidy5e-embedded-panel",
					children: o.castSpellForm({
						ctx: e,
						...b === void 0 ? {} : { spellId: b }
					})
				}, b ?? "all")] }),
				D.length === 0 && /* @__PURE__ */ h("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ h("span", {
						className: "color-text-lighter font-default-medium",
						children: T ? "Nenhuma magia encontrada." : "Este personagem ainda não possui conjuração ou magias concedidas."
					})
				}),
				/* @__PURE__ */ h(Xc, {
					ctx: e,
					controls: c,
					sections: D,
					castingRowKey: O.key,
					onCastRow: k
				}),
				C.length > 0 && /* @__PURE__ */ h("div", {
					className: `sheet-footer spellbook-footer flexrow${C.length > 1 ? " multiclass" : ""}`,
					children: /* @__PURE__ */ h("div", {
						className: `sheet-footer-left spellcasting-cards flexcol${v ? " collapse-spellcasting-cards compact" : ""}`,
						children: C.map((t) => {
							let n = e.abilities.find((e) => e.key === t.ability), r = n?.label ?? Di[t.ability].short.toUpperCase(), i = t.preparedSpellIds?.length;
							return [!1, !0].map((e) => /* @__PURE__ */ g("div", {
								className: `spellcasting-class-card${e ? " compact" : ""} flexrow${C.length > 1 ? " multiclass" : ""}`,
								"data-ability": t.ability,
								children: [/* @__PURE__ */ h("div", {
									className: "header flexshrink",
									children: /* @__PURE__ */ h("button", {
										type: "button",
										className: "unbutton name font-title-small",
										"aria-expanded": !v,
										onClick: () => y((e) => !e),
										children: Ii(t.classId, s)
									})
								}), /* @__PURE__ */ g("div", {
									className: "info pills flex1",
									children: [
										!e && /* @__PURE__ */ h("div", {
											className: "spellcasting-ability pill pill-medium hide-collapsed",
											children: r
										}),
										/* @__PURE__ */ g("div", {
											className: e ? "" : "pill pill-medium",
											title: r,
											children: [/* @__PURE__ */ h("span", {
												className: "label font-label-medium color-text-lighter",
												children: e ? Di[t.ability].short.toUpperCase() : "Atributo"
											}), n && /* @__PURE__ */ g("span", {
												className: "value",
												children: [/* @__PURE__ */ h("span", {
													className: "sign font-label-medium color-text-lightest",
													children: n.mod.sign
												}), /* @__PURE__ */ h("span", {
													className: "font-data-medium",
													children: n.mod.value
												})]
											})]
										}),
										e && /* @__PURE__ */ h("div", { className: "divider-dot hide-tiny" }),
										/* @__PURE__ */ g("button", {
											type: "button",
											className: e ? "unbutton hide-tiny" : "pill pill-medium interactive",
											title: "Ver conta do ataque mágico",
											onClick: () => a({
												title: `Ataque mágico (${Ii(t.classId, s)})`,
												stat: t.attack,
												signedTotal: !0
											}),
											children: [/* @__PURE__ */ h("span", {
												className: "label font-label-medium color-text-lighter",
												children: "Ataque"
											}), /* @__PURE__ */ h("span", {
												className: "value font-data-medium",
												children: Li(t.attack.total)
											})]
										}),
										e && /* @__PURE__ */ h("div", { className: "divider-dot" }),
										/* @__PURE__ */ g("button", {
											type: "button",
											className: e ? "unbutton" : "pill pill-medium interactive",
											title: "Ver conta da CD de magia",
											onClick: () => a({
												title: `CD de magia (${Ii(t.classId, s)})`,
												stat: t.saveDc,
												signedTotal: !1
											}),
											children: [/* @__PURE__ */ h("span", {
												className: "label font-label-medium color-text-lighter",
												children: "CD"
											}), /* @__PURE__ */ h("span", {
												className: "value font-data-medium",
												children: t.saveDc.total
											})]
										}),
										/* @__PURE__ */ g("div", {
											className: `pill pill-medium hide-collapsed${e ? " prepared hide-tiny" : ""}`,
											children: [e ? /* @__PURE__ */ h("i", {
												className: "fa-solid fa-book",
												"aria-label": "Preparadas"
											}) : /* @__PURE__ */ h("span", {
												className: "label font-label-medium color-text-lighter",
												children: "Preparadas"
											}), /* @__PURE__ */ g("span", {
												className: "value preparations",
												children: [i !== void 0 && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
													className: "count font-data-medium",
													children: i
												}), /* @__PURE__ */ h("span", {
													className: "separator font-default-medium color-text-gold",
													children: "/"
												})] }), /* @__PURE__ */ h("span", {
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
function Yc(e, t, n = "all", r = t.sort === "name" ? "name" : "level") {
	return Us(is(e.sheet.spellcasting, e.sheetView.names, "", n, r, e.sheetView.spellDetails).flatMap((e) => {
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
function Xc(e) {
	let { ctx: t } = e, n = t.sheet.spellcasting.classes.find((e) => e.classId === "wizard"), r = t.character.wizardPreparation;
	if (!n || !r || n.preparedSpellIds === void 0 || !t.canEdit) return /* @__PURE__ */ h("div", {
		className: "tidy-table-container",
		children: /* @__PURE__ */ h(Qc, {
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
	return /* @__PURE__ */ h(Zc, {
		...e,
		wizard: n,
		revision: r.revision,
		allowed: i
	}, a);
}
function Zc({ wizard: e, revision: t, allowed: n, ...r }) {
	let { ctx: i } = r, [a, o] = f(() => new Set((e.preparedSpellIds ?? []).filter((t) => e.spells.includes(t)))), [s, c] = f(!1), [l, u] = f(!1), [d, p] = f(null), _ = as(e.spells, e.preparedSpells), v = os(e.spells, e.preparedSpells, a), y = {
		selected: a,
		disabled: (e) => !n || s || l || !a.has(e) && a.size >= _,
		toggle: (t) => {
			!n || s || l || o((n) => ss(e.spells, e.preparedSpells, n, t));
		}
	}, b = async () => {
		if (!(!n || s || l || v === void 0)) {
			c(!0), p(null);
			try {
				let e = await i.adapter.dispatch({
					kind: "spell.prepare_wizard",
					data: {
						characterId: i.character.id,
						expectedRevision: t,
						spellIds: v
					}
				});
				e ? p(e) : u(!0);
			} finally {
				c(!1);
			}
		}
	};
	return /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ g("div", {
			className: "items-action-bar flexrow",
			role: "group",
			"aria-label": "Preparação do Mago",
			children: [
				/* @__PURE__ */ g("span", {
					className: "font-label-medium",
					children: [
						"Preparação do Mago (",
						a.size,
						"/",
						_,
						")"
					]
				}),
				!n && /* @__PURE__ */ h("span", {
					className: "color-text-lighter",
					children: i.view.state.combat === null ? "Aguarde o próximo descanso longo." : "Preparação indisponível em combate."
				}),
				n && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary",
					disabled: s || l || v === void 0,
					onClick: () => {
						b();
					},
					children: "Salvar preparação"
				}),
				n && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary",
					disabled: s || l,
					onClick: () => {
						o(new Set((e.preparedSpellIds ?? []).filter((t) => e.spells.includes(t)))), p(null);
					},
					children: "Cancelar alterações"
				}),
				l && /* @__PURE__ */ h("span", {
					role: "status",
					children: "Preparação enviada ao Host."
				})
			]
		}),
		d && /* @__PURE__ */ h("div", {
			role: "alert",
			children: d
		}),
		/* @__PURE__ */ h("div", {
			className: "tidy-table-container",
			children: /* @__PURE__ */ h(Qc, {
				...r,
				preparation: y,
				showSlotHeaders: !0
			})
		})
	] });
}
function Qc({ ctx: e, controls: t, sections: n, castingRowKey: r, onCastRow: i, preparation: a, showSlotHeaders: o = !1 }) {
	let { sheetView: s, canEdit: c, slots: l } = e, u = e.sheet.spellcasting, [p, _] = f(/* @__PURE__ */ new Set()), [v, y] = f(/* @__PURE__ */ new Set()), [b, x] = f(null), S = d(/* @__PURE__ */ new Set()), C = t.orderSections(n), w = o ? ps(fs(u, e.character.spellSlotsSpent), C) : [], T = async (t, n) => {
		let r = ms(e.character.id, t, n, c);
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
	}, E = (t) => /* @__PURE__ */ g("div", {
		className: "flexrow flexshrink",
		children: [/* @__PURE__ */ h(ds, {
			pool: t,
			canEdit: c,
			busy: v.has(t.key),
			onChange: (e) => {
				T(t, e);
			}
		}), /* @__PURE__ */ h(rs, {
			active: e.favorites.has("slot:" + t.key),
			toggle: () => e.toggleFavorite("slot:" + t.key)
		})]
	}), D = (e, n) => t.actionKeys("spell", Oo(Po, {
		cast: qs(n, c, !!l.castSpellForm, u.canCast),
		prepare: !!(a && cs(e.key, n))
	}));
	return /* @__PURE__ */ g(m, { children: [
		b && /* @__PURE__ */ h("div", {
			role: "alert",
			children: b
		}),
		w.filter((e) => e.sectionKey === void 0).map(({ pool: e }) => /* @__PURE__ */ h("section", {
			className: "tidy-table spell-section",
			"data-tidy-sheet-part": "spell-slot-pool",
			"data-slot-pool": e.key,
			children: /* @__PURE__ */ h("header", {
				className: "tidy-table-header-row theme-dark spell-method method-spell",
				children: /* @__PURE__ */ g("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [/* @__PURE__ */ h("h3", { children: e.label }), E(e)]
				})
			})
		}, e.key)),
		C.map((n) => {
			let o = Ao(n.rows, (e) => D(n, e)), d = w.find((e) => e.sectionKey === n.key);
			return /* @__PURE__ */ h(ts, {
				sectionKey: n.key,
				title: n.title,
				rows: n.rows,
				headerEnd: d && E(d.pool),
				className: `spell-section${n.key.startsWith("spell:grant:") ? " granted-spells" : ""}`,
				columns: Uc,
				controls: t,
				actionWidthRems: o,
				renderRow: (d, f) => {
					let m = Ks(n.key, d), g = p.has(m), v = s.spellDetails?.[d.id], y = s.details?.[d.id], b = [
						d.sourceLabel ?? n.title,
						d.ritual ? "Ritual" : "",
						d.concentration ? "Concentração" : "",
						d.prepared === !0 ? "Preparada" : d.prepared === !1 ? "Não preparada" : ""
					].filter(Boolean).join(" · "), x = () => _((e) => {
						let t = new Set(e);
						return t.has(m) ? t.delete(m) : t.add(m), t;
					}), S = qs(d, c, !!l.castSpellForm, u.canCast) ? () => i(m) : void 0, C = !!S && r === m, w = l.castSpellForm;
					return /* @__PURE__ */ h(ns, {
						id: d.id,
						kind: "spell",
						className: "spellbook-entry",
						name: d.name,
						icon: "spell",
						image: v?.image ?? void 0,
						subtitle: b,
						expanded: g,
						onExpand: x,
						onUse: S,
						columns: f,
						actionWidthRems: o,
						cell: (e) => {
							let t = Uc.find((t) => t.key === e)?.key;
							return t ? /* @__PURE__ */ h(qc, {
								column: t,
								value: v?.[t] ?? "—",
								concentration: d.concentration,
								ritual: d.ritual
							}) : null;
						},
						summary: y ?? "Descrição não disponibilizada pelo Host.",
						afterRow: C && w ? /* @__PURE__ */ h(hs, {
							spellName: d.name,
							onClose: () => i(m),
							children: w({
								ctx: e,
								spellId: d.id
							})
						}, m) : void 0,
						actions: /* @__PURE__ */ h(Gs, {
							keys: D(n, d),
							renderers: {
								prepare: () => a && /* @__PURE__ */ h("button", {
									type: "button",
									className: "tidy-table-button button button-borderless button-icon-only",
									"aria-label": `Preparar magia: ${d.name}`,
									"aria-pressed": a.selected.has(d.id),
									title: a.selected.has(d.id) ? "Preparada (seleção)" : "Não preparada (seleção)",
									disabled: a.disabled(d.id),
									onClick: () => a.toggle(d.id),
									children: /* @__PURE__ */ h("i", {
										"aria-hidden": "true",
										className: `spell-row-icon method-spell can-prepare fa-solid fa-book ${a.selected.has(d.id) ? "prepared" : "unprepared"}`
									})
								}),
								section: () => /* @__PURE__ */ h(Ws, {
									controls: t,
									id: "spell:" + d.id,
									name: d.name
								}),
								favorite: () => /* @__PURE__ */ h(rs, {
									active: e.favorites.has("spell:" + d.id),
									toggle: () => e.toggleFavorite("spell:" + d.id)
								}),
								cast: () => /* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-borderless button-icon-only",
									disabled: !S,
									"aria-expanded": C,
									"aria-label": `Opções de conjuração: ${d.name}`,
									onClick: S,
									children: /* @__PURE__ */ h("i", { className: "fas fa-wand-sparkles" })
								})
							}
						})
					}, m);
				}
			}, n.key);
		})
	] });
}
//#endregion
//#region src/projeto-rpg/tabs/ActionsTab.tsx
var $c = [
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
function el(e, t) {
	return Us([{
		key: "attacks",
		title: "Ataques",
		rows: [...e.sheet.attacks]
	}], "attack", t.customSections.assignments, (e) => "attack:" + e.instanceId).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((n) => Qo(t.search, n.name, e.title)), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length);
}
function tl({ ctx: e, controls: t, section: n }) {
	let { roller: r, setDetail: i, sheet: a } = e, { rows: o } = n, [s, c] = f(/* @__PURE__ */ new Set()), l = t.actionKeys("attack", Oo(Mo, r !== void 0)), u = Ao(o, () => l), d = a.attackAction;
	return /* @__PURE__ */ h(ts, {
		sectionKey: n.key,
		title: /* @__PURE__ */ g(m, { children: [n.title, n.key === "attacks" && d && d.attacks > 1 ? " · " + d.attacks + " por ação" : ""] }),
		rows: o,
		columns: $c,
		controls: t,
		actionWidthRems: u,
		renderRow: (n, a) => {
			let o = n.damage.bonus.total, d = `${n.damage.dice}${o === 0 ? "" : Li(o)} ${Ri(n.damage.type).toLowerCase()}`, f = n.extraDamage.map((e) => `+${e.dice} ${Ri(e.type).toLowerCase()}`).join(" "), p = n.range ? `${n.range.normal}/${n.range.long} ft` : `${n.reach} ft`, _ = "attack:" + n.instanceId, v = [
				n.proficient ? "" : "Sem proficiência",
				n.pact ? "Arma do pacto" : "",
				n.mastery?.available ? "Maestria: " + Fi(n.mastery.property) : "",
				n.versatileDice ? "Versátil (" + n.versatileDice + ")" : ""
			].filter(Boolean).join(" · "), y = s.has(n.instanceId);
			return /* @__PURE__ */ h(ns, {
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
				summary: /* @__PURE__ */ g(m, { children: [
					/* @__PURE__ */ g("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => i({
							title: "Ataque: " + n.name,
							stat: n.attack,
							signedTotal: !0
						}),
						children: ["Acerto ", Li(n.attack.total)]
					}),
					/* @__PURE__ */ g("button", {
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
					/* @__PURE__ */ g("span", { children: [" · Alcance ", p] })
				] }),
				columns: a,
				actionWidthRems: u,
				cell: (e) => e === "roll" ? /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => i({
						title: "Ataque: " + n.name,
						stat: n.attack,
						signedTotal: !0
					}),
					children: Li(n.attack.total)
				}) : e === "formula" ? /* @__PURE__ */ g("button", {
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
				}) : p,
				actions: /* @__PURE__ */ h(Gs, {
					keys: l,
					renderers: {
						section: () => /* @__PURE__ */ h(Ws, {
							controls: t,
							id: _,
							name: n.name
						}),
						favorite: () => /* @__PURE__ */ h(rs, {
							active: e.favorites.has(_),
							toggle: () => e.toggleFavorite(_)
						}),
						attack: () => /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "atacar",
							title: "Rolar ataque",
							onClick: () => r?.attack(n),
							children: /* @__PURE__ */ h("i", { className: "fas fa-dice-d20" })
						}),
						damage: () => /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Rolar dano",
							onClick: () => r?.damage(n.instanceId, !1),
							children: /* @__PURE__ */ h("i", { className: "fas fa-dice" })
						}),
						critical: () => /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Rolar dano crítico",
							onClick: () => {
								r && r.damage(n.instanceId, !0);
							},
							children: /* @__PURE__ */ h("i", { className: "fas fa-burst" })
						})
					}
				})
			}, n.instanceId);
		}
	});
}
function nl({ ctx: e }) {
	let t = ma("actions"), { character: r, sheet: i, view: a, canEdit: o, slots: s } = e, c = Xo(e.character.id, "actions"), [l, u] = f("all"), [d, p] = f(), m = a.state.combat?.combatants.some((e) => a.state.tokens[e.tokenId]?.characterId === r.id) ?? !1, _ = Object.values(a.state.tokens).filter((e) => e.mapId === a.state.activeMapId && e.characterId !== r.id).map((e) => ({
		id: e.id,
		name: e.name
	})), v = Hi(i.hpMax.total, r.hp), y = s.hitDiceControl !== void 0 || s.resourcesControl !== void 0 || s.heldInspiration !== void 0, b = l === "all" || l === "attacks" ? el(e, c) : [], x = l === "all" || l === "inventory" ? Vc(e, c, i.inventory.filter((e) => e.use !== void 0 || e.scroll?.spell != null || e.charges !== void 0 || e.spells !== void 0)) : [], S = l === "all" || l === "spells" ? Yc(e, c) : [], C = Ys(e, c, S), w = (e) => {
		p(void 0), C.toggle(e);
	}, T = l === "all" || l === "features" ? Xs(e, c) : [], E = [
		...b.map((e) => e.key),
		...x.map((e) => e.key),
		...S.map((e) => e.key),
		...T.map((e) => e.key)
	], D = [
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
	return /* @__PURE__ */ g("div", {
		...t,
		children: [
			/* @__PURE__ */ h($o, {
				controls: c,
				sectionKeys: E,
				configSections: [
					...el(e, {
						...c,
						search: ""
					}).map((e) => ({
						key: e.key,
						label: e.title
					})),
					...Vc(e, {
						...c,
						search: ""
					}, i.inventory.filter((e) => e.use !== void 0 || e.scroll?.spell != null || e.charges !== void 0 || e.spells !== void 0)).map((e) => ({
						key: e.key,
						label: e.title
					})),
					...Yc(e, {
						...c,
						search: ""
					}).map((e) => ({
						key: e.key,
						label: e.title
					})),
					...Xs(e, {
						...c,
						search: ""
					}).map((e) => ({
						key: e.key,
						label: e.title
					}))
				],
				placeholder: "Filtrar ataques e ações…",
				children: /* @__PURE__ */ h("div", {
					className: "button-group",
					role: "group",
					"aria-label": "Filtrar ações",
					children: D.map(({ key: e, label: t }) => /* @__PURE__ */ h("button", {
						type: "button",
						className: `button button-secondary button-toggle${l === e ? " active" : ""}`,
						"aria-pressed": l === e,
						onClick: () => u((t) => t === e ? "all" : e),
						children: t
					}, e))
				})
			}),
			o && s.rollToolbar && /* @__PURE__ */ h("div", {
				className: "tidy5e-roll-toolbar-bar tidy5e-embedded-panel",
				children: s.rollToolbar({
					ctx: e,
					targets: _
				})
			}),
			/* @__PURE__ */ g("div", {
				className: "tab-content",
				children: [
					/* @__PURE__ */ h(us, {
						ctx: e,
						tab: "actions",
						search: c.search,
						onCast: (e) => {
							C.clear(), p(e);
						}
					}),
					d !== void 0 && o && s.castSpellForm && /* @__PURE__ */ g("div", {
						className: "tidy5e-embedded-panel",
						children: [/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Fechar conjuração",
							onClick: () => p(void 0),
							children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
						}), /* @__PURE__ */ h("div", { children: s.castSpellForm({
							ctx: e,
							spellId: d
						}) }, d)]
					}),
					/* @__PURE__ */ g("div", {
						className: "tidy-table-container",
						children: [
							E.length === 0 && /* @__PURE__ */ h("div", {
								className: "empty-state-container empty-state-description",
								children: "Nenhuma ação encontrada."
							}),
							c.orderSections([
								...b.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ h(tl, {
										ctx: e,
										controls: c,
										section: t
									})
								})),
								...x.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ h(Hc, {
										ctx: e,
										controls: c,
										sections: [t]
									})
								})),
								...S.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ h(Qc, {
										ctx: e,
										controls: c,
										sections: [t],
										castingRowKey: C.key,
										onCastRow: w
									})
								})),
								...T.map((t) => ({
									key: t.key,
									content: /* @__PURE__ */ h(Zs, {
										ctx: e,
										controls: c,
										sections: [t]
									})
								}))
							]).map((e) => /* @__PURE__ */ h(n, { children: e.content }, e.key)),
							s.deathSavesPanel?.({
								ctx: e,
								currentHp: v,
								inCombat: m
							}),
							y && /* @__PURE__ */ g("div", {
								className: "tidy5e-embedded-panel",
								children: [
									/* @__PURE__ */ h("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.4rem" },
										children: "Recursos & Dados de Vida"
									}),
									s.hitDiceControl && /* @__PURE__ */ h("div", {
										style: { marginBottom: "0.5rem" },
										children: s.hitDiceControl({ ctx: e })
									}),
									s.resourcesControl?.({ ctx: e }),
									s.heldInspiration?.({ ctx: e })
								]
							}),
							o && s.featureUses && /* @__PURE__ */ h("div", {
								className: "tidy5e-embedded-panel",
								children: s.featureUses({ ctx: e })
							}),
							o && a.state.activeMapId !== null && s.saveEffectForm && /* @__PURE__ */ h("div", {
								className: "tidy5e-embedded-panel",
								children: s.saveEffectForm({
									ctx: e,
									targets: _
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
//#region src/projeto-rpg/components/SavingThrowsCard.tsx
function rl({ ctx: e, ability: t, order: n }) {
	let { openMenu: r } = ua(), [i] = Se("useContextMenu"), a = "Salvaguarda de " + t.label, o = () => e.setDetail({
		title: a,
		stat: t.saveStat,
		signedTotal: !0
	}), s = () => {
		e.canEdit && e.actions.rollSave(t.key);
	}, c = e.canEdit ? e.roller?.rollWithMode : void 0, l = (n) => {
		!i || !e.canEdit ? (n.preventDefault(), o()) : r(n, Oa({
			label: a,
			canRoll: e.canEdit,
			onRollNormal: s,
			onInspect: o,
			onRollAdvantage: c ? () => c({
				kind: "save",
				ability: t.key
			}, "advantage") : void 0,
			onRollDisadvantage: c ? () => c({
				kind: "save",
				ability: t.key
			}, "disadvantage") : void 0
		}), e.theme);
	};
	return /* @__PURE__ */ g("li", {
		style: { order: n },
		className: "aux-config",
		children: [
			/* @__PURE__ */ h(xs, {
				value: +!!t.saveProficient,
				name: t.label
			}),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless use-ability-roll-button",
				"data-tidy-sheet-part": "ability-save-roller",
				"data-has-roll-modes": "",
				"data-action": "roll",
				"data-type": "save",
				"data-ability": t.key,
				disabled: !e.canEdit,
				onClick: s,
				onContextMenu: l,
				"aria-label": a,
				children: t.label
			}),
			/* @__PURE__ */ g("button", {
				type: "button",
				className: "modifier button button-borderless",
				title: "Ver a conta",
				"aria-label": "Ver modificadores de " + a,
				onClick: o,
				onContextMenu: l,
				children: [/* @__PURE__ */ h("span", {
					className: "font-label-medium color-text-lightest",
					children: t.save.sign
				}), /* @__PURE__ */ h("span", {
					className: "font-data-medium",
					children: t.save.value
				})]
			}),
			/* @__PURE__ */ h(Ss, {
				ctx: e,
				ability: t
			})
		]
	});
}
function il({ ctx: e }) {
	let t = pa(), n = e.slots.concentrationControl, r = e.canEdit && e.unlocked && t && !!n, i = d(null), a = c(), [o, l] = f(!1), u = () => {
		i.current?.close(), l(!1);
	};
	return s(() => {
		let e = i.current;
		return r || (e?.close(), l(!1)), () => {
			e?.close(), l(!1);
		};
	}, [r]), !r || !n ? null : /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless button-icon-only aux-config-target",
		"data-action": "showConfiguration",
		"data-config": "ability",
		"data-ability": "concentration",
		"aria-label": "Configurar concentração",
		title: "Configurar concentração",
		"aria-haspopup": "dialog",
		"aria-expanded": o,
		onClick: () => {
			i.current && !i.current.open && (i.current.showModal(), l(!0));
		},
		children: /* @__PURE__ */ h("i", {
			className: "fa-solid fa-cog",
			"aria-hidden": "true"
		})
	}), /* @__PURE__ */ g("dialog", {
		ref: i,
		className: "tidy-skill-config",
		"aria-labelledby": a,
		onClose: () => l(!1),
		onCancel: (e) => {
			e.preventDefault(), e.stopPropagation(), u();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), u());
		},
		children: [
			/* @__PURE__ */ h("h2", {
				id: a,
				children: "Concentração"
			}),
			/* @__PURE__ */ h("p", { children: "O Host resolve as salvaguardas de concentração ao sofrer dano. A rolagem manual é apenas uma salvaguarda de Constituição." }),
			o && /* @__PURE__ */ h(D, {
				id: "concentration-configuration",
				context: e,
				render: () => n({ ctx: e })
			}),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-secondary",
				onClick: u,
				children: "Fechar"
			})
		]
	})] });
}
function al({ ctx: e }) {
	let t = e.abilities.find((e) => e.key === "con"), { openMenu: n } = ua(), [r] = Se("useContextMenu"), i = "Rolagem manual de Constituição; o Host resolve testes de concentração ao sofrer dano.", a = () => {
		t && e.setDetail({
			title: "Salvaguarda de Constituição (base)",
			stat: t.saveStat,
			signedTotal: !0
		});
	}, o = () => {
		e.canEdit && e.actions.rollConcentration();
	}, s = e.canEdit ? e.roller?.rollWithMode : void 0, c = (t) => {
		!r || !e.canEdit ? (t.preventDefault(), a()) : n(t, Oa({
			label: "Constituição (manual)",
			canRoll: e.canEdit,
			onRollNormal: o,
			onInspect: a,
			onRollAdvantage: s ? () => s({
				kind: "save",
				ability: "con"
			}, "advantage") : void 0,
			onRollDisadvantage: s ? () => s({
				kind: "save",
				ability: "con"
			}, "disadvantage") : void 0
		}), e.theme);
	};
	return /* @__PURE__ */ g("li", {
		style: { order: 50 },
		className: "aux-config",
		children: [
			e.isConcentrating ? /* @__PURE__ */ h("i", {
				className: "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse",
				"aria-label": "Concentração ativa",
				title: e.character.concentration?.name,
				style: { fontSize: "var(--icon-size)" }
			}) : /* @__PURE__ */ h("i", {
				className: "fas fa-head-side-brain color-text-gold",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ g("button", {
				type: "button",
				className: "button button-borderless use-ability-roll-button",
				"data-tidy-sheet-part": "ability-save-roller",
				"data-has-roll-modes": "",
				disabled: !e.canEdit,
				title: i,
				"aria-label": "Concentração. " + i,
				onClick: o,
				onContextMenu: c,
				children: ["Concentração", e.isConcentrating ? " (Ativa)" : ""]
			}),
			/* @__PURE__ */ g("button", {
				type: "button",
				className: "modifier button button-borderless",
				disabled: !t,
				title: "Modificador base de Constituição",
				onClick: a,
				onContextMenu: c,
				children: [/* @__PURE__ */ h("span", {
					className: "font-label-medium color-text-lightest",
					children: e.concentrationSave.sign
				}), /* @__PURE__ */ h("span", {
					className: "font-data-medium",
					children: e.concentrationSave.value
				})]
			}),
			/* @__PURE__ */ h(il, { ctx: e })
		]
	});
}
function ol({ ctx: e }) {
	let t = Math.floor(e.abilities.length / 2), { spellcasting: n } = e.sheet, r = e.isConcentrating || n.classes.length > 0 || n.granted.length > 0 || n.concentration.length > 0 || !!n.castable?.length;
	return /* @__PURE__ */ g(wa, {
		className: "saving-throws card",
		children: [/* @__PURE__ */ g("div", {
			className: "card-header use-ability-header flexrow",
			children: [
				/* @__PURE__ */ h("i", {
					className: "fa-solid fa-shield-heart color-icon-diminished",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ h("h3", {
					className: "font-label-medium",
					children: "Salvaguardas"
				}),
				/* @__PURE__ */ h("span", {
					className: "modifier-label color-text-lightest font-default-medium flexshrink",
					children: "Mod."
				})
			]
		}), /* @__PURE__ */ g("ul", {
			className: "saving-throws-ability-column unlist use-ability-list",
			children: [
				e.abilities.slice(0, t).map((t, n) => /* @__PURE__ */ h(rl, {
					ctx: e,
					ability: t,
					order: 2 * n + 1
				}, t.key)),
				e.abilities.slice(t).map((t, n) => /* @__PURE__ */ h(rl, {
					ctx: e,
					ability: t,
					order: 2 * n + 2
				}, t.key)),
				r && /* @__PURE__ */ h(al, { ctx: e })
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/AttributesTab.tsx
function sl({ ctx: e }) {
	let t = ma("attributes"), { character: n, theme: r } = e, { openMenu: i } = ua(), { pins: a, togglePin: o } = ro(n.id);
	return /* @__PURE__ */ h("div", {
		...t,
		children: /* @__PURE__ */ g("div", {
			className: "tab-content",
			children: [a.length > 0 && /* @__PURE__ */ g("section", {
				className: "tidy-table",
				"data-tidy-section-key": "pins",
				children: [/* @__PURE__ */ h("header", {
					className: "tidy-table-header-row theme-dark",
					children: /* @__PURE__ */ g("div", {
						className: "tidy-table-header-cell header-label-cell primary",
						children: [/* @__PURE__ */ g("h3", { children: [/* @__PURE__ */ h("i", { className: "fas fa-thumbtack" }), " Fixados na Ficha"] }), /* @__PURE__ */ h("span", {
							className: "table-header-count",
							children: a.length
						})]
					})
				}), /* @__PURE__ */ h("div", {
					className: "item-table-body",
					style: {
						display: "grid",
						gridTemplateColumns: "repeat(auto-fill, minmax(12rem, 1fr))",
						gap: "0.45rem",
						padding: "0.5rem"
					},
					children: a.map((e) => /* @__PURE__ */ h(Go, {
						title: e.label,
						subtitle: e.subtitle,
						badge: e.badge,
						onUnpin: () => {
							o(e);
						},
						onContextMenu: (t) => {
							i(t, ka({ onRemoveFavorite: () => {
								o(e);
							} }), r);
						}
					}, e.id))
				})]
			}), /* @__PURE__ */ g("div", {
				className: "columns",
				children: [/* @__PURE__ */ h("div", {
					className: "attributes-column",
					children: /* @__PURE__ */ h(Ts, {
						ctx: e,
						showFiligree: !0
					})
				}), /* @__PURE__ */ g("div", {
					className: "attributes-column",
					children: [/* @__PURE__ */ h(ol, { ctx: e }), /* @__PURE__ */ g("section", {
						className: "character-traits",
						children: [/* @__PURE__ */ h("div", {
							className: "flexrow space-between character-traits-header",
							children: /* @__PURE__ */ g("div", {
								className: "character-traits-title",
								children: [/* @__PURE__ */ h("h3", {
									className: "font-title-small",
									children: "Traços do Personagem"
								}), /* @__PURE__ */ h(xo, {})]
							})
						}), /* @__PURE__ */ h(Es, {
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
var cl = () => ({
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
}), ll = (e, t, n) => Number.isSafeInteger(e) && e >= t && e <= n, ul = (e) => e >= 17 ? 6 : e >= 13 ? 5 : e >= 9 ? 4 : e >= 5 ? 2 : 0;
function dl(e) {
	switch (e.kind) {
		case "manual": return "Resultado manual";
		case "gold": return `${e.gp} PO`;
		case "defenders": return `${e.count} defensor(es)`;
		case "item": return `${e.quantity} × ${e.itemId}`;
	}
}
function fl(e) {
	let { reward: t } = e;
	return !!e.name.trim() && ll(e.minimumLevel, 1, 20) && ll(e.hirelings, 0, 100) && ll(e.costGp, 0, 1e6) && ll(e.days, 0, 3650) && ll(e.orderCostGp, 0, 1e6) && (e.kind === "basic" ? e.order === null && t.kind === "manual" && e.orderCostGp === 0 : e.minimumLevel >= 5 && e.hirelings > 0 && e.order !== null) && (t.kind !== "gold" || ll(t.gp, 1, 1e6)) && (t.kind !== "defenders" || e.order === "Recruit" && ll(t.count, 1, 100)) && (t.kind !== "item" || !!t.itemId.trim() && ll(t.quantity, 1, 9999));
}
function pl({ catalog: e, bastion: t, busy: n, combat: r, level: i, run: a }) {
	let o = Object.values(e), [s, c] = f(""), l = e[s], [u, d] = f(null), p = t.facilities.filter((e) => e.kind === "special").length, _ = !!u && u.id !== null && e[u.id]?.revision !== u.revision, v = !!l && i >= l.minimumLevel && t.facilities.length < 24 && (l.kind === "basic" || p < ul(i)), y = (e) => d((t) => t && {
		...t,
		details: {
			...t.details,
			...e
		}
	}), b = (e) => {
		if (!e) {
			d({
				id: null,
				revision: null,
				details: cl()
			});
			return;
		}
		let { id: t, revision: n, ...r } = e;
		d({
			id: t,
			revision: n,
			details: r
		});
	};
	return /* @__PURE__ */ g("details", {
		className: "tidy5e-embedded-panel",
		children: [
			/* @__PURE__ */ g("summary", { children: [
				"Catálogo de instalações (",
				o.length,
				"/40)"
			] }),
			/* @__PURE__ */ g("p", {
				className: "color-text-lighter",
				children: [
					"Modelos da campanha (não catálogo oficial). Nível ",
					i,
					" · Instalações especiais: ",
					p,
					"/",
					ul(i),
					". As regras são copiadas ao adquirir uma instalação."
				]
			}),
			/* @__PURE__ */ g("label", { children: ["Modelo", /* @__PURE__ */ g("select", {
				value: s,
				disabled: n || u !== null,
				onChange: (e) => c(e.target.value),
				children: [/* @__PURE__ */ h("option", {
					value: "",
					children: "Selecionar…"
				}), o.map((e) => /* @__PURE__ */ g("option", {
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
			l && /* @__PURE__ */ g("p", { children: [
				l.kind === "special" ? "Especial" : "Básica",
				" · ",
				l.days,
				" dia(s) · ",
				l.hirelings,
				" ajudante(s) · ",
				l.order ?? "Sem ordem",
				" · ",
				dl(l.reward),
				" · Custo por ordem: ",
				l.orderCostGp,
				" PO"
			] }),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [
					/* @__PURE__ */ h("button", {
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
					/* @__PURE__ */ h("button", {
						type: "button",
						disabled: n || u !== null || o.length >= 40,
						onClick: () => b(),
						children: "Novo modelo"
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						disabled: n || !l || u !== null,
						onClick: () => {
							l && b(l);
						},
						children: "Editar modelo"
					}),
					/* @__PURE__ */ h("button", {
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
			u && /* @__PURE__ */ g("form", {
				className: "flexcol",
				style: { gap: "0.4rem" },
				onSubmit: (e) => {
					if (e.preventDefault(), n || _ || !fl(u.details)) return;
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
						e && d(null);
					});
				},
				children: [
					_ && /* @__PURE__ */ h("p", {
						role: "alert",
						children: "Modelo alterado ou removido. Descarte o rascunho."
					}),
					/* @__PURE__ */ g("fieldset", {
						disabled: n || _,
						className: "flexcol",
						children: [
							/* @__PURE__ */ g("label", { children: ["Nome", /* @__PURE__ */ h("input", {
								required: !0,
								maxLength: 100,
								value: u.details.name,
								onChange: (e) => y({ name: e.target.value })
							})] }),
							/* @__PURE__ */ g("label", { children: ["Tipo", /* @__PURE__ */ g("select", {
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
								children: [/* @__PURE__ */ h("option", {
									value: "basic",
									children: "Básica"
								}), /* @__PURE__ */ h("option", {
									value: "special",
									children: "Especial"
								})]
							})] }),
							/* @__PURE__ */ g("label", { children: ["Tamanho", /* @__PURE__ */ g("select", {
								value: u.details.size,
								onChange: (e) => {
									let t = e.target.value;
									(t === "cramped" || t === "roomy" || t === "vast") && y({ size: t });
								},
								children: [
									/* @__PURE__ */ h("option", {
										value: "cramped",
										children: "Apertada"
									}),
									/* @__PURE__ */ h("option", {
										value: "roomy",
										children: "Espaçosa"
									}),
									/* @__PURE__ */ h("option", {
										value: "vast",
										children: "Vasta"
									})
								]
							})] }),
							/* @__PURE__ */ g("label", { children: ["Nível mínimo", /* @__PURE__ */ h("input", {
								required: !0,
								type: "number",
								min: u.details.kind === "special" ? 5 : 1,
								max: 20,
								value: u.details.minimumLevel,
								onChange: (e) => y({ minimumLevel: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ g("label", { children: ["Ajudantes", /* @__PURE__ */ h("input", {
								required: !0,
								type: "number",
								min: +(u.details.kind === "special"),
								max: 100,
								value: u.details.hirelings,
								onChange: (e) => y({ hirelings: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ g("label", { children: ["Custo da construção (PO)", /* @__PURE__ */ h("input", {
								required: !0,
								type: "number",
								min: 0,
								max: 1e6,
								value: u.details.costGp,
								onChange: (e) => y({ costGp: Number(e.target.value) })
							})] }),
							/* @__PURE__ */ g("label", { children: ["Duração (dias)", /* @__PURE__ */ h("input", {
								required: !0,
								type: "number",
								min: 0,
								max: 3650,
								value: u.details.days,
								onChange: (e) => y({ days: Number(e.target.value) })
							})] }),
							u.details.kind === "special" && /* @__PURE__ */ g(m, { children: [
								/* @__PURE__ */ g("label", { children: ["Ordem", /* @__PURE__ */ h("select", {
									value: u.details.order ?? "",
									onChange: (e) => {
										let t = N.find((t) => t === e.target.value);
										t && y({
											order: t,
											...t !== "Recruit" && u.details.reward.kind === "defenders" ? { reward: { kind: "manual" } } : {}
										});
									},
									children: N.map((e) => /* @__PURE__ */ h("option", {
										value: e,
										children: e
									}, e))
								})] }),
								/* @__PURE__ */ g("label", { children: ["Custo por ordem (PO)", /* @__PURE__ */ h("input", {
									required: !0,
									type: "number",
									min: 0,
									max: 1e6,
									value: u.details.orderCostGp,
									onChange: (e) => y({ orderCostGp: Number(e.target.value) })
								})] }),
								/* @__PURE__ */ g("label", { children: ["Recompensa", /* @__PURE__ */ g("select", {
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
										/* @__PURE__ */ h("option", {
											value: "manual",
											children: "Manual"
										}),
										/* @__PURE__ */ h("option", {
											value: "gold",
											children: "Ouro"
										}),
										u.details.order === "Recruit" && /* @__PURE__ */ h("option", {
											value: "defenders",
											children: "Defensores"
										}),
										/* @__PURE__ */ h("option", {
											value: "item",
											children: "Item mundano"
										})
									]
								})] }),
								u.details.reward.kind === "gold" && /* @__PURE__ */ g("label", { children: ["PO recebidas", /* @__PURE__ */ h("input", {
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
								u.details.reward.kind === "defenders" && /* @__PURE__ */ g("label", { children: ["Defensores recrutados", /* @__PURE__ */ h("input", {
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
								u.details.reward.kind === "item" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("label", { children: ["ID do item no compêndio", /* @__PURE__ */ h("input", {
									required: !0,
									maxLength: 100,
									value: u.details.reward.itemId,
									onChange: (e) => {
										u.details.reward.kind === "item" && y({ reward: {
											...u.details.reward,
											itemId: e.target.value
										} });
									}
								})] }), /* @__PURE__ */ g("label", { children: ["Quantidade", /* @__PURE__ */ h("input", {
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
							/* @__PURE__ */ h("button", {
								type: "submit",
								disabled: !fl(u.details),
								children: "Salvar modelo"
							})
						]
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						disabled: n,
						onClick: () => d(null),
						children: "Descartar"
					})
				]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/BastionTab.tsx
var ml = {
	cramped: "Apertada",
	roomy: "Espaçosa",
	vast: "Vasta"
}, hl = {
	Craft: "Fabricar",
	Empower: "Fortalecer",
	Harvest: "Colher",
	Maintain: "Manter",
	Recruit: "Recrutar",
	Research: "Pesquisar",
	Trade: "Comerciar"
}, gl = () => ({
	name: "",
	kind: "special",
	size: "roomy",
	hirelings: 0,
	defenders: 0,
	disabled: !1,
	notes: ""
}), _l = (e, t) => Number.isSafeInteger(e) && e >= 0 && e <= t, vl = (e) => !!e.name.trim() && _l(e.hirelings, 100) && _l(e.defenders, 100), yl = (e) => ({
	bastionId: e.id,
	expectedRevision: e.revision
}), bl = (e) => ({
	name: e.name,
	kind: e.kind,
	size: e.size,
	hirelings: e.hirelings,
	defenders: e.defenders,
	disabled: e.disabled,
	notes: e.notes
});
function xl({ value: e, change: t, fixedType: n = !1, underConstruction: r = !1 }) {
	let i = (n) => t({
		...e,
		...n
	});
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		style: { gap: "0.4rem" },
		children: [
			/* @__PURE__ */ g("label", { children: ["Nome", /* @__PURE__ */ h("input", {
				required: !0,
				maxLength: 100,
				value: e.name,
				onChange: (e) => i({ name: e.target.value })
			})] }),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ g("label", { children: ["Tipo", /* @__PURE__ */ g("select", {
					disabled: n,
					value: e.kind,
					onChange: (e) => i({ kind: e.target.value === "basic" ? "basic" : "special" }),
					children: [/* @__PURE__ */ h("option", {
						value: "basic",
						children: "Básica"
					}), /* @__PURE__ */ h("option", {
						value: "special",
						children: "Especial"
					})]
				})] }), /* @__PURE__ */ g("label", { children: ["Tamanho", /* @__PURE__ */ g("select", {
					disabled: n,
					value: e.size,
					onChange: (e) => {
						let t = e.target.value;
						(t === "cramped" || t === "roomy" || t === "vast") && i({ size: t });
					},
					children: [
						/* @__PURE__ */ h("option", {
							value: "cramped",
							children: "Apertada"
						}),
						/* @__PURE__ */ h("option", {
							value: "roomy",
							children: "Espaçosa"
						}),
						/* @__PURE__ */ h("option", {
							value: "vast",
							children: "Vasta"
						})
					]
				})] })]
			}),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [
					/* @__PURE__ */ g("label", { children: ["Ajudantes", /* @__PURE__ */ h("input", {
						type: "number",
						min: 0,
						max: 100,
						step: 1,
						disabled: r,
						value: e.hirelings,
						onChange: (e) => i({ hirelings: Number(e.target.value) })
					})] }),
					/* @__PURE__ */ g("label", { children: ["Defensores", /* @__PURE__ */ h("input", {
						type: "number",
						min: 0,
						max: 100,
						step: 1,
						disabled: r,
						value: e.defenders,
						onChange: (e) => i({ defenders: Number(e.target.value) })
					})] }),
					/* @__PURE__ */ g("label", { children: [/* @__PURE__ */ h("input", {
						type: "checkbox",
						checked: e.disabled,
						onChange: (e) => i({ disabled: e.target.checked })
					}), " Desativada"] })
				]
			}),
			/* @__PURE__ */ g("label", { children: ["Notas", /* @__PURE__ */ h("textarea", {
				rows: 3,
				maxLength: 2e3,
				value: e.notes,
				onChange: (e) => i({ notes: e.target.value })
			})] })
		]
	});
}
function Sl({ bastion: e, facility: t, gm: n, canOrder: r, busy: i, run: a }) {
	let [o, s] = f(null), c = o !== null && o.revision !== e.revision, l = !t.disabled && t.daysRemaining === 0 && t.kind === "special" && t.hirelings >= Math.max(1, t.template?.hirelings ?? 1);
	return /* @__PURE__ */ g("section", {
		className: "tidy5e-embedded-panel flexcol",
		style: { gap: "0.4rem" },
		children: [
			/* @__PURE__ */ g("strong", { children: [
				t.name,
				" · ",
				t.kind === "basic" ? "Básica" : "Especial",
				" · ",
				ml[t.size]
			] }),
			/* @__PURE__ */ g("span", {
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
			t.template && /* @__PURE__ */ g("p", {
				className: "color-text-lighter",
				children: [
					"Modelo: ",
					t.template.name,
					" (rev. ",
					t.template.revision,
					") · ",
					dl(t.template.reward),
					" · Custo por ordem: ",
					t.template.orderCostGp,
					" PO"
				]
			}),
			t.notes && /* @__PURE__ */ h("p", {
				style: {
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: t.notes
			}),
			t.kind === "special" && /* @__PURE__ */ g("label", { children: ["Ordem", /* @__PURE__ */ g("select", {
				"aria-label": `Ordem de ${t.name}`,
				disabled: !r || i || !l && t.order === null,
				value: t.order ?? "",
				onChange: (n) => {
					let r = N.find((e) => e === n.target.value) ?? null;
					(r === null || l) && a({
						kind: "bastion.order",
						data: {
							...yl(e),
							facilityId: t.id,
							order: r
						}
					});
				},
				children: [/* @__PURE__ */ h("option", {
					value: "",
					children: "Sem ordem"
				}), N.filter((e) => !t.template || t.template.order === e).map((e) => /* @__PURE__ */ h("option", {
					value: e,
					children: hl[e]
				}, e))]
			})] }),
			n && /* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					disabled: i || o !== null,
					onClick: () => s({
						revision: e.revision,
						details: bl(t)
					}),
					children: "Editar pessoal e notas"
				}), /* @__PURE__ */ h("button", {
					type: "button",
					disabled: i || t.order !== null || o !== null,
					onClick: () => {
						window.confirm("Remover a instalação sem reembolso?") && a({
							kind: "bastion.facility.remove",
							data: {
								...yl(e),
								facilityId: t.id
							}
						});
					},
					children: "Remover"
				})]
			}),
			n && o && /* @__PURE__ */ g("form", {
				onSubmit: (n) => {
					n.preventDefault(), !(i || c || !vl(o.details)) && a({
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
					c && /* @__PURE__ */ h("p", {
						role: "alert",
						children: "Bastião alterado. Descarte o rascunho para editar a versão atual."
					}),
					/* @__PURE__ */ h("fieldset", {
						disabled: i || c,
						children: /* @__PURE__ */ h(xl, {
							value: o.details,
							change: (e) => s({
								...o,
								details: e
							}),
							fixedType: !0,
							underConstruction: t.daysRemaining > 0
						})
					}),
					/* @__PURE__ */ h("button", {
						type: "submit",
						disabled: i || c || !vl(o.details),
						children: "Salvar"
					}),
					/* @__PURE__ */ h("button", {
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
function Cl({ bastion: e, ctx: t, busy: n, run: r }) {
	let [i, a] = f(null), [o, s] = f(gl), [c, l] = f(0), [u, d] = f(0), [p, m] = f(null), _ = t.view.state.combat !== null, v = e.facilities.filter((e) => e.order !== null && !e.disabled && e.daysRemaining === 0), y = v.filter((e) => !e.template || e.template.reward.kind === "manual"), b = v.filter((e) => e.template && e.template.reward.kind !== "manual"), x = i ?? {
		revision: e.revision,
		name: e.name,
		description: e.description
	}, S = x.revision !== e.revision, C = p !== null && p.revision !== e.revision, w = vl(o) && _l(c, 1e6) && _l(u, 3650) && (u === 0 || o.hirelings === 0 && o.defenders === 0);
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		style: { gap: "0.8rem" },
		children: [
			/* @__PURE__ */ g("details", {
				className: "tidy5e-embedded-panel",
				children: [/* @__PURE__ */ h("summary", { children: "Cadastro do bastião" }), /* @__PURE__ */ g("form", {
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
						S && /* @__PURE__ */ h("p", {
							role: "alert",
							children: "Bastião alterado. Descarte o rascunho."
						}),
						/* @__PURE__ */ g("fieldset", {
							disabled: n || S,
							children: [/* @__PURE__ */ g("label", { children: ["Nome", /* @__PURE__ */ h("input", {
								required: !0,
								maxLength: 100,
								value: x.name,
								onChange: (e) => a({
									...x,
									name: e.target.value
								})
							})] }), /* @__PURE__ */ g("label", { children: ["Descrição", /* @__PURE__ */ h("textarea", {
								maxLength: 4e3,
								rows: 4,
								value: x.description,
								onChange: (e) => a({
									...x,
									description: e.target.value
								})
							})] })]
						}),
						/* @__PURE__ */ g("div", {
							className: "flexrow",
							children: [
								/* @__PURE__ */ h("button", {
									type: "submit",
									disabled: n || S || i === null || !x.name.trim(),
									children: "Salvar"
								}),
								/* @__PURE__ */ h("button", {
									type: "button",
									disabled: n || i === null,
									onClick: () => a(null),
									children: "Descartar"
								}),
								/* @__PURE__ */ h("button", {
									type: "button",
									disabled: n || e.facilities.length > 0 || i !== null,
									onClick: () => {
										window.confirm("Excluir o bastião e seu histórico?") && r({
											kind: "bastion.remove",
											data: yl(e)
										});
									},
									children: "Excluir bastião"
								})
							]
						})
					]
				})]
			}),
			t.view.state.bastionCatalog !== void 0 && /* @__PURE__ */ h(pl, {
				catalog: t.view.state.bastionCatalog,
				bastion: e,
				busy: n,
				combat: _,
				level: t.sheet.level,
				run: r
			}),
			/* @__PURE__ */ g("details", {
				className: "tidy5e-embedded-panel",
				children: [
					/* @__PURE__ */ h("summary", { children: "Construção manual (exceção do mestre)" }),
					/* @__PURE__ */ h("p", {
						className: "color-text-lighter",
						children: "O mestre define custo, duração e requisitos. O custo será debitado da bolsa principal do personagem. Use zero para uma instalação já existente."
					}),
					/* @__PURE__ */ h("form", {
						className: "flexcol",
						onSubmit: (t) => {
							t.preventDefault(), !(!w || n || _ || e.facilities.length >= 24) && window.confirm(`Cadastrar instalação por ${c} PO e ${u} dia(s)?`) && r({
								kind: "bastion.build",
								data: {
									...yl(e),
									...o,
									costGp: c,
									days: u
								}
							}).then((e) => {
								e && (s(gl()), l(0), d(0));
							});
						},
						children: /* @__PURE__ */ g("fieldset", {
							disabled: n || _ || e.facilities.length >= 24,
							children: [
								/* @__PURE__ */ g("div", {
									className: "flexrow",
									children: [/* @__PURE__ */ g("label", { children: ["Custo (PO)", /* @__PURE__ */ h("input", {
										type: "number",
										min: 0,
										max: 1e6,
										step: 1,
										value: c,
										onChange: (e) => l(Number(e.target.value))
									})] }), /* @__PURE__ */ g("label", { children: ["Dias de obra", /* @__PURE__ */ h("input", {
										type: "number",
										min: 0,
										max: 3650,
										step: 1,
										value: u,
										onChange: (e) => {
											let t = Number(e.target.value);
											d(t), t > 0 && s((e) => ({
												...e,
												hirelings: 0,
												defenders: 0
											}));
										}
									})] })]
								}),
								/* @__PURE__ */ h(xl, {
									value: o,
									change: s,
									underConstruction: u > 0
								}),
								/* @__PURE__ */ h("button", {
									type: "submit",
									disabled: !w,
									children: "Cadastrar instalação"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ g("section", {
				className: "tidy5e-embedded-panel flexcol",
				children: [
					/* @__PURE__ */ h("h3", { children: "Turno do bastião" }),
					/* @__PURE__ */ g("p", { children: [v.length, " ordem(ns) aguardando resolução. Cada turno avança sete dias de construção; o Host aplica recompensas configuradas e o mestre registra os demais resultados."] }),
					p ? /* @__PURE__ */ g("form", {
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
								e && m(null);
							});
						},
						children: [
							C && /* @__PURE__ */ h("p", {
								role: "alert",
								children: "Bastião alterado durante a preparação. Cancele e revise as ordens."
							}),
							/* @__PURE__ */ g("fieldset", {
								disabled: n || _ || C,
								children: [
									y.map((e) => /* @__PURE__ */ g("label", { children: [
										e.name,
										" — ",
										e.order === null ? "" : hl[e.order],
										/* @__PURE__ */ h("textarea", {
											required: !0,
											maxLength: 500,
											value: p.results[e.id] ?? "",
											onChange: (t) => m({
												...p,
												results: {
													...p.results,
													[e.id]: t.target.value
												}
											})
										})
									] }, e.id)),
									b.map((e) => /* @__PURE__ */ g("p", { children: [
										e.name,
										": ",
										e.template ? dl(e.template.reward) : "—",
										" · Custo: ",
										e.template?.orderCostGp ?? 0,
										" PO (automático)"
									] }, e.id)),
									/* @__PURE__ */ g("label", { children: ["Eventos e observações", /* @__PURE__ */ h("textarea", {
										maxLength: 1e3,
										rows: 3,
										value: p.notes,
										onChange: (e) => m({
											...p,
											notes: e.target.value
										})
									})] }),
									/* @__PURE__ */ h("button", {
										type: "submit",
										disabled: y.some((e) => !p.results[e.id]?.trim()),
										children: "Resolver turno"
									})
								]
							}),
							/* @__PURE__ */ h("button", {
								type: "button",
								disabled: n,
								onClick: () => m(null),
								children: "Cancelar"
							})
						]
					}) : /* @__PURE__ */ h("button", {
						type: "button",
						disabled: n || _,
						onClick: () => m({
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
function wl({ ctx: e }) {
	let t = ma("bastion"), { view: n, character: r, adapter: i, isGm: a, canEdit: o } = e, [s, c] = f(""), [l, u] = f(!1), [p, _] = f(null), v = d(!1), y = n.state.bastions, b = Object.values(y ?? {}).find((e) => e.characterId === r.id);
	async function x(e) {
		if (v.current || !a && !(o && e.kind === "bastion.order")) return !1;
		v.current = !0, u(!0), _(null);
		try {
			let t = await i.mutateBastion(e);
			return _(t), t === null;
		} catch (e) {
			return _(e instanceof Error ? e.message : String(e)), !1;
		} finally {
			v.current = !1, u(!1);
		}
	}
	return /* @__PURE__ */ h("div", {
		...t,
		children: /* @__PURE__ */ g("div", {
			className: "tab-content flexcol",
			style: { gap: "0.6rem" },
			children: [p && /* @__PURE__ */ h("p", {
				role: "alert",
				className: "color-text-warning",
				children: p
			}), y === void 0 ? /* @__PURE__ */ h("p", { children: "Este Host ainda não oferece bastiões sincronizados. As anotações locais antigas não foram apagadas." }) : b ? /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h("h3", { children: b.name }),
				/* @__PURE__ */ h("p", {
					style: { whiteSpace: "pre-wrap" },
					children: b.description
				}),
				/* @__PURE__ */ g("p", { children: [
					"Turno ",
					b.turn,
					" · ",
					b.days,
					" dias · ",
					b.facilities.length,
					"/24 instalações · ",
					b.facilities.filter((e) => e.daysRemaining === 0 && !e.disabled).reduce((e, t) => e + t.hirelings, 0),
					" ajudantes ativos · ",
					b.facilities.filter((e) => e.daysRemaining === 0 && !e.disabled).reduce((e, t) => e + t.defenders, 0),
					" defensores ativos"
				] }),
				/* @__PURE__ */ h("p", {
					className: "color-text-lighter",
					children: "Dados compartilhados com a mesa. Modelos configurados pelo mestre automatizam os benefícios suportados; as demais instalações exigem arbitragem."
				}),
				b.facilities.map((e) => /* @__PURE__ */ h(Sl, {
					bastion: b,
					facility: e,
					gm: a,
					canOrder: o || a,
					busy: l,
					run: x
				}, e.id)),
				a && /* @__PURE__ */ h(Cl, {
					bastion: b,
					ctx: e,
					busy: l,
					run: x
				}, b.id),
				/* @__PURE__ */ g("details", {
					className: "tidy5e-embedded-panel",
					children: [
						/* @__PURE__ */ h("summary", { children: "Histórico dos últimos 12 turnos" }),
						[...b.history].reverse().map((e) => /* @__PURE__ */ g("article", { children: [
							/* @__PURE__ */ g("h4", { children: ["Turno ", e.turn] }),
							e.completed.length > 0 && /* @__PURE__ */ g("p", { children: ["Obras concluídas: ", e.completed.join(", ")] }),
							e.results.map((e) => /* @__PURE__ */ g("p", { children: [
								/* @__PURE__ */ g("strong", { children: [
									e.facilityName,
									" — ",
									hl[e.order],
									":"
								] }),
								" ",
								e.outcome
							] }, e.facilityId)),
							/* @__PURE__ */ h("p", {
								style: { whiteSpace: "pre-wrap" },
								children: e.notes
							})
						] }, e.turn)),
						b.history.length === 0 && /* @__PURE__ */ h("p", { children: "Nenhum turno resolvido." })
					]
				})
			] }) : /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("p", { children: "Nenhum bastião cadastrado para este personagem." }), a && /* @__PURE__ */ g("form", {
				className: "flexrow",
				onSubmit: (e) => {
					e.preventDefault(), s.trim() && x({
						kind: "bastion.create",
						data: {
							characterId: r.id,
							name: s.trim()
						}
					});
				},
				children: [/* @__PURE__ */ g("label", { children: ["Nome", /* @__PURE__ */ h("input", {
					required: !0,
					maxLength: 100,
					value: s,
					onChange: (e) => c(e.target.value)
				})] }), /* @__PURE__ */ h("button", {
					type: "submit",
					disabled: l || !s.trim(),
					children: "Cadastrar bastião"
				})]
			})] })]
		})
	});
}
//#endregion
//#region src/projeto-rpg/biography.ts
var Tl = (e) => M.indexOf(e) < 6 ? 4e3 : 120;
function El(e) {
	let t = typeof e == "object" && e ? e : {};
	return Object.fromEntries(M.map((e) => [e, typeof t[e] == "string" ? t[e] : ""]));
}
function Dl(e, t) {
	return e.filter(({ field: e, expected: n, value: r }) => (t[e] ?? "") !== n && (t[e] ?? "") !== r).map(({ field: e }) => e);
}
function Ol(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "[]");
		if (!Array.isArray(t)) return [];
		let n = /* @__PURE__ */ new Map();
		for (let e of t) {
			if (typeof e != "object" || !e) continue;
			let t = e;
			t.field !== void 0 && M.includes(t.field) && typeof t.expected == "string" && typeof t.value == "string" && (t.expected.length > Tl(t.field) || t.value.length > Tl(t.field) || n.set(t.field, {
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
function kl(e, t, n, r, i, a, o = "character") {
	let [c, l] = f(() => Ol(e)), [u, p] = f(!1), m = d(!1), [h, g] = f(null), _ = El(n), v = c.filter((e) => e.value !== (n?.[e.field] ?? ""));
	if (i && n !== void 0) for (let { field: e, value: t } of v) _[e] = t;
	let y = n === void 0 ? [] : Dl(v, n), b = i && n !== void 0, x = b && M.some((e) => r[e].length > 0 && r[e].length <= Tl(e) && !_[e]);
	s(() => {
		if (b) try {
			c.length ? globalThis.localStorage?.setItem(e, JSON.stringify(c)) : globalThis.localStorage?.removeItem(e);
		} catch {}
	}, [
		e,
		c,
		b
	]);
	function S(e, t) {
		!b || m.current || t.length > Tl(e) || (g(null), l((r) => {
			let i = r.find((t) => t.field === e)?.expected ?? n[e] ?? "", a = r.filter((t) => t.field !== e);
			return t === (n[e] ?? "") ? a : [...a, {
				field: e,
				expected: i,
				value: t
			}];
		}));
	}
	function C() {
		b && !m.current && l((e) => [...e, ...M.flatMap((t) => !e.some((e) => e.field === t) && !n[t] && r[t] && r[t].length <= Tl(t) ? [{
			field: t,
			expected: "",
			value: r[t]
		}] : [])]);
	}
	function w() {
		b && !m.current && (l([]), g(null));
	}
	function T() {
		b && !m.current && (l(v.map((e) => ({
			...e,
			expected: n[e.field] ?? ""
		}))), g(null));
	}
	async function E() {
		if (b && !m.current && !y.length && v.length) {
			m.current = !0, p(!0), g(null);
			try {
				let e = await (o === "npc" ? a.updateNpcBiography(t, v) : a.updateBiography(t, v));
				g(e), e === null && l([]);
			} catch (e) {
				g(e instanceof Error ? e.message : String(e));
			} finally {
				m.current = !1, p(!1);
			}
		}
	}
	return {
		supported: n !== void 0,
		values: _,
		dirty: v.length > 0,
		busy: u,
		conflicts: y,
		error: h,
		hasLegacy: x,
		change: S,
		importLegacy: C,
		discard: w,
		rebase: T,
		save: E
	};
}
//#endregion
//#region src/projeto-rpg/tabs/BiographyTab.tsx
var Al = [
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
], jl = [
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
], Ml = [{
	field: "appearance",
	icon: "fa-image-portrait",
	label: "Aparência"
}, {
	field: "biography",
	icon: "fa-book-user",
	label: "Biografia"
}];
function Nl({ ctx: e }) {
	let t = ma("biography"), { bioStub: n, setBioStubField: r, unlocked: i, setUnlocked: a, canEdit: o, biographyEditor: s } = e, l = c(), u = i && o && !s?.busy, [d, p] = f(/* @__PURE__ */ new Set()), m = Ml.some(({ field: e }) => n[e] !== ""), _ = jl.some(({ field: e }) => n[e] !== ""), v = Al.some(({ field: e }) => n[e] !== ""), y = !m && !_ && !v, b = (e) => {
		p((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, x = (e) => {
		let t = !d.has(e.field), a = n[e.field];
		return a === "" && !i ? null : /* @__PURE__ */ g("article", {
			className: "biography-editor-container collapsible-editor",
			"data-prop": e.field,
			children: [/* @__PURE__ */ g("div", {
				className: "biography-editor-title",
				children: [/* @__PURE__ */ h("h3", {
					className: "font-title-small flexrow",
					children: /* @__PURE__ */ g("button", {
						type: "button",
						className: "title unbutton",
						"aria-expanded": t,
						onClick: () => {
							b(e.field);
						},
						children: [
							/* @__PURE__ */ h("i", { className: `fa-solid ${e.icon} flexshrink` }),
							/* @__PURE__ */ h("span", {
								className: "flex1",
								children: e.label
							}),
							a !== "" && /* @__PURE__ */ h("i", { className: `fas fa-angle-right fa-fw expand-indicator${t ? " expanded" : ""}` })
						]
					})
				}), /* @__PURE__ */ h(xo, {})]
			}), t && /* @__PURE__ */ h("div", {
				className: "editor",
				children: u ? /* @__PURE__ */ h("textarea", {
					rows: 3,
					"aria-label": e.label,
					maxLength: Tl(e.field),
					className: "flex1",
					placeholder: `Escrever ${e.label.toLowerCase()}…`,
					value: a,
					onChange: (t) => {
						r(e.field, t.target.value);
					}
				}) : /* @__PURE__ */ h("div", {
					"data-target": e.field,
					className: "user-select-text",
					style: { whiteSpace: "pre-wrap" },
					children: a
				})
			})]
		}, e.field);
	};
	return /* @__PURE__ */ h("div", {
		...t,
		children: /* @__PURE__ */ g("div", {
			className: "tab-content",
			children: [
				s?.supported ? /* @__PURE__ */ g("div", {
					className: "flexcol",
					style: {
						gap: "0.4rem",
						marginBottom: "0.75rem"
					},
					children: [
						/* @__PURE__ */ h("span", {
							className: "color-text-lighter",
							children: "Biografia privada, sincronizada com o Host. Somente o dono e o mestre podem acessar."
						}),
						s.hasLegacy && o && /* @__PURE__ */ h("button", {
							type: "button",
							disabled: s.busy,
							onClick: s.importLegacy,
							children: "Importar campos locais vazios na ficha"
						}),
						s.conflicts.length > 0 && /* @__PURE__ */ g("div", {
							role: "alert",
							className: "flexcol",
							children: [/* @__PURE__ */ g("span", { children: [
								"Outro editor alterou: ",
								s.conflicts.join(", "),
								". Descarte ou confirme que deseja manter o rascunho antes de salvar."
							] }), /* @__PURE__ */ h("button", {
								type: "button",
								disabled: s.busy,
								onClick: s.rebase,
								children: "Manter rascunho sobre a versão atual"
							})]
						}),
						s.error && /* @__PURE__ */ h("p", {
							role: "alert",
							children: s.error
						}),
						o && s.dirty && /* @__PURE__ */ g("div", {
							className: "flexrow",
							children: [/* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-primary",
								disabled: s.busy || s.conflicts.length > 0,
								onClick: () => {
									s.save();
								},
								children: s.busy ? "Salvando…" : "Salvar biografia"
							}), /* @__PURE__ */ h("button", {
								type: "button",
								disabled: s.busy,
								onClick: s.discard,
								children: "Descartar rascunho"
							})]
						})
					]
				}) : o ? /* @__PURE__ */ h("div", {
					className: "tidy5e-stub-banner",
					children: "Host anterior: alterações ficam apenas neste navegador."
				}) : /* @__PURE__ */ h("p", {
					className: "color-text-lighter",
					children: "Biografia privada indisponível."
				}),
				y && !i && o && /* @__PURE__ */ h("div", {
					className: "biography-empty empty-state-container",
					children: /* @__PURE__ */ g("button", {
						type: "button",
						className: "button button-tertiary",
						onClick: () => a(!0),
						children: [/* @__PURE__ */ h("i", { className: "fas fa-feather" }), " Modo Edição"]
					})
				}),
				(m || i) && /* @__PURE__ */ h("div", {
					className: "tidy-tab-column flexcol",
					children: Ml.map(x)
				}),
				/* @__PURE__ */ g("div", {
					className: "tidy-tab-row flexrow",
					children: [(_ || i) && /* @__PURE__ */ h("div", {
						className: "tidy-tab-column flexcol",
						children: jl.map(x)
					}), (v || i) && /* @__PURE__ */ g("div", {
						className: "tidy-tab-column flexcol",
						children: [/* @__PURE__ */ g("div", {
							className: "biography-editor-title title-underlined",
							children: [/* @__PURE__ */ g("h3", {
								className: "font-title-small flexrow",
								children: [/* @__PURE__ */ h("i", { className: "fa-solid fa-address-card flexshrink" }), /* @__PURE__ */ h("span", {
									className: "flex1",
									children: "Características Físicas"
								})]
							}), /* @__PURE__ */ h(xo, {})]
						}), /* @__PURE__ */ h("ul", {
							className: "biography-entries",
							children: Al.filter(({ field: e }) => i || n[e] !== "").map(({ field: e, label: t }) => /* @__PURE__ */ g("li", {
								className: "form-group",
								children: [/* @__PURE__ */ h("label", {
									className: "biography-entry-label",
									htmlFor: `${l}-${e}`,
									children: t
								}), /* @__PURE__ */ h("div", {
									className: "form-fields",
									children: /* @__PURE__ */ h("input", {
										id: `${l}-${e}`,
										maxLength: Tl(e),
										type: "text",
										className: "biography-entry-value",
										disabled: !u,
										value: n[e],
										onChange: (t) => {
											r(e, t.target.value);
										}
									})
								})]
							}, e))
						})]
					})]
				}),
				o && !i && /* @__PURE__ */ h("div", {
					className: "sheet-footer flexrow biography-footer",
					children: /* @__PURE__ */ h("div", {
						className: "footer-content-right flexrow",
						children: /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-icon-only button-primary flexshrink",
							"aria-label": "Editar biografia",
							title: "Editar biografia",
							onClick: () => {
								a(!0);
							},
							children: /* @__PURE__ */ h("i", { className: "fas fa-feather" })
						})
					})
				})
			]
		})
	});
}
//#endregion
//#region src/projeto-rpg/components/AdjustmentPanel.tsx
var Pl = [
	["ac", "CA"],
	["hp_max", "PV máximos"],
	["initiative", "Iniciativa"],
	["speed.walk", "Deslocamento (ft)"],
	["save.all", "Salvaguardas"],
	["attack.weapon", "Ataques com arma"],
	["damage.weapon", "Dano com arma"],
	["spell_save_dc", "CD de magia"]
];
function Fl({ ctx: e }) {
	let { adapter: t, character: n, isGm: r } = e, [i, a] = f(""), [o, s] = f("ac"), [c, l] = f("1"), [u, p] = f(null), [m, _] = f(!1), v = d(!1);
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
	return /* @__PURE__ */ g("section", {
		className: "flexcol",
		"aria-label": "Ajustes e efeitos",
		style: { gap: "0.5rem" },
		children: [
			/* @__PURE__ */ h("h3", { children: "Ajustes e efeitos" }),
			n.adjustments.length === 0 && /* @__PURE__ */ h("p", { children: "Nenhum ajuste ativo." }),
			/* @__PURE__ */ h("ul", { children: n.adjustments.map((e) => /* @__PURE__ */ g("li", { children: [/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("strong", {
					className: "flex1",
					children: e.name
				}), r && /* @__PURE__ */ h("button", {
					type: "button",
					disabled: m,
					className: "button button-borderless",
					onClick: () => {
						window.confirm("Remover o ajuste \"" + e.name + "\"?") && y(() => t.removeAdjustment(n.id, e.id));
					},
					children: "Remover"
				})]
			}), /* @__PURE__ */ g("details", { children: [/* @__PURE__ */ g("summary", { children: [
				"Efeitos (",
				e.effects.length,
				")"
			] }), /* @__PURE__ */ h("pre", {
				style: {
					whiteSpace: "pre-wrap",
					overflowWrap: "anywhere"
				},
				children: JSON.stringify(e.effects, null, 2)
			})] })] }, e.id)) }),
			r && /* @__PURE__ */ h("form", {
				onSubmit: (e) => {
					e.preventDefault();
					let r = /^[+-]?\d+$/.test(c.trim()) ? Number(c) : NaN;
					!Number.isSafeInteger(r) || r === 0 || Math.abs(r) > 1e5 || !Pl.some(([e]) => e === o) ? p("Informe um modificador inteiro diferente de zero.") : y(() => t.addAdjustment(n.id, i, [{
						type: "flat_bonus",
						target: o,
						value: r
					}]), () => {
						a(""), l("1");
					});
				},
				children: /* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					disabled: m,
					children: [
						/* @__PURE__ */ g("label", { children: ["Nome", /* @__PURE__ */ h("input", {
							required: !0,
							maxLength: 100,
							value: i,
							onChange: (e) => a(e.target.value)
						})] }),
						/* @__PURE__ */ g("label", { children: ["Modificar", /* @__PURE__ */ h("select", {
							value: o,
							onChange: (e) => s(e.target.value),
							children: Pl.map(([e, t]) => /* @__PURE__ */ h("option", {
								value: e,
								children: t
							}, e))
						})] }),
						/* @__PURE__ */ g("label", { children: ["Valor", /* @__PURE__ */ h("input", {
							type: "number",
							step: "1",
							min: "-100000",
							max: "100000",
							required: !0,
							value: c,
							onChange: (e) => l(e.target.value)
						})] }),
						/* @__PURE__ */ h("button", {
							type: "submit",
							className: "button button-primary",
							children: m ? "Enviando…" : "Adicionar ajuste"
						})
					]
				})
			}),
			u && /* @__PURE__ */ h("p", {
				role: "alert",
				children: u
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/EffectsTab.tsx
function Il({ ctx: e }) {
	let t = ma("effects"), { character: n, view: r, canEdit: i, actions: a, slots: o } = e, s = new Set(n.conditions.active.map((e) => e.condition)), c = Gi(r.state);
	return /* @__PURE__ */ h("div", {
		...t,
		children: /* @__PURE__ */ h("div", {
			className: "tab-content",
			children: /* @__PURE__ */ g("div", {
				className: "tidy-table-container",
				children: [
					/* @__PURE__ */ h("div", {
						className: "tidy5e-embedded-panel",
						children: o.adjustments ? o.adjustments({ ctx: e }) : /* @__PURE__ */ h(Fl, { ctx: e })
					}),
					/* @__PURE__ */ g("section", {
						className: "tidy-table",
						"data-tidy-section-key": "conditions",
						children: [/* @__PURE__ */ h("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ h("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ h("h3", { children: "Condições" })
							})
						}), /* @__PURE__ */ g("ul", {
							className: "conditions-list",
							children: [Ti.map((t) => {
								let n = s.has(t);
								return /* @__PURE__ */ h("li", {
									className: `condition${n ? " active" : ""}`,
									"data-condition-id": t,
									children: /* @__PURE__ */ g("div", {
										className: "condition-toggle-label effect-toggle",
										"data-tidy-sheet-part": "condition-toggle",
										children: [
											/* @__PURE__ */ h(ya, { name: t }),
											/* @__PURE__ */ h("span", {
												className: "flex1 truncate",
												children: Ai[t]
											}),
											/* @__PURE__ */ h(Do, {
												checked: n,
												disabled: !i,
												label: Ai[t],
												onChange: () => {
													a.toggleCondition(t, n);
												}
											}),
											/* @__PURE__ */ h(rs, {
												active: e.favorites.has("condition:" + t),
												toggle: () => e.toggleFavorite("condition:" + t)
											})
										]
									})
								}, t);
							}), /* @__PURE__ */ h("li", {
								className: `condition exhaustion${e.exhaustion > 0 ? " active" : ""}`,
								"data-condition-id": "exhaustion",
								children: /* @__PURE__ */ g("div", {
									className: "condition-toggle-label effect-toggle",
									"data-tidy-sheet-part": "condition-toggle",
									children: [
										/* @__PURE__ */ h(ya, { name: "exhaustion" }),
										/* @__PURE__ */ h("span", {
											className: "flex1 truncate",
											children: Ai.exhaustion
										}),
										/* @__PURE__ */ g("article", {
											className: `tidy-inline-quantity-tracker${i ? "" : " disabled"}`,
											children: [
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "unbutton command decrementer",
													disabled: !i || e.exhaustion <= 0,
													"aria-label": "Diminuir exaustão",
													onClick: () => {
														a.setExhaustion(e.exhaustion - 1);
													},
													children: /* @__PURE__ */ h("i", { className: "fa-solid fa-minus" })
												}),
												/* @__PURE__ */ h("span", {
													className: "quantity-tracker-input-wrapper",
													children: /* @__PURE__ */ h("input", {
														type: "text",
														className: "uninput quantity-tracker-input",
														"aria-label": "Exaustão",
														value: e.exhaustion,
														readOnly: !0,
														disabled: !i
													})
												}),
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "unbutton command incrementer",
													disabled: !i || e.exhaustion >= 6,
													"aria-label": "Aumentar exaustão",
													onClick: () => {
														a.setExhaustion(e.exhaustion + 1);
													},
													children: /* @__PURE__ */ h("i", { className: "fa-solid fa-plus" })
												})
											]
										})
									]
								})
							})]
						})]
					}),
					i && c.length > 0 && o.conditionsControl && /* @__PURE__ */ g("div", {
						className: "tidy5e-embedded-panel",
						children: [/* @__PURE__ */ h("h4", {
							className: "font-title-small color-text-gold",
							style: { marginBottom: "0.35rem" },
							children: "Condições com duração em combate"
						}), o.conditionsControl({
							ctx: e,
							combatants: c
						})]
					})
				]
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/tabs/SyncedJournalTab.tsx
var Ll = 20, Rl = 120, zl = 4e3;
function Bl(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return typeof t.title == "string" && typeof t.content == "string" && (t.visibility === "private" || t.visibility === "shared") && t.title.length <= Rl && t.content.length <= zl;
}
function Vl(e) {
	try {
		let t = JSON.parse(globalThis.localStorage?.getItem(e) ?? "null");
		if (typeof t != "object" || !t) return null;
		let n = t;
		return Bl(n.entry) ? n.id === null && n.revision === null ? {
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
function Hl(e) {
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
function Ul(e) {
	return {
		title: e.title,
		content: e.content,
		visibility: e.visibility
	};
}
function Wl() {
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
function Gl({ ctx: e }) {
	let t = ma("journal"), { character: n, adapter: r, canEdit: i } = e, a = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, o = ce("vtt:tidy5e:journal-draft", a, n.id), c = ce("vtt:tidy5e:journal", a, n.id), l = n.journal ?? [], [u, p] = f(null), [_, v] = f(""), [y, b] = f(() => i ? Vl(o) : null), [x, S] = f(() => i ? Hl(c) : []), [C, w] = f(""), [T, E] = f(null), [D, O] = f(!1), k = d(!1), A = l.filter((e) => (e.title + "\n" + e.content).toLocaleLowerCase().includes(_.trim().toLocaleLowerCase())), j = l.find((e) => e.id === u) ?? A[0], M = y?.id ? l.find((e) => e.id === y.id) : void 0, N = y !== null && y.id !== null && M?.revision !== y.revision;
	s(() => {
		if (i) try {
			y ? globalThis.localStorage?.setItem(o, JSON.stringify(y)) : globalThis.localStorage?.removeItem(o);
		} catch {}
	}, [
		i,
		y,
		o
	]);
	async function P(e, t) {
		if (i && !k.current) {
			k.current = !0, O(!0), E(null);
			try {
				let n = await e();
				n === null ? t() : E(n);
			} catch (e) {
				E(e instanceof Error ? e.message : String(e));
			} finally {
				k.current = !1, O(!1);
			}
		}
	}
	function F(e) {
		i && !k.current && b((t) => t && {
			...t,
			entry: {
				...t.entry,
				...e
			}
		});
	}
	function ee() {
		if (!y || N || k.current) return;
		let e = {
			...y.entry,
			title: y.entry.title.trim()
		};
		if (!e.title || !Bl(e)) {
			E("Informe um título válido e respeite os limites de texto.");
			return;
		}
		if (y.id === null && l.length >= Ll) {
			E("Limite de anotações atingido.");
			return;
		}
		if (e.visibility === "shared" && M?.visibility !== "shared" && !window.confirm("Compartilhar esta anotação com todos os participantes da campanha?")) return;
		let t = y.id, i = y.revision;
		P(() => t !== null && i !== null ? r.updateJournalEntry(n.id, t, i, e) : r.createJournalEntry(n.id, e), () => {
			b(null), p(t);
		});
	}
	function te() {
		if (!i || y || k.current || l.length >= Ll) return;
		let e = x.find((e) => e.id === C);
		e && (e.title.length > Rl || e.content.length > zl ? E("Anotação local excede os limites. O original permanece intacto; reduza o texto antes de importar.") : (b({
			...Wl(),
			entry: {
				title: e.title,
				content: e.content,
				visibility: "private"
			}
		}), E(null), w("")));
	}
	return /* @__PURE__ */ g("div", {
		...t,
		children: [/* @__PURE__ */ h(qo, {
			value: _,
			placeholder: "Buscar no diário…",
			onChange: v,
			trailing: i ? /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-primary button-small",
				disabled: D || y !== null || l.length >= Ll,
				onClick: () => {
					b(Wl()), E(null);
				},
				children: "Nova anotação"
			}) : null
		}), /* @__PURE__ */ g("div", {
			className: "tab-content flexcol",
			style: {
				gap: "0.6rem",
				minHeight: 0
			},
			children: [
				/* @__PURE__ */ g("p", {
					className: "color-text-lighter",
					children: ["Privada: dono e mestre. Compartilhada: leitura por todos na mesa. ", i && `${l.length}/${Ll} entradas.`]
				}),
				i && x.length > 0 && /* @__PURE__ */ g("div", {
					className: "flexrow",
					style: { gap: "0.35rem" },
					children: [
						/* @__PURE__ */ g("select", {
							"aria-label": "Anotação local",
							value: C,
							disabled: D || y !== null,
							onChange: (e) => w(e.target.value),
							children: [/* @__PURE__ */ h("option", {
								value: "",
								children: "Importar anotação local…"
							}), x.map((e, t) => /* @__PURE__ */ h("option", {
								value: e.id,
								children: e.title || "Sem título"
							}, e.id + t))]
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							disabled: !C || D || y !== null || l.length >= Ll,
							onClick: te,
							children: "Importar como rascunho"
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							disabled: D || y !== null,
							onClick: () => S(Hl(c)),
							children: "Atualizar lista local"
						})
					]
				}),
				T && /* @__PURE__ */ h("p", {
					role: "alert",
					className: "color-text-warning",
					children: T
				}),
				/* @__PURE__ */ g("div", {
					className: "flexrow",
					style: {
						gap: "0.75rem",
						minHeight: 0,
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ g("section", {
						className: "tidy-table",
						style: {
							width: "14rem",
							flexShrink: 0,
							overflowY: "auto"
						},
						"aria-label": "Entradas do diário",
						children: [
							/* @__PURE__ */ h("header", {
								className: "tidy-table-header-row",
								children: /* @__PURE__ */ h("h3", { children: "Entradas" })
							}),
							A.length === 0 && /* @__PURE__ */ h("p", {
								className: "color-text-lighter",
								children: "Nenhuma anotação."
							}),
							A.map((e) => /* @__PURE__ */ h("div", {
								className: "tidy-table-row",
								children: /* @__PURE__ */ g("button", {
									type: "button",
									className: "unbutton flex1",
									disabled: D || y !== null,
									onClick: () => {
										p(e.id), E(null);
									},
									"aria-pressed": j?.id === e.id && !y,
									children: [
										/* @__PURE__ */ h("i", { className: e.visibility === "shared" ? "fas fa-users" : "fas fa-lock" }),
										" ",
										e.title
									]
								})
							}, e.id))
						]
					}), /* @__PURE__ */ h("section", {
						className: "flexcol flex1",
						style: {
							gap: "0.5rem",
							minWidth: 0
						},
						children: y && i ? /* @__PURE__ */ g(m, { children: [N && /* @__PURE__ */ g("div", {
							role: "alert",
							className: "flexcol",
							children: [
								/* @__PURE__ */ h("p", { children: "A anotação foi alterada ou removida em outra ficha. Revise a versão atual ou salve o rascunho como uma nova anotação privada." }),
								M && /* @__PURE__ */ g("details", { children: [/* @__PURE__ */ g("summary", { children: ["Versão atual: ", M.title] }), /* @__PURE__ */ h("p", {
									style: {
										whiteSpace: "pre-wrap",
										overflowWrap: "anywhere"
									},
									children: M.content
								})] }),
								M && /* @__PURE__ */ h("button", {
									type: "button",
									disabled: D,
									onClick: () => {
										b({
											id: M.id,
											revision: M.revision,
											entry: Ul(M)
										}), E(null);
									},
									children: "Carregar versão atual"
								}),
								/* @__PURE__ */ h("button", {
									type: "button",
									disabled: D || l.length >= Ll,
									onClick: () => {
										b({
											id: null,
											revision: null,
											entry: {
												...y.entry,
												visibility: "private"
											}
										}), E(null);
									},
									children: "Salvar como nova anotação"
								})
							]
						}), /* @__PURE__ */ g("form", {
							className: "flexcol",
							style: { gap: "0.4rem" },
							onSubmit: (e) => {
								e.preventDefault(), ee();
							},
							children: [
								/* @__PURE__ */ g("label", { children: ["Título", /* @__PURE__ */ h("input", {
									required: !0,
									maxLength: Rl,
									disabled: D,
									value: y.entry.title,
									onChange: (e) => F({ title: e.target.value })
								})] }),
								/* @__PURE__ */ g("label", { children: ["Visibilidade", /* @__PURE__ */ g("select", {
									disabled: D,
									value: y.entry.visibility,
									onChange: (e) => F({ visibility: e.target.value === "shared" ? "shared" : "private" }),
									children: [/* @__PURE__ */ h("option", {
										value: "private",
										children: "Privada (dono e mestre)"
									}), /* @__PURE__ */ h("option", {
										value: "shared",
										children: "Compartilhada (mesa)"
									})]
								})] }),
								/* @__PURE__ */ g("label", { children: ["Texto", /* @__PURE__ */ h("textarea", {
									rows: 14,
									maxLength: zl,
									disabled: D,
									value: y.entry.content,
									onChange: (e) => F({ content: e.target.value }),
									style: {
										width: "100%",
										resize: "vertical"
									}
								})] }),
								/* @__PURE__ */ g("span", {
									className: "color-text-lighter",
									children: [
										y.entry.content.length,
										"/",
										zl
									]
								}),
								/* @__PURE__ */ g("div", {
									className: "flexrow",
									children: [/* @__PURE__ */ h("button", {
										type: "submit",
										disabled: D || N,
										className: "button button-primary",
										children: D ? "Salvando…" : "Salvar"
									}), /* @__PURE__ */ h("button", {
										type: "button",
										disabled: D,
										onClick: () => {
											window.confirm("Descartar o rascunho?") && (b(null), E(null));
										},
										children: "Descartar"
									})]
								})
							]
						})] }) : j ? /* @__PURE__ */ g(m, { children: [
							/* @__PURE__ */ h("h3", { children: j.title }),
							/* @__PURE__ */ g("span", {
								className: "color-text-lighter",
								children: [
									j.visibility === "shared" ? "Compartilhada" : "Privada",
									" · ",
									new Date(j.updatedAt).toLocaleString("pt-BR")
								]
							}),
							/* @__PURE__ */ h("p", {
								style: {
									whiteSpace: "pre-wrap",
									overflowWrap: "anywhere"
								},
								children: j.content || "—"
							}),
							i && /* @__PURE__ */ g("div", {
								className: "flexrow",
								children: [/* @__PURE__ */ h("button", {
									type: "button",
									disabled: D,
									onClick: () => {
										b({
											id: j.id,
											revision: j.revision,
											entry: Ul(j)
										}), E(null);
									},
									children: "Editar"
								}), /* @__PURE__ */ h("button", {
									type: "button",
									disabled: D,
									onClick: () => {
										window.confirm("Excluir esta anotação do Host?") && P(() => r.removeJournalEntry(n.id, j.id, j.revision), () => p(null));
									},
									children: "Excluir"
								})]
							})
						] }) : /* @__PURE__ */ h("p", { children: "Selecione ou crie uma anotação." })
					})]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/tabs/JournalTab.tsx
function Kl(e) {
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
function ql({ ctx: e }) {
	return e.character.journal === void 0 ? e.canEdit ? /* @__PURE__ */ h(Yl, { ctx: e }) : /* @__PURE__ */ h(Jl, {}) : /* @__PURE__ */ h(Gl, { ctx: e });
}
function Jl() {
	let e = ma("journal");
	return /* @__PURE__ */ h("div", {
		...e,
		children: /* @__PURE__ */ h("p", {
			className: "color-text-lighter",
			children: "Diário indisponível."
		})
	});
}
function Yl({ ctx: e }) {
	let t = ma("journal"), { character: n, canEdit: r, theme: i } = e, o = ce("vtt:tidy5e:journal", {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	}, n.id), [s, c] = f(() => Kl(o)), [l, u] = f(() => s[0]?.id ?? null), [d, p] = f(""), { openMenu: _ } = ua(), v = a((e) => {
		c((t) => {
			let n = e(t);
			try {
				globalThis.localStorage?.setItem(o, JSON.stringify(n));
			} catch {}
			return n;
		});
	}, [o]), y = () => {
		let e = {
			id: `jrn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
			title: `Anotação ${s.length + 1}`,
			content: "",
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		v((t) => [e, ...t]), u(e.id);
	}, b = (e) => {
		v((t) => t.filter((t) => t.id !== e)), u((t) => t === e ? null : t);
	}, x = d.trim().toLowerCase(), S = s.filter((e) => x === "" || e.title.toLowerCase().includes(x) || e.content.toLowerCase().includes(x)), C = s.find((e) => e.id === l) ?? S[0] ?? null;
	return /* @__PURE__ */ g("div", {
		...t,
		children: [
			/* @__PURE__ */ h("p", {
				className: "tidy5e-stub-banner",
				children: "Host anterior: as anotações ficam apenas neste navegador."
			}),
			/* @__PURE__ */ h(qo, {
				value: d,
				placeholder: "Buscar no diário…",
				onChange: p,
				trailing: r ? /* @__PURE__ */ g("button", {
					type: "button",
					className: "button button-primary button-small",
					onClick: y,
					children: [/* @__PURE__ */ h("i", { className: "fas fa-plus" }), " Nova Anotação"]
				}) : null
			}),
			/* @__PURE__ */ g("div", {
				className: "tab-content",
				style: {
					display: "flex",
					gap: "0.75rem",
					minHeight: 0
				},
				children: [/* @__PURE__ */ h("div", {
					style: {
						width: "14rem",
						flexShrink: 0,
						overflowY: "auto"
					},
					children: /* @__PURE__ */ g("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ h("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ g("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: [/* @__PURE__ */ h("h3", { children: "Entradas" }), /* @__PURE__ */ h("span", {
									className: "table-header-count",
									children: S.length
								})]
							})
						}), /* @__PURE__ */ h("div", {
							className: "item-table-body",
							children: S.length === 0 ? /* @__PURE__ */ h("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ h("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhuma anotação ainda."
								})
							}) : S.map((e) => {
								let t = C?.id === e.id;
								return /* @__PURE__ */ h("div", {
									className: `tidy-table-row flexrow${t ? " active" : ""}`,
									style: {
										padding: "0.4rem 0.55rem",
										background: t ? "rgba(159, 146, 117, 0.2)" : void 0
									},
									onContextMenu: (t) => {
										_(t, ja({
											canEdit: r,
											onOpen: () => {
												u(e.id);
											},
											onDelete: () => {
												b(e.id);
											}
										}), i);
									},
									children: /* @__PURE__ */ g("button", {
										type: "button",
										className: "unbutton flex1 truncate font-label-medium",
										style: { textAlign: "left" },
										onClick: () => {
											u(e.id);
										},
										children: [/* @__PURE__ */ h("i", {
											className: "fas fa-book-open color-text-gold",
											style: { marginRight: "0.35rem" }
										}), e.title]
									})
								}, e.id);
							})
						})]
					})
				}), /* @__PURE__ */ h("div", {
					className: "flexcol flex1",
					style: {
						gap: "0.5rem",
						minWidth: 0
					},
					children: C ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("div", {
						className: "flexrow",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ h("input", {
							type: "text",
							className: "flex1 font-title-small",
							disabled: !r,
							value: C.title,
							onChange: (e) => {
								let t = e.target.value;
								v((e) => e.map((e) => e.id === C.id ? {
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
						}), r && /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-secondary button-small",
							title: "Excluir anotação",
							onClick: () => {
								b(C.id);
							},
							children: /* @__PURE__ */ h("i", { className: "fas fa-trash" })
						})]
					}), /* @__PURE__ */ h("textarea", {
						rows: 14,
						disabled: !r,
						placeholder: "Escreva notas da campanha, pistas, aliados…",
						value: C.content,
						onChange: (e) => {
							let t = e.target.value;
							v((e) => e.map((e) => e.id === C.id ? {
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
					})] }) : /* @__PURE__ */ h("div", {
						className: "empty-state-container",
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ h("span", {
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
var Xl = {};
function Zl(e, t, n) {
	let [r, i] = f(null);
	return s(() => {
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
function Ql(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return /* @__PURE__ */ new Set();
		let n = JSON.parse(t);
		return Array.isArray(n) ? new Set(n.filter((e) => typeof e == "string")) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function $l(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return ks;
		let n = JSON.parse(t);
		return typeof n != "object" || !n ? ks : El(n);
	} catch {
		return ks;
	}
}
function eu(e) {
	let t = {
		campaignId: e.view.state.campaign.id,
		playerId: e.view.info.playerId
	};
	return /* @__PURE__ */ h(be, {
		scope: t,
		children: /* @__PURE__ */ h(tu, { ...e }, ce("character-sheet", t, e.characterId, e.view.info.role, e.view.state.characters[e.characterId]?.ownerId ?? ""))
	});
}
function tu({ view: e, characterId: t, onClose: n, floating: r = !1, api: i = bi, slots: o = Xl, rollState: l }) {
	let p = e.state.characters[t], _ = e.info.role === "gm", v = p !== void 0 && (_ || p.ownerId === e.info.playerId), y = Zl(i, t, u(() => JSON.stringify(p ?? null), [p])), [b, x] = f("actions"), [T] = Se("truesight"), [E, O] = f(() => /* @__PURE__ */ new Set()), [k, A] = f(), j = a((e) => {
		A(void 0), x(e), O(/* @__PURE__ */ new Set());
	}, []), M = a((e) => {
		v && o.buildPanel && (j("features"), A({ ...e }));
	}, [
		v,
		o.buildPanel,
		j
	]), N = a((e) => {
		A((t) => t === e ? void 0 : t);
	}, []), P = a((e) => {
		O((t) => t.has(e) ? t : /* @__PURE__ */ new Set([...t, e]));
	}, []);
	s(() => {
		T || O((e) => e.size === 0 ? e : /* @__PURE__ */ new Set());
	}, [T]);
	let [F, ee] = f(!1), [te, ne] = f(i.config.defaultTheme), re = vi({
		id: t,
		documentName: "Actor",
		type: "character"
	}).portraitShape ?? i.config.defaultPortraitShape, ie = e.state.campaign.id, ae = e.info.playerId, oe = a((e) => {
		if (!v || !F) return;
		let n = {
			campaignId: ie,
			playerId: ae
		}, r = {
			id: t,
			documentName: "Actor",
			type: "character",
			scope: n
		};
		J.saveSheetThemeSettings(r, {
			...J.getRawSheetThemeSettings(t, n),
			portraitShape: e
		});
	}, [
		v,
		F,
		t,
		ie,
		ae
	]), [se, ue] = f(!1), [de, fe] = f(!1), [pe, I] = f(null), [me, he] = f(null), ge = {
		campaignId: e.state.campaign.id,
		playerId: e.info.playerId
	}, _e = ce("vtt:tidy5e:favorites", ge, t), ve = ce("vtt:tidy5e:bio", ge, t), [ye, be] = f(() => Ql(_e)), [L, xe] = f(() => $l(ve)), Ce = kl(ce("vtt:tidy5e:biography-draft", ge, t), t, p?.biography, L, v, i.adapter);
	s(() => {
		i.adapter.setUserIsGm(_);
	}, [i, _]);
	let we = u(() => ({
		roller: zs(t, i.adapter, he),
		error: me
	}), [
		t,
		i.adapter,
		me
	]), Te = l ?? we, Ee = v ? Te.roller : void 0;
	s(() => {
		p || n();
	}, [p, n]);
	let R = c(), z = d(null);
	S(z, r, () => {
		pe === null ? n() : I(null);
	});
	let B = a((e) => {
		be((t) => {
			let n = new Set(t);
			n.has(e) ? n.delete(e) : n.add(e);
			try {
				window.localStorage.setItem(_e, JSON.stringify([...n]));
			} catch {}
			return n;
		});
	}, [_e]), De = a((e, t) => {
		xe((n) => {
			let r = {
				...n,
				[e]: t
			};
			try {
				window.localStorage.setItem(ve, JSON.stringify(r));
			} catch {}
			return r;
		});
	}, [ve]), Oe = y.status === "ready" ? y.view : null, V = Oe?.sheet ?? null, H = u(() => {
		if (!p || !Oe || !V) return null;
		let n = Ls(V, p), r = Is(V, p), a = Rs(Oe, V), s = Vs({
			character: p,
			sheet: V,
			adapter: i.adapter,
			roller: Ee,
			onError: he
		});
		return {
			api: i,
			adapter: i.adapter,
			slots: o,
			view: e,
			character: p,
			sheetView: Oe,
			sheet: V,
			ownerName: e.state.players[p.ownerId]?.displayName ?? "Desconhecido",
			isGm: _,
			canEdit: v,
			unlocked: F,
			setUnlocked: ee,
			selectTab: j,
			progressionRequest: k,
			openProgression: M,
			onProgressionRequestHandled: N,
			theme: te,
			setTheme: ne,
			portraitSrc: As(e, t),
			portraitShape: re,
			setPortraitShape: oe,
			showDeathSaves: se || n.value === 0 && n.max > 0,
			setShowDeathSaves: ue,
			hp: n,
			hd: r,
			exhaustion: p.conditions.exhaustion,
			isConcentrating: p.concentration !== null,
			concentrationSave: Os(V.saves.con.total),
			initiative: Os(V.initiative.total),
			proficiencyBonus: Os(V.proficiencyBonus),
			abilities: js(V),
			skills: Ms(V),
			speeds: Ns(V),
			senses: Ps(V),
			classes: Fs(V, Oe.names),
			speciesName: a.speciesName,
			backgroundName: a.backgroundName,
			sizeLabel: a.sizeLabel,
			rolls: Te,
			roller: Ee,
			actions: s,
			detail: pe,
			setDetail: I,
			errorBanner: me,
			setErrorBanner: he,
			favorites: ye,
			toggleFavorite: B,
			biographyEditor: Ce,
			bioStub: Ce.supported ? Ce.values : v ? L : ks,
			setBioStubField: Ce.supported ? Ce.change : De
		};
	}, [
		i,
		o,
		p,
		Oe,
		V,
		e,
		t,
		_,
		v,
		F,
		j,
		k,
		M,
		N,
		te,
		re,
		oe,
		se,
		Te,
		Ee,
		pe,
		me,
		ye,
		B,
		L,
		De,
		Ce
	]), ke = H ? i.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, H)) : [], Ae = H ? i.getRegisteredCharacterTabs().filter((e) => C(e.id, e.enabled, H)) : [], je = H ? i.getRegisteredCharacterContent().filter((e) => C(e.id, e.enabled, H)) : [], Me = new Set(ia.map((e) => e.id)), Ne = Ae.filter((e) => !Me.has(e.id)), Pe = [...ia.map((e) => e.id), ...Ne.map((e) => e.id)], U = Pe.includes(b) ? b : "actions", { expanded: W, toggle: G } = xi("character", U), Fe = new Set(T && U === b ? Pe.filter((e) => e !== U && E.has(e)) : []), K = (e) => e === U || Fe.has(e);
	if (!p) return null;
	let Ie = e.state.players[p.ownerId]?.displayName ?? "Desconhecido", Le = v && o.abilityScoresEditor !== void 0 && (p.baseScores === null || de), Re = /* @__PURE__ */ g("div", {
		className: `tidy5e-sheet application quadrone actor character themed ${te}${r ? " floating" : ""}`,
		"data-tidy-sheet-id": t,
		"data-tidy-theme-scope": le(ge),
		ref: z,
		"data-tidy-window": "",
		role: "dialog",
		"aria-modal": !r,
		"aria-labelledby": R,
		children: [
			/* @__PURE__ */ g("div", {
				className: "window-header",
				children: [/* @__PURE__ */ g("div", {
					className: "window-header-left",
					title: `${p.name} (${Ie})`,
					children: [/* @__PURE__ */ h("h2", {
						id: R,
						className: "window-title character-window-title",
						children: p.name
					}), v && /* @__PURE__ */ h("button", {
						type: "button",
						className: `header-control character-mode-toggle${F ? " active" : ""}`,
						"aria-label": F ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						"aria-pressed": F,
						title: F ? "Modo Edição — bloquear edição" : "Modo Jogo — desbloquear edição",
						onClick: () => ee((e) => !e),
						children: /* @__PURE__ */ h("i", { className: `fas fa-${F ? "lock-open" : "lock"}` })
					})]
				}), /* @__PURE__ */ g("div", {
					className: "window-controls",
					children: [
						ke.map((e) => /* @__PURE__ */ g("button", {
							type: "button",
							className: "header-control",
							title: e.label,
							"aria-label": e.label,
							onClick: () => {
								w(e.id, e.onClick, H, he);
							},
							children: [/* @__PURE__ */ h("i", { className: e.icon }), /* @__PURE__ */ h("span", { children: e.label })]
						}, e.id)),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "header-control",
							title: te === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
							onClick: () => {
								ne((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
							},
							children: /* @__PURE__ */ h("i", { className: `fas fa-${te === "theme-dark" ? "sun" : "moon"}` })
						}),
						v && /* @__PURE__ */ h("button", {
							type: "button",
							className: "header-control danger",
							title: "Excluir personagem",
							"aria-label": "Excluir personagem",
							onClick: () => {
								window.confirm(`Excluir ${p.name}? Isso não pode ser desfeito.`) && H && H.actions.remove();
							},
							children: /* @__PURE__ */ h("i", { className: "fas fa-trash" })
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "header-control",
							"aria-label": "Fechar ficha",
							title: "Fechar ficha (Esc)",
							onClick: n,
							children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
						})
					]
				})]
			}),
			/* @__PURE__ */ g("div", {
				className: "window-content",
				children: [
					me && /* @__PURE__ */ g("div", {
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
							/* @__PURE__ */ h("i", { className: "fas fa-triangle-exclamation" }),
							/* @__PURE__ */ h("span", {
								className: "flex1 font-default-small",
								children: me
							}),
							/* @__PURE__ */ h("button", {
								type: "button",
								className: "unbutton",
								"aria-label": "Dispensar aviso",
								onClick: () => {
									he(null);
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
							})
						]
					}),
					Le && o.abilityScoresEditor && /* @__PURE__ */ h("div", {
						style: {
							padding: "0.75rem 1rem",
							overflowY: "auto"
						},
						children: /* @__PURE__ */ h("div", {
							className: "tidy5e-embedded-panel",
							children: o.abilityScoresEditor({
								character: p,
								isGm: _,
								onDone: () => {
									fe(!1);
								}
							})
						})
					}),
					y.status === "ready" && (y.refreshing || y.refreshError) && /* @__PURE__ */ h("p", {
						role: "status",
						className: "color-text-lighter",
						children: y.refreshError ? `Falha ao atualizar: ${y.refreshError}` : "Atualizando ficha…"
					}),
					y.status === "loading" && /* @__PURE__ */ h("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ h("p", {
							className: "color-text-lighter",
							children: "Calculando a ficha…"
						})
					}),
					y.status === "error" && /* @__PURE__ */ h("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ h("p", {
							className: "error",
							children: y.message
						})
					}),
					y.status === "ready" && y.view.sheet === null && !v && /* @__PURE__ */ h("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ h("p", {
							className: "color-text-lighter",
							children: "Os atributos ainda não foram definidos."
						})
					}),
					H && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(aa, {
						ctx: H,
						activeTab: b,
						onSelectTab: j,
						extraTabs: Fe,
						onExtraTab: T ? P : void 0,
						customTabs: Ne,
						sidebarExpanded: W,
						onToggleSidebar: G,
						onOpenScoreEditor: () => {
							fe(!0);
						}
					}), /* @__PURE__ */ h("div", {
						className: "sheet-body",
						children: /* @__PURE__ */ g("div", {
							className: "main-content",
							children: [/* @__PURE__ */ h(Ds, {
								ctx: H,
								expanded: W
							}), /* @__PURE__ */ g("div", {
								className: `tidy-tab-contents${K("attributes") ? " attributes" : ""}${Fe.size > 0 ? " tidy-multi-tab-contents" : ""}`,
								style: Fe.size > 0 ? { gridTemplateColumns: `repeat(${Fe.size + 1}, minmax(0, 1fr))` } : void 0,
								children: [
									/* @__PURE__ */ h(X, {
										active: K("actions"),
										children: /* @__PURE__ */ h(nl, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("attributes"),
										children: /* @__PURE__ */ h(sl, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("inventory"),
										children: /* @__PURE__ */ h(Bc, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("spellbook"),
										children: /* @__PURE__ */ h(Jc, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("features"),
										children: /* @__PURE__ */ h(Qs, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("effects"),
										children: /* @__PURE__ */ h(Il, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("biography"),
										children: /* @__PURE__ */ h(Nl, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("journal"),
										children: /* @__PURE__ */ h(ql, { ctx: H })
									}),
									/* @__PURE__ */ h(X, {
										active: K("bastion"),
										children: /* @__PURE__ */ h(wl, { ctx: H })
									}),
									Ne.map((e) => /* @__PURE__ */ h(X, {
										active: K(e.id),
										children: /* @__PURE__ */ h("div", {
											...Y(e.id, K(e.id)),
											"aria-label": e.title,
											children: /* @__PURE__ */ h("div", {
												className: "tab-content",
												children: /* @__PURE__ */ h(D, {
													id: e.id,
													render: e.render,
													context: H
												})
											})
										})
									}, e.id)),
									je.length > 0 && /* @__PURE__ */ h("div", {
										className: "tidy5e-custom-content",
										children: je.map((e) => /* @__PURE__ */ h("div", {
											"data-tidy-custom-content": e.id,
											children: /* @__PURE__ */ h(D, {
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
			pe && /* @__PURE__ */ g("aside", {
				className: "tidy5e-detail-drawer",
				"aria-label": "Detalhes",
				children: [/* @__PURE__ */ g("div", {
					className: "tidy5e-detail-drawer-header",
					children: [/* @__PURE__ */ h("h4", { children: pe.title }), /* @__PURE__ */ h("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Fechar detalhes",
						onClick: () => {
							I(null);
						},
						children: /* @__PURE__ */ h("i", { className: "fas fa-times" })
					})]
				}), "text" in pe ? /* @__PURE__ */ h("p", {
					className: "font-default-longform",
					style: {
						margin: 0,
						whiteSpace: "pre-wrap"
					},
					children: pe.text
				}) : /* @__PURE__ */ g("table", {
					className: "breakdown",
					children: [/* @__PURE__ */ h("tbody", { children: pe.stat.parts.map((e, t) => /* @__PURE__ */ g("tr", { children: [/* @__PURE__ */ h("td", { children: e.label }), /* @__PURE__ */ h("td", { children: Li(e.value) })] }, t)) }), /* @__PURE__ */ h("tfoot", { children: /* @__PURE__ */ g("tr", { children: [/* @__PURE__ */ h("td", { children: "Total" }), /* @__PURE__ */ h("td", { children: pe.signedTotal ? Li(pe.stat.total) : pe.stat.total })] }) })]
				})]
			})
		]
	});
	return /* @__PURE__ */ h(la, { children: r ? Re : /* @__PURE__ */ h("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && n();
		},
		children: Re
	}) });
}
//#endregion
//#region src/projeto-rpg/sheets/npc-gear.ts
function nu(e, t, n) {
	let r = t.trim().toLocaleLowerCase("pt-BR"), i = (e, t) => e.name.localeCompare(t.name, "pt-BR");
	return e.map((e, t) => ({
		item: e,
		index: t
	})).filter(({ item: e }) => !r || e.name.toLocaleLowerCase("pt-BR").includes(r)).sort((e, t) => (n === "quantity" ? (t.item.quantity ?? 1) - (e.item.quantity ?? 1) : 0) || i(e.item, t.item) || e.index - t.index);
}
//#endregion
//#region src/projeto-rpg/components/NpcTraits.tsx
var ru = {
	aberration: "Aberração",
	beast: "Besta",
	celestial: "Celestial",
	construct: "Constructo",
	dragon: "Dragão",
	elemental: "Elemental",
	fey: "Feérico",
	fiend: "Ínfero",
	giant: "Gigante",
	humanoid: "Humanoide",
	monstrosity: "Monstruosidade",
	ooze: "Limo",
	plant: "Planta",
	undead: "Morto-vivo"
};
function iu(e) {
	let t = ru[e.type] ?? Fi(e.type);
	return (e.swarmOf ? `Enxame de criaturas (${Vi(e.swarmOf)}) · ` : "") + t + (e.tags?.length ? ` (${e.tags.join(", ")})` : "");
}
function au(e) {
	let t = [
		["walk", "Caminhada"],
		["fly", "Voo"],
		["swim", "Natação"],
		["climb", "Escalada"],
		["burrow", "Escavação"]
	].flatMap(([t, n]) => {
		let r = e[t];
		return r === void 0 ? [] : [{
			key: t,
			label: t === "fly" && e.hover ? n + " (pairar)" : n,
			value: r,
			units: "ft"
		}];
	});
	return e.note && t.push({
		key: "note",
		label: e.note
	}), t;
}
var ou = (e) => e?.map((e) => ({ label: e })) ?? [];
function su({ creature: e }) {
	return /* @__PURE__ */ g("div", {
		className: "list-entry traits-creature-type",
		children: [/* @__PURE__ */ h("div", {
			className: "list-label flexrow",
			children: /* @__PURE__ */ g("h4", {
				className: "font-weight-label",
				children: [/* @__PURE__ */ h("i", {
					className: "fa-solid fa-paw",
					"aria-hidden": "true"
				}), " Tipo de criatura"]
			})
		}), /* @__PURE__ */ h("div", {
			className: "list-content",
			children: /* @__PURE__ */ h("div", {
				className: "list-values trait-item",
				children: /* @__PURE__ */ h(ws, { entries: [{ label: iu(e) }] })
			})
		})]
	});
}
function cu({ creature: e, base: t, effective: n, status: r }) {
	let i = n ?? t, a = t?.senseEntries === void 0 ? ou(t?.senses) : t.senseEntries.map((e) => ({
		label: Bi(e.sense),
		value: e.feet,
		units: "ft",
		title: "Sentido do bloco"
	})), o = ou(e.languages ? [e.languages] : []);
	e.telepathy !== void 0 && o.push({
		label: "Telepatia",
		value: e.telepathy,
		units: "ft"
	});
	let s = { configButtonLocation: "label" };
	return /* @__PURE__ */ g("div", {
		className: "list traits",
		children: [
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Deslocamentos do bloco",
				icon: "fa-solid fa-rabbit-running",
				traitClass: "traits-speeds",
				pillClass: "trait-speed",
				entries: au(e.speed)
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Sentidos do bloco",
				icon: "fa-solid fa-eye",
				traitClass: "traits-senses",
				pillClass: "trait-sense",
				entries: a
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Tamanho",
				icon: "fa-solid fa-ruler-combined",
				traitClass: "traits-size",
				entries: ou(e.size.map(Vi))
			}),
			/* @__PURE__ */ h(su, { creature: e }),
			r && /* @__PURE__ */ h("p", {
				className: "font-default-small color-text-lighter",
				role: "status",
				children: r === "loading" ? "Atualizando defesas do token…" : "Defesas efetivas indisponíveis; valores do bloco, quando disponíveis."
			}),
			n && /* @__PURE__ */ g("div", {
				className: "list-entry",
				children: [/* @__PURE__ */ h("div", {
					className: "list-label flexrow",
					children: /* @__PURE__ */ h("h4", {
						className: "font-weight-label",
						children: "Defesas efetivas"
					})
				}), /* @__PURE__ */ h("div", {
					className: "list-content",
					children: /* @__PURE__ */ h("div", {
						className: "list-values",
						children: /* @__PURE__ */ g("p", {
							className: "font-default-small color-text-lighter",
							children: [
								"CA do bloco: ",
								n.baseAc,
								" · CA efetiva: ",
								n.ac,
								". Modificadores situacionais dependem do ataque."
							]
						})
					})
				})]
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Resistências",
				icon: "fa-solid fa-shield-halved",
				traitClass: "traits-resistances",
				pillClass: "positive trait-resistance",
				entries: ou(i?.resistances)
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Imunidades a dano",
				icon: "fa-solid fa-shield",
				traitClass: "traits-damage-immunities",
				pillClass: "positive trait-damage-immunity",
				entries: ou(i?.immunities)
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Imunidades a condições",
				icon: "fa-solid fa-shield-virus",
				traitClass: "traits-condition-immunities",
				pillClass: "positive trait-condition-immunity",
				entries: ou(i?.conditionImmunities)
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Vulnerabilidades",
				icon: "fa-solid fa-heart-crack",
				traitClass: "traits-vulnerabilities",
				pillClass: "negative trait-vulnerability",
				entries: ou(i?.vulnerabilities)
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Modificação de dano",
				icon: "fa-solid fa-heart-circle-plus",
				traitClass: "traits-damage-modification",
				pillClass: "trait-damage-modification",
				entries: i?.damageReductions?.map((e) => ({
					label: e.damageType,
					sign: "−",
					value: e.amount,
					title: e.source
				})) ?? []
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Idiomas",
				icon: "fa-solid fa-comments",
				traitClass: "traits-languages",
				pillClass: "trait-language",
				entries: o
			}),
			/* @__PURE__ */ h(Z, {
				...s,
				label: "Equipamento do bloco (referência)",
				icon: "fa-solid fa-axe",
				traitClass: "traits-gear",
				pillClass: "trait-gear",
				entries: e.gear?.map((e) => ({
					label: e.name,
					...e.quantity === void 0 ? {} : {
						sign: "×",
						value: e.quantity
					}
				})) ?? []
			}),
			i?.reminders && i.reminders.length > 0 && /* @__PURE__ */ g("div", {
				className: "list-entry",
				children: [/* @__PURE__ */ h("div", {
					className: "list-label",
					children: /* @__PURE__ */ h("h4", {
						className: "font-weight-label",
						children: "Observações de defesa"
					})
				}), /* @__PURE__ */ h("div", {
					className: "list-content",
					children: /* @__PURE__ */ h("div", {
						className: "list-values",
						children: /* @__PURE__ */ h("ul", {
							className: "font-default-small color-text-lighter",
							children: i.reminders.map((e, t) => /* @__PURE__ */ h("li", { children: e }, t))
						})
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/NpcRollDetails.tsx
function lu(e) {
	return e.kind === "skill" ? "skill:" + e.skill : e.kind === "initiative" ? "initiative" : e.kind + ":" + e.ability;
}
function uu(e) {
	switch (e.kind) {
		case "ability": return "Teste de " + Di[e.ability].long;
		case "save": return "Salvaguarda de " + Di[e.ability].long;
		case "skill": return Oi[e.skill];
		case "initiative": return "Iniciativa";
	}
}
function du(e, t) {
	let n = lu(t);
	return e?.find((e) => lu(e.target) === n);
}
function fu(e) {
	return e.mode === "advantage" ? "Vantagem" : e.mode === "disadvantage" ? "Desvantagem" : e.advantage.length && e.disadvantage.length ? "Normal (vantagem e desvantagem se anulam)" : "Normal";
}
function pu(e, t) {
	return e ? [
		t,
		"Prévia contextual (estado visível): " + Li(e.modifier),
		fu(e),
		...e.bonusDice.map((e) => (e.subtract ? "−" : "+") + e.dice + " (" + e.source + ")"),
		"Consulte Modificadores para ver a conta. A rolagem é resolvida pelo Host."
	].join("\n") : t;
}
function mu({ preview: e, base: t }) {
	if (!e) return null;
	let n = e.mode === "advantage" ? "fa-angles-up" : e.mode === "disadvantage" ? "fa-angles-down" : e.advantage.length && e.disadvantage.length ? "fa-equals" : e.modifier !== t || e.bonusDice.length || e.rules.length || e.reminders.length ? "fa-calculator" : null;
	return n ? /* @__PURE__ */ h("i", {
		className: `fa-solid ${n} color-text-lighter font-label-small`,
		"aria-hidden": "true"
	}) : null;
}
function hu({ previews: e, target: t, onSelect: n, onClose: r }) {
	let i = d(null), a = c(), o = lu(t), l = du(e, t);
	return s(() => {
		let e = i.current;
		return e && !e.open && e.showModal(), () => {
			e?.open && e.close();
		};
	}, []), /* @__PURE__ */ g("dialog", {
		ref: i,
		className: "tidy-skill-config",
		"aria-labelledby": a,
		onCancel: (e) => {
			e.preventDefault(), e.stopPropagation(), r();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r());
		},
		children: [
			/* @__PURE__ */ h("h2", {
				id: a,
				children: "Modificadores contextuais"
			}),
			/* @__PURE__ */ h("p", {
				className: "font-default-small",
				children: "Prévia do estado visível, sem declaração manual. O Host recalcula no momento da rolagem; efeitos ocultos podem alterar o resultado."
			}),
			/* @__PURE__ */ g("label", {
				className: "flexrow",
				children: ["Teste", /* @__PURE__ */ g("select", {
					value: o,
					onChange: (t) => {
						let r = e?.find((e) => lu(e.target) === t.target.value);
						r && n(r.target);
					},
					children: [!l && /* @__PURE__ */ h("option", {
						value: o,
						children: uu(t)
					}), e?.map((e) => /* @__PURE__ */ h("option", {
						value: lu(e.target),
						children: uu(e.target)
					}, lu(e.target)))]
				})]
			}),
			l ? /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ g("table", {
					className: "breakdown",
					children: [/* @__PURE__ */ h("tbody", { children: l.parts.map((e, t) => /* @__PURE__ */ g("tr", { children: [/* @__PURE__ */ h("td", { children: e.label }), /* @__PURE__ */ h("td", { children: Li(e.value) })] }, t)) }), /* @__PURE__ */ h("tfoot", { children: /* @__PURE__ */ g("tr", { children: [/* @__PURE__ */ h("td", { children: "Modificador total" }), /* @__PURE__ */ h("td", { children: Li(l.modifier) })] }) })]
				}),
				/* @__PURE__ */ g("p", { children: [
					/* @__PURE__ */ h("strong", { children: "Modo:" }),
					" ",
					fu(l)
				] }),
				l.advantage.length > 0 && /* @__PURE__ */ g("p", { children: ["Vantagem: ", l.advantage.join(", ")] }),
				l.disadvantage.length > 0 && /* @__PURE__ */ g("p", { children: ["Desvantagem: ", l.disadvantage.join(", ")] }),
				l.bonusDice.map((e, t) => /* @__PURE__ */ g("p", { children: [
					e.subtract ? "−" : "+",
					e.dice,
					" — ",
					e.source,
					" (rolado pelo Host)"
				] }, "die:" + t)),
				l.rules.map((e, t) => /* @__PURE__ */ g("p", { children: [
					e.source,
					" — ",
					e.rule
				] }, "rule:" + t)),
				l.reminders.map((e, t) => /* @__PURE__ */ h("p", {
					className: "color-text-lighter",
					children: e
				}, "note:" + t))
			] }) : /* @__PURE__ */ h("p", {
				role: "status",
				children: "Prévia indisponível ou atualizando. Nenhum valor contextual foi presumido."
			}),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-secondary",
				onClick: r,
				children: "Fechar"
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/SecondaryAbilityScore.tsx
function gu({ ability: e, score: t, save: n, proficient: r = !1, onCheck: i, onSave: a, onCheckMenu: o, onSaveMenu: s, contextual: c = !1, checkPreview: l, savePreview: u }) {
	let [d] = Se("swapAbilityScoreAndBonus"), f = Di[e].long, p = t === void 0 ? void 0 : Os(Math.floor((t - 10) / 2)), m = n === void 0 ? void 0 : Os(n), _ = `Teste de ${f} — ${c ? "rolagem contextual pelo Host; valor exibido do bloco" : "modificador do bloco"}`, v = n === void 0 ? `Salvaguarda de ${f}: não disponibilizada pelo Host` : `Salvaguarda de ${f} — modificador do bloco: ${n >= 0 ? "+" : ""}${n}${c ? "; rolagem contextual pelo Host" : ""}`, y = r ? /* @__PURE__ */ h("span", { className: "ability-proficiency-indicator" }) : null;
	return /* @__PURE__ */ g("div", {
		className: `ability aux-config ${e}${r ? " has-proficiency" : ""}`,
		"data-tidy-sheet-part": "ability-container",
		children: [
			/* @__PURE__ */ h("div", {
				className: `ability-bonus-container${r ? " proficient" : ""}`,
				"data-tidy-sheet-part": "ability-mod-container",
				children: d ? /* @__PURE__ */ g("div", {
					className: "button-borderless ability-roll-button modifier-swapped",
					"data-tidy-sheet-part": "ability-score",
					title: f,
					children: [/* @__PURE__ */ h("span", {
						className: "ability-abbr color-text-gold",
						children: Di[e].short
					}), /* @__PURE__ */ h("span", {
						className: "ability-label-container",
						children: /* @__PURE__ */ h("span", {
							className: "value bonus font-data-xlarge color-text-default",
							"data-tidy-sheet-part": "ability-value",
							children: t ?? "—"
						})
					})]
				}) : /* @__PURE__ */ g("button", {
					type: "button",
					className: "button-borderless ability-roll-button",
					"data-action": "roll",
					"data-type": "ability",
					"data-ability": e,
					"data-tidy-sheet-part": "ability-roller",
					disabled: !i || !p,
					title: pu(l, _),
					onClick: i,
					onContextMenu: o,
					children: [/* @__PURE__ */ h("span", {
						className: "ability-abbr color-text-gold",
						children: Di[e].short
					}), /* @__PURE__ */ g("span", {
						className: "ability-label-container",
						children: [
							/* @__PURE__ */ h("span", {
								className: "modifier font-label-xlarge color-text-lightest",
								"data-tidy-sheet-part": "ability-mod",
								children: p?.sign
							}),
							/* @__PURE__ */ h("span", {
								className: "value bonus font-data-xlarge color-text-default",
								"data-tidy-sheet-part": "ability-value",
								children: p?.value ?? "—"
							}),
							/* @__PURE__ */ h(mu, {
								preview: l,
								base: t === void 0 ? void 0 : Math.floor((t - 10) / 2)
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ h("div", {
				className: `ability-score-container${d ? " modifier-swapped" : ""}`,
				children: d ? /* @__PURE__ */ g("button", {
					type: "button",
					className: "button-borderless ability-score modifier-swapped",
					"data-action": "roll",
					"data-type": "ability",
					"data-ability": e,
					"data-tidy-sheet-part": "ability-roller",
					title: pu(l, _),
					disabled: !i || !p,
					onClick: i,
					onContextMenu: o,
					children: [
						/* @__PURE__ */ h("span", {
							className: "modifier font-default-large color-text-lightest",
							"data-tidy-sheet-part": "ability-mod",
							children: p?.sign
						}),
						/* @__PURE__ */ h("span", {
							className: "font-label-large color-text-default",
							"data-tidy-sheet-part": "ability-value",
							children: p?.value ?? "—"
						}),
						y,
						/* @__PURE__ */ h(mu, {
							preview: l,
							base: t === void 0 ? void 0 : Math.floor((t - 10) / 2)
						})
					]
				}) : /* @__PURE__ */ g("div", {
					className: "ability-score",
					"data-tidy-sheet-part": "ability-score",
					title: f,
					children: [/* @__PURE__ */ h("span", {
						className: "font-title-small color-text-default",
						children: t ?? "—"
					}), y]
				})
			}),
			/* @__PURE__ */ h("div", {
				className: "ability-save-container",
				children: /* @__PURE__ */ g("button", {
					type: "button",
					className: "button-borderless ability-save flexrow saving-throw",
					"data-action": "roll",
					"data-type": "ability",
					"data-ability": e,
					"data-tidy-sheet-part": "ability-save-roller",
					title: pu(u, v),
					"aria-label": pu(u, v),
					disabled: !a || !m,
					onClick: a,
					onContextMenu: s,
					children: [
						/* @__PURE__ */ h("span", {
							className: "modifier font-label-medium color-text-lightest",
							children: m?.sign
						}),
						/* @__PURE__ */ h("span", {
							className: "value save font-data-medium color-text-default",
							children: m?.value ?? "—"
						}),
						/* @__PURE__ */ h(mu, {
							preview: u,
							base: n
						}),
						/* @__PURE__ */ h("span", {
							className: "icon",
							children: /* @__PURE__ */ h("i", {
								className: "fas fa-shield-heart",
								"aria-hidden": "true"
							})
						})
					]
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/npc-hit-points.ts
function _u(e, t) {
	let n = e?.max ?? t, r = e?.damage === void 0 ? e?.current ?? n : n - e.damage;
	return {
		max: n,
		current: Math.max(0, Math.min(n, r)),
		temp: e?.temp ?? 0
	};
}
function vu(e, t) {
	let n = e.trim();
	if (!/^\d+$/.test(n)) return null;
	let r = Number(n);
	return Number.isSafeInteger(r) && r >= +(t === "max") && r <= 1e5 ? r : null;
}
//#endregion
//#region src/projeto-rpg/components/NpcSkillsCard.tsx
function yu(e) {
	return [...e.skillEntries ?? wi.flatMap((t) => {
		let n = e.creature.skills?.[t];
		return n === void 0 ? [] : [{
			key: t,
			bonus: n,
			listed: !0,
			...t === "perception" ? { passive: e.creature.passivePerception } : {}
		}];
	})].sort((e, t) => Oi[e.key].localeCompare(Oi[t.key], "pt-BR"));
}
function bu({ block: e, sheetId: t, theme: n, canRoll: r, onRoll: i, onRollWithMode: a, previews: o, onInspect: s }) {
	let [c] = Se("npcSkillsExpanded"), [l] = Se("useContextMenu"), u = L(), { openMenu: d } = ua(), f = Object.hasOwn(c, t) && c[t] === !0, p = yu(e), m = f ? p : p.filter((e) => e.listed);
	return /* @__PURE__ */ g("div", {
		className: "skills card",
		children: [
			/* @__PURE__ */ h("div", {
				className: "use-ability-header flexrow",
				children: /* @__PURE__ */ g("button", {
					type: "button",
					className: "button button-borderless skill-expand-button",
					"aria-expanded": f,
					title: f ? "Mostrar perícias publicadas" : "Mostrar todas as perícias disponíveis",
					onClick: () => {
						let e = u.get("npcSkillsExpanded");
						u.set("npcSkillsExpanded", {
							...e,
							[t]: !f
						});
					},
					children: [
						/* @__PURE__ */ h("i", {
							className: "fa-solid fa-briefcase",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ g("h3", {
							className: "font-label-medium",
							children: ["Perícias ", /* @__PURE__ */ h("i", {
								className: `fa-solid fa-angle-right${f ? " expanded" : ""}`,
								"aria-hidden": "true"
							})]
						}),
						/* @__PURE__ */ h("span", {
							className: "modifier-label color-text-lightest font-default-medium",
							children: "Mod / Pass."
						})
					]
				})
			}),
			m.length > 0 && /* @__PURE__ */ h("ul", {
				className: "skill-list unlist use-ability-list",
				"data-tidy-sheet-part": "skills-list",
				children: m.map((e) => {
					let t = Oi[e.key], c = Os(e.bonus), u = du(o, {
						kind: "skill",
						skill: e.key
					}), f = () => {
						r && i(e.key, e.bonus);
					};
					return /* @__PURE__ */ g("li", {
						className: "skill-list-item aux-config",
						"data-key": e.key,
						"data-tidy-sheet-part": "skill-container",
						"data-tooltip-direction": "RIGHT",
						children: [
							/* @__PURE__ */ h("span", {
								className: "proficiency color-text-lighter",
								title: e.listed ? "Bônus publicado; proficiência exata não informada" : "Modificador base",
								"aria-hidden": "true",
								children: "—"
							}),
							/* @__PURE__ */ h("span", {
								className: "skill-ability font-label-medium color-text-gold-emphasis",
								title: "Atributo padrão",
								children: e.ability ? Di[e.ability].short : "—"
							}),
							/* @__PURE__ */ g("button", {
								type: "button",
								className: "button button-borderless use-ability-roll-button",
								"data-action": "roll",
								"data-type": "skill",
								"data-key": e.key,
								"data-tidy-sheet-part": "skill-roller",
								disabled: !r,
								onClick: f,
								onContextMenu: (i) => {
									l && r && d(i, Oa({
										label: t,
										canRoll: r,
										onRollNormal: f,
										onRollAdvantage: a ? () => a(e.key, "advantage") : void 0,
										onRollDisadvantage: a ? () => a(e.key, "disadvantage") : void 0,
										onInspect: u && s ? () => s(e.key) : void 0
									}), n);
								},
								title: pu(u, a ? "Rolar pelo Host com os efeitos atuais; valor exibido do bloco" : e.listed ? "Rolar com bônus publicado do bloco" : "Rolar com modificador base do atributo"),
								children: [
									t,
									" ",
									/* @__PURE__ */ h(mu, {
										preview: u,
										base: e.bonus
									})
								]
							}),
							/* @__PURE__ */ g("span", {
								className: "modifier",
								children: [/* @__PURE__ */ h("span", {
									className: "color-text-lightest font-label-medium",
									children: c.sign
								}), /* @__PURE__ */ h("span", {
									className: "font-data-medium",
									children: c.value
								})]
							}),
							/* @__PURE__ */ h("span", {
								className: "passive color-text-lighter",
								title: e.passive === void 0 ? "Passiva não publicada" : "Passiva publicada",
								children: e.passive ?? "—"
							})
						]
					}, e.key);
				})
			}),
			f && !e.skillEntries && /* @__PURE__ */ h("p", {
				className: "font-default-small color-text-lighter",
				children: "O Host disponibiliza apenas as perícias publicadas."
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/NpcLegendaries.tsx
var xu = "legendary_actions", Su = "legendary_resistance";
function Cu(e, t) {
	let n = [], r = (e, r, i, a) => {
		let o = "recharge" in a ? 1 : t?.lair ? a.lairCount ?? a.count : a.count, s = t ? t.spent[e] ?? 0 : void 0;
		n.push({
			id: e,
			label: r,
			icon: i,
			max: o,
			spent: s,
			remaining: s === void 0 ? void 0 : Math.max(0, o - s)
		});
	};
	e.legendaryActionUses && r(xu, "Ações lendárias", "fa-dragon", {
		per: "round",
		...e.legendaryActionUses
	});
	let i = e.traits?.find((e) => e.id === Su);
	return i?.limit && r(Su, "Resistências lendárias", "fa-shield-halved", i.limit), n;
}
function wu(e) {
	return e.lairXp !== void 0 || e.legendaryActionUses?.lairCount !== void 0 || [...e.traits ?? [], ...e.actions ?? []].some((e) => e.limit && "lairCount" in e.limit && e.limit.lairCount !== void 0);
}
function Tu({ pool: e, canEdit: t, pending: n, onChange: r, showFiligree: i }) {
	return /* @__PURE__ */ g("div", {
		className: `npc-score-tracker ${i ? "card" : "list-entry"}`,
		"data-resource-id": e.id,
		children: [i ? /* @__PURE__ */ h("div", {
			className: "card-header flexrow",
			children: /* @__PURE__ */ h("h3", { children: e.label })
		}) : /* @__PURE__ */ g("h4", {
			className: "font-label-medium bordered",
			children: [
				/* @__PURE__ */ h("i", {
					className: `fa-solid ${e.icon} color-icon-button`,
					"aria-hidden": "true"
				}),
				" ",
				e.label
			]
		}), /* @__PURE__ */ g("div", {
			className: i ? "card-content flexrow" : "flexrow",
			children: [
				t && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-icon-only button-borderless flexshrink decrementer",
					"aria-label": "Gastar um uso: " + e.label,
					disabled: n || e.remaining === void 0 || e.remaining <= 0,
					onClick: () => r(e.id, "spend"),
					children: /* @__PURE__ */ h("i", {
						className: "fa-solid fa-circle-minus",
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ g("span", {
					className: "uses flexrow flexshrink",
					children: [
						/* @__PURE__ */ h("span", {
							className: "value color-text-default font-label-large",
							title: "Usos restantes",
							children: e.remaining ?? "—"
						}),
						/* @__PURE__ */ h("span", {
							className: "separator color-text-lightest flexshrink",
							children: "/"
						}),
						/* @__PURE__ */ h("span", {
							className: "max color-text-default font-label-large",
							title: "Máximo do bloco",
							children: e.max
						})
					]
				}),
				t && /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-icon-only button-borderless flexshrink decrementer",
					"aria-label": "Recuperar um uso: " + e.label,
					disabled: n || !e.spent,
					onClick: () => r(e.id, "restore"),
					children: /* @__PURE__ */ h("i", {
						className: "fa-solid fa-circle-plus",
						"aria-hidden": "true"
					})
				})
			]
		})]
	});
}
function Eu({ creature: e, uses: t, canEdit: n, canSetLair: r, pending: i, onChange: a, onLair: o, showFiligree: s = !1 }) {
	let c = Cu(e, t);
	return /* @__PURE__ */ g(m, { children: [c.map((e) => /* @__PURE__ */ h(Tu, {
		pool: e,
		canEdit: n && !!t,
		pending: i,
		onChange: a,
		showFiligree: s
	}, e.id)), wu(e) && /* @__PURE__ */ g("div", {
		className: "npc-score-tracker card lair-tracker",
		children: [s ? /* @__PURE__ */ h("div", {
			className: "card-header flexrow",
			children: /* @__PURE__ */ h("h4", { children: "No covil" })
		}) : /* @__PURE__ */ g("h3", {
			className: "font-label-medium bordered",
			children: [/* @__PURE__ */ h("i", {
				className: "fa-solid fa-dungeon color-icon-button",
				"aria-hidden": "true"
			}), " No covil"]
		}), /* @__PURE__ */ h("span", {
			className: "card-content value",
			children: t ? /* @__PURE__ */ h(Do, {
				checked: t.lair,
				label: "No covil",
				disabled: !r || i,
				onChange: () => o(!t.lair)
			}) : "—"
		})]
	})] });
}
//#endregion
//#region src/projeto-rpg/components/NpcStatblockTables.tsx
var Du = [
	["action", "Ações"],
	["bonus_action", "Ações Bônus"],
	["reaction", "Reações"],
	["legendary", "Ações Lendárias"]
], Ou = {
	day: "por dia",
	short_rest: "por descanso curto/longo",
	long_rest: "por descanso longo",
	turn: "por turno",
	round: "por rodada"
}, ku = "npc:legendary-trackers";
function Au(e, t, n) {
	let r = "recharge" in e ? 1 : n?.lair ? e.lairCount ?? e.count : e.count, i = n ? n.spent[t] ?? 0 : void 0, a = i === void 0 ? void 0 : Math.max(0, r - i);
	return {
		max: r,
		spent: i,
		available: a,
		text: "recharge" in e ? "Recarga " + (e.recharge === 6 ? "6" : e.recharge + "–6") + (a === 0 ? " · gasta" : "") : (a ?? "—") + "/" + r + " " + (Ou[e.per] ?? e.per)
	};
}
function ju(e) {
	return "activation" in e || "kind" in e ? e : void 0;
}
function Mu(e) {
	let t = e.actions ?? [], n = Du.map(([e]) => e);
	return [
		{
			key: "feature:npc:traits",
			title: "Traços",
			rows: e.traits ?? []
		},
		...Du.map(([e, n]) => ({
			key: "feature:npc:" + e,
			title: n,
			rows: t.filter((t) => (t.activation ?? "action") === e)
		})),
		{
			key: "feature:npc:other",
			title: "Outras ações",
			rows: t.filter((e) => !n.includes(e.activation ?? "action"))
		}
	].filter((e) => e.rows.length > 0);
}
var Nu = [{
	key: "roll",
	label: "Acerto / CD",
	widthRems: 4,
	priority: 3
}, {
	key: "uses",
	label: "Usos",
	widthRems: 6,
	priority: 2
}];
function Pu(e) {
	let t = ju(e);
	return t ? t.kind === "save" && t.dc !== void 0 ? "CD " + t.dc + (t.ability ? " " + Di[t.ability].short : "") : t.toHit === void 0 ? t.dc === void 0 ? "" : "CD " + t.dc : Li(t.toHit) : "";
}
function Fu(e) {
	let t = ju(e);
	return t ? [
		Pu(e),
		t.damage?.map((e) => e.dice + " " + Ri(e.type)).join(" + "),
		t.reach === void 0 ? "" : "Alcance corpo a corpo: " + t.reach + " ft",
		t.range === void 0 ? "" : "Alcance: " + t.range + " ft"
	].filter(Boolean).join(" · ") : "";
}
function Iu({ feature: e, sectionKey: t, columns: n, resources: r, sharedLegendary: i, combatActions: a, execute: o, activeAction: s, selectAction: c }) {
	let [l, u] = f(!1), d = ju(e), p = d?.activation === "legendary", _ = e.limit ? Au(e.limit, e.id, r.uses) : void 0, v = Fu(e), y = r.canEdit && !!r.uses, b = y && (_ !== void 0 || p && i !== void 0) && !r.pending && _?.available !== 0 && (!p || i !== 0), x = y && !!_?.spent && !r.pending, S = d?.kind === "attack" || d?.kind === "save" || d?.kind === "spellcasting", C = pa(), w = !!d && y && a?.actionIds.includes(e.id) === !0, T = !!p && i === 0, E = w && !r.pending && _?.available !== 0 && !T, O = C && w && s === e.id, k = () => {
		E && c(O ? null : e.id);
	}, A = S ? "Registrar gasto (sem executar ação)" : "Gastar uso (sem resolver efeitos)";
	return /* @__PURE__ */ h(ns, {
		id: t + ":" + e.id,
		kind: "feat",
		name: e.name,
		icon: d?.kind === "attack" ? "weapon" : d?.kind === "spellcasting" ? "spell" : "feature",
		subtitle: [v, _?.text].filter(Boolean).join(" · "),
		expanded: l,
		onExpand: () => u((e) => !e),
		onUse: E ? k : void 0,
		summary: /* @__PURE__ */ g(m, { children: [e.description || "Descrição não publicada.", S && !w && /* @__PURE__ */ h("p", { children: "Para resolver a ação com alvos, use os controles de combate do Host." })] }),
		columns: n,
		cell: (t) => t === "roll" ? Pu(e) || "—" : _?.text ?? "—",
		actionWidthRems: y ? 6 : 0,
		actions: y && /* @__PURE__ */ g(m, { children: [
			w && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless button-icon-only",
				"aria-expanded": O,
				disabled: !E && !O,
				title: "Executar ação pelo Host",
				"aria-label": "Executar " + e.name,
				onClick: () => {
					O ? c(null) : k();
				},
				children: /* @__PURE__ */ h("i", {
					className: "fas fa-dice-d20",
					"aria-hidden": "true"
				})
			}),
			(_ || p) && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless button-icon-only",
				disabled: !b,
				title: A,
				"aria-label": A + ": " + e.name,
				onClick: () => r.onChange(e.id, "spend"),
				children: /* @__PURE__ */ h("i", {
					className: "fas fa-circle-minus",
					"aria-hidden": "true"
				})
			}),
			_ && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless button-icon-only",
				disabled: !x,
				title: "Recuperar um uso",
				"aria-label": "Recuperar um uso: " + e.name,
				onClick: () => r.onChange(e.id, "restore"),
				children: /* @__PURE__ */ h("i", {
					className: "fas fa-circle-plus",
					"aria-hidden": "true"
				})
			})
		] }),
		afterRow: O && a && /* @__PURE__ */ g("div", {
			className: "tidy5e-embedded-panel",
			"data-action-id": e.id,
			children: [/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("strong", {
					className: "flex1",
					children: e.name
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Fechar ação",
					onClick: () => c(null),
					children: /* @__PURE__ */ h("i", {
						className: "fas fa-times",
						"aria-hidden": "true"
					})
				})]
			}), /* @__PURE__ */ h(D, {
				id: "npc-combat:" + e.id,
				context: null,
				render: () => a.render({
					actionId: e.id,
					pending: r.pending,
					legendaryExhausted: T,
					execute: o
				})
			})]
		})
	});
}
function Lu(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.action?.count !== void 0 && !!n.action.id, r = e ? "multi:" + n.action.id : JSON.stringify([
			n.action?.id ?? "",
			n.spellId,
			n.use?.id ?? ""
		]), i = t.get(r);
		i ? t.set(r, {
			...i,
			entries: [...i.entries, n]
		}) : t.set(r, {
			key: r,
			name: e ? n.action.name : n.name,
			entries: [n],
			level: n.level,
			multi: e
		});
	}
	return [...t.values()];
}
function Ru(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of Lu(e)) {
		let e = n.multi ? "spell:npc:multi" : "spell:npc:" + n.level, r = n.multi ? "Conjuração múltipla" : n.level === 0 ? "Truques" : n.level + "º círculo", i = t.get(e);
		i ? i.rows.push(n) : t.set(e, {
			key: e,
			title: r,
			rows: [n]
		});
	}
	return [...t.values()].sort((e, t) => (e.rows[0]?.multi ? 99 : e.rows[0]?.level ?? 0) - (t.rows[0]?.multi ? 99 : t.rows[0]?.level ?? 0));
}
function zu(e) {
	return e.action ? e.action.limit ? {
		id: e.action.id,
		limit: e.action.limit
	} : void 0 : e.use ? {
		id: e.use.id,
		limit: {
			per: "day",
			count: e.use.perDay
		}
	} : void 0;
}
function Bu({ row: e, resources: t, onCast: n }) {
	let r = e.entries[0], i = e.entries.find((e) => !e.replaces), a = e.multi ? r.action?.count ?? 0 : 1, [o, s] = f(!1), [c, l] = f(() => Array.from({ length: Math.max(0, Math.min(3, a)) }, () => i?.spellId ?? "")), u = c.map((t) => e.entries.find((e) => e.spellId === t)), d = !e.multi || a >= 1 && a <= 3 && u.length === a && u.every(Boolean) && u.filter((e) => e?.replaces).length <= 1, p = zu(r), _ = p ? Au(p.limit, p.id, t.uses) : void 0, v = t.canEdit && !!t.uses && !t.pending && _?.available !== 0, y = () => {
		if (v && d) {
			if (e.multi) {
				let [e, ...t] = c;
				e && n(e, r.action?.id, t);
			} else n(r.spellId, r.action?.id);
		}
	}, b = [
		e.multi ? a + " magias por ação" : r.action?.name,
		!e.multi && r.concentration ? "Concentração" : "",
		_?.text,
		r.note
	].filter(Boolean).join(" · ");
	return /* @__PURE__ */ h(ns, {
		id: e.key,
		kind: "spell",
		name: e.name,
		icon: "spell",
		subtitle: b,
		expanded: o,
		onExpand: () => s((e) => !e),
		onUse: !e.multi && v ? y : void 0,
		summary: e.multi ? /* @__PURE__ */ g("div", {
			className: "flexcol",
			children: [
				c.map((t, n) => /* @__PURE__ */ g("label", {
					className: "flexrow",
					children: [
						n + 1,
						"ª magia",
						/* @__PURE__ */ h("select", {
							value: t,
							disabled: !v,
							onChange: (e) => l((t) => t.map((t, r) => r === n ? e.target.value : t)),
							children: e.entries.map((e) => /* @__PURE__ */ g("option", {
								value: e.spellId,
								children: [e.name, e.replaces ? " (troca)" : ""]
							}, e.spellId))
						})
					]
				}, n)),
				/* @__PURE__ */ h("p", {
					className: "font-default-small",
					children: "Apenas uma das magias pode ser substituída."
				}),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary",
					disabled: !v || !d,
					onClick: y,
					children: "Conjurar"
				})
			]
		}) : /* @__PURE__ */ h(m, { children: r.note || (r.structured ? "Resolução pelo Host; escolha os alvos no fluxo de combate." : "Resolução manual pelo mestre.") }),
		actionWidthRems: t.canEdit && t.uses ? 2 : 0,
		actions: t.canEdit && t.uses && /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			"aria-label": "Conjurar " + e.name,
			disabled: !v,
			onClick: () => e.multi ? s(!0) : y(),
			children: /* @__PURE__ */ h("i", {
				className: "fas fa-wand-sparkles",
				"aria-hidden": "true"
			})
		})
	});
}
function Vu({ section: e, controls: t, resources: n, onCast: r }) {
	return /* @__PURE__ */ h(ts, {
		sectionKey: e.key,
		title: e.title,
		rows: e.rows,
		controls: t,
		actionWidthRems: n.canEdit && n.uses ? 2 : 0,
		renderRow: (e) => /* @__PURE__ */ h(Bu, {
			row: e,
			resources: n,
			onCast: r
		}, e.key)
	});
}
function Hu(e, t) {
	return Ru(e).map((e) => ({
		...e,
		rows: Zo(e.rows.filter((e) => Qo(t.search, e.name, ...e.entries.flatMap((e) => [e.name, e.note ?? ""]))), t.sort, (e) => e.name)
	})).filter((e) => e.rows.length > 0);
}
function Uu({ creature: e, spells: t, sheetId: r, resources: i, onCast: a, canSetLair: o, onLair: s, combatActions: c, execute: l }) {
	let u = Xo(r, "statblock"), d = pa(), [p, _] = f(null);
	!d && p !== null && _(null);
	let v = Mu(e), y = Ru(t), b = Cu(e).length > 0 || wu(e), x = Cu(e, i.uses).find((e) => e.id === xu)?.remaining, S = v.map((e) => ({
		...e,
		rows: Zo(e.rows.filter((e) => Qo(u.search, e.name, e.description ?? "", Fu(e))), u.sort, (e) => e.name)
	})).filter((e) => e.rows.length > 0), C = Hu(t, u), w = [...S.map((e) => ({
		key: e.key,
		render: () => /* @__PURE__ */ h(ts, {
			sectionKey: e.key,
			title: e.title,
			rows: e.rows,
			controls: u,
			columns: Nu,
			actionWidthRems: i.canEdit && i.uses ? 6 : 0,
			renderRow: (t, n) => /* @__PURE__ */ h(Iu, {
				feature: t,
				sectionKey: e.key,
				columns: n,
				resources: i,
				sharedLegendary: x,
				combatActions: c,
				execute: l,
				activeAction: p,
				selectAction: _
			}, t.id)
		})
	})), ...C.map((e) => ({
		key: e.key,
		render: () => /* @__PURE__ */ h(Vu, {
			section: e,
			controls: u,
			resources: i,
			onCast: a
		})
	}))], T = u.orderSections(w);
	return p !== null && (!c?.actionIds.includes(p) || !i.canEdit || !S.some((e) => !u.collapsed.has(e.key) && !u.layout.sections.hidden.includes(e.key) && e.rows.some((e) => e.id === p))) && _(null), /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h($o, {
		controls: u,
		sectionKeys: w.map((e) => e.key),
		configSections: [...b ? [{
			key: ku,
			label: "Recursos lendários"
		}] : [], ...[...v, ...y].map((e) => ({
			key: e.key,
			label: e.title
		}))],
		placeholder: "Buscar traços, ações e magias…"
	}), /* @__PURE__ */ g("div", {
		className: "tab-content",
		children: [b && !u.layout.sections.hidden.includes(ku) && /* @__PURE__ */ h("div", {
			className: "legendaries cards-container flexrow",
			children: /* @__PURE__ */ h(Eu, {
				...i,
				creature: e,
				canSetLair: o,
				onLair: s,
				showFiligree: !0
			})
		}), /* @__PURE__ */ g("div", {
			className: "tidy-table-container",
			children: [T.length === 0 && /* @__PURE__ */ h("div", {
				className: "empty-state-container empty-state-description",
				children: u.search ? "Nenhum resultado encontrado." : "Nenhum traço, ação ou magia visível."
			}), T.map((e) => /* @__PURE__ */ h(n, { children: e.render() }, e.key))]
		})]
	})] });
}
function Wu({ spells: e, sheetId: t, resources: n, onCast: r }) {
	let i = Xo(t, "spellbook"), a = i.orderSections(Hu(e, i));
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h($o, {
		controls: i,
		sectionKeys: a.map((e) => e.key),
		placeholder: "Buscar magias…"
	}), /* @__PURE__ */ h("div", {
		className: "tab-content",
		children: /* @__PURE__ */ g("div", {
			className: "tidy-table-container",
			children: [a.length === 0 && /* @__PURE__ */ h("div", {
				className: "empty-state-container empty-state-description",
				children: "Nenhuma magia visível."
			}), a.map((e) => /* @__PURE__ */ h(Vu, {
				section: e,
				controls: i,
				resources: n,
				onCast: r
			}, e.key))]
		})
	})] });
}
//#endregion
//#region src/projeto-rpg/components/NpcFormControl.tsx
function Gu({ controls: e, pending: t, execute: n, error: r }) {
	let i = d(null), a = c(), [o, s] = f(!1), l = () => {
		i.current?.close(), s(!1);
	};
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("button", {
		type: "button",
		className: "header-control",
		title: "Forma da criatura",
		"aria-label": "Forma da criatura",
		"aria-haspopup": "dialog",
		"aria-expanded": o,
		onClick: () => {
			i.current && !i.current.open && (i.current.showModal(), s(!0));
		},
		children: [/* @__PURE__ */ h("i", {
			className: "fa-solid fa-shapes",
			"aria-hidden": "true"
		}), /* @__PURE__ */ h("span", { children: "Forma" })]
	}), /* @__PURE__ */ g("dialog", {
		ref: i,
		className: "tidy-skill-config",
		"aria-labelledby": a,
		onClose: () => s(!1),
		onCancel: (e) => {
			e.preventDefault(), e.stopPropagation(), l();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), l());
		},
		children: [
			/* @__PURE__ */ h("h2", {
				id: a,
				children: "Forma da criatura"
			}),
			r && /* @__PURE__ */ h("p", {
				role: "alert",
				className: "color-text-lighter",
				children: r
			}),
			o && /* @__PURE__ */ h(D, {
				id: "npc-form-controls",
				context: null,
				render: () => e.render({
					pending: t,
					execute: n
				})
			}),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-secondary",
				onClick: l,
				children: "Fechar"
			})
		]
	})] });
}
//#endregion
//#region src/projeto-rpg/components/useActorTabs.ts
function Ku(e, t, n) {
	let [r] = Se("truesight"), [i, o] = f(n), [c, l] = f(() => /* @__PURE__ */ new Set()), u = [...e.filter((e) => e.available !== !1), ...t.filter((t) => !e.some((e) => e.id === t.id))], d = u.map((e) => e.id), p = d.includes(i) ? i : d[0] ?? n, m = new Set(r && i === p ? d.filter((e) => e !== p && c.has(e)) : []), h = a((e) => {
		o(e), l((e) => e.size === 0 ? e : /* @__PURE__ */ new Set());
	}, []), g = a((e) => {
		l((t) => t.has(e) ? t : /* @__PURE__ */ new Set([...t, e]));
	}, []), _ = JSON.stringify(d);
	return s(() => {
		if (i !== p) {
			h(p);
			return;
		}
		let e = new Set(JSON.parse(_));
		l((t) => {
			let n = new Set(r ? [...t].filter((t) => e.has(t) && t !== p) : []);
			return n.size === t.size ? t : n;
		});
	}, [
		_,
		i,
		p,
		r,
		h
	]), {
		tabs: u,
		selectedTabId: p,
		extraTabs: m,
		selectTab: h,
		onExtraTab: r ? g : void 0,
		isTabActive: (e) => p === e || m.has(e),
		isTabAvailable: (e) => d.includes(e),
		customTabs: u.filter((t) => !e.some((e) => e.id === t.id)),
		contentsClass: `tidy-tab-contents${m.size ? " tidy-multi-tab-contents" : ""}`,
		contentsStyle: m.size ? { gridTemplateColumns: `repeat(${m.size + 1}, minmax(0, 1fr))` } : void 0
	};
}
//#endregion
//#region src/projeto-rpg/components/NpcBiography.tsx
var qu = {
	field: "biography",
	label: "Biografia privada",
	icon: "fa-book"
}, Ju = [
	{
		field: "appearance",
		label: "Aparência",
		icon: "fa-head-side"
	},
	{
		field: "trait",
		label: "Traços de Personalidade",
		icon: "fa-puzzle-piece"
	},
	{
		field: "ideal",
		label: "Ideais",
		icon: "fa-seedling"
	},
	{
		field: "bond",
		label: "Vínculos",
		icon: "fa-link"
	},
	{
		field: "flaw",
		label: "Defeitos",
		icon: "fa-heart-crack"
	}
], Yu = [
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
];
function Xu({ value: e }) {
	return /* @__PURE__ */ h("div", {
		className: "user-select-text font-default-longform",
		children: e.split(/\r?\n\s*\r?\n/).map((e, t) => /* @__PURE__ */ h("p", {
			style: { whiteSpace: "pre-wrap" },
			children: e.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g).map((e, t) => e.startsWith("**") && e.endsWith("**") && e.length > 4 ? /* @__PURE__ */ h("strong", { children: e.slice(2, -2) }, t) : e.startsWith("*") && e.endsWith("*") && e.length > 2 ? /* @__PURE__ */ h("em", { children: e.slice(1, -1) }, t) : e)
		}, t))
	});
}
function Zu({ creature: e, editor: t, committed: n, canEdit: r, theme: i }) {
	let a = c(), [o, s] = f(!1), [l, u] = f(null), [d, p] = f(/* @__PURE__ */ new Set()), [_, v] = f(null), { openMenu: y } = ua(), [b] = Se("useContextMenu"), x = r && t.supported, S = x && o && !t.busy, C = t.values, w = (e) => p((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), T = (e) => {
		v(null), Promise.resolve().then(() => navigator.clipboard.writeText(e)).catch(() => v("Não foi possível copiar o texto."));
	}, E = (e, n, r, a, o) => {
		let c = !d.has(e), l = o && x && !t.busy ? () => {
			s(!0), u(o);
		} : void 0;
		return /* @__PURE__ */ g("article", {
			className: "biography-editor-container collapsible-editor",
			"data-prop": e,
			children: [/* @__PURE__ */ g("div", {
				className: "biography-editor-title title-underlined",
				children: [/* @__PURE__ */ g("h3", {
					className: "font-title-small flexrow",
					children: [
						/* @__PURE__ */ g("button", {
							type: "button",
							className: "title unbutton",
							"aria-expanded": c,
							onClick: () => w(e),
							children: [
								/* @__PURE__ */ h("i", {
									className: `fa-solid ${r} flexshrink`,
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ h("span", {
									className: "flex1",
									children: n
								}),
								a && /* @__PURE__ */ h("i", {
									className: `fas fa-angle-right fa-fw expand-indicator${c ? " expanded" : ""}`,
									"aria-hidden": "true"
								})
							]
						}),
						b && /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only flexshrink menu",
							"aria-label": "Opções: " + n,
							onClick: (e) => {
								y(e, [{
									id: "copy-description",
									label: "Copiar texto",
									icon: "fas fa-copy",
									onSelect: () => T(a)
								}, ...l ? [{
									id: "edit-description",
									label: "Editar",
									icon: "fas fa-feather",
									onSelect: l
								}] : []], i);
							},
							children: /* @__PURE__ */ h("i", { className: "fa-solid fa-ellipsis-vertical fa-fw" })
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only flexshrink copy",
							"aria-label": "Copiar: " + n,
							disabled: !a,
							onClick: () => T(a),
							children: /* @__PURE__ */ h("i", { className: "fa-solid fa-copy fa-fw" })
						}),
						l && /* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless button-icon-only flexshrink edit",
							"aria-label": "Editar: " + n,
							onClick: l,
							children: /* @__PURE__ */ h("i", { className: "fa-solid fa-feather fa-fw" })
						})
					]
				}), /* @__PURE__ */ h(xo, {})]
			}), c && /* @__PURE__ */ h("div", {
				className: "editor",
				children: /* @__PURE__ */ h(Xu, { value: a })
			})]
		}, e);
	}, D = [qu, ...Ju], O = D.some((e) => C[e.field]) || Yu.some((e) => C[e.field]);
	return /* @__PURE__ */ g("div", {
		className: "tab-content",
		children: [
			t.supported && /* @__PURE__ */ g("div", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("p", {
						className: "color-text-lighter",
						children: "Biografia privada deste token, sincronizada com o Host. Apenas o mestre e seus donos têm acesso."
					}),
					t.conflicts.length > 0 && /* @__PURE__ */ g("div", {
						role: "alert",
						children: [
							/* @__PURE__ */ h("p", { children: "Outro editor alterou os campos abaixo. Revise antes de salvar." }),
							t.conflicts.map((e) => /* @__PURE__ */ g("details", { children: [/* @__PURE__ */ g("summary", { children: [[...D, ...Yu].find((t) => t.field === e)?.label ?? e, ": texto atual"] }), /* @__PURE__ */ h(Xu, { value: n?.[e] ?? "" })] }, e)),
							/* @__PURE__ */ h("button", {
								type: "button",
								disabled: t.busy || !x,
								onClick: t.rebase,
								children: "Manter rascunho sobre a versão atual"
							})
						]
					}),
					t.error && /* @__PURE__ */ h("p", {
						role: "alert",
						children: t.error
					}),
					x && t.dirty && /* @__PURE__ */ g("div", {
						className: "flexrow",
						children: [/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-primary",
							disabled: t.busy || t.conflicts.length > 0,
							onClick: () => {
								t.save();
							},
							children: t.busy ? "Salvando…" : "Salvar biografia"
						}), /* @__PURE__ */ h("button", {
							type: "button",
							disabled: t.busy,
							onClick: t.discard,
							children: "Descartar rascunho"
						})]
					})
				]
			}),
			_ && /* @__PURE__ */ h("p", {
				role: "alert",
				children: _
			}),
			x && !o && !O && /* @__PURE__ */ h("div", {
				className: "biography-empty empty-state-container",
				children: /* @__PURE__ */ g("button", {
					type: "button",
					className: "button button-tertiary",
					onClick: () => s(!0),
					children: [/* @__PURE__ */ h("i", { className: "fas fa-feather" }), " Modo Edição"]
				})
			}),
			l && x && o ? /* @__PURE__ */ g("article", {
				className: "flexible-editor-container singleton",
				children: [
					/* @__PURE__ */ h("label", {
						htmlFor: a + "-long",
						children: l.label
					}),
					/* @__PURE__ */ h("textarea", {
						id: a + "-long",
						rows: 12,
						maxLength: Tl(l.field),
						disabled: !S,
						value: C[l.field],
						onChange: (e) => t.change(l.field, e.target.value)
					}),
					/* @__PURE__ */ h("div", {
						className: "flexrow",
						children: /* @__PURE__ */ h("button", {
							type: "button",
							disabled: t.busy,
							onClick: () => u(null),
							children: "Voltar à biografia"
						})
					})
				]
			}) : /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("div", {
				className: "tidy-tab-column flexcol",
				children: [t.supported && (C.biography || S) && E("biography", qu.label, qu.icon, C.biography, qu), e.notes?.length ? E("catalog-notes", "Notas do bloco (compêndio)", "fa-book-open", e.notes.join("\n\n")) : null]
			}), /* @__PURE__ */ g("div", {
				className: "tidy-tab-row flexrow",
				children: [t.supported && (S || Ju.some((e) => C[e.field])) && /* @__PURE__ */ h("div", {
					className: "tidy-tab-column flexcol",
					children: Ju.filter((e) => S || C[e.field]).map((e) => E(e.field, e.label, e.icon, C[e.field], e))
				}), (e.alignment || t.supported && (S || Yu.some((e) => C[e.field]))) && /* @__PURE__ */ g("div", {
					className: "tidy-tab-column flexcol",
					children: [/* @__PURE__ */ g("div", {
						className: "biography-editor-title title-underlined",
						children: [/* @__PURE__ */ g("h3", {
							className: "font-title-small flexrow",
							children: [/* @__PURE__ */ h("i", { className: "fa-solid fa-address-card flexshrink" }), /* @__PURE__ */ h("span", {
								className: "flex1",
								children: "Características"
							})]
						}), /* @__PURE__ */ h(xo, {})]
					}), /* @__PURE__ */ g("ul", {
						className: "biography-entries",
						children: [e.alignment && /* @__PURE__ */ g("li", {
							className: "form-group",
							children: [/* @__PURE__ */ h("span", {
								className: "biography-entry-label",
								children: "Alinhamento do bloco"
							}), /* @__PURE__ */ h("span", {
								className: "form-fields user-select-text",
								children: e.alignment
							})]
						}), t.supported && Yu.filter((e) => S || C[e.field]).map((e) => /* @__PURE__ */ g("li", {
							className: "form-group",
							children: [/* @__PURE__ */ h("label", {
								className: "biography-entry-label",
								htmlFor: a + "-" + e.field,
								children: e.label
							}), /* @__PURE__ */ h("div", {
								className: "form-fields",
								children: /* @__PURE__ */ h("input", {
									id: a + "-" + e.field,
									className: "biography-entry-value",
									type: "text",
									maxLength: Tl(e.field),
									disabled: !S,
									value: C[e.field],
									onFocus: (e) => e.currentTarget.select(),
									onChange: (n) => t.change(e.field, n.target.value)
								})
							})]
						}, e.field))]
					})]
				})]
			})] }),
			!t.supported && !e.notes?.length && !e.alignment && /* @__PURE__ */ h("p", {
				className: "color-text-lighter",
				children: "Nenhuma descrição disponível."
			}),
			x && /* @__PURE__ */ h("div", {
				className: "sheet-footer flexrow biography-footer",
				children: /* @__PURE__ */ h("div", {
					className: "footer-content-right flexrow",
					children: /* @__PURE__ */ g("button", {
						type: "button",
						className: "button button-primary",
						"aria-pressed": o,
						disabled: t.busy,
						onClick: () => {
							s((e) => !e), u(null);
						},
						children: [
							/* @__PURE__ */ h("i", { className: "fas fa-feather" }),
							" ",
							o ? "Encerrar edição" : "Editar biografia"
						]
					})
				})
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/components/NpcJournalEditor.tsx
function Qu(e) {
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
function $u({ tokenId: e, journal: t, canEdit: n, legacy: r, storageKey: i, save: a }) {
	let [o, c] = f(() => n ? Qu(i) : null), [l, u] = f(!1), [p, m] = f(null), _ = d(!1), v = o !== null && o.revision !== t.revision && o.text !== t.text, y = o !== null && o.text !== t.text;
	s(() => {
		if (n) try {
			o ? globalThis.localStorage?.setItem(i, JSON.stringify(o)) : globalThis.localStorage?.removeItem(i);
		} catch {}
	}, [
		n,
		o,
		i
	]);
	async function b() {
		if (n && o && !v && y && !_.current) {
			_.current = !0, u(!0), m(null);
			try {
				let e = await a(o.revision, o.text);
				m(e), e === null && c(null);
			} catch (e) {
				m(e instanceof Error ? e.message : String(e));
			} finally {
				_.current = !1, u(!1);
			}
		}
	}
	return /* @__PURE__ */ g("section", {
		className: "flexcol",
		style: { gap: "0.4rem" },
		"data-token-id": e,
		children: [
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter",
				children: "Diário deste token, privado ao mestre e seus donos."
			}),
			n && !o && !t.text && r.length > 0 && r.length <= 4e3 && /* @__PURE__ */ h("button", {
				type: "button",
				disabled: l,
				onClick: () => c({
					text: r,
					revision: t.revision
				}),
				children: "Importar anotação local como rascunho"
			}),
			v && n && /* @__PURE__ */ g("div", {
				role: "alert",
				children: [
					/* @__PURE__ */ h("p", { children: "O diário mudou em outra ficha. Revise a versão atual antes de sobrescrever." }),
					/* @__PURE__ */ g("details", { children: [/* @__PURE__ */ h("summary", { children: "Texto atual" }), /* @__PURE__ */ h("p", {
						style: { whiteSpace: "pre-wrap" },
						children: t.text
					})] }),
					/* @__PURE__ */ h("button", {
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
			p && /* @__PURE__ */ h("p", {
				role: "alert",
				children: p
			}),
			/* @__PURE__ */ h("textarea", {
				"aria-label": "Diário do NPC",
				rows: 14,
				maxLength: 4e3,
				disabled: !n || l,
				value: n ? o?.text ?? t.text : t.text,
				onChange: (e) => c({
					revision: o?.revision ?? t.revision,
					text: e.target.value
				}),
				style: {
					width: "100%",
					resize: "vertical"
				}
			}),
			n && o && /* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					disabled: l || v || !y,
					onClick: () => {
						b();
					},
					children: "Salvar diário"
				}), /* @__PURE__ */ h("button", {
					type: "button",
					disabled: l,
					onClick: () => {
						c(null), m(null);
					},
					children: "Descartar rascunho"
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyNpcSheet.tsx
function ed(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function td(e) {
	return Math.floor((e - 10) / 2);
}
function nd(e) {
	return e.persistenceScope ? /* @__PURE__ */ h(be, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ h(rd, { ...e })
	}) : /* @__PURE__ */ h(rd, { ...e });
}
function rd(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.token?.id,
		e.token?.monsterId,
		e.token ? void 0 : e.block?.creature.id,
		e.isGm ?? !1,
		e.canControlToken ?? e.isGm ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(id, { ...e }) }, n);
}
function id({ token: e, block: t, resolvedBlockKey: n, formLabel: r, blockStatus: i, isGm: a = !1, canControlToken: o = a, inventoryPanel: c, actorEffectsPanel: l, combatActions: u, formControls: p, onNpcRoll: _, rollPreviews: v, npcBiography: y, effectiveDefenses: b, effectiveDefensesStatus: x, floating: S = !1, onClose: w, api: T = bi }) {
	let [E, O] = f(null), { scope: k } = L(), [A, j] = f(null), [M, N] = f(T.config.defaultTheme), [P, F] = f(""), [ee, te] = f("name"), ne = d(null), [re, ie] = f(null), [ae, oe] = f(null), se = d(!1), [le, ue] = f(!1), [de, fe] = f(!1), [pe, I] = f(null), [me] = Se("useContextMenu"), { openMenu: he } = ua(), ge = e?.id ?? t?.creature.id ?? "npc", _e = vi({
		id: ge,
		documentName: "Actor",
		type: "npc"
	}), ve = k ? ce("vtt:tidy5e:npc-journal", k, ge) : `vtt:tidy5e:npc-journal:${ge}`, [ye, be] = f(() => {
		try {
			return globalThis.localStorage?.getItem(ve) ?? "";
		} catch {
			return "";
		}
	}), xe = e?.monsterId ?? null, Ce = E?.api === T && E.monsterId === xe ? E : null, we = !!(e?.form || e?.shift), Te = we && !n ? null : t === void 0 ? Ce?.block ?? null : t, Ee = !Te && (i === "loading" || !we && t === void 0 && xe !== null && Ce === null);
	s(() => {
		if (t !== void 0 || !xe || we) return;
		let e = !0, n = (t, n) => {
			e && (O({
				api: T,
				monsterId: xe,
				block: t
			}), j(n));
		};
		return T.loadMonsterBlock(xe).then((e) => e.ok ? n(e.value, e.value === null ? "Este monstro não está no compêndio." : null) : n(null, e.error.message), (e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			e = !1;
		};
	}, [
		T,
		xe,
		t,
		we
	]);
	let R = Te?.creature ?? null, z = nu(R?.gear ?? [], P, ee), B = qi(ne, Ci.length, R !== null), De = Te?.spells ?? [], Oe = b?.ac ?? R?.ac, V = e?.id, H = e?.uses ?? {
		spent: {},
		lair: !1
	}, ke = e?.conditions ?? {
		active: [],
		exhaustion: 0
	}, Ae = new Set(ke.active.map((e) => e.condition)), { max: je, current: Me, temp: Ne } = _u(e?.hp, R?.hp.average ?? 0), Pe = je > 0 ? Math.max(0, Math.min(100, Math.round(Me / je * 100))) : 0, U = o && V !== void 0, W = U && e?.hp != null, G = U && e?.characterId === null && e.monsterId !== null ? y ?? e.npcBiography : void 0, Fe = kl(ve + ":biography-draft", V ?? "", G, El(void 0), U, T.adapter, "npc"), K = e?.characterId === null && Te && (!we || n) ? e.uses : void 0, Ie = e?.image ? `vtt-asset://${e.image}` : null, Le = e?.name ?? R?.name ?? "PdM / Monstro", Re = {
		sheetKind: "npc",
		token: e,
		block: Te,
		isGm: a
	}, ze = T.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, Re)), q = Ku([
		{
			id: "statblock",
			title: "Estatísticas",
			iconClass: "fas fa-scroll"
		},
		{
			id: "inventory",
			title: "Equipamento",
			iconClass: "fas fa-box-open"
		},
		{
			id: "spellbook",
			title: "Magias",
			iconClass: "fas fa-wand-sparkles"
		},
		{
			id: "effects",
			title: "Efeitos",
			iconClass: "fas fa-bolt"
		},
		{
			id: "biography",
			title: "Biografia",
			iconClass: "fas fa-book-open"
		},
		{
			id: "journal",
			title: "Diário",
			iconClass: "fas fa-feather"
		}
	], T.getRegisteredNpcTabs().filter((e) => C(e.id, e.enabled, Re)), "statblock"), Be = xi("npc", q.selectedTabId), Ve = (e) => {
		e.then((e) => {
			j(e);
		}, (e) => j(e instanceof Error ? e.message : String(e)));
	}, He = (e) => {
		se.current || (se.current = !0, ue(!0), Promise.resolve().then(e).then(j, (e) => j(e instanceof Error ? e.message : String(e))).finally(() => {
			se.current = !1, ue(!1);
		}));
	}, Ue = U && !!Te && !!_, We = Ue ? v : void 0, Ge = (e) => du(We, e);
	s(() => {
		Ue || I(null);
	}, [Ue]);
	let Ke = U && !le, qe = (e, t, n, r = "normal") => {
		Ke && (Ue && _ ? He(() => _({
			target: e,
			mode: r,
			visibility: de ? "gm" : "public"
		})) : r === "normal" && He(() => T.adapter.rollAbilityCheck(Le, t, n)));
	}, Je = (e, t, n) => (r) => {
		me && Ue && Ke && he(r, Oa({
			label: t,
			canRoll: Ke,
			onRollNormal: () => qe(e, t, n),
			onRollAdvantage: () => qe(e, t, n, "advantage"),
			onRollDisadvantage: () => qe(e, t, n, "disadvantage"),
			onInspect: Ge(e) ? () => I(e) : void 0
		}), M);
	}, Ye = (e, t) => {
		U && V && K && He(() => T.adapter.monsterUse(V, e, t));
	}, Xe = (e) => {
		a && V && K && He(() => T.adapter.monsterSetLair(V, e));
	}, Ze = () => {
		let e = re?.trim() ?? "";
		if (ie(null), !W || !V || e === "") return;
		let t = /^[+-]?\d+$/.test(e) ? Number(e) : NaN, n = /^[+-]/.test(e) ? t : t - Me;
		!Number.isSafeInteger(t) || !Number.isSafeInteger(n) ? j("Informe um número inteiro válido de pontos de vida.") : n !== 0 && Ve(T.adapter.changeTokenHitPoints(V, n < 0 ? "damage" : "healing", Math.abs(n)));
	}, Qe = (e) => {
		W && oe({
			kind: e,
			text: String(e === "max" ? je : Ne)
		});
	}, $e = () => {
		if (!W || !V || !ae) return;
		let e = vu(ae.text, ae.kind);
		e === null ? j("Informe um número inteiro válido de pontos de vida.") : (oe(null), e !== (ae.kind === "max" ? je : Ne) && Ve(T.adapter.changeTokenHitPoints(V, ae.kind, e)));
	}, et = {
		uses: K,
		canEdit: U && !!K,
		pending: le,
		onChange: Ye
	}, tt = (e, t, n) => {
		U && V && K && He(() => T.adapter.monsterCast(V, e, t, n));
	}, nt = [];
	return R && (nt.push(`${R.speed.walk} ft`), R.speed.fly && nt.push(`Voo ${R.speed.fly} ft${R.speed.hover ? " (pairar)" : ""}`), R.speed.swim && nt.push(`Natação ${R.speed.swim} ft`), R.speed.climb && nt.push(`Escalada ${R.speed.climb} ft`), R.speed.burrow && nt.push(`Escavação ${R.speed.burrow} ft`)), /* @__PURE__ */ g(So, {
		sheetClass: "actor npc",
		sheetId: ge,
		floating: S,
		title: Le,
		subtitle: R ? `ND ${ed(R.cr)} · ${R.xp} XP` : void 0,
		iconClass: "fas fa-skull",
		theme: M,
		onToggleTheme: () => {
			N((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: ze,
		extraHeaderActions: /* @__PURE__ */ g(m, { children: [
			Ue && /* @__PURE__ */ g("button", {
				type: "button",
				className: "header-control",
				title: "Modificadores contextuais",
				"aria-label": "Modificadores contextuais",
				"aria-haspopup": "dialog",
				onClick: () => I({ kind: "initiative" }),
				children: [/* @__PURE__ */ h("i", {
					className: "fas fa-calculator",
					"aria-hidden": "true"
				}), /* @__PURE__ */ h("span", { children: "Modificadores" })]
			}),
			Ue && pe && /* @__PURE__ */ h(hu, {
				previews: We,
				target: pe,
				onSelect: I,
				onClose: () => I(null)
			}),
			Ue && /* @__PURE__ */ g("button", {
				type: "button",
				className: "header-control",
				"aria-pressed": de,
				"aria-label": de ? "Rolagens secretas — mudar para públicas" : "Rolagens públicas — mudar para secretas",
				title: de ? "Rolagens secretas para o mestre" : "Rolagens públicas",
				disabled: le,
				onClick: () => fe((e) => !e),
				children: [/* @__PURE__ */ h("i", {
					className: de ? "fas fa-eye-slash" : "fas fa-eye",
					"aria-hidden": "true"
				}), /* @__PURE__ */ h("span", { children: de ? "Secreta" : "Pública" })]
			}),
			U && e?.characterId === null && p && /* @__PURE__ */ h(Gu, {
				controls: p,
				pending: le,
				execute: He,
				error: A
			})
		] }),
		controlContext: Re,
		errorBanner: A,
		onDismissError: () => {
			j(null);
		},
		onClose: w,
		children: [
			Ee && /* @__PURE__ */ h("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ h("p", {
					className: "color-text-lighter",
					children: "Carregando bloco de criatura…"
				})
			}),
			!Ee && !R && /* @__PURE__ */ h("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ h("p", {
					className: "color-text-lighter",
					children: we ? "Bloco da forma atual indisponível. O bloco original não representa este token." : "Nenhum dado de criatura disponível."
				})
			}),
			R && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("header", {
				ref: ne,
				className: "sheet-header flexcol theme-dark",
				children: [/* @__PURE__ */ g("div", {
					className: "sheet-header-content flexrow",
					children: [/* @__PURE__ */ g("div", {
						className: "actor-details-container flexcol",
						children: [/* @__PURE__ */ g("div", {
							className: "actor-context-row flexrow",
							children: [/* @__PURE__ */ g("div", {
								className: "flexcol flex1",
								children: [/* @__PURE__ */ g("div", {
									className: "actor-details-name-row",
									children: [/* @__PURE__ */ h("h1", {
										className: "actor-name flex1",
										children: /* @__PURE__ */ h("span", { children: Le })
									}), a && V !== void 0 && K && /* @__PURE__ */ g("div", {
										className: "sheet-header-actions flexrow",
										children: [
											/* @__PURE__ */ g("button", {
												type: "button",
												className: `button button-small ${H.lair ? "button-primary" : "button-secondary"}`,
												title: "Alternar modo no covil (ajusta usos lendários)",
												disabled: le,
												onClick: () => {
													Xe(!H.lair);
												},
												children: [/* @__PURE__ */ h("i", { className: "fas fa-dungeon" }), " Covil"]
											}),
											/* @__PURE__ */ h("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso curto do monstro",
												"aria-label": "Descanso curto",
												disabled: le,
												onClick: () => {
													He(() => T.adapter.monsterRest(V, "short"));
												},
												children: /* @__PURE__ */ h("i", { className: "fas fa-utensils" })
											}),
											/* @__PURE__ */ h("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso longo do monstro",
												"aria-label": "Descanso longo",
												disabled: le,
												onClick: () => {
													He(() => T.adapter.monsterRest(V, "long"));
												},
												children: /* @__PURE__ */ h("i", { className: "fas fa-campground" })
											})
										]
									})]
								}), /* @__PURE__ */ h("div", {
									className: "actor-details-subtitle-row",
									children: /* @__PURE__ */ g("div", {
										className: "actor-subtitle flexrow",
										children: [
											/* @__PURE__ */ g("span", {
												className: "font-label-medium color-text-gold",
												children: [
													R.size.map(Vi).join(" / "),
													" · ",
													iu(R)
												]
											}),
											r && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ g("span", {
												className: "font-label-medium color-text-lighter",
												children: ["Forma: ", r]
											})] }),
											R.alignment && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ h("span", {
												className: "font-label-medium color-text-lighter",
												children: R.alignment
											})] }),
											/* @__PURE__ */ h("div", { className: "divider-dot" }),
											/* @__PURE__ */ h("span", {
												className: "font-default-medium color-text-default",
												children: nt.join(", ")
											}),
											/* @__PURE__ */ h("div", { className: "divider-dot" }),
											/* @__PURE__ */ g("span", {
												className: "font-label-medium color-text-lighter",
												children: ["Perc. Passiva ", R.passivePerception]
											})
										]
									})
								})]
							}), /* @__PURE__ */ g("div", {
								className: "level-container challenge-rating flex0 flexrow",
								title: `Nível de Desafio — ${R.xp} XP`,
								children: [/* @__PURE__ */ h("span", {
									className: "label font-label-medium color-text-gold-emphasis",
									children: "ND"
								}), /* @__PURE__ */ h("span", {
									className: "value font-data-xlarge color-text-default",
									children: ed(R.cr)
								})]
							})]
						}), /* @__PURE__ */ h("div", {
							className: `abilities-container${B ? ` ${B}` : ""}`,
							children: /* @__PURE__ */ g("div", {
								className: "abilities-container-inner",
								children: [
									/* @__PURE__ */ g("div", {
										className: "ac-container flexcol",
										children: [/* @__PURE__ */ g("div", {
											className: "shield",
											title: b ? `CA efetiva: ${b.ac} · CA do bloco: ${b.baseAc}` : "Classe de Armadura do bloco",
											children: [/* @__PURE__ */ h("span", {
												className: "ac-value color-text-default",
												children: Oe
											}), /* @__PURE__ */ h("span", {
												className: "ac-label font-label-medium color-text-gold",
												children: b ? "CA efetiva" : "CA"
											})]
										}), /* @__PURE__ */ g("div", {
											className: "ability-labels flexcol",
											children: [
												/* @__PURE__ */ h("span", {
													className: "label font-label-medium color-text-gold",
													children: "Valor"
												}),
												/* @__PURE__ */ h("span", { className: "divider" }),
												/* @__PURE__ */ h("span", {
													className: "label font-label-medium color-text-gold",
													children: "Salv."
												})
											]
										})]
									}),
									Ci.map((e) => {
										let t = R.abilities[e], n = td(t), r = R.saves?.[e] ?? n;
										return /* @__PURE__ */ h(gu, {
											ability: e,
											score: t,
											save: r,
											proficient: R.saves?.[e] !== void 0,
											contextual: Ue,
											checkPreview: Ge({
												kind: "ability",
												ability: e
											}),
											savePreview: Ge({
												kind: "save",
												ability: e
											}),
											onCheck: Ke ? () => qe({
												kind: "ability",
												ability: e
											}, Di[e].long, n) : void 0,
											onSave: Ke ? () => qe({
												kind: "save",
												ability: e
											}, `Salvaguarda de ${Di[e].long}`, r) : void 0,
											onCheckMenu: Je({
												kind: "ability",
												ability: e
											}, Di[e].long, n),
											onSaveMenu: Je({
												kind: "save",
												ability: e
											}, `Salvaguarda de ${Di[e].long}`, r)
										}, e);
									}),
									/* @__PURE__ */ h("div", {
										className: "ability initiative flexcol",
										children: /* @__PURE__ */ h("div", {
											className: `initiative-score-container${Math.abs(R.initiative) >= 10 ? " double-digit" : ""}`,
											children: /* @__PURE__ */ g("button", {
												type: "button",
												className: "ability-roll-button button-borderless",
												title: pu(Ge({ kind: "initiative" }), Ue ? "Rolar iniciativa contextual (não altera a ordem de combate)" : "Rolar iniciativa do bloco"),
												disabled: !Ke,
												onClick: () => qe({ kind: "initiative" }, "Iniciativa", R.initiative),
												onContextMenu: Je({ kind: "initiative" }, "Iniciativa", R.initiative),
												children: [/* @__PURE__ */ h("span", {
													className: "ability-abbr color-text-gold",
													children: "INI"
												}), /* @__PURE__ */ g("span", {
													className: "ability-label-container initiative-bonus",
													children: [
														/* @__PURE__ */ h(mu, {
															preview: Ge({ kind: "initiative" }),
															base: R.initiative
														}),
														/* @__PURE__ */ h("span", {
															className: "modifier color-text-lightest",
															children: R.initiative < 0 ? "-" : "+"
														}),
														/* @__PURE__ */ h("span", {
															className: "bonus color-text-default",
															children: Math.abs(R.initiative)
														})
													]
												})]
											})
										})
									})
								]
							})
						})]
					}), /* @__PURE__ */ g("div", {
						className: "actor-vitals-container",
						children: [/* @__PURE__ */ h(Zi, {
							src: Ie,
							name: Le,
							shape: _e.portraitShape ?? T.config.defaultPortraitShape,
							placeholderIcon: "fas fa-dragon"
						}), /* @__PURE__ */ g("div", {
							className: "actor-vitals theme-dark",
							children: [/* @__PURE__ */ g("div", {
								className: "hp-row flexrow",
								children: [/* @__PURE__ */ h("div", {
									className: `meter progress hit-points${Pe === 0 ? " empty" : ""}`,
									style: { "--bar-percentage": `${Pe}%` },
									children: re === null ? /* @__PURE__ */ g("button", {
										type: "button",
										className: "label pointer",
										disabled: !W,
										title: `PV (${R.hp.formula})${W ? " — clique para alterar (-N, +N ou valor)" : ""}`,
										onClick: () => {
											ie(String(Me));
										},
										children: [
											/* @__PURE__ */ h("div", {
												className: "value",
												children: Me
											}),
											/* @__PURE__ */ h("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ h("div", {
												className: "max",
												children: je
											})
										]
									}) : /* @__PURE__ */ h("input", {
										type: "text",
										className: "hp-input",
										autoFocus: !0,
										value: re,
										onChange: (e) => {
											ie(e.target.value);
										},
										onBlur: Ze,
										onKeyDown: (e) => {
											e.key === "Enter" ? Ze() : e.key === "Escape" && (e.preventDefault(), ie(null));
										}
									})
								}), W ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-small button-secondary",
									title: "Alterar PV máximos deste token",
									"aria-label": "Alterar PV máximos",
									onClick: () => {
										Qe("max");
									},
									children: "Max"
								}), /* @__PURE__ */ g("button", {
									type: "button",
									className: "button button-small button-secondary temp-hp",
									title: "Alterar PV temporários deste token",
									"aria-label": "Alterar PV temporários",
									onClick: () => {
										Qe("temp");
									},
									children: ["Temp ", Ne]
								})] }) : Ne > 0 ? /* @__PURE__ */ g("span", {
									className: "temp-hp font-data-medium color-text-gold",
									children: ["+", Ne]
								}) : null]
							}), W && ae && /* @__PURE__ */ g("div", {
								className: "hp-overlay-bar flexrow",
								children: [
									/* @__PURE__ */ g("label", { children: [ae.kind === "max" ? "PV máximos" : "PV temporários", /* @__PURE__ */ h("input", {
										type: "text",
										inputMode: "numeric",
										autoFocus: !0,
										className: "hp-temp-input",
										value: ae.text,
										onChange: (e) => {
											oe({
												...ae,
												text: e.target.value
											});
										},
										onKeyDown: (e) => {
											e.key === "Enter" ? (e.preventDefault(), $e()) : e.key === "Escape" && (e.preventDefault(), oe(null));
										}
									})] }),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "button button-small",
										onClick: $e,
										children: "Aplicar"
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "button button-small",
										onClick: () => {
											oe(null);
										},
										children: "Cancelar"
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ g("div", {
					className: "tabs-row",
					children: [/* @__PURE__ */ h(Si, {
						expanded: Be.expanded,
						onToggle: Be.toggle
					}), /* @__PURE__ */ h(ra, {
						tabs: q.tabs,
						selectedTabId: q.selectedTabId,
						extraTabs: q.extraTabs,
						onTabSelected: q.selectTab,
						onExtraTab: q.onExtraTab,
						cssClass: "actor-tabs",
						label: "Seções do monstro",
						tabContext: Re
					})]
				})]
			}), /* @__PURE__ */ h("div", {
				className: "sheet-body",
				children: /* @__PURE__ */ g("div", {
					className: "main-content",
					children: [/* @__PURE__ */ h("div", {
						className: `sidebar flexcol${Be.expanded ? " expanded" : ""}`,
						inert: !Be.expanded,
						"data-tidy-sheet-part": "sidebar-container",
						children: /* @__PURE__ */ g("div", {
							className: "sidebar-tab-contents flexcol",
							children: [
								/* @__PURE__ */ h(cu, {
									creature: R,
									base: Te?.defenses,
									effective: b,
									status: x
								}),
								Te && /* @__PURE__ */ h(bu, {
									block: Te,
									sheetId: ge,
									theme: M,
									canRoll: Ke,
									onRoll: (e, t) => qe({
										kind: "skill",
										skill: e
									}, Oi[e], t),
									previews: We,
									onInspect: (e) => I({
										kind: "skill",
										skill: e
									}),
									onRollWithMode: Ue ? (e, t) => qe({
										kind: "skill",
										skill: e
									}, Oi[e], 0, t) : void 0
								}),
								/* @__PURE__ */ h(Eu, {
									creature: R,
									uses: K,
									canEdit: U && !!K,
									canSetLair: a && !!K,
									pending: le,
									onChange: Ye,
									onLair: Xe
								})
							]
						})
					}), /* @__PURE__ */ g("div", {
						className: q.contentsClass,
						style: q.contentsStyle,
						children: [
							/* @__PURE__ */ h(X, {
								active: q.isTabActive("statblock"),
								available: q.isTabAvailable("statblock"),
								children: /* @__PURE__ */ h("div", {
									...Y("statblock", q.isTabActive("statblock"), "tidy-tab statblock"),
									children: /* @__PURE__ */ h(Uu, {
										creature: R,
										spells: De,
										sheetId: ge,
										resources: et,
										onCast: tt,
										canSetLair: a && !!K,
										onLair: Xe,
										combatActions: U && K ? u : void 0,
										execute: He
									}, n ?? R.id)
								})
							}),
							/* @__PURE__ */ h(X, {
								active: q.isTabActive("inventory"),
								available: q.isTabAvailable("inventory"),
								children: /* @__PURE__ */ g("div", {
									...Y("inventory", q.isTabActive("inventory"), "tidy-tab"),
									children: [/* @__PURE__ */ g("div", {
										className: "action-bar flexrow",
										style: { gap: "0.5rem" },
										children: [/* @__PURE__ */ g("div", {
											className: "search-container flex1",
											children: [/* @__PURE__ */ h("i", { className: "fas fa-search" }), /* @__PURE__ */ h("input", {
												type: "search",
												className: "search uninput",
												"aria-label": "Buscar equipamento",
												placeholder: "Filtrar equipamento…",
												value: P,
												onChange: (e) => F(e.target.value)
											})]
										}), /* @__PURE__ */ g("select", {
											"aria-label": "Ordenar equipamento",
											value: ee,
											onChange: (e) => te(e.target.value === "quantity" ? "quantity" : "name"),
											children: [/* @__PURE__ */ h("option", {
												value: "name",
												children: "Nome"
											}), /* @__PURE__ */ h("option", {
												value: "quantity",
												children: "Quantidade"
											})]
										})]
									}), /* @__PURE__ */ g("div", {
										className: "tab-content",
										children: [c != null && /* @__PURE__ */ h("div", {
											className: "tidy5e-embedded-panel",
											children: c
										}), /* @__PURE__ */ g("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ h("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ g("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ h("h3", { children: c == null ? "Equipamento" : "Equipamento do bloco (referência)" }), /* @__PURE__ */ g("span", {
														className: "table-header-count",
														children: [
															z.length,
															"/",
															R.gear?.length ?? 0
														]
													})]
												})
											}), /* @__PURE__ */ h("div", {
												className: "item-table-body",
												children: z.length === 0 ? /* @__PURE__ */ h("div", {
													className: "empty-state-container",
													style: { padding: "1rem" },
													children: /* @__PURE__ */ h("span", {
														className: "color-text-lighter font-default-medium",
														children: R.gear?.length ? "Nenhum equipamento encontrado." : "Nenhum equipamento listado no bloco."
													})
												}) : z.map(({ item: e, index: t }) => /* @__PURE__ */ g("div", {
													className: "tidy-table-row flexrow",
													style: { padding: "0.4rem 0.65rem" },
													children: [/* @__PURE__ */ h("span", {
														className: "font-label-medium color-text-default flex1",
														children: e.name
													}), /* @__PURE__ */ g("span", {
														className: "font-data-medium color-text-lighter",
														children: ["×", e.quantity ?? 1]
													})]
												}, `${e.name}-${t}`))
											})]
										})]
									})]
								})
							}),
							/* @__PURE__ */ h(X, {
								active: q.isTabActive("spellbook"),
								available: q.isTabAvailable("spellbook"),
								children: /* @__PURE__ */ h("div", {
									...Y("spellbook", q.isTabActive("spellbook"), "tidy-tab"),
									children: /* @__PURE__ */ h(Wu, {
										spells: De,
										sheetId: ge,
										resources: et,
										onCast: tt
									}, n ?? R.id)
								})
							}),
							/* @__PURE__ */ h(X, {
								active: q.isTabActive("effects"),
								available: q.isTabAvailable("effects"),
								children: /* @__PURE__ */ h("div", {
									...Y("effects", q.isTabActive("effects"), "tidy-tab"),
									children: /* @__PURE__ */ g("div", {
										className: "tab-content",
										children: [V && l != null && /* @__PURE__ */ h("div", {
											className: "tidy5e-embedded-panel",
											children: l
										}), /* @__PURE__ */ g("section", {
											className: "tidy-table",
											"data-tidy-section-key": "conditions",
											children: [/* @__PURE__ */ h("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: /* @__PURE__ */ h("h3", { children: "Condições" })
												})
											}), /* @__PURE__ */ g("ul", {
												className: "conditions-list",
												children: [Ti.map((e) => {
													let t = Ae.has(e);
													return /* @__PURE__ */ h("li", {
														className: `condition${t ? " active" : ""}`,
														"data-condition-id": e,
														children: /* @__PURE__ */ g("div", {
															className: "condition-toggle-label effect-toggle",
															"data-tidy-sheet-part": "condition-toggle",
															children: [
																/* @__PURE__ */ h(ya, { name: e }),
																/* @__PURE__ */ h("span", {
																	className: "flex1 truncate",
																	children: Ai[e]
																}),
																/* @__PURE__ */ h(Do, {
																	checked: t,
																	disabled: !U,
																	label: Ai[e],
																	onChange: () => {
																		V && Ve(T.adapter.toggleTokenCondition(V, e, t));
																	}
																})
															]
														})
													}, e);
												}), /* @__PURE__ */ h("li", {
													className: `condition exhaustion${ke.exhaustion > 0 ? " active" : ""}`,
													"data-condition-id": "exhaustion",
													children: /* @__PURE__ */ g("div", {
														className: "condition-toggle-label effect-toggle",
														"data-tidy-sheet-part": "condition-toggle",
														children: [
															/* @__PURE__ */ h(ya, { name: "exhaustion" }),
															/* @__PURE__ */ h("span", {
																className: "flex1 truncate",
																children: Ai.exhaustion
															}),
															/* @__PURE__ */ g("article", {
																className: `tidy-inline-quantity-tracker${U ? "" : " disabled"}`,
																children: [
																	/* @__PURE__ */ h("button", {
																		type: "button",
																		className: "unbutton command decrementer",
																		disabled: !U || ke.exhaustion <= 0,
																		"aria-label": "Diminuir exaustão",
																		onClick: () => {
																			V && Ve(T.adapter.setTokenExhaustion(V, ke.exhaustion - 1));
																		},
																		children: /* @__PURE__ */ h("i", { className: "fa-solid fa-minus" })
																	}),
																	/* @__PURE__ */ h("span", {
																		className: "quantity-tracker-input-wrapper",
																		children: /* @__PURE__ */ h("input", {
																			type: "text",
																			className: "uninput quantity-tracker-input",
																			"aria-label": "Exaustão",
																			value: ke.exhaustion,
																			readOnly: !0,
																			disabled: !U
																		})
																	}),
																	/* @__PURE__ */ h("button", {
																		type: "button",
																		className: "unbutton command incrementer",
																		disabled: !U || ke.exhaustion >= 6,
																		"aria-label": "Aumentar exaustão",
																		onClick: () => {
																			V && Ve(T.adapter.setTokenExhaustion(V, ke.exhaustion + 1));
																		},
																		children: /* @__PURE__ */ h("i", { className: "fa-solid fa-plus" })
																	})
																]
															})
														]
													})
												})]
											})]
										})]
									})
								})
							}),
							/* @__PURE__ */ h(X, {
								active: q.isTabActive("biography"),
								available: q.isTabAvailable("biography"),
								children: /* @__PURE__ */ h("div", {
									...Y("biography", q.isTabActive("biography"), "tidy-tab biography"),
									children: /* @__PURE__ */ h(Zu, {
										creature: R,
										editor: Fe,
										committed: G,
										canEdit: U,
										theme: M
									})
								})
							}),
							/* @__PURE__ */ h(X, {
								active: q.isTabActive("journal"),
								available: q.isTabAvailable("journal"),
								children: /* @__PURE__ */ h("div", {
									...Y("journal", q.isTabActive("journal"), "tidy-tab"),
									children: /* @__PURE__ */ h("div", {
										className: "tab-content",
										children: V && e?.npcJournal !== void 0 ? /* @__PURE__ */ h($u, {
											tokenId: V,
											journal: e.npcJournal,
											canEdit: U,
											legacy: ye,
											storageKey: ve + ":draft",
											save: (e, t) => T.adapter.updateNpcJournal(V, e, t)
										}) : /* @__PURE__ */ h("textarea", {
											rows: 14,
											disabled: !a,
											placeholder: "Anotações do mestre sobre este PdM / Monstro…",
											value: ye,
											onChange: (e) => {
												let t = e.target.value;
												be(t);
												try {
													globalThis.localStorage?.setItem(ve, t);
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
								})
							}),
							q.customTabs.map((e) => /* @__PURE__ */ h(X, {
								active: q.isTabActive(e.id),
								children: /* @__PURE__ */ h("div", {
									...Y(e.id, q.isTabActive(e.id)),
									"aria-label": e.title,
									children: /* @__PURE__ */ h("div", {
										className: "tab-content",
										children: /* @__PURE__ */ h(D, {
											id: e.id,
											render: e.render,
											context: Re
										})
									})
								})
							}, e.id))
						]
					})]
				})
			})] })
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/effect-dependencies.ts
var ad = (e, t) => e + ":" + t;
function od(e) {
	return e.filter((t) => !!t.id && e.filter((e) => e.id === t.id).length === 1);
}
function sd(e, t, n) {
	return n === "activities" ? od(e.activities ?? []).filter((e) => e.type !== "order") : od(e.effects ?? []).filter((e) => e.id !== t);
}
function cd(e, t) {
	return e.some((e) => e.configuration?.riders?.activities?.includes(t));
}
function ld(e, t) {
	return e.some((e) => e.id !== t && e.configuration?.riders?.effects?.includes(t));
}
function ud(e, t) {
	return [...e.filter((e) => e.id !== t.id), t];
}
function dd(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = (t.configuration?.appliedEffects ?? []).map((e) => ad("effects", e.effectId));
		t.type === "forward" && t.forwardTargetId && e.push(ad("activities", t.forwardTargetId)), r.set(ad("activities", t.id), e);
	}
	for (let e of t) {
		let t = e.configuration?.riders;
		r.set(ad("effects", e.id), [...(t?.activities ?? []).map((e) => ad("activities", e)), ...(t?.effects ?? []).map((e) => ad("effects", e))]);
	}
	let i = /* @__PURE__ */ new Set(), a = [...r.get(n) ?? []];
	for (; a.length;) {
		let e = a.pop();
		if (!(e === void 0 || i.has(e))) {
			if (e === n) return !0;
			i.add(e);
			for (let t of r.get(e) ?? []) a.push(t);
		}
	}
	return !1;
}
function fd(e, t) {
	let n = t.configuration?.riders;
	if (!n) return !0;
	if (t.configuration?.kind !== "enchantment") return !1;
	for (let r of ["activities", "effects"]) {
		let i = new Set(sd(e, t.id, r).map((e) => e.id)), a = n[r] ?? [];
		if (new Set(a).size !== a.length || a.some((e) => !i.has(e))) return !1;
	}
	return !dd(e.activities ?? [], ud(e.effects ?? [], t), ad("effects", t.id));
}
function pd(e, t, n) {
	return dd(ud(e, n), t, ad("activities", n.id));
}
//#endregion
//#region src/projeto-rpg/sheets/item/effect-configuration.ts
var md = {
	base: "Base",
	enchantment: "Encantamento",
	condition: "Condição"
}, hd = (e) => typeof e == "string" && !!e.trim() && e.length <= 512, gd = (e, t = 0) => e === void 0 || Number.isSafeInteger(e) && e >= t, _d = (e) => e === void 0 || typeof e == "boolean", vd = (e) => !e || new Set(e).size === e.length && e.every(hd);
function yd(e) {
	if (e === void 0) return !0;
	if (typeof e != "string" || e.length > 16384) return !1;
	try {
		let t = JSON.parse(e);
		return typeof t == "object" && !!t && !Array.isArray(t);
	} catch {
		return !1;
	}
}
function bd(e) {
	if (!e) return !0;
	if (!Object.hasOwn(md, e.kind) || !_d(e.transfer) || !_d(e.magical) || !vd(e.statuses) || !yd(e.conditions) || !vd(e.riderStatuses) || e.riders && (e.kind !== "enchantment" || !vd(e.riders.activities) || !vd(e.riders.effects) || !vd(e.riders.items)) || e.kind !== "base" && (e.conditions !== void 0 || e.riderStatuses !== void 0) || (e.kind === "condition" ? !e.condition || !hd(e.condition.type) || !gd(e.condition.level, 1) : e.condition !== void 0)) return !1;
	let t = e.duration;
	return t && (!gd(t.seconds) || !gd(t.rounds) || !gd(t.turns) || t.expiry !== void 0 && !hd(t.expiry) || t.seconds !== void 0 && (t.rounds !== void 0 || t.turns !== void 0)) ? !1 : vd(e.changes.map((e) => e.id)) && e.changes.every((e) => hd(e.key) && hd(e.type) && typeof e.value == "string" && e.value.length <= 16384 && gd(e.priority, -(2 ** 53 - 1)) && yd(e.conditions) && (e.replacement === void 0 || e.replacement === "origin" || e.replacement === "target"));
}
function xd(e, t) {
	return (e.activities ?? []).some((e) => e.configuration?.appliedEffects?.some((e) => e.effectId === t));
}
function Sd(e, t) {
	return ld(e.effects ?? [], t) || xd(e, t) || (e.advancements ?? []).some((e) => e.configuration?.kind === "ModifyItem" && e.configuration.changes.some((e) => e.effectId === t));
}
function Cd(e, t) {
	let n = (e.effects ?? []).filter((e) => e.id === t.id);
	return n.length === 1 && JSON.stringify(n[0]) === JSON.stringify(t) ? n[0] : void 0;
}
function wd(e, t, n, r) {
	let i = e.effects ?? [];
	if (r && hd(n.id) && hd(n.name) && (!t || Cd(e, t) && t.id === n.id) && (t || !i.some((e) => e.id === n.id)) && (t && JSON.stringify(t.configuration) === JSON.stringify(n.configuration) || bd(n.configuration) && fd(e, n)) && !(xd(e, n.id) && (n.disabled || n.configuration?.transfer))) return t ? i.map((e) => e.id === n.id ? n : e) : [...i, n];
}
function Td(e, t, n, r, i) {
	if (!r || !Cd(e, t)) return;
	let a = e.effects ?? [];
	if (n === "delete") return Sd(e, t.id) ? void 0 : a.filter((e) => e.id !== t.id);
	if (n === "toggle") return xd(e, t.id) ? void 0 : wd(e, t, {
		...t,
		disabled: !t.disabled
	}, r);
	if (!i || a.some((e) => e.id === i)) return;
	let o = structuredClone(t);
	return o.configuration &&= {
		...o.configuration,
		changes: o.configuration.changes.map((e, t) => ({
			...e,
			id: i + ":" + t
		}))
	}, wd(e, void 0, {
		...o,
		id: i,
		name: o.name + " (cópia)"
	}, r);
}
function Ed(e) {
	let t = e?.duration;
	if (!t) return;
	let n = [
		t.seconds === void 0 ? void 0 : t.seconds + " s",
		t.rounds === void 0 ? void 0 : t.rounds + " rodada(s)",
		t.turns === void 0 ? void 0 : t.turns + " turno(s)",
		t.expiry
	].filter(Boolean);
	return n.length ? n.join(" · ") : void 0;
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemEffectEditor.tsx
function Dd({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	});
}
function Od({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("textarea", {
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	});
}
function kd({ label: e, value: t, min: n = 0, change: r }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			type: "number",
			min: n,
			step: 1,
			value: t ?? "",
			onChange: (e) => r(e.target.value === "" ? void 0 : Number(e.target.value))
		})]
	});
}
function Ad(e, t, n) {
	let r = { ...e };
	return n === void 0 || n === "" ? delete r[t] : r[t] = n, r;
}
function jd({ label: e, values: t, change: n }) {
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ g("span", { children: [e, " (IDs do Host)"] }),
			t.map((r, i) => /* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h(Dd, {
					label: e + " " + (i + 1),
					value: r,
					change: (e) => n(t.map((t, n) => i === n ? e : t))
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => n(t.filter((e, t) => t !== i)),
					children: "Remover"
				})]
			}, i)),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n([...t, ""]),
				children: "Adicionar"
			})
		]
	});
}
function Md({ item: e, entry: t, linked: n, onSave: r, onCancel: i }) {
	let [a, o] = f(() => t ? structuredClone(t) : {
		id: crypto.randomUUID(),
		name: "",
		configuration: {
			kind: "base",
			changes: []
		}
	}), [s, c] = f(""), l = a.configuration, u = (e) => o((t) => Ad(t, "configuration", e)), d = (e, t) => {
		l && u({
			...l,
			changes: l.changes.map((n, r) => r === e ? t : n)
		});
	};
	return /* @__PURE__ */ g("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ h("strong", { children: t ? "Editar efeito" : "Novo efeito" }),
			/* @__PURE__ */ h(Dd, {
				label: "Nome",
				value: a.name,
				change: (e) => o({
					...a,
					name: e
				})
			}),
			/* @__PURE__ */ h(Od, {
				label: "Resumo",
				value: a.summary,
				change: (e) => o(Ad(a, "summary", e))
			}),
			/* @__PURE__ */ g("label", { children: [/* @__PURE__ */ h("input", {
				type: "checkbox",
				disabled: n && !a.disabled,
				checked: a.disabled ?? !1,
				onChange: (e) => o({
					...a,
					disabled: e.target.checked
				})
			}), " Desativado"] }),
			n && /* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "Vinculado a uma atividade. A transferência automática e desativação não podem ser ativadas enquanto houver vínculo. Desmarque valores importados incompatíveis antes de salvar."
			}),
			l ? /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Detalhes" }),
						/* @__PURE__ */ g("label", {
							className: "flexcol",
							children: ["Tipo", /* @__PURE__ */ h("select", {
								value: l.kind,
								onChange: (e) => {
									let t = e.target.value;
									if (t !== "base" && t !== "enchantment" && t !== "condition") return;
									let n = {
										...l,
										kind: t
									};
									if (t !== "base" && (delete n.conditions, delete n.riderStatuses), t !== "enchantment" && n.riders) {
										if (!window.confirm("Alterar o tipo remove os vínculos de encantamento. Continuar?")) return;
										delete n.riders;
									}
									t === "condition" ? n.condition = l.condition ?? { type: "" } : delete n.condition, u(n);
								},
								children: Object.entries(md).map(([e, t]) => /* @__PURE__ */ h("option", {
									value: e,
									children: t
								}, e))
							})]
						}),
						/* @__PURE__ */ h(Od, {
							label: "Descrição",
							value: l.description,
							change: (e) => u(Ad(l, "description", e))
						}),
						/* @__PURE__ */ g("label", { children: [/* @__PURE__ */ h("input", {
							type: "checkbox",
							disabled: n && !l.transfer,
							checked: l.transfer ?? !1,
							onChange: (e) => u({
								...l,
								transfer: e.target.checked
							})
						}), " Transferência automática declarada"] }),
						/* @__PURE__ */ g("label", { children: [/* @__PURE__ */ h("input", {
							type: "checkbox",
							checked: l.magical ?? !1,
							onChange: (e) => u({
								...l,
								magical: e.target.checked
							})
						}), " Mágico"] }),
						/* @__PURE__ */ h(jd, {
							label: "Estado",
							values: l.statuses ?? [],
							change: (e) => u({
								...l,
								statuses: e
							})
						}),
						l.kind === "base" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Od, {
							label: "Condições de aplicação (objeto JSON)",
							value: l.conditions,
							change: (e) => u(Ad(l, "conditions", e))
						}), /* @__PURE__ */ h(jd, {
							label: "Estado adicional",
							values: l.riderStatuses ?? [],
							change: (e) => u({
								...l,
								riderStatuses: e
							})
						})] }),
						l.kind === "condition" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Dd, {
							label: "Condição (ID do Host)",
							value: l.condition?.type,
							change: (e) => u({
								...l,
								condition: {
									...l.condition,
									type: e
								}
							})
						}), /* @__PURE__ */ h(kd, {
							label: "Nível da condição",
							min: 1,
							value: l.condition?.level,
							change: (e) => {
								l.condition && u({
									...l,
									condition: Ad(l.condition, "level", e)
								});
							}
						})] })
					]
				}),
				l.kind === "enchantment" && /* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Dependências do encantamento" }),
						["activities", "effects"].map((t) => {
							let n = l.riders?.[t] ?? [], r = sd(e, a.id, t), i = new Set(r.map((e) => e.id));
							return /* @__PURE__ */ g("label", {
								className: "flexcol",
								children: [t === "activities" ? "Atividades vinculadas" : "Efeitos vinculados", /* @__PURE__ */ g("select", {
									multiple: !0,
									value: [...n],
									onChange: (e) => u({
										...l,
										riders: {
											...l.riders,
											[t]: Array.from(e.target.selectedOptions, (e) => e.value)
										}
									}),
									children: [r.map((e) => /* @__PURE__ */ h("option", {
										value: e.id,
										children: e.name
									}, e.id)), n.filter((e) => !i.has(e)).map((e) => /* @__PURE__ */ g("option", {
										value: e,
										children: [e, " (indisponível)"]
									}, e))]
								})]
							}, t);
						}),
						/* @__PURE__ */ h(jd, {
							label: "Item vinculado",
							values: l.riders?.items ?? [],
							change: (e) => u({
								...l,
								riders: {
									...l.riders,
									items: e
								}
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => u(Ad(l, "riders", void 0)),
							children: "Limpar dependências"
						}),
						/* @__PURE__ */ h("p", {
							className: "color-text-lighter font-default-small",
							children: "Referências locais únicas, sem ciclos. Itens externos são IDs do Host; nenhuma cópia é criada nesta ficha."
						})
					]
				}),
				/* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Duração declarada" }),
						/* @__PURE__ */ h(kd, {
							label: "Segundos",
							value: l.duration?.seconds,
							change: (e) => {
								let t = Ad({ ...l.duration }, "seconds", e);
								e !== void 0 && (delete t.rounds, delete t.turns), u({
									...l,
									duration: t
								});
							}
						}),
						/* @__PURE__ */ h(kd, {
							label: "Rodadas",
							value: l.duration?.rounds,
							change: (e) => {
								let t = Ad({ ...l.duration }, "rounds", e);
								e !== void 0 && delete t.seconds, u({
									...l,
									duration: t
								});
							}
						}),
						/* @__PURE__ */ h(kd, {
							label: "Turnos",
							value: l.duration?.turns,
							change: (e) => {
								let t = Ad({ ...l.duration }, "turns", e);
								e !== void 0 && delete t.seconds, u({
									...l,
									duration: t
								});
							}
						}),
						/* @__PURE__ */ h(Dd, {
							label: "Evento de expiração (ID do Host)",
							value: l.duration?.expiry,
							change: (e) => u({
								...l,
								duration: Ad({ ...l.duration }, "expiry", e)
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => u(Ad(l, "duration", void 0)),
							children: "Limpar duração"
						})
					]
				}),
				/* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Modificações declaradas" }),
						l.changes.map((e, t) => /* @__PURE__ */ g("fieldset", {
							className: "flexcol",
							children: [
								/* @__PURE__ */ g("legend", { children: ["Modificação ", t + 1] }),
								/* @__PURE__ */ h(Dd, {
									label: "Chave do atributo (caminho)",
									value: e.key,
									change: (n) => d(t, {
										...e,
										key: n
									})
								}),
								/* @__PURE__ */ h(Dd, {
									label: "Tipo de modificação (ID do Host)",
									value: e.type,
									change: (n) => d(t, {
										...e,
										type: n
									})
								}),
								/* @__PURE__ */ h(Od, {
									label: "Valor ou fórmula",
									value: e.value,
									change: (n) => d(t, {
										...e,
										value: n
									})
								}),
								/* @__PURE__ */ h(kd, {
									label: "Prioridade",
									min: -(2 ** 53 - 1),
									value: e.priority,
									change: (n) => d(t, Ad(e, "priority", n))
								}),
								/* @__PURE__ */ g("label", {
									className: "flexcol",
									children: ["Substituição", /* @__PURE__ */ g("select", {
										value: e.replacement ?? "",
										onChange: (n) => {
											let r = n.target.value;
											d(t, Ad(e, "replacement", r === "origin" || r === "target" ? r : void 0));
										},
										children: [
											/* @__PURE__ */ h("option", {
												value: "",
												children: "Padrão"
											}),
											/* @__PURE__ */ h("option", {
												value: "origin",
												children: "Origem"
											}),
											/* @__PURE__ */ h("option", {
												value: "target",
												children: "Alvo"
											})
										]
									})]
								}),
								/* @__PURE__ */ h(Od, {
									label: "Condições (objeto JSON)",
									value: e.conditions,
									change: (n) => d(t, Ad(e, "conditions", n))
								}),
								/* @__PURE__ */ h("button", {
									type: "button",
									className: "button button-borderless",
									onClick: () => u({
										...l,
										changes: l.changes.filter((e, n) => n !== t)
									}),
									children: "Remover modificação"
								})
							]
						}, e.id)),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => u({
								...l,
								changes: [...l.changes, {
									id: crypto.randomUUID(),
									key: "",
									type: "",
									value: ""
								}]
							}),
							children: "Adicionar modificação"
						})
					]
				}),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => u(void 0),
					children: "Limpar configuração declarada"
				})
			] }) : /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => u({
					kind: "base",
					changes: []
				}),
				children: "Configurar efeito"
			}),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "O Host resolve tipos, atributos, filtros, referências, duração e aplicação. A ficha não executa fórmulas nem altera atributos."
			}),
			s && /* @__PURE__ */ h("p", {
				role: "alert",
				children: s
			}),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary",
					disabled: !a.name.trim(),
					onClick: () => {
						r({
							...a,
							name: a.name.trim()
						}) || c("Revise a configuração ou reabra o efeito: os dados podem ter mudado.");
					},
					children: "Salvar efeito"
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary",
					onClick: i,
					children: "Cancelar"
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemEffectsTab.tsx
function Nd(e) {
	let { item: t, unlocked: n, theme: r, onChange: i } = e, a = n && i !== void 0, o = t.effects ?? [], c = d(e);
	c.current = e;
	let l = d(!0), { openMenu: u, closeMenu: p } = ua(), { useContextMenu: _ } = xe(), [v, y] = f(null), [b, x] = f(null), [S, C] = f("");
	s(() => (l.current = !0, () => {
		l.current = !1, p();
	}), [p]), s(() => {
		a || y(null);
	}, [a]);
	let w = (e) => {
		let t = c.current;
		l.current && t.unlocked && t.onChange && (e && !(t.item.effects ?? []).some((t) => t.id === e.id && JSON.stringify(t) === JSON.stringify(e)) ? C("O efeito mudou. Abra novamente.") : (C(""), y(e ? { entry: e } : {})));
	}, T = (e, t) => {
		if (!l.current || !c.current.unlocked || !c.current.onChange || t === "delete" && !window.confirm("Remover este efeito?")) return;
		let n = c.current, r = Td(n.item, e, t, n.unlocked, t === "duplicate" ? crypto.randomUUID() : void 0);
		r ? (C(""), y((t) => t?.entry?.id === e.id ? null : t), n.onChange?.({ effects: r })) : C("O efeito mudou ou está vinculado. Revise os vínculos.");
	}, E = a && v && /* @__PURE__ */ h(Md, {
		item: t,
		entry: v.entry,
		linked: v.entry !== void 0 && xd(t, v.entry.id),
		onCancel: () => y(null),
		onSave: (e) => {
			let t = c.current;
			if (!l.current || !t.onChange) return !1;
			let n = wd(t.item, v.entry, e, t.unlocked);
			return n ? (t.onChange({ effects: n }), y(null), !0) : !1;
		}
	}, v.entry?.id ?? "new");
	return /* @__PURE__ */ g("div", {
		className: "tidy-table-container",
		"data-tidy-sheet-part": "item-effect-tables",
		children: [S && /* @__PURE__ */ h("p", {
			role: "alert",
			children: S
		}), /* @__PURE__ */ g("section", {
			className: "tidy-table",
			children: [/* @__PURE__ */ g("header", {
				className: "tidy-table-header-row theme-dark",
				"data-tidy-sheet-part": "table-header-row",
				children: [/* @__PURE__ */ g("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [/* @__PURE__ */ h("h3", { children: "Efeitos" }), /* @__PURE__ */ h("span", {
						className: "table-header-count",
						children: o.length
					})]
				}), a && /* @__PURE__ */ h("div", {
					className: "tidy-table-header-cell header-cell-actions",
					children: /* @__PURE__ */ h("button", {
						type: "button",
						className: "tidy-table-button button button-borderless button-icon-only",
						"aria-label": "Criar efeito",
						onClick: () => w(),
						children: /* @__PURE__ */ h("i", {
							className: "fas fa-plus",
							"aria-hidden": "true"
						})
					})
				})]
			}), /* @__PURE__ */ g("div", {
				className: "item-table-body",
				children: [
					!o.length && /* @__PURE__ */ h("div", {
						className: "empty-state-container",
						children: "Nenhum efeito associado a este item."
					}),
					v && !v.entry && E,
					o.map((e) => {
						let n = xd(t, e.id), i = Sd(t, e.id), o = e.configuration, s = Ed(o), c = b === e.id, l = a ? [
							{
								id: "edit",
								label: "Editar efeito",
								icon: "fas fa-pen-to-square",
								onSelect: () => w(e)
							},
							{
								id: "duplicate",
								label: "Duplicar efeito",
								icon: "fas fa-copy",
								onSelect: () => T(e, "duplicate")
							},
							...n ? [] : [{
								id: "toggle",
								label: e.disabled ? "Ativar efeito" : "Desativar efeito",
								icon: "fas fa-toggle-on",
								onSelect: () => T(e, "toggle")
							}],
							...i ? [] : [{
								id: "delete",
								label: "Remover efeito",
								icon: "fas fa-trash",
								danger: !0,
								group: "danger",
								onSelect: () => T(e, "delete")
							}]
						] : [];
						return /* @__PURE__ */ g("div", {
							className: "tidy-table-row-container",
							"data-effect-id": e.id,
							children: [
								/* @__PURE__ */ g("div", {
									className: "tidy-table-row tidy-table-row-v2" + (c ? " expanded" : ""),
									"data-tidy-table-row": "",
									"data-tidy-sheet-part": "effect-table-row",
									onContextMenu: (e) => {
										a && u(e, l, r);
									},
									children: [
										/* @__PURE__ */ h("div", { className: "highlight" }),
										/* @__PURE__ */ h("span", {
											className: "tidy-table-row-use-button disabled",
											children: /* @__PURE__ */ h("i", { className: "fas fa-bolt " + (e.disabled ? "color-text-lightest" : "color-text-gold") })
										}),
										/* @__PURE__ */ h("div", {
											className: "tidy-table-cell primary item-label text-cell",
											children: /* @__PURE__ */ g("button", {
												type: "button",
												className: "item-name",
												"aria-expanded": c,
												onClick: () => x(c ? null : e.id),
												children: [/* @__PURE__ */ h("span", {
													className: "cell-text",
													children: /* @__PURE__ */ h("span", {
														className: "cell-name",
														children: e.name
													})
												}), /* @__PURE__ */ h("span", {
													className: "row-detail-expand-indicator " + (c ? "expanded" : "collapsed"),
													children: /* @__PURE__ */ h("i", { className: "fas fa-angle-right expand-indicator" })
												})]
											})
										}),
										e.disabled && /* @__PURE__ */ h("span", {
											className: "pill pill-small",
											children: "Desativado"
										}),
										n && /* @__PURE__ */ h("span", {
											className: "pill pill-small",
											children: "Atividade"
										}),
										a && /* @__PURE__ */ g("div", {
											className: "tidy-table-cell tidy-table-actions",
											children: [/* @__PURE__ */ h("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Editar " + e.name,
												onClick: () => w(e),
												children: /* @__PURE__ */ h("i", { className: "fas fa-pen-to-square" })
											}), _ ? /* @__PURE__ */ h("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Opções de " + e.name,
												onClick: (e) => u(e, l, r),
												children: /* @__PURE__ */ h("i", { className: "fas fa-ellipsis-vertical" })
											}) : /* @__PURE__ */ g(m, { children: [
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Duplicar " + e.name,
													onClick: () => T(e, "duplicate"),
													children: /* @__PURE__ */ h("i", { className: "fas fa-copy" })
												}),
												!n && /* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": (e.disabled ? "Ativar " : "Desativar ") + e.name,
													onClick: () => T(e, "toggle"),
													children: /* @__PURE__ */ h("i", { className: "fas fa-toggle-on" })
												}),
												!i && /* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Remover " + e.name,
													onClick: () => T(e, "delete"),
													children: /* @__PURE__ */ h("i", { className: "fas fa-trash" })
												})
											] })]
										})
									]
								}),
								c && /* @__PURE__ */ g("div", {
									className: "editor-rendered-content",
									"data-tidy-sheet-part": "effect-summary",
									children: [
										e.summary && /* @__PURE__ */ h("p", { children: e.summary }),
										o && /* @__PURE__ */ g(m, { children: [
											/* @__PURE__ */ g("p", { children: ["Tipo: ", md[o.kind] ?? o.kind] }),
											o.description && /* @__PURE__ */ h("p", {
												className: "user-select-text",
												children: o.description
											}),
											s && /* @__PURE__ */ g("p", { children: ["Duração declarada: ", s] }),
											o.statuses?.length ? /* @__PURE__ */ g("p", { children: ["Estados: ", o.statuses.join(", ")] }) : null,
											o.condition && /* @__PURE__ */ g("p", { children: [
												"Condição: ",
												o.condition.type,
												o.condition.level === void 0 ? "" : " · nível " + o.condition.level
											] }),
											o.riders && /* @__PURE__ */ g("div", {
												className: "flexcol",
												"data-tidy-sheet-part": "enchantment-riders",
												children: [
													o.riders.activities?.map((e) => /* @__PURE__ */ g("p", { children: ["Atividade vinculada: ", (t.activities ?? []).find((t) => t.id === e)?.name ?? e + " (indisponível)"] }, "activity:" + e)),
													o.riders.effects?.map((e) => /* @__PURE__ */ g("p", { children: ["Efeito vinculado: ", (t.effects ?? []).find((t) => t.id === e)?.name ?? e + " (indisponível)"] }, "effect:" + e)),
													o.riders.items?.map((e) => /* @__PURE__ */ g("p", { children: ["Item vinculado: ", e] }, "item:" + e))
												]
											}),
											o.changes.map((e) => /* @__PURE__ */ g("p", { children: [
												e.key,
												" · ",
												e.type,
												" · ",
												e.value,
												e.priority === void 0 ? "" : " · prioridade " + e.priority
											] }, e.id))
										] }),
										i && /* @__PURE__ */ h("p", {
											className: "color-text-lighter",
											children: "Referenciado por outra definição deste item."
										})
									]
								}),
								v?.entry?.id === e.id && E
							]
						}, e.id);
					})
				]
			})]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-roll-configuration.ts
var Q = {
	str: "Força",
	dex: "Destreza",
	con: "Constituição",
	int: "Inteligência",
	wis: "Sabedoria",
	cha: "Carisma",
	hon: "Honra",
	san: "Sanidade"
}, Pd = {
	melee: "Corpo a corpo",
	ranged: "À distância"
}, Fd = {
	weapon: "Arma",
	spell: "Magia",
	unarmed: "Desarmado"
}, Id = {
	acid: "Ácido",
	bludgeoning: "Contundente",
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
}, Ld = {
	healing: "Cura",
	temphp: "PV temporários",
	maximum: "PV máximos"
}, Rd = {
	none: "Nenhum dano",
	half: "Metade do dano",
	full: "Dano integral"
}, zd = {
	custom: "Fórmula personalizada",
	spellcasting: "Conjuração",
	...Q
}, Bd = {
	acr: "Acrobacia",
	ani: "Lidar com animais",
	arc: "Arcanismo",
	ath: "Atletismo",
	dec: "Enganação",
	his: "História",
	ins: "Intuição",
	itm: "Intimidação",
	inv: "Investigação",
	med: "Medicina",
	nat: "Natureza",
	prc: "Percepção",
	prf: "Atuação",
	per: "Persuasão",
	rel: "Religião",
	slt: "Prestidigitação",
	ste: "Furtividade",
	sur: "Sobrevivência"
}, Vd = {
	whole: "Integral",
	half: "Metade"
}, Hd = [
	4,
	6,
	8,
	10,
	12,
	20,
	100
], Ud = (e) => [
	"attack",
	"save",
	"damage",
	"heal",
	"check"
].includes(e), Wd = (e) => typeof e == "string" && e.trim().length > 0 && e.length <= 256, Gd = (e) => e === void 0 || Wd(e), Kd = (e, t) => t === void 0 || Object.hasOwn(e, t), qd = (e) => new Set(e).size === e.length, Jd = (e) => e === void 0 || typeof e == "boolean", Yd = (e) => e === void 0 || Object.hasOwn(zd, e.calculation) && (e.calculation === "custom" ? Wd(e.formula) : e.formula === void 0), Xd = (e, t) => Wd(e.formula) && qd(e.types) && e.types.every((e) => Object.hasOwn(t ? Ld : Id, e)) && (!t || e.types.length === 1) && (!e.scaling || Object.hasOwn(Vd, e.scaling.mode) && Gd(e.scaling.formula) && (e.scaling.dice === void 0 || Number.isSafeInteger(e.scaling.dice) && e.scaling.dice >= 0));
function Zd(e, t) {
	if (!e) return !0;
	if (e.kind !== t) return !1;
	switch (e.kind) {
		case "attack": return Kd({
			...Q,
			none: "Nenhum"
		}, e.ability) && Kd(Pd, e.attackType) && Kd(Fd, e.classification) && Gd(e.bonus) && Gd(e.criticalBonus) && Jd(e.flat) && Jd(e.includeBase) && (e.criticalThreshold === void 0 || Number.isSafeInteger(e.criticalThreshold) && e.criticalThreshold >= 1 && e.criticalThreshold <= 20) && e.parts.every((e) => Xd(e, !1));
		case "save": return qd(e.abilities) && e.abilities.every((e) => Object.hasOwn(Q, e)) && Gd(e.bonus) && Yd(e.dc) && Jd(e.visible) && Kd(Rd, e.onSave) && e.parts.every((e) => Xd(e, !1));
		case "damage": return Jd(e.critical) && Gd(e.criticalBonus) && e.parts.every((e) => Xd(e, !1));
		case "heal": return e.part === void 0 || Xd(e.part, !0);
		case "check": return Kd({
			...Q,
			spellcasting: "Conjuração"
		}, e.ability) && Gd(e.bonus) && Yd(e.dc) && Jd(e.visible) && (!e.associated || qd(e.associated) && e.associated.every(Wd));
		default: return !1;
	}
}
function Qd(e) {
	switch (e) {
		case "attack": return {
			kind: e,
			parts: []
		};
		case "save": return {
			kind: e,
			abilities: [],
			parts: []
		};
		case "damage": return {
			kind: e,
			parts: []
		};
		case "heal": return { kind: e };
		case "check": return { kind: e };
	}
}
var $d = (e, t) => Object.hasOwn(e, t) ? e[t] ?? t : t;
function ef(e) {
	if (!e) return [];
	let t = [], n = (e, n) => {
		n !== void 0 && n !== "" && t.push(e + ": " + n);
	};
	e.kind === "attack" && (n("Atributo de ataque", e.ability === void 0 ? void 0 : $d({
		...Q,
		none: "Nenhum"
	}, e.ability)), n("Tipo de ataque", e.attackType === void 0 ? void 0 : $d(Pd, e.attackType)), n("Classificação", e.classification === void 0 ? void 0 : $d(Fd, e.classification)), n("Limiar crítico", e.criticalThreshold), e.flat !== void 0 && n("Ataque fixo", e.flat ? "Sim" : "Não"), e.includeBase !== void 0 && n("Incluir dano base", e.includeBase ? "Sim" : "Não")), e.kind === "save" && (n("Salvaguardas", e.abilities.map((e) => $d(Q, e)).join(", ")), n("No sucesso", e.onSave === void 0 ? void 0 : $d(Rd, e.onSave))), e.kind === "check" && (n("Atributo do teste", e.ability === void 0 ? void 0 : $d({
		...Q,
		spellcasting: "Conjuração"
	}, e.ability)), n("Perícias / ferramentas", e.associated?.map((e) => $d(Bd, e)).join(", "))), (e.kind === "attack" || e.kind === "save" || e.kind === "check") && n("Bônus", e.bonus), (e.kind === "save" || e.kind === "check") && (e.dc && n("CD declarada", e.dc.calculation === "custom" ? e.dc.formula : $d(zd, e.dc.calculation)), e.visible !== void 0 && n("Exibir CD", e.visible ? "Sim" : "Não")), e.kind === "damage" && e.critical !== void 0 && n("Permitir crítico", e.critical ? "Sim" : "Não"), (e.kind === "attack" || e.kind === "damage") && n("Bônus crítico", e.criticalBonus);
	let r = e.kind === "heal" ? e.part ? [e.part] : [] : e.kind === "check" ? [] : e.parts;
	for (let t of r) n(e.kind === "heal" ? "Cura declarada" : "Dano declarado", [t.formula, ...t.types.map((t) => $d(e.kind === "heal" ? Ld : Id, t))].join(" · ")), t.scaling && n("Escala da fórmula", [
		$d(Vd, t.scaling.mode),
		t.scaling.dice === void 0 ? void 0 : "+" + t.scaling.dice + " dado(s)",
		t.scaling.formula
	].filter(Boolean).join(" · "));
	return t;
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-special-configuration.ts
var tf = {
	vocal: "Verbal",
	somatic: "Somático",
	material: "Material",
	concentration: "Concentração",
	ritual: "Ritual"
}, nf = {
	tiny: "Miúdo",
	sm: "Pequeno",
	med: "Médio",
	lg: "Grande",
	huge: "Enorme",
	grg: "Colossal"
}, rf = {
	aberration: "Aberração",
	beast: "Besta",
	celestial: "Celestial",
	construct: "Constructo",
	dragon: "Dragão",
	elemental: "Elemental",
	fey: "Feérico",
	fiend: "Ínfero",
	giant: "Gigante",
	humanoid: "Humanoide",
	monstrosity: "Monstruosidade",
	ooze: "Limo",
	plant: "Planta",
	undead: "Morto-vivo"
}, af = {
	walk: "Caminhar",
	burrow: "Escavar",
	climb: "Escalar",
	fly: "Voar",
	jump: "Saltar",
	swim: "Nadar"
}, of = {
	direct: "Criatura específica",
	cr: "Nível de desafio"
}, sf = {
	...of,
	form: "Forma por efeito"
}, cf = {
	ft: "ft",
	mi: "mi",
	m: "m",
	km: "km"
}, lf = {
	ac: "CA",
	hd: "Dados de vida",
	hp: "PV",
	attackDamage: "Dano de ataque",
	saveDamage: "Dano de salvaguarda",
	healing: "Cura"
}, uf = (e) => [
	"cast",
	"summon",
	"transform",
	"enchant",
	"teleport"
].includes(e), df = (e) => typeof e == "string" && e.trim().length > 0 && e.length <= 256, ff = (e) => e === void 0 || df(e), pf = (e, t) => t === void 0 || Object.hasOwn(e, t), mf = (e) => e === void 0 || typeof e == "boolean", hf = (e, t = 2 ** 53 - 1) => e === void 0 || Number.isSafeInteger(e) && e >= 0 && e <= t, gf = (e, t) => !e || new Set(e).size === e.length && e.every((e) => df(e) && (!t || Object.hasOwn(t, e)));
function _f(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	return e.every((e) => !df(e.id) || r.has(e.id) || !df(e.name) ? !1 : (r.add(e.id), ff(e.actorId) && ff(e.cr) && (t !== "direct" || df(e.actorId)) && (t !== "cr" || df(e.cr)) && hf(e.minLevel) && hf(e.maxLevel) && (e.minLevel === void 0 || e.maxLevel === void 0 || e.minLevel <= e.maxLevel) && (n ? df(e.count) : e.count === void 0) && gf(e.types, rf) && gf(e.sizes, nf) && gf(e.movement, af)));
}
function vf(e, t) {
	if (!e) return !0;
	if (e.kind !== t) return !1;
	switch (e.kind) {
		case "cast": return ff(e.spellId) && pf(Q, e.ability) && hf(e.level, 9) && gf(e.properties, tf) && mf(e.spellbook) && (!e.challenge || typeof e.challenge.override == "boolean" && (e.challenge.override ? ff(e.challenge.attack) && ff(e.challenge.save) : e.challenge.attack === void 0 && e.challenge.save === void 0));
		case "summon": return Object.hasOwn(of, e.mode) && _f(e.profiles, e.mode, !0) && gf(e.sizes, nf) && gf(e.types, rf) && mf(e.prompt) && (!e.match || pf(Q, e.match.ability) && [
			e.match.attacks,
			e.match.disposition,
			e.match.proficiency,
			e.match.saves
		].every(mf)) && (!e.bonuses || Object.entries(e.bonuses).every(([e, t]) => Object.hasOwn(lf, e) && ff(t))) && ff(e.tempHP);
		case "transform": return Object.hasOwn(sf, e.mode) && _f(e.profiles, e.mode, !1) && ff(e.preset) && mf(e.customize) && mf(e.formless);
		case "enchant": return mf(e.self) && mf(e.allowMagical) && ff(e.itemType) && gf(e.categories) && gf(e.properties);
		case "teleport": return typeof e.override == "boolean" && (e.override ? e.units !== void 0 && Object.hasOwn(cf, e.units) && ff(e.value) : e.units === void 0 && e.value === void 0);
		default: return !1;
	}
}
function yf(e) {
	switch (e) {
		case "cast": return { kind: e };
		case "summon": return {
			kind: e,
			mode: "direct",
			profiles: []
		};
		case "transform": return {
			kind: e,
			mode: "cr",
			profiles: []
		};
		case "enchant": return { kind: e };
		case "teleport": return {
			kind: e,
			override: !1
		};
	}
}
var bf = (e, t) => Object.hasOwn(e, t) ? e[t] ?? t : t;
function xf(e) {
	if (!e) return [];
	let t = [], n = (e, n) => {
		n !== void 0 && n !== "" && t.push(e + ": " + n);
	}, r = (e, t) => {
		t !== void 0 && n(e, t ? "Sim" : "Não");
	}, i = (e, t, r = {}) => n(e, t?.map((e) => bf(r, e)).join(", "));
	switch (e.kind) {
		case "cast":
			n("Magia vinculada", e.spellId), n("Atributo de conjuração", e.ability === void 0 ? void 0 : bf(Q, e.ability)), n("Círculo", e.level), i("Propriedades da magia", e.properties, tf), r("Livro de magias", e.spellbook), e.challenge?.override && (n("Ataque mágico declarado", e.challenge.attack), n("CD mágica declarada", e.challenge.save));
			break;
		case "summon":
		case "transform":
			n("Modo", bf(sf, e.mode));
			for (let t of e.profiles) n("Perfil", [
				t.name,
				t.actorId,
				t.cr === void 0 ? void 0 : "ND " + t.cr,
				t.count === void 0 ? void 0 : "Quantidade " + t.count,
				t.minLevel === void 0 && t.maxLevel === void 0 ? void 0 : "Nível " + (t.minLevel ?? "—") + "–" + (t.maxLevel ?? "—")
			].filter(Boolean).join(" · ")), i("Tipos do perfil", t.types, rf), i("Tamanhos do perfil", t.sizes, nf), i("Movimento do perfil", t.movement, af);
			if (e.kind === "summon") {
				i("Tamanhos", e.sizes, nf), i("Tipos", e.types, rf), r("Solicitar invocação", e.prompt);
				for (let [t, r] of Object.entries(e.bonuses ?? {})) n("Bônus de " + bf(lf, t), r);
				n("PV temporários", e.tempHP), e.match && (n("Atributo herdado", e.match.ability === void 0 ? void 0 : bf(Q, e.match.ability)), r("Herdar ataques", e.match.attacks), r("Herdar disposição", e.match.disposition), r("Herdar proficiência", e.match.proficiency), r("Herdar salvaguardas", e.match.saves));
			} else n("Predefinição", e.preset), r("Personalizar transformação", e.customize), r("Forma original permitida", e.formless);
			break;
		case "enchant":
			r("Encantar o próprio item", e.self), r("Permitir itens mágicos", e.allowMagical), n("Tipo de item", e.itemType), i("Categorias", e.categories), i("Propriedades", e.properties);
			break;
		case "teleport": n("Teleporte", e.override ? e.value === void 0 ? "Distância ilimitada declarada" : e.value + " " + e.units : "Herdar alcance");
	}
	return t;
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-configuration.ts
var Sf = {
	action: "Ação",
	bonus: "Ação bônus",
	reaction: "Reação",
	minute: "Minuto",
	hour: "Hora",
	day: "Dia",
	longRest: "Descanso longo",
	shortRest: "Descanso curto",
	encounter: "Encontro",
	turnStart: "Início do turno",
	turnEnd: "Fim do turno",
	legendary: "Ação lendária",
	mythic: "Ação mítica",
	lair: "Ação de covil",
	crew: "Tripulação",
	special: "Especial"
}, Cf = {
	ft: "ft",
	mi: "mi",
	m: "m",
	km: "km"
}, wf = {
	...Cf,
	self: "Pessoal",
	touch: "Toque",
	spec: "Especial",
	any: "Qualquer distância"
}, Tf = {
	self: "Próprio",
	ally: "Aliado",
	enemy: "Inimigo",
	creature: "Criatura",
	object: "Objeto",
	space: "Espaço",
	creatureOrObject: "Criatura ou objeto",
	any: "Qualquer alvo",
	willing: "Criatura voluntária"
}, Ef = {
	circle: "Círculo",
	cone: "Cone",
	cube: "Cubo",
	cylinder: "Cilindro",
	line: "Linha",
	radius: "Emanação",
	ring: "Anel",
	sphere: "Esfera",
	square: "Quadrado",
	wall: "Parede"
}, Df = {
	activityUses: "Usos da atividade",
	itemUses: "Usos do item",
	material: "Material",
	hitDice: "Dados de vida",
	spellSlots: "Espaços de magia",
	attribute: "Atributo"
}, Of = {
	lr: "Descanso longo",
	sr: "Descanso curto",
	day: "Dia",
	dawn: "Amanhecer",
	dusk: "Anoitecer",
	initiative: "Iniciativa",
	turnStart: "Início do turno",
	turnEnd: "Fim do turno",
	turn: "Turno",
	recharge: "Recarga (d6)"
}, kf = {
	recoverAll: "Recuperar tudo",
	loseAll: "Perder tudo",
	formula: "Fórmula de recuperação"
}, Af = {
	amount: "Quantidade",
	level: "Círculo de magia"
}, jf = {
	2: "2–6",
	3: "3–6",
	4: "4–6",
	5: "5–6",
	6: "6"
}, Mf = {
	turn: "Turno",
	round: "Rodada",
	minute: "Minuto",
	hour: "Hora",
	day: "Dia",
	month: "Mês",
	year: "Ano"
}, Nf = {
	inst: "Instantânea",
	...Mf,
	disp: "Até dissipar",
	dstr: "Até dissipar ou ativar",
	perm: "Permanente",
	spec: "Especial"
}, Pf = (e) => Object.hasOwn(Mf, e), Ff = (e) => [
	"minute",
	"hour",
	"day",
	"legendary",
	"mythic",
	"crew"
].includes(e), If = (e) => Object.hasOwn(Cf, e), Lf = (e) => [
	"line",
	"ring",
	"wall"
].includes(e), Rf = (e) => [
	"cylinder",
	"ring",
	"wall"
].includes(e), zf = (e, t) => Object.hasOwn(e, t) ? e[t] ?? t : t, Bf = (e) => typeof e == "string" && e.trim().length > 0 && e.length <= 256, Vf = (e) => e === void 0 || Bf(e);
function Hf(e, t) {
	return (e === void 0 || Number.isSafeInteger(e) && e >= 0) && (t === void 0 || Number.isSafeInteger(t) && t >= 0) && (e === void 0 || t === void 0 || e <= t);
}
function Uf(e) {
	return e.filter((t) => !!t.id && e.filter((e) => e.id === t.id).length === 1);
}
function Wf(e, t, n) {
	if (!e) return !0;
	if (!Zd(e.roll, t) || !vf(e.special, t)) return !1;
	let { activation: r, range: i, target: a, consumption: o, consumptionScaling: s, limitedUses: c, duration: l, visibility: u, appliedEffects: d } = e;
	if (r && (!Object.hasOwn(Sf, r.type) || (Ff(r.type) ? !Number.isSafeInteger(r.value) || (r.value ?? -1) < 0 : r.value !== void 0)) || t === "forward" && (i || a || l || d?.length) || l && (!Object.hasOwn(Nf, l.units) || (Pf(l.units) ? !Bf(l.value) : l.value !== void 0) || l.concentration !== void 0 && typeof l.concentration != "boolean" || l.override !== void 0 && typeof l.override != "boolean") || u && (!Hf(u.minLevel, u.maxLevel) || !Vf(u.identifier) || [
		u.requireAttunement,
		u.requireIdentification,
		u.requireMagic
	].some((e) => e !== void 0 && typeof e != "boolean"))) return !1;
	if (d) {
		let e = n === void 0 ? void 0 : Uf(n), t = /* @__PURE__ */ new Set();
		for (let n of d) {
			if (!Bf(n.effectId) || t.has(n.effectId) || !Hf(n.minLevel, n.maxLevel) || e && !e.some((e) => e.id === n.effectId)) return !1;
			t.add(n.effectId);
		}
	}
	if (i && (!Object.hasOwn(wf, i.units) || (If(i.units) ? !Bf(i.value) : i.value !== void 0)) || a?.affects && (!Object.hasOwn(Tf, a.affects.type) || (a.affects.type === "self" ? a.affects.count !== void 0 : !Vf(a.affects.count)))) return !1;
	let f = a?.template;
	return f && (!Object.hasOwn(Ef, f.type) || !If(f.units) || !Bf(f.size) || (Lf(f.type) ? !Bf(f.width) : f.width !== void 0) || (Rf(f.type) ? !Bf(f.height) : f.height !== void 0)) || s && (typeof s.allowed != "boolean" || (s.allowed ? !Vf(s.max) : s.max !== void 0)) || c && (!Bf(c.max) || !c.recovery.every((e) => !Object.hasOwn(Of, e.period) && !/^@scale\.[\w-]+\.[\w-]+$/.test(e.period) ? !1 : e.period === "recharge" ? e.type === "recoverAll" && Object.hasOwn(jf, e.formula ?? "") : Object.hasOwn(kf, e.type) ? e.type === "formula" ? Bf(e.formula) : e.formula === void 0 : !1)) ? !1 : !o || o.every((e) => Object.hasOwn(Df, e.type) && Bf(e.value) && Vf(e.target) && (!e.scaling || (e.scaling.mode === "amount" || e.scaling.mode === "level" && e.type === "spellSlots") && Vf(e.scaling.formula)));
}
function Gf(e, t = []) {
	if (!e) return [];
	let n = [...ef(e.roll), ...xf(e.special)];
	if (e.activation) {
		let t = e.activation;
		n.push([
			"Ativação: " + zf(Sf, t.type),
			t.value,
			t.condition
		].filter((e) => e !== void 0 && e !== "").join(" · "));
	}
	if (e.duration) {
		let t = e.duration;
		n.push("Duração: " + [
			t.value,
			zf(Nf, t.units),
			t.special,
			t.concentration === !0 ? "Concentração" : t.concentration === !1 ? "Sem concentração" : void 0,
			t.override ? "Sobrescrever duração do item" : void 0
		].filter(Boolean).join(" · "));
	}
	let r = (e, t) => e === void 0 && t === void 0 ? void 0 : "Nível: " + (e ?? "—") + "–" + (t ?? "—");
	if (e.visibility) {
		let t = e.visibility, i = [
			t.identifier,
			r(t.minLevel, t.maxLevel),
			t.requireAttunement ? "Sintonização" : void 0,
			t.requireIdentification ? "Identificação" : void 0,
			t.requireMagic ? "Magia" : void 0
		].filter(Boolean);
		i.length && n.push("Visibilidade declarada: " + i.join(" · "));
	}
	let i = Uf(t);
	for (let t of e.appliedEffects ?? []) {
		let e = i.find((e) => e.id === t.effectId);
		n.push("Efeito declarado: " + [e?.name ?? t.effectId + " (indisponível)", r(t.minLevel, t.maxLevel)].filter(Boolean).join(" · "));
	}
	e.range && n.push("Alcance: " + [
		e.range.value,
		zf(wf, e.range.units),
		e.range.special
	].filter(Boolean).join(" "));
	let a = e.target?.affects, o = e.target?.template;
	a && n.push("Alvos: " + [
		a.count,
		zf(Tf, a.type),
		a.special
	].filter(Boolean).join(" · ")), o && n.push("Área: " + zf(Ef, o.type) + " · " + [
		o.size,
		o.width,
		o.height
	].filter(Boolean).join(" × ") + " " + o.units), e.target?.prompt !== void 0 && n.push("Solicitar alvos: " + (e.target.prompt ? "Sim" : "Não"));
	for (let t of e.consumption ?? []) n.push("Consumo: " + [
		zf(Df, t.type),
		t.value,
		t.target
	].filter(Boolean).join(" · ")), t.scaling && n.push("Escala do consumo: " + [zf(Af, t.scaling.mode), t.scaling.formula].filter(Boolean).join(" · "));
	if (e.consumptionScaling && n.push("Escalonamento: " + (e.consumptionScaling.allowed ? "Permitido" + (e.consumptionScaling.max ? " · Máximo: " + e.consumptionScaling.max : "") : "Não permitido")), e.limitedUses) {
		n.push("Limite declarado de usos: " + e.limitedUses.max);
		for (let t of e.limitedUses.recovery) n.push("Recuperação: " + (t.period === "recharge" ? zf(Of, t.period) + " · " + zf(jf, t.formula ?? "") : [
			zf(Of, t.period),
			zf(kf, t.type),
			t.formula
		].filter(Boolean).join(" · ")));
	}
	return n;
}
//#endregion
//#region src/projeto-rpg/sheets/item/advancement-configuration.ts
var Kf = {
	string: "Texto",
	number: "Número",
	cr: "ND",
	dice: "Dados",
	distance: "Distância",
	usage: "Usos"
}, qf = {
	default: "Padrão",
	expertise: "Especialização",
	forcedExpertise: "Especialização forçada",
	upgrade: "Aprimorar",
	mastery: "Maestria"
}, Jf = {
	atwill: "À vontade",
	innate: "Inata",
	ritual: "Ritual",
	pact: "Pacto",
	spell: "Magia"
}, Yf = Object.fromEntries(Object.entries(Of).filter(([e]) => e !== "recharge")), Xf = (e) => typeof e == "string" && e.trim().length > 0 && e.length <= 256, Zf = (e) => e === void 0 || Xf(e), Qf = (e, t = 0, n = 2 ** 53 - 1) => Number.isSafeInteger(e) && e >= t && e <= n, $f = (e, t) => new Set(e).size === e.length && e.every((e) => Xf(e) && (!t || Object.hasOwn(t, e))), ep = (e) => e === void 0 || typeof e == "boolean", tp = (e) => !e || (!e.abilities || $f(e.abilities, Q)) && (e.method === void 0 || Object.hasOwn(Jf, e.method)) && (e.prepared === void 0 || Qf(e.prepared, 0, 2)) && (!e.uses || Xf(e.uses.max) && Object.hasOwn(Yf, e.uses.per) && ep(e.uses.requireSlot)), np = (e, t = 0) => new Set(e.map((e) => e.level)).size === e.length && e.every((e) => Qf(e.level, t, 20));
function rp(e, t) {
	if (!e) return !0;
	if (e.kind !== t) return !1;
	switch (e.kind) {
		case "AbilityScoreImprovement": return Qf(e.points) && Qf(e.cap, 1) && (e.max === void 0 || Qf(e.max, 1)) && (!e.locked || $f(e.locked, Q)) && (!e.fixed || Object.entries(e.fixed).every(([e, t]) => Object.hasOwn(Q, e) && Number.isSafeInteger(t))) && Zf(e.recommendation);
		case "ItemChoice": return np(e.choices) && e.choices.every((e) => Qf(e.count) && ep(e.replacement)) && $f(e.pool) && ep(e.allowDrops) && Zf(e.itemType) && (!e.restriction || Zf(e.restriction.level) && Zf(e.restriction.subtype) && (!e.restriction.lists || $f(e.restriction.lists)) && (!e.restriction.schools || $f(e.restriction.schools))) && tp(e.spell);
		case "ItemGrant": return $f(e.items.map((e) => e.itemId)) && e.items.every((e) => ep(e.optional)) && ep(e.optional) && tp(e.spell);
		case "ModifyItem": return $f(e.changes.map((e) => e.id)) && e.changes.every((e) => Xf(e.effectId) && e.identifiers.length > 0 && $f(e.identifiers));
		case "ScaleValue": return Xf(e.identifier) && Object.hasOwn(Kf, e.valueType) && np(e.scale, 1) && (e.valueType === "distance" ? e.units !== void 0 && Object.hasOwn(cf, e.units) : e.units === void 0) && e.scale.every((t) => Xf(t.value) ? e.valueType === "dice" ? Qf(Number(t.value)) && /^\d+$/.test(t.value) && t.faces !== void 0 && Hd.some((e) => e === t.faces) && t.period === void 0 : t.faces === void 0 ? e.valueType === "usage" ? /^\d+$/.test(t.value) && Qf(Number(t.value)) && t.period !== void 0 && Object.hasOwn(Yf, t.period) : t.period === void 0 ? e.valueType === "string" || Number.isFinite(Number(t.value)) && (e.valueType !== "cr" || Number(t.value) >= 0) : !1 : !1 : !1);
		case "Size": return e.sizes.length > 0 && $f(e.sizes, nf);
		case "Subclass": return Zf(e.suggested) && ep(e.fixed) && (!e.fixed || Xf(e.suggested));
		case "Trait": return Object.hasOwn(qf, e.mode) && $f(e.grants) && e.choices.every((e) => Qf(e.count, 1) && e.pool.length > 0 && $f(e.pool)) && ep(e.allowReplacements);
		default: return !1;
	}
}
function ip(e) {
	switch (e) {
		case "AbilityScoreImprovement": return {
			kind: e,
			points: 0,
			cap: 2
		};
		case "ItemChoice": return {
			kind: e,
			choices: [],
			pool: []
		};
		case "ItemGrant": return {
			kind: e,
			items: []
		};
		case "ModifyItem": return {
			kind: e,
			changes: []
		};
		case "ScaleValue": return {
			kind: e,
			identifier: "",
			valueType: "string",
			scale: []
		};
		case "Size": return {
			kind: e,
			sizes: ["med"]
		};
		case "Subclass": return { kind: e };
		case "Trait": return {
			kind: e,
			mode: "default",
			grants: [],
			choices: []
		};
		default: return;
	}
}
function ap(e) {
	let t = typeof e == "string" && /^d?(6|8|10|12)$/.test(e) ? Number(e.replace(/^d/, "")) : typeof e == "number" ? e : void 0;
	return t !== void 0 && [
		6,
		8,
		10,
		12
	].includes(t) ? [
		"Dado de vida: d" + t,
		"PV iniciais (base): " + t,
		"PV médios por nível (base): " + (t / 2 + 1)
	] : ["Dado de vida e PV calculados pelo Host."];
}
function op(e) {
	if (!e) return [];
	let t = [], n = (e, n) => {
		n !== void 0 && n !== "" && t.push(e + ": " + n);
	};
	switch (e.kind) {
		case "AbilityScoreImprovement":
			n("Pontos", e.points), n("Limite por atributo", e.cap), n("Máximo", e.max), n("Aumentos fixos", Object.entries(e.fixed ?? {}).map(([e, t]) => e + " " + t).join(", ")), n("Bloqueados", e.locked?.join(", ")), n("Talento recomendado", e.recommendation);
			break;
		case "ItemChoice":
			for (let t of e.choices) n("Nível " + t.level, t.count + " escolha(s)" + (t.replacement ? " · substituição" : ""));
			n("Opções", e.pool.join(", ")), n("Tipo", e.itemType);
			break;
		case "ItemGrant":
			for (let t of e.items) n("Concessão", t.itemId + (t.optional ? " (opcional)" : ""));
			break;
		case "ModifyItem":
			for (let t of e.changes) n("Efeito", t.effectId + " → " + t.identifiers.join(", "));
			break;
		case "ScaleValue":
			n("Escala", e.identifier + " · " + e.valueType);
			for (let t of e.scale) n("Nível " + t.level, t.value + (t.faces === void 0 ? "" : "d" + t.faces) + (e.units ? " " + e.units : "") + (t.period ? " / " + t.period : ""));
			break;
		case "Size":
			n("Tamanhos", e.sizes.join(", "));
			break;
		case "Subclass":
			n("Subclasse sugerida", e.suggested), e.fixed && n("Obrigatória", "Sim");
			break;
		case "Trait":
			n("Modo", e.mode), n("Traços concedidos", e.grants.join(", "));
			for (let t of e.choices) n("Escolher " + t.count, t.pool.join(", "));
	}
	return (e.kind === "ItemChoice" || e.kind === "ItemGrant") && e.spell && (n("Conjuração", e.spell.method), n("Atributos", e.spell.abilities?.join(", ")), n("Preparação", e.spell.prepared), e.spell.uses && n("Usos declarados", e.spell.uses.max + " / " + e.spell.uses.per)), t;
}
//#endregion
//#region src/projeto-rpg/sheets/item/AdvancementConfigurationFields.tsx
function sp({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	});
}
function cp({ label: e, value: t, change: n, min: r = 0, max: i }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			type: "number",
			min: r,
			max: i,
			step: 1,
			value: Number.isFinite(t) ? t : "",
			onChange: (e) => n(e.target.value === "" ? void 0 : Number(e.target.value))
		})]
	});
}
function lp({ label: e, value: t, options: n, change: r, required: i = !1 }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			value: t ?? "",
			onChange: (e) => r(e.target.value),
			children: [
				!i && /* @__PURE__ */ h("option", {
					value: "",
					children: "Não configurado"
				}),
				t && !Object.hasOwn(n, t) && /* @__PURE__ */ g("option", {
					value: t,
					disabled: !0,
					children: [t, " (importado)"]
				}),
				Object.entries(n).map(([e, t]) => /* @__PURE__ */ h("option", {
					value: e,
					children: t
				}, e))
			]
		})]
	});
}
function up({ label: e, values: t, options: n, change: r }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			multiple: !0,
			value: [...t],
			onChange: (e) => r(Array.from(e.target.selectedOptions, (e) => e.value)),
			children: [Object.entries(n).map(([e, t]) => /* @__PURE__ */ h("option", {
				value: e,
				children: t
			}, e)), t.filter((e) => !Object.hasOwn(n, e)).map((e) => /* @__PURE__ */ g("option", {
				value: e,
				children: [e, " (importado)"]
			}, e))]
		})]
	});
}
function dp({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", { children: [
		/* @__PURE__ */ h("input", {
			type: "checkbox",
			checked: t ?? !1,
			onChange: (e) => n(e.target.checked)
		}),
		" ",
		e
	] });
}
function fp(e, t, n) {
	let r = { ...e };
	return n === void 0 || n === "" ? delete r[t] : r[t] = n, r;
}
function pp({ label: e, values: t, change: n }) {
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ g("span", { children: [e, " (IDs do Host)"] }),
			t.map((r, i) => /* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h(sp, {
					label: e + " " + (i + 1),
					value: r,
					change: (e) => n(t.map((t, n) => i === n ? e : t))
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => n(t.filter((e, t) => i !== t)),
					children: "Remover"
				})]
			}, i)),
			/* @__PURE__ */ g("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n([...t, ""]),
				children: ["Adicionar ", e.toLowerCase()]
			})
		]
	});
}
function mp({ value: e, change: t }) {
	return e ? /* @__PURE__ */ g("fieldset", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ h("legend", { children: "Magia concedida" }),
			/* @__PURE__ */ h(up, {
				label: "Atributos de conjuração",
				values: e.abilities ?? [],
				options: Q,
				change: (n) => t({
					...e,
					abilities: n
				})
			}),
			/* @__PURE__ */ h(lp, {
				label: "Método",
				value: e.method,
				options: Jf,
				change: (n) => t(fp(e, "method", n))
			}),
			/* @__PURE__ */ h(lp, {
				label: "Preparação",
				value: e.prepared === void 0 ? "" : String(e.prepared),
				options: {
					0: "Não preparada",
					1: "Preparada",
					2: "Sempre preparada"
				},
				change: (n) => t(fp(e, "prepared", n === "" ? void 0 : Number(n)))
			}),
			e.uses ? /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(sp, {
					label: "Máximo de usos (fórmula)",
					value: e.uses.max,
					change: (n) => {
						e.uses && t({
							...e,
							uses: {
								...e.uses,
								max: n
							}
						});
					}
				}),
				/* @__PURE__ */ h(lp, {
					label: "Recuperação",
					value: e.uses.per,
					options: Yf,
					required: !0,
					change: (n) => {
						e.uses && t({
							...e,
							uses: {
								...e.uses,
								per: n
							}
						});
					}
				}),
				/* @__PURE__ */ h(dp, {
					label: "Exigir espaço de magia",
					value: e.uses.requireSlot,
					change: (n) => {
						e.uses && t({
							...e,
							uses: {
								...e.uses,
								requireSlot: n
							}
						});
					}
				}),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => t(fp(e, "uses", void 0)),
					children: "Remover usos declarados"
				})
			] }) : /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => t({
					...e,
					uses: {
						max: "1",
						per: "lr"
					}
				}),
				children: "Adicionar usos"
			}),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => t(void 0),
				children: "Remover configuração de magia"
			})
		]
	}) : /* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless",
		onClick: () => t({}),
		children: "Configurar magia concedida"
	});
}
function hp({ type: e, value: t, onChange: n }) {
	let r = ip(e);
	if (!r) return null;
	let i = t?.kind === e ? t : void 0;
	return i ? /* @__PURE__ */ g("fieldset", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ h("legend", { children: "Configuração declarada" }),
			i.kind === "AbilityScoreImprovement" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(cp, {
					label: "Pontos disponíveis",
					value: i.points,
					change: (e) => n({
						...i,
						points: e ?? NaN
					})
				}),
				/* @__PURE__ */ h(cp, {
					label: "Limite por atributo",
					min: 1,
					value: i.cap,
					change: (e) => n({
						...i,
						cap: e ?? NaN
					})
				}),
				/* @__PURE__ */ h(cp, {
					label: "Máximo de atributo",
					min: 1,
					value: i.max,
					change: (e) => n(fp(i, "max", e))
				}),
				Object.entries(Q).map(([e, t]) => /* @__PURE__ */ h(cp, {
					label: "Aumento fixo: " + t,
					min: -20,
					value: i.fixed?.[e],
					change: (t) => {
						let r = { ...i.fixed };
						t === void 0 ? delete r[e] : r[e] = t, n({
							...i,
							fixed: r
						});
					}
				}, e)),
				/* @__PURE__ */ h(up, {
					label: "Atributos bloqueados",
					values: i.locked ?? [],
					options: Q,
					change: (e) => n({
						...i,
						locked: e
					})
				}),
				/* @__PURE__ */ h(sp, {
					label: "Talento recomendado (ID)",
					value: i.recommendation,
					change: (e) => n(fp(i, "recommendation", e))
				})
			] }),
			i.kind === "ItemChoice" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(dp, {
					label: "Permitir outras opções",
					value: i.allowDrops,
					change: (e) => n({
						...i,
						allowDrops: e
					})
				}),
				/* @__PURE__ */ h(sp, {
					label: "Tipo de item (ID)",
					value: i.itemType,
					change: (e) => n(fp(i, "itemType", e))
				}),
				/* @__PURE__ */ h(pp, {
					label: "Opção de item",
					values: i.pool,
					change: (e) => n({
						...i,
						pool: e
					})
				}),
				i.choices.map((e, t) => /* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ g("legend", { children: ["Escolha ", t + 1] }),
						/* @__PURE__ */ h(cp, {
							label: "Nível",
							max: 20,
							value: e.level,
							change: (r) => n({
								...i,
								choices: i.choices.map((n, i) => t === i ? {
									...e,
									level: r ?? NaN
								} : n)
							})
						}),
						/* @__PURE__ */ h(cp, {
							label: "Quantidade",
							value: e.count,
							change: (r) => n({
								...i,
								choices: i.choices.map((n, i) => t === i ? {
									...e,
									count: r ?? NaN
								} : n)
							})
						}),
						/* @__PURE__ */ h(dp, {
							label: "Substituição",
							value: e.replacement,
							change: (r) => n({
								...i,
								choices: i.choices.map((n, i) => t === i ? {
									...e,
									replacement: r
								} : n)
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => n({
								...i,
								choices: i.choices.filter((e, n) => t !== n)
							}),
							children: "Remover escolha"
						})
					]
				}, t)),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => n({
						...i,
						choices: [...i.choices, {
							level: [...Array(21).keys()].find((e) => !i.choices.some((t) => t.level === e)) ?? 20,
							count: 1
						}]
					}),
					disabled: i.choices.length >= 21,
					children: "Adicionar escolha por nível"
				}),
				/* @__PURE__ */ h(sp, {
					label: "Restrição de nível (expressão)",
					value: i.restriction?.level,
					change: (e) => n({
						...i,
						restriction: fp({ ...i.restriction }, "level", e)
					})
				}),
				/* @__PURE__ */ h(sp, {
					label: "Subtipo (ID)",
					value: i.restriction?.subtype,
					change: (e) => n({
						...i,
						restriction: fp({ ...i.restriction }, "subtype", e)
					})
				}),
				/* @__PURE__ */ h(pp, {
					label: "Lista de magia",
					values: i.restriction?.lists ?? [],
					change: (e) => n({
						...i,
						restriction: {
							...i.restriction,
							lists: e
						}
					})
				}),
				/* @__PURE__ */ h(pp, {
					label: "Escola",
					values: i.restriction?.schools ?? [],
					change: (e) => n({
						...i,
						restriction: {
							...i.restriction,
							schools: e
						}
					})
				})
			] }),
			i.kind === "ItemGrant" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(dp, {
					label: "Concessão opcional",
					value: i.optional,
					change: (e) => n({
						...i,
						optional: e
					})
				}),
				i.items.map((e, t) => /* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h(sp, {
							label: "Item concedido (ID)",
							value: e.itemId,
							change: (r) => n({
								...i,
								items: i.items.map((n, i) => t === i ? {
									...e,
									itemId: r
								} : n)
							})
						}),
						/* @__PURE__ */ h(dp, {
							label: "Item opcional",
							value: e.optional,
							change: (r) => n({
								...i,
								items: i.items.map((n, i) => t === i ? {
									...e,
									optional: r
								} : n)
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => n({
								...i,
								items: i.items.filter((e, n) => t !== n)
							}),
							children: "Remover item"
						})
					]
				}, t)),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => n({
						...i,
						items: [...i.items, { itemId: "" }]
					}),
					children: "Adicionar item concedido"
				})
			] }),
			(i.kind === "ItemChoice" || i.kind === "ItemGrant") && /* @__PURE__ */ h(mp, {
				value: i.spell,
				change: (e) => n(fp(i, "spell", e))
			}),
			i.kind === "ModifyItem" && /* @__PURE__ */ g(m, { children: [i.changes.map((e, t) => /* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h(sp, {
						label: "Efeito de modificação (ID)",
						value: e.effectId,
						change: (r) => n({
							...i,
							changes: i.changes.map((n, i) => t === i ? {
								...e,
								effectId: r
							} : n)
						})
					}),
					/* @__PURE__ */ h(pp, {
						label: "Identificador de item",
						values: e.identifiers,
						change: (r) => n({
							...i,
							changes: i.changes.map((n, i) => t === i ? {
								...e,
								identifiers: r
							} : n)
						})
					}),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => n({
							...i,
							changes: i.changes.filter((e, n) => t !== n)
						}),
						children: "Remover modificação"
					})
				]
			}, e.id)), /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n({
					...i,
					changes: [...i.changes, {
						id: crypto.randomUUID(),
						effectId: "",
						identifiers: []
					}]
				}),
				children: "Adicionar modificação"
			})] }),
			i.kind === "ScaleValue" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(sp, {
					label: "Identificador da escala",
					value: i.identifier,
					change: (e) => n({
						...i,
						identifier: e
					})
				}),
				/* @__PURE__ */ h(lp, {
					label: "Tipo da escala",
					value: i.valueType,
					options: Kf,
					required: !0,
					change: (e) => {
						if (!Object.hasOwn(Kf, e) || e === i.valueType || i.scale.length && !window.confirm("Alterar o tipo limpa os valores da escala. Continuar?")) return;
						let t = {
							...i,
							valueType: e,
							scale: []
						};
						e === "distance" ? t.units = "ft" : delete t.units, n(t);
					}
				}),
				i.valueType === "distance" && /* @__PURE__ */ h(lp, {
					label: "Unidades",
					value: i.units,
					options: cf,
					required: !0,
					change: (e) => n({
						...i,
						units: e
					})
				}),
				i.scale.map((e, t) => /* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h(cp, {
							label: "Nível",
							min: 1,
							max: 20,
							value: e.level,
							change: (r) => n({
								...i,
								scale: i.scale.map((n, i) => t === i ? {
									...e,
									level: r ?? NaN
								} : n)
							})
						}),
						/* @__PURE__ */ h(sp, {
							label: i.valueType === "dice" ? "Quantidade de dados" : "Valor",
							value: e.value,
							change: (r) => n({
								...i,
								scale: i.scale.map((n, i) => t === i ? {
									...e,
									value: r
								} : n)
							})
						}),
						i.valueType === "dice" && /* @__PURE__ */ h(lp, {
							label: "Faces",
							value: String(e.faces ?? 6),
							options: Object.fromEntries(Hd.map((e) => [String(e), "d" + e])),
							required: !0,
							change: (r) => n({
								...i,
								scale: i.scale.map((n, i) => t === i ? {
									...e,
									faces: Number(r)
								} : n)
							})
						}),
						i.valueType === "usage" && /* @__PURE__ */ h(lp, {
							label: "Período",
							value: e.period,
							options: Yf,
							required: !0,
							change: (r) => n({
								...i,
								scale: i.scale.map((n, i) => t === i ? {
									...e,
									period: r
								} : n)
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => n({
								...i,
								scale: i.scale.filter((e, n) => t !== n)
							}),
							children: "Remover nível"
						})
					]
				}, t)),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					disabled: i.scale.length >= 20,
					onClick: () => n({
						...i,
						scale: [...i.scale, {
							level: Array.from({ length: 20 }, (e, t) => t + 1).find((e) => !i.scale.some((t) => t.level === e)) ?? 20,
							value: i.valueType === "string" ? "" : "1",
							...i.valueType === "dice" ? { faces: 6 } : {},
							...i.valueType === "usage" ? { period: "lr" } : {}
						}]
					}),
					children: "Adicionar nível"
				})
			] }),
			i.kind === "Size" && /* @__PURE__ */ h(up, {
				label: "Tamanhos permitidos",
				values: i.sizes,
				options: nf,
				change: (e) => n({
					...i,
					sizes: e
				})
			}),
			i.kind === "Subclass" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(sp, {
				label: "Subclasse sugerida (ID)",
				value: i.suggested,
				change: (e) => n(fp(i, "suggested", e))
			}), /* @__PURE__ */ h(dp, {
				label: "Subclasse obrigatória",
				value: i.fixed,
				change: (e) => n({
					...i,
					fixed: e
				})
			})] }),
			i.kind === "Trait" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(lp, {
					label: "Modo",
					value: i.mode,
					options: qf,
					required: !0,
					change: (e) => n({
						...i,
						mode: e
					})
				}),
				/* @__PURE__ */ h(dp, {
					label: "Permitir substituições",
					value: i.allowReplacements,
					change: (e) => n({
						...i,
						allowReplacements: e
					})
				}),
				/* @__PURE__ */ h(pp, {
					label: "Traço concedido",
					values: i.grants,
					change: (e) => n({
						...i,
						grants: e
					})
				}),
				i.choices.map((e, t) => /* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h(cp, {
							label: "Quantidade",
							min: 1,
							value: e.count,
							change: (r) => n({
								...i,
								choices: i.choices.map((n, i) => t === i ? {
									...e,
									count: r ?? NaN
								} : n)
							})
						}),
						/* @__PURE__ */ h(pp, {
							label: "Opção de traço",
							values: e.pool,
							change: (r) => n({
								...i,
								choices: i.choices.map((n, i) => t === i ? {
									...e,
									pool: r
								} : n)
							})
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => n({
								...i,
								choices: i.choices.filter((e, n) => t !== n)
							}),
							children: "Remover escolha"
						})
					]
				}, t)),
				/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => n({
						...i,
						choices: [...i.choices, {
							count: 1,
							pool: []
						}]
					}),
					children: "Adicionar escolha de traço"
				})
			] }),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n(void 0),
				children: "Limpar configuração declarada"
			})
		]
	}) : /* @__PURE__ */ h("button", {
		type: "button",
		className: "button button-borderless",
		onClick: () => n(r),
		children: "Configurar progressão"
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ActivityRollFields.tsx
function gp({ label: e, choices: t, value: n, change: r }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			value: n ?? "",
			onChange: (e) => r(e.target.value),
			children: [
				/* @__PURE__ */ h("option", {
					value: "",
					children: "Padrão / não configurado"
				}),
				n && !Object.hasOwn(t, n) && /* @__PURE__ */ g("option", {
					value: n,
					disabled: !0,
					children: [n, " (importado)"]
				}),
				Object.entries(t).map(([e, t]) => /* @__PURE__ */ h("option", {
					value: e,
					children: t
				}, e))
			]
		})]
	});
}
function _p({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	});
}
function vp({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			value: t === void 0 ? "" : String(t),
			onChange: (e) => n(e.target.value === "" ? void 0 : e.target.value === "true"),
			children: [
				/* @__PURE__ */ h("option", {
					value: "",
					children: "Padrão do Host"
				}),
				/* @__PURE__ */ h("option", {
					value: "true",
					children: "Sim"
				}),
				/* @__PURE__ */ h("option", {
					value: "false",
					children: "Não"
				})
			]
		})]
	});
}
function yp({ label: e, value: t, min: n, max: r, change: i }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			type: "number",
			min: n,
			max: r,
			step: 1,
			value: t ?? "",
			onChange: (e) => i(e.target.value === "" ? void 0 : Number(e.target.value))
		})]
	});
}
function bp(e, t, n) {
	let r = { ...e };
	return n === void 0 || n === "" ? delete r[t] : r[t] = n, r;
}
function xp({ label: e, choices: t, values: n, change: r }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			multiple: !0,
			value: [...n],
			onChange: (e) => r(Array.from(e.target.selectedOptions, (e) => e.value)),
			children: [Object.entries(t).map(([e, t]) => /* @__PURE__ */ h("option", {
				value: e,
				children: t
			}, e)), n.filter((e) => !Object.hasOwn(t, e)).map((e) => /* @__PURE__ */ g("option", {
				value: e,
				children: [e, " (importado)"]
			}, e))]
		})]
	});
}
function Sp({ value: e, change: t }) {
	return /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(gp, {
		label: "Cálculo da CD",
		value: e?.calculation,
		choices: zd,
		change: (n) => t(n ? {
			calculation: n,
			...n === "custom" ? { formula: e?.formula ?? "10" } : {}
		} : void 0)
	}), e?.calculation === "custom" && /* @__PURE__ */ h(_p, {
		label: "Fórmula da CD",
		value: e.formula,
		change: (n) => t({
			...e,
			formula: n
		})
	})] });
}
function Cp({ part: e, healing: t, change: n, remove: r }) {
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ h(_p, {
				label: t ? "Fórmula de cura" : "Fórmula de dano",
				value: e.formula,
				change: (t) => n({
					...e,
					formula: t
				})
			}),
			/* @__PURE__ */ g("label", {
				className: "flexcol",
				children: ["Dados de referência", /* @__PURE__ */ g("select", {
					value: "",
					onChange: (t) => {
						t.target.value && n({
							...e,
							formula: "1d" + t.target.value
						});
					},
					children: [/* @__PURE__ */ h("option", {
						value: "",
						children: "Escolher dado para iniciar fórmula"
					}), Hd.map((e) => /* @__PURE__ */ g("option", {
						value: e,
						children: ["d", e]
					}, e))]
				})]
			}),
			t ? /* @__PURE__ */ h(gp, {
				label: "Tipo de cura",
				value: e.types[0],
				choices: Ld,
				change: (t) => n({
					...e,
					types: t ? [t] : []
				})
			}) : /* @__PURE__ */ h(xp, {
				label: "Tipos de dano",
				values: e.types,
				choices: Id,
				change: (t) => n({
					...e,
					types: t
				})
			}),
			/* @__PURE__ */ h(gp, {
				label: "Escala da fórmula",
				choices: Vd,
				value: e.scaling?.mode,
				change: (t) => {
					if (t === "whole" || t === "half") n({
						...e,
						scaling: {
							...e.scaling,
							mode: t
						}
					});
					else {
						let t = { ...e };
						delete t.scaling, n(t);
					}
				}
			}),
			e.scaling && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(yp, {
				label: "Dados adicionais por etapa",
				min: 0,
				value: e.scaling.dice,
				change: (t) => {
					e.scaling && n({
						...e,
						scaling: bp(e.scaling, "dice", t)
					});
				}
			}), /* @__PURE__ */ h(_p, {
				label: "Fórmula adicional de escala",
				value: e.scaling.formula,
				change: (t) => {
					e.scaling && n({
						...e,
						scaling: bp(e.scaling, "formula", t)
					});
				}
			})] }),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: r,
				children: "Remover parte"
			})
		]
	});
}
function wp({ type: e, value: t, onChange: n }) {
	if (!Ud(e)) return null;
	let r = t?.kind === e ? t : void 0;
	return r ? /* @__PURE__ */ g("fieldset", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ h("legend", { children: "Rolagem declarada" }),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "Fórmulas e tipos são declarações. Não substituem as rolagens, bônus ou regras do Host."
			}),
			r.kind === "attack" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(gp, {
					label: "Atributo de ataque",
					value: r.ability,
					choices: {
						...Q,
						none: "Nenhum"
					},
					change: (e) => n(bp(r, "ability", e))
				}),
				/* @__PURE__ */ h(gp, {
					label: "Tipo de ataque",
					value: r.attackType,
					choices: Pd,
					change: (e) => n(bp(r, "attackType", e))
				}),
				/* @__PURE__ */ h(gp, {
					label: "Classificação do ataque",
					value: r.classification,
					choices: Fd,
					change: (e) => n(bp(r, "classification", e))
				}),
				/* @__PURE__ */ h(vp, {
					label: "Ataque fixo",
					value: r.flat,
					change: (e) => n(bp(r, "flat", e))
				}),
				/* @__PURE__ */ h(yp, {
					label: "Limiar crítico",
					min: 1,
					max: 20,
					value: r.criticalThreshold,
					change: (e) => n(bp(r, "criticalThreshold", e))
				}),
				/* @__PURE__ */ h(vp, {
					label: "Incluir dano base",
					value: r.includeBase,
					change: (e) => n(bp(r, "includeBase", e))
				})
			] }),
			r.kind === "save" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(xp, {
				label: "Atributos de salvaguarda",
				choices: Q,
				values: r.abilities,
				change: (e) => n({
					...r,
					abilities: e
				})
			}), /* @__PURE__ */ h(gp, {
				label: "Dano após salvaguarda bem-sucedida",
				choices: Rd,
				value: r.onSave,
				change: (e) => n(bp(r, "onSave", e))
			})] }),
			r.kind === "check" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(gp, {
				label: "Atributo do teste",
				choices: {
					...Q,
					spellcasting: "Conjuração"
				},
				value: r.ability,
				change: (e) => n(bp(r, "ability", e))
			}), /* @__PURE__ */ h(xp, {
				label: "Perícias associadas",
				choices: Bd,
				values: r.associated ?? [],
				change: (e) => n({
					...r,
					associated: e
				})
			})] }),
			(r.kind === "attack" || r.kind === "save" || r.kind === "check") && /* @__PURE__ */ h(_p, {
				label: "Bônus da rolagem",
				value: r.bonus,
				change: (e) => n(bp(r, "bonus", e))
			}),
			(r.kind === "save" || r.kind === "check") && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Sp, {
				value: r.dc,
				change: (e) => n(bp(r, "dc", e))
			}), /* @__PURE__ */ h(vp, {
				label: "Exibir CD",
				value: r.visible,
				change: (e) => n(bp(r, "visible", e))
			})] }),
			r.kind === "damage" && /* @__PURE__ */ h(vp, {
				label: "Permitir crítico",
				value: r.critical,
				change: (e) => n(bp(r, "critical", e))
			}),
			(r.kind === "attack" || r.kind === "damage") && /* @__PURE__ */ h(_p, {
				label: "Fórmula de bônus crítico",
				value: r.criticalBonus,
				change: (e) => n(bp(r, "criticalBonus", e))
			}),
			(r.kind === "attack" || r.kind === "save" || r.kind === "damage") && /* @__PURE__ */ g(m, { children: [r.parts.map((e, t) => /* @__PURE__ */ h(Cp, {
				part: e,
				healing: !1,
				change: (e) => n({
					...r,
					parts: r.parts.map((n, r) => r === t ? e : n)
				}),
				remove: () => n({
					...r,
					parts: r.parts.filter((e, n) => t !== n)
				})
			}, t)), /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n({
					...r,
					parts: [...r.parts, {
						formula: "1d6",
						types: []
					}]
				}),
				children: "Adicionar parte de dano"
			})] }),
			r.kind === "heal" && (r.part ? /* @__PURE__ */ h(Cp, {
				part: r.part,
				healing: !0,
				change: (e) => n({
					...r,
					part: e
				}),
				remove: () => n({ kind: "heal" })
			}) : /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n({
					...r,
					part: {
						formula: "1d6",
						types: ["healing"]
					}
				}),
				children: "Configurar cura"
			})),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n(void 0),
				children: "Limpar rolagem declarada"
			})
		]
	}) : /* @__PURE__ */ g("fieldset", {
		className: "flexcol",
		children: [/* @__PURE__ */ h("legend", { children: "Rolagem declarada" }), /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless",
			onClick: () => n(Qd(e)),
			children: "Configurar rolagem"
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ActivitySpecialFields.tsx
function Tp({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	});
}
function Ep({ label: e, value: t, options: n, change: r, required: i = !1 }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			value: t ?? "",
			onChange: (e) => r(e.target.value),
			children: [
				!i && /* @__PURE__ */ h("option", {
					value: "",
					children: "Padrão / não configurado"
				}),
				t && !Object.hasOwn(n, t) && /* @__PURE__ */ g("option", {
					value: t,
					disabled: !0,
					children: [t, " (importado)"]
				}),
				Object.entries(n).map(([e, t]) => /* @__PURE__ */ h("option", {
					value: e,
					children: t
				}, e))
			]
		})]
	});
}
function Dp({ label: e, values: t, options: n, change: r }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			multiple: !0,
			value: [...t ?? []],
			onChange: (e) => r(Array.from(e.target.selectedOptions, (e) => e.value)),
			children: [Object.entries(n).map(([e, t]) => /* @__PURE__ */ h("option", {
				value: e,
				children: t
			}, e)), (t ?? []).filter((e) => !Object.hasOwn(n, e)).map((e) => /* @__PURE__ */ g("option", {
				value: e,
				children: [e, " (importado)"]
			}, e))]
		})]
	});
}
function Op({ label: e, value: t, change: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			value: t === void 0 ? "" : String(t),
			onChange: (e) => n(e.target.value === "" ? void 0 : e.target.value === "true"),
			children: [
				/* @__PURE__ */ h("option", {
					value: "",
					children: "Padrão do Host"
				}),
				/* @__PURE__ */ h("option", {
					value: "true",
					children: "Sim"
				}),
				/* @__PURE__ */ h("option", {
					value: "false",
					children: "Não"
				})
			]
		})]
	});
}
function kp({ label: e, value: t, max: n, change: r }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			type: "number",
			min: 0,
			max: n,
			step: 1,
			value: t ?? "",
			onChange: (e) => r(e.target.value === "" ? void 0 : Number(e.target.value))
		})]
	});
}
function $(e, t, n) {
	let r = { ...e };
	return n === void 0 || n === "" ? delete r[t] : r[t] = n, r;
}
function Ap({ label: e, values: t, change: n }) {
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ g("span", { children: [e, " (IDs do Host)"] }),
			(t ?? []).map((r, i) => /* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h(Tp, {
					label: e + " " + (i + 1),
					value: r,
					change: (e) => n((t ?? []).map((t, n) => n === i ? e : t))
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-borderless",
					onClick: () => n((t ?? []).filter((e, t) => t !== i)),
					children: "Remover"
				})]
			}, i)),
			/* @__PURE__ */ g("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n([...t ?? [], ""]),
				children: ["Adicionar ", e.toLowerCase()]
			})
		]
	});
}
function jp({ profiles: e, summon: t, mode: n, change: r }) {
	let i = (t, n) => r(e.map((e, r) => r === t ? n : e));
	return /* @__PURE__ */ g("div", {
		className: "flexcol",
		children: [
			e.map((n, a) => /* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ g("legend", { children: ["Perfil ", a + 1] }),
					/* @__PURE__ */ h(Tp, {
						label: "Nome do perfil",
						value: n.name,
						change: (e) => i(a, {
							...n,
							name: e
						})
					}),
					/* @__PURE__ */ h(Tp, {
						label: "Referência da criatura (ID do Host)",
						value: n.actorId,
						change: (e) => i(a, $(n, "actorId", e))
					}),
					/* @__PURE__ */ h(Tp, {
						label: "Nível de desafio (valor ou fórmula)",
						value: n.cr,
						change: (e) => i(a, $(n, "cr", e))
					}),
					t && /* @__PURE__ */ h(Tp, {
						label: "Quantidade (valor ou fórmula)",
						value: n.count,
						change: (e) => i(a, {
							...n,
							count: e
						})
					}),
					/* @__PURE__ */ h(kp, {
						label: "Nível mínimo",
						value: n.minLevel,
						change: (e) => i(a, $(n, "minLevel", e))
					}),
					/* @__PURE__ */ h(kp, {
						label: "Nível máximo",
						value: n.maxLevel,
						change: (e) => i(a, $(n, "maxLevel", e))
					}),
					/* @__PURE__ */ h(Dp, {
						label: "Tipos de criatura",
						values: n.types,
						options: rf,
						change: (e) => i(a, {
							...n,
							types: e
						})
					}),
					!t && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Dp, {
						label: "Tamanhos",
						values: n.sizes,
						options: nf,
						change: (e) => i(a, {
							...n,
							sizes: e
						})
					}), /* @__PURE__ */ h(Dp, {
						label: "Movimentos",
						values: n.movement,
						options: af,
						change: (e) => i(a, {
							...n,
							movement: e
						})
					})] }),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => r(e.filter((e, t) => t !== a)),
						children: "Remover perfil"
					})
				]
			}, n.id)),
			n !== "form" && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => r([...e, {
					id: crypto.randomUUID(),
					name: "Novo perfil",
					...t ? { count: "1" } : {},
					...n === "cr" ? { cr: "1" } : {}
				}]),
				children: "Adicionar perfil"
			}),
			n === "form" && /* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "As formas são definidas pelos vínculos de efeitos do item. Perfis de criaturas não são executados neste modo."
			})
		]
	});
}
function Mp({ type: e, value: t, onChange: n }) {
	if (!uf(e)) return null;
	let r = t?.kind === e ? t : void 0;
	return r ? /* @__PURE__ */ g("fieldset", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ h("legend", { children: "Configuração especializada" }),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "Referências e fórmulas declaradas. Apenas o Host pode resolver documentos, criar criaturas, aplicar efeitos ou mover fichas."
			}),
			r.kind === "cast" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(Tp, {
					label: "Magia vinculada (ID do Host)",
					value: r.spellId,
					change: (e) => n($(r, "spellId", e))
				}),
				/* @__PURE__ */ h(Ep, {
					label: "Atributo de conjuração",
					value: r.ability,
					options: Q,
					change: (e) => n($(r, "ability", e))
				}),
				/* @__PURE__ */ h(kp, {
					label: "Círculo de magia",
					value: r.level,
					max: 9,
					change: (e) => n($(r, "level", e))
				}),
				/* @__PURE__ */ h(Dp, {
					label: "Propriedades da magia",
					values: r.properties,
					options: tf,
					change: (e) => n({
						...r,
						properties: e
					})
				}),
				/* @__PURE__ */ h(Op, {
					label: "Livro de magias",
					value: r.spellbook,
					change: (e) => n($(r, "spellbook", e))
				}),
				/* @__PURE__ */ h(Op, {
					label: "Sobrescrever ataque e CD",
					value: r.challenge?.override,
					change: (e) => n($(r, "challenge", e === void 0 ? void 0 : e ? {
						...r.challenge,
						override: e
					} : { override: e }))
				}),
				r.challenge?.override && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Tp, {
					label: "Fórmula de ataque mágico",
					value: r.challenge.attack,
					change: (e) => n({
						...r,
						challenge: $({
							...r.challenge,
							override: !0
						}, "attack", e)
					})
				}), /* @__PURE__ */ h(Tp, {
					label: "Fórmula da CD mágica",
					value: r.challenge.save,
					change: (e) => n({
						...r,
						challenge: $({
							...r.challenge,
							override: !0
						}, "save", e)
					})
				})] })
			] }),
			(r.kind === "summon" || r.kind === "transform") && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Ep, {
				label: "Modo do perfil",
				value: r.mode,
				options: r.kind === "summon" ? of : sf,
				required: !0,
				change: (e) => {
					(e === "direct" || e === "cr" || e === "form" && r.kind === "transform") && n({
						...r,
						mode: e
					});
				}
			}), /* @__PURE__ */ h(jp, {
				profiles: r.profiles,
				mode: r.mode,
				summon: r.kind === "summon",
				change: (e) => n({
					...r,
					profiles: e
				})
			})] }),
			r.kind === "summon" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(Dp, {
					label: "Tamanhos permitidos",
					values: r.sizes,
					options: nf,
					change: (e) => n({
						...r,
						sizes: e
					})
				}),
				/* @__PURE__ */ h(Dp, {
					label: "Tipos permitidos",
					values: r.types,
					options: rf,
					change: (e) => n({
						...r,
						types: e
					})
				}),
				/* @__PURE__ */ h(Op, {
					label: "Solicitar escolha de invocação",
					value: r.prompt,
					change: (e) => n($(r, "prompt", e))
				}),
				/* @__PURE__ */ h(Ep, {
					label: "Atributo herdado",
					value: r.match?.ability,
					options: Q,
					change: (e) => n({
						...r,
						match: $({ ...r.match }, "ability", e)
					})
				}),
				[
					["attacks", "Herdar ataques"],
					["disposition", "Herdar disposição"],
					["proficiency", "Herdar proficiência"],
					["saves", "Herdar salvaguardas"]
				].map(([e, t]) => /* @__PURE__ */ h(Op, {
					label: t,
					value: r.match?.[e],
					change: (t) => n({
						...r,
						match: $({ ...r.match }, e, t)
					})
				}, e)),
				Object.entries(lf).map(([e, t]) => /* @__PURE__ */ h(Tp, {
					label: "Bônus de " + t + " (fórmula)",
					value: r.bonuses?.[e],
					change: (t) => n({
						...r,
						bonuses: $({ ...r.bonuses }, e, t)
					})
				}, e)),
				/* @__PURE__ */ h(Tp, {
					label: "PV temporários (fórmula)",
					value: r.tempHP,
					change: (e) => n($(r, "tempHP", e))
				})
			] }),
			r.kind === "transform" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(Tp, {
					label: "Predefinição (ID do Host)",
					value: r.preset,
					change: (e) => n($(r, "preset", e))
				}),
				/* @__PURE__ */ h(Op, {
					label: "Personalizar transformação",
					value: r.customize,
					change: (e) => n($(r, "customize", e))
				}),
				/* @__PURE__ */ h(Op, {
					label: "Permitir forma original",
					value: r.formless,
					change: (e) => n($(r, "formless", e))
				})
			] }),
			r.kind === "enchant" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(Op, {
					label: "Encantar o próprio item",
					value: r.self,
					change: (e) => n($(r, "self", e))
				}),
				/* @__PURE__ */ h(Op, {
					label: "Permitir itens mágicos",
					value: r.allowMagical,
					change: (e) => n($(r, "allowMagical", e))
				}),
				/* @__PURE__ */ h(Tp, {
					label: "Tipo de item (ID do Host)",
					value: r.itemType,
					change: (e) => n($(r, "itemType", e))
				}),
				/* @__PURE__ */ h(Ap, {
					label: "Categoria",
					values: r.categories,
					change: (e) => n({
						...r,
						categories: e
					})
				}),
				/* @__PURE__ */ h(Ap, {
					label: "Propriedade",
					values: r.properties,
					change: (e) => n({
						...r,
						properties: e
					})
				}),
				/* @__PURE__ */ h("p", {
					className: "color-text-lighter font-default-small",
					children: "Selecione os efeitos declarados na seção de efeitos do item. Efeitos de encantamento e riders dependem do Host."
				})
			] }),
			r.kind === "teleport" && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("label", { children: [/* @__PURE__ */ h("input", {
				type: "checkbox",
				checked: r.override,
				onChange: (e) => n(e.target.checked ? {
					...r,
					override: !0,
					units: r.units ?? "ft",
					value: r.value ?? "30"
				} : {
					kind: "teleport",
					override: !1
				})
			}), " Sobrescrever alcance"] }), r.override && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Ep, {
				label: "Unidade de teleporte",
				value: r.units,
				options: cf,
				required: !0,
				change: (e) => n({
					...r,
					units: e
				})
			}), /* @__PURE__ */ h(Tp, {
				label: "Distância (fórmula; vazio = ilimitada)",
				value: r.value,
				change: (e) => n($(r, "value", e))
			})] })] }),
			/* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => n(void 0),
				children: "Limpar configuração especializada"
			})
		]
	}) : /* @__PURE__ */ g("fieldset", {
		className: "flexcol",
		children: [/* @__PURE__ */ h("legend", { children: "Configuração especializada" }), /* @__PURE__ */ h("button", {
			type: "button",
			className: "button button-borderless",
			onClick: () => n(yf(e)),
			children: "Configurar atividade especializada"
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ActivityConfigurationFields.tsx
function Np({ label: e, value: t, choices: n, onChange: r, empty: i = !0 }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ g("select", {
			value: t,
			onChange: (e) => r(e.target.value),
			children: [
				i && /* @__PURE__ */ h("option", {
					value: "",
					children: "Não configurado"
				}),
				t && !Object.hasOwn(n, t) && /* @__PURE__ */ g("option", {
					value: t,
					disabled: !0,
					children: [t, " (importado)"]
				}),
				Object.entries(n).map(([e, t]) => /* @__PURE__ */ h("option", {
					value: e,
					children: t
				}, e))
			]
		})]
	});
}
function Pp({ label: e, value: t, onChange: n }) {
	return /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	});
}
function Fp({ type: e, value: t, effects: n, onChange: r }) {
	let i = t ?? {}, a = (e, t) => {
		let n = { ...i };
		t === void 0 ? delete n[e] : n[e] = t, r(n);
	}, o = i.activation, s = i.range, c = i.target, l = c?.affects, u = c?.template, d = (e, t) => {
		let n = { ...c };
		t === void 0 ? delete n[e] : n[e] = t, a("target", Object.keys(n).length ? n : void 0);
	}, f = i.consumption ?? [], p = i.limitedUses, _ = i.consumptionScaling, v = i.duration, y = i.visibility, b = i.appliedEffects ?? [], x = Uf(n), S = Object.fromEntries(x.map((e) => [e.id, e.name])), C = (e, t) => a("appliedEffects", b.map((n, r) => r === e ? t : n)), w = (e, t, n) => {
		let r = { ...e };
		return n === "" ? delete r[t] : r[t] = Number(n), r;
	}, T = (e, t, n) => /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [e, /* @__PURE__ */ h("input", {
			type: "number",
			min: 0,
			step: 1,
			value: t ?? "",
			onChange: (e) => n(e.target.value)
		})]
	}), E = (e, t) => {
		p && a("limitedUses", {
			...p,
			recovery: p.recovery.map((n, r) => r === e ? t : n)
		});
	}, D = (e, t) => a("consumption", f.map((n, r) => r === e ? t : n));
	return /* @__PURE__ */ g("details", {
		className: "flexcol",
		children: [
			/* @__PURE__ */ h("summary", { children: "Configuração de ativação, alvos e consumo" }),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "Metadados da definição. O Host valida fórmulas, referências, permissões e gastos. Não alteram recursos atuais nem executam ações."
			}),
			/* @__PURE__ */ h(wp, {
				type: e,
				value: i.roll,
				onChange: (e) => a("roll", e)
			}),
			/* @__PURE__ */ h(Mp, {
				type: e,
				value: i.special,
				onChange: (e) => a("special", e)
			}),
			/* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("legend", { children: "Ativação" }),
					/* @__PURE__ */ h(Np, {
						label: "Tipo de ativação",
						choices: Sf,
						value: o?.type ?? "",
						onChange: (e) => a("activation", e ? {
							type: e,
							...Ff(e) ? { value: 1 } : {},
							...o?.condition === void 0 ? {} : { condition: o.condition }
						} : void 0)
					}),
					o && /* @__PURE__ */ g(m, { children: [Ff(o.type) && /* @__PURE__ */ g("label", {
						className: "flexcol",
						children: ["Quantidade", /* @__PURE__ */ h("input", {
							type: "number",
							min: 0,
							step: 1,
							value: Number.isFinite(o.value) ? o.value : "",
							onChange: (e) => a("activation", {
								...o,
								value: e.target.value === "" ? NaN : Number(e.target.value)
							})
						})]
					}), /* @__PURE__ */ h(Pp, {
						label: "Condição",
						value: o.condition,
						onChange: (e) => a("activation", {
							...o,
							condition: e
						})
					})] })
				]
			}),
			e !== "forward" && /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Duração" }),
						/* @__PURE__ */ h(Np, {
							label: "Unidade de duração",
							choices: Nf,
							value: v?.units ?? "",
							onChange: (e) => {
								if (!e) {
									a("duration", void 0);
									return;
								}
								let t = {
									...v,
									units: e
								};
								Pf(e) ? t.value = v?.value ?? "1" : delete t.value, a("duration", t);
							}
						}),
						v && /* @__PURE__ */ g(m, { children: [
							Pf(v.units) && /* @__PURE__ */ h(Pp, {
								label: "Duração (valor ou fórmula)",
								value: v.value,
								onChange: (e) => a("duration", {
									...v,
									value: e
								})
							}),
							/* @__PURE__ */ h(Pp, {
								label: "Duração especial",
								value: v.special,
								onChange: (e) => a("duration", {
									...v,
									special: e
								})
							}),
							/* @__PURE__ */ g("label", {
								className: "flexcol",
								children: ["Concentração", /* @__PURE__ */ g("select", {
									value: v.concentration === void 0 ? "" : String(v.concentration),
									onChange: (e) => {
										let t = { ...v };
										e.target.value === "" ? delete t.concentration : t.concentration = e.target.value === "true", a("duration", t);
									},
									children: [
										/* @__PURE__ */ h("option", {
											value: "",
											children: "Padrão do Host"
										}),
										/* @__PURE__ */ h("option", {
											value: "true",
											children: "Sim"
										}),
										/* @__PURE__ */ h("option", {
											value: "false",
											children: "Não"
										})
									]
								})]
							}),
							/* @__PURE__ */ g("label", { children: [/* @__PURE__ */ h("input", {
								type: "checkbox",
								checked: v.override ?? !1,
								onChange: (e) => a("duration", {
									...v,
									override: e.target.checked
								})
							}), " Sobrescrever duração do item"] })
						] })
					]
				}),
				/* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Alcance" }),
						/* @__PURE__ */ h(Np, {
							label: "Unidade de alcance",
							choices: wf,
							value: s?.units ?? "",
							onChange: (e) => a("range", e ? {
								units: e,
								...If(e) ? { value: s?.value ?? "5" } : {}
							} : void 0)
						}),
						s && /* @__PURE__ */ g(m, { children: [If(s.units) && /* @__PURE__ */ h(Pp, {
							label: "Distância (valor ou fórmula)",
							value: s.value,
							onChange: (e) => a("range", {
								...s,
								value: e
							})
						}), /* @__PURE__ */ h(Pp, {
							label: "Condição especial",
							value: s.special,
							onChange: (e) => a("range", {
								...s,
								special: e
							})
						})] })
					]
				}),
				/* @__PURE__ */ g("fieldset", {
					className: "flexcol",
					children: [
						/* @__PURE__ */ h("legend", { children: "Alvos e área" }),
						/* @__PURE__ */ h(Np, {
							label: "Tipo de alvo",
							choices: Tf,
							value: l?.type ?? "",
							onChange: (e) => d("affects", e ? { type: e } : void 0)
						}),
						l && /* @__PURE__ */ g(m, { children: [l.type !== "self" && /* @__PURE__ */ h(Pp, {
							label: "Quantidade de alvos (opcional)",
							value: l.count,
							onChange: (e) => {
								let t = { ...l };
								e.trim() ? t.count = e : delete t.count, d("affects", t);
							}
						}), /* @__PURE__ */ h(Pp, {
							label: "Restrição de alvo",
							value: l.special,
							onChange: (e) => d("affects", {
								...l,
								special: e
							})
						})] }),
						/* @__PURE__ */ h(Np, {
							label: "Forma da área",
							choices: Ef,
							value: u?.type ?? "",
							onChange: (e) => d("template", e ? {
								type: e,
								units: u?.units ?? "ft",
								size: u?.size ?? "5",
								...Lf(e) ? { width: u?.width ?? "5" } : {},
								...Rf(e) ? { height: u?.height ?? "5" } : {}
							} : void 0)
						}),
						u && /* @__PURE__ */ g(m, { children: [
							/* @__PURE__ */ h(Np, {
								label: "Unidade da área",
								choices: Cf,
								value: u.units,
								empty: !1,
								onChange: (e) => d("template", {
									...u,
									units: e
								})
							}),
							/* @__PURE__ */ h(Pp, {
								label: "Dimensão principal (valor ou fórmula)",
								value: u.size,
								onChange: (e) => d("template", {
									...u,
									size: e
								})
							}),
							Lf(u.type) && /* @__PURE__ */ h(Pp, {
								label: "Largura / espessura",
								value: u.width,
								onChange: (e) => d("template", {
									...u,
									width: e
								})
							}),
							Rf(u.type) && /* @__PURE__ */ h(Pp, {
								label: "Altura",
								value: u.height,
								onChange: (e) => d("template", {
									...u,
									height: e
								})
							})
						] }),
						/* @__PURE__ */ g("label", {
							className: "flexcol",
							children: ["Solicitar seleção de alvos", /* @__PURE__ */ g("select", {
								value: c?.prompt === void 0 ? "" : String(c.prompt),
								onChange: (e) => d("prompt", e.target.value === "" ? void 0 : e.target.value === "true"),
								children: [
									/* @__PURE__ */ h("option", {
										value: "",
										children: "Padrão do Host"
									}),
									/* @__PURE__ */ h("option", {
										value: "true",
										children: "Sim"
									}),
									/* @__PURE__ */ h("option", {
										value: "false",
										children: "Não"
									})
								]
							})]
						})
					]
				})
			] }),
			/* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("legend", { children: "Visibilidade declarada" }),
					y ? /* @__PURE__ */ g(m, { children: [
						/* @__PURE__ */ h(Pp, {
							label: "Identificador de classe (opcional)",
							value: y.identifier,
							onChange: (e) => {
								let t = { ...y };
								e.trim() ? t.identifier = e : delete t.identifier, a("visibility", t);
							}
						}),
						T("Nível mínimo", y.minLevel, (e) => a("visibility", w(y, "minLevel", e))),
						T("Nível máximo", y.maxLevel, (e) => a("visibility", w(y, "maxLevel", e))),
						[
							["requireAttunement", "Exigir sintonização"],
							["requireIdentification", "Exigir identificação"],
							["requireMagic", "Exigir magia"]
						].map(([e, t]) => /* @__PURE__ */ g("label", { children: [
							/* @__PURE__ */ h("input", {
								type: "checkbox",
								checked: y[e] ?? !1,
								onChange: (t) => a("visibility", {
									...y,
									[e]: t.target.checked
								})
							}),
							" ",
							t
						] }, e)),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => a("visibility", void 0),
							children: "Limpar restrições declaradas"
						})
					] }) : /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => a("visibility", {}),
						children: "Configurar restrições"
					}),
					/* @__PURE__ */ h("p", {
						className: "color-text-lighter font-default-small",
						children: "A visibilidade efetiva e as permissões são calculadas pelo Host."
					})
				]
			}),
			e !== "forward" && /* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("legend", { children: "Efeitos aplicados declarados" }),
					b.map((e, t) => /* @__PURE__ */ g("div", {
						className: "flexcol",
						children: [
							/* @__PURE__ */ h(Np, {
								label: "Efeito " + (t + 1),
								value: e.effectId,
								choices: Object.fromEntries(Object.entries(S).filter(([t]) => t === e.effectId || !b.some((e) => e.effectId === t))),
								empty: !1,
								onChange: (n) => C(t, {
									...e,
									effectId: n
								})
							}),
							T("Nível mínimo do efeito", e.minLevel, (n) => C(t, w(e, "minLevel", n))),
							T("Nível máximo do efeito", e.maxLevel, (n) => C(t, w(e, "maxLevel", n))),
							/* @__PURE__ */ g("button", {
								type: "button",
								className: "button button-borderless",
								onClick: () => a("appliedEffects", b.length === 1 ? void 0 : b.filter((e, n) => n !== t)),
								children: ["Remover vínculo de efeito ", t + 1]
							})
						]
					}, t)),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						disabled: !x.some((e) => !b.some((t) => t.effectId === e.id)),
						onClick: () => {
							let e = x.find((e) => !b.some((t) => t.effectId === e.id));
							e && a("appliedEffects", [...b, { effectId: e.id }]);
						},
						children: "Adicionar efeito do item"
					}),
					/* @__PURE__ */ h("p", {
						className: "color-text-lighter font-default-small",
						children: "Somente efeitos deste item. O vínculo não aplica nem ativa efeitos."
					})
				]
			}),
			/* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("legend", { children: "Consumo declarado" }),
					f.map((e, t) => /* @__PURE__ */ g("div", {
						className: "flexcol",
						children: [
							/* @__PURE__ */ h(Np, {
								label: "Tipo de consumo " + (t + 1),
								value: e.type,
								choices: Df,
								empty: !1,
								onChange: (n) => D(t, {
									type: n,
									value: e.value
								})
							}),
							/* @__PURE__ */ h(Pp, {
								label: "Quantidade ou fórmula",
								value: e.value,
								onChange: (n) => D(t, {
									...e,
									value: n
								})
							}),
							/* @__PURE__ */ h(Pp, {
								label: "Referência do recurso (opcional; ID do Host)",
								value: e.target,
								onChange: (n) => {
									let r = { ...e };
									n.trim() ? r.target = n : delete r.target, D(t, r);
								}
							}),
							/* @__PURE__ */ h(Np, {
								label: "Modo de escalonamento do consumo",
								value: e.scaling?.mode ?? "",
								choices: e.type === "spellSlots" ? Af : { amount: Af.amount },
								onChange: (n) => {
									let r = { ...e };
									n ? r.scaling = {
										...e.scaling,
										mode: n
									} : delete r.scaling, D(t, r);
								}
							}),
							e.scaling && /* @__PURE__ */ h(Pp, {
								label: "Fórmula adicional de escalonamento (opcional)",
								value: e.scaling.formula,
								onChange: (n) => {
									let r = {
										mode: e.scaling?.mode ?? "amount",
										...e.scaling
									};
									n.trim() ? r.formula = n : delete r.formula, D(t, {
										...e,
										scaling: r
									});
								}
							}),
							/* @__PURE__ */ g("button", {
								type: "button",
								className: "button button-borderless",
								onClick: () => a("consumption", f.length === 1 ? void 0 : f.filter((e, n) => n !== t)),
								children: ["Remover consumo ", t + 1]
							})
						]
					}, t)),
					/* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => a("consumption", [...f, {
							type: "activityUses",
							value: "1"
						}]),
						children: "Adicionar consumo"
					})
				]
			}),
			/* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("legend", { children: "Escalonamento" }),
					/* @__PURE__ */ g("label", {
						className: "flexcol",
						children: ["Permitir escalonamento", /* @__PURE__ */ g("select", {
							value: _ === void 0 ? "" : String(_.allowed),
							onChange: (e) => a("consumptionScaling", e.target.value === "" ? void 0 : e.target.value === "true" ? {
								allowed: !0,
								..._?.max === void 0 ? {} : { max: _.max }
							} : { allowed: !1 }),
							children: [
								/* @__PURE__ */ h("option", {
									value: "",
									children: "Padrão do Host"
								}),
								/* @__PURE__ */ h("option", {
									value: "true",
									children: "Sim"
								}),
								/* @__PURE__ */ h("option", {
									value: "false",
									children: "Não"
								})
							]
						})]
					}),
					_?.allowed && /* @__PURE__ */ h(Pp, {
						label: "Máximo de escalonamento (opcional)",
						value: _.max,
						onChange: (e) => {
							let t = { ..._ };
							e.trim() ? t.max = e : delete t.max, a("consumptionScaling", t);
						}
					}),
					/* @__PURE__ */ h("p", {
						className: "color-text-lighter font-default-small",
						children: "O escalonamento herdado do item ou da magia depende do Host."
					})
				]
			}),
			/* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [
					/* @__PURE__ */ h("legend", { children: "Usos limitados e recuperação" }),
					p ? /* @__PURE__ */ g(m, { children: [
						/* @__PURE__ */ h(Pp, {
							label: "Máximo de usos (valor ou fórmula)",
							value: p.max,
							onChange: (e) => a("limitedUses", {
								...p,
								max: e
							})
						}),
						p.recovery.map((e, t) => /* @__PURE__ */ g("div", {
							className: "flexcol",
							children: [
								/* @__PURE__ */ h(Np, {
									label: "Período de recuperação " + (t + 1),
									value: e.period.startsWith("@scale") ? "@scale" : e.period,
									choices: {
										...Of,
										"@scale": "Valor escalonado"
									},
									empty: !1,
									onChange: (n) => E(t, n === "recharge" ? {
										period: n,
										type: "recoverAll",
										formula: "6"
									} : {
										period: n === "@scale" ? "@scale." : n,
										type: e.type,
										...e.type === "formula" ? { formula: e.formula ?? "1" } : {}
									})
								}),
								e.period.startsWith("@scale") && /* @__PURE__ */ h(Pp, {
									label: "Referência do período (@scale.classe.valor)",
									value: e.period,
									onChange: (n) => E(t, {
										...e,
										period: n.startsWith("@scale") ? n : "@scale." + n
									})
								}),
								e.period === "recharge" ? /* @__PURE__ */ h(Np, {
									label: "Resultado de recarga (d6)",
									value: e.formula ?? "",
									choices: jf,
									empty: !1,
									onChange: (n) => E(t, {
										period: e.period,
										type: "recoverAll",
										formula: n
									})
								}) : /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Np, {
									label: "Tipo de recuperação",
									value: e.type,
									choices: kf,
									empty: !1,
									onChange: (n) => E(t, {
										period: e.period,
										type: n,
										...n === "formula" ? { formula: e.formula ?? "1" } : {}
									})
								}), e.type === "formula" && /* @__PURE__ */ h(Pp, {
									label: "Fórmula de recuperação",
									value: e.formula,
									onChange: (n) => E(t, {
										...e,
										formula: n
									})
								})] }),
								/* @__PURE__ */ g("button", {
									type: "button",
									className: "button button-borderless",
									onClick: () => a("limitedUses", {
										...p,
										recovery: p.recovery.filter((e, n) => n !== t)
									}),
									children: ["Remover recuperação ", t + 1]
								})
							]
						}, t)),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => a("limitedUses", {
								...p,
								recovery: [...p.recovery, {
									period: "lr",
									type: "recoverAll"
								}]
							}),
							children: "Adicionar recuperação"
						}),
						/* @__PURE__ */ h("button", {
							type: "button",
							className: "button button-borderless",
							onClick: () => a("limitedUses", void 0),
							children: "Remover limite declarado"
						})
					] }) : /* @__PURE__ */ h("button", {
						type: "button",
						className: "button button-borderless",
						onClick: () => a("limitedUses", {
							max: "1",
							recovery: []
						}),
						children: "Configurar usos limitados"
					}),
					/* @__PURE__ */ h("p", {
						className: "color-text-lighter font-default-small",
						children: "O máximo declarado e a recuperação não alteram o contador de usos atual."
					})
				]
			}),
			t && /* @__PURE__ */ h("button", {
				type: "button",
				className: "button button-borderless",
				onClick: () => r({}),
				children: "Limpar configuração declarada"
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-forward-links.ts
function Ip(e, t) {
	return e.filter((n) => n.id && n.id !== t && n.type !== "forward" && n.type !== "order" && e.filter((e) => e.id === n.id).length === 1);
}
function Lp(e, t) {
	if (t.type === "forward" && t.forwardTargetId) return Ip(e, t.id).find((e) => e.id === t.forwardTargetId);
}
function Rp(e, t, n) {
	if (t.type !== "forward") return t;
	let r = { ...t };
	return n ? (r.forwardTargetId = n, Lp(e, r) ? r : void 0) : (delete r.forwardTargetId, r);
}
function zp(e, t) {
	return e.some((e) => e.id !== t && e.type === "forward" && e.forwardTargetId === t);
}
//#endregion
//#region src/projeto-rpg/sheets/item/definition-editing.ts
var Bp = [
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
function Vp(e) {
	return Bp.find((t) => t.value === e)?.label ?? e;
}
function Hp(e) {
	let t = Bp.some((t) => t.value === e.type);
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
function Up(e) {
	return {
		name: e?.name ?? "",
		type: e?.type ?? "",
		activation: e?.activation ?? "",
		damage: e?.damage ?? "",
		save: e?.save ?? "",
		description: e?.description ?? ""
	};
}
var Wp = [
	"background",
	"class",
	"feat",
	"species",
	"subclass"
], Gp = [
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
		subtypes: Wp,
		summaryLabel: "Opções e quantidade (descrição)"
	},
	{
		value: "ItemGrant",
		label: "Concessão de itens",
		subtypes: Wp,
		summaryLabel: "Itens concedidos (descrição)"
	},
	{
		value: "ModifyItem",
		label: "Modificar item",
		subtypes: Wp,
		summaryLabel: "Modificações (descrição)"
	},
	{
		value: "ScaleValue",
		label: "Valor escalonado",
		subtypes: Wp,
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
		subtypes: Wp,
		summaryLabel: "Traços e escolhas (descrição)"
	}
], Kp = {
	feature: "Característica",
	feat: "Talento",
	choice: "Escolha",
	ability_increase: "Aumento de atributo",
	effect: "Efeito"
};
function qp(e) {
	return Gp.filter((t) => t.subtypes.includes(e));
}
function Jp(e) {
	return Gp.find((t) => t.value === e)?.label ?? (Object.hasOwn(Kp, e) ? Kp[e] ?? e : e);
}
function Yp(e) {
	return Gp.find((t) => t.value === e)?.summaryLabel ?? "Resumo";
}
function Xp(e) {
	return {
		title: e?.title ?? "",
		type: e?.type ?? "",
		level: String(e?.level ?? 1),
		summary: e?.summary ?? ""
	};
}
function Zp(e, t, n) {
	let r = t.name.trim(), i = n?.type ?? t.type.trim();
	if (!e || !r || !i.trim() || i === "order" || n && (n.id !== e || t.type !== n.type) || !n && !Bp.some((e) => e.value === i)) return;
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
function Qp(e, t, n, r) {
	let i = t.title.trim(), a = n?.type ?? t.type.trim(), o = Number(t.level);
	if (!e || !i || !a || !/^\d+$/.test(t.level.trim()) || !Number.isInteger(o) || o < 0 || o > 20 || n && (n.id !== e || t.type !== n.type) || !n && !qp(r).some((e) => e.value === a)) return;
	let s = {
		...n,
		id: e,
		title: i,
		type: a,
		level: o
	};
	return t.summary.trim() ? s.summary = t.summary.trim() : delete s.summary, s;
}
function $p(e, t, n) {
	let r = e.find((e) => e.id === n.id);
	if (t === void 0) return r === void 0 ? [...e, n] : void 0;
	if (t.id === n.id && r !== void 0 && JSON.stringify(r) === JSON.stringify(t)) return e.map((e) => e.id === n.id ? n : e);
}
//#endregion
//#region src/projeto-rpg/sheets/item/DefinitionEditors.tsx
var em = "A entrada mudou no Host. Cancele e abra novamente.";
function tm({ entries: e, entry: t, effects: n = [], onSave: r, onCancel: i }) {
	let [a] = f(t), [o, s] = f(() => Up(t)), [c, l] = f(t?.forwardTargetId ?? ""), [u, d] = f(t?.configuration), [p, m] = f(!1), [_, v] = f(""), y = (e, t) => /* @__PURE__ */ g("label", {
		className: "flexcol",
		children: [t, /* @__PURE__ */ h("input", {
			value: o[e],
			onChange: (t) => s((n) => ({
				...n,
				[e]: t.target.value
			}))
		})]
	}), b = Hp(o), x = () => {
		let t = Zp(a?.id ?? crypto.randomUUID(), o, a);
		if (!t) {
			v("Informe um nome e um tipo de atividade configurável.");
			return;
		}
		let i = Rp(e, t, c);
		if (!i) {
			v("Selecione uma atividade válida deste item.");
			return;
		}
		if (p && !Wf(u, o.type, n)) {
			v("Revise a configuração declarada, incluindo níveis e vínculos de efeitos.");
			return;
		}
		if (p && (u && Object.keys(u).length ? i.configuration = u : delete i.configuration), pd(e, n, i)) {
			v("O vínculo criaria uma dependência circular.");
			return;
		}
		let s = $p(e, a, i);
		s ? r(s) : v(em);
	}, S = Ip(e, a?.id), C = c !== "" && !Lp(e, {
		id: a?.id ?? "",
		type: "forward",
		forwardTargetId: c
	});
	return /* @__PURE__ */ g("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ h("strong", { children: a ? "Editar atividade" : "Nova atividade" }),
			y("name", "Nome"),
			/* @__PURE__ */ g("label", {
				className: "flexcol",
				children: ["Tipo", a ? /* @__PURE__ */ h("span", {
					className: "font-label-medium",
					children: Vp(a.type)
				}) : /* @__PURE__ */ g("select", {
					value: o.type,
					onChange: (e) => {
						s((t) => ({
							...t,
							type: e.target.value
						})), d(void 0), m(!1), v("");
					},
					children: [/* @__PURE__ */ h("option", {
						value: "",
						children: "Selecionar tipo…"
					}), Bp.map((e) => /* @__PURE__ */ h("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				})]
			}),
			o.type === "forward" && /* @__PURE__ */ g("label", {
				className: "flexcol",
				children: ["Atividade vinculada", /* @__PURE__ */ g("select", {
					value: c,
					onChange: (e) => {
						l(e.target.value), v("");
					},
					children: [
						/* @__PURE__ */ h("option", {
							value: "",
							children: "Sem vínculo"
						}),
						C && /* @__PURE__ */ h("option", {
							value: c,
							disabled: !0,
							children: "Vínculo indisponível"
						}),
						S.map((e) => /* @__PURE__ */ h("option", {
							value: e.id,
							children: e.name
						}, e.id))
					]
				})]
			}),
			o.type === "forward" && /* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "O vínculo abre a atividade deste item. Consumo alternativo e execução do encaminhamento dependem do Host."
			}),
			y("activation", "Rótulo de ativação (texto)"),
			o.type && Bp.some((e) => e.value === o.type) && /* @__PURE__ */ h(Fp, {
				type: o.type,
				value: u,
				effects: n,
				onChange: (e) => {
					m(!0), d(e), v("");
				}
			}),
			(b.damage || !!a?.damage) && y("damage", b.damageLabel),
			(b.save || !!a?.save) && y("save", "Salvaguarda"),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "Dados descritivos. Fórmulas, alvos, consumo e execução dependem da configuração do Host."
			}),
			/* @__PURE__ */ g("label", {
				className: "flexcol",
				children: ["Descrição", /* @__PURE__ */ h("textarea", {
					value: o.description,
					onChange: (e) => s((t) => ({
						...t,
						description: e.target.value
					}))
				})]
			}),
			_ && /* @__PURE__ */ h("p", {
				role: "alert",
				children: _
			}),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary",
					disabled: !o.name.trim() || !o.type || a?.type === "order" || o.type === "forward" && C,
					onClick: x,
					children: "Salvar atividade"
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary",
					onClick: i,
					children: "Cancelar"
				})]
			})
		]
	});
}
function nm({ entries: e, entry: t, subtype: n, hitDie: r, initialLevel: i = 1, onSave: a, onCancel: o }) {
	let [s] = f(t), [c, l] = f(() => ({
		...Xp(t),
		...t ? {} : { level: String(i) }
	})), [u, d] = f(t?.configuration), [p, m] = f(!1), [_, v] = f("");
	return /* @__PURE__ */ g("div", {
		className: "inline-content-view flexcol",
		style: {
			gap: "0.5rem",
			padding: "0.5rem"
		},
		children: [
			/* @__PURE__ */ h("strong", { children: s ? "Editar progressão" : "Nova progressão" }),
			((e, t) => /* @__PURE__ */ g("label", {
				className: "flexcol",
				children: [t, /* @__PURE__ */ h("input", {
					value: c[e],
					onChange: (t) => l((n) => ({
						...n,
						[e]: t.target.value
					}))
				})]
			}))("title", "Título"),
			/* @__PURE__ */ g("label", {
				className: "flexcol",
				children: ["Tipo", s ? /* @__PURE__ */ h("span", {
					className: "font-label-medium",
					children: Jp(s.type)
				}) : /* @__PURE__ */ g("select", {
					value: c.type,
					onChange: (e) => {
						l((t) => ({
							...t,
							type: e.target.value
						})), d(void 0), m(!1), v("");
					},
					children: [/* @__PURE__ */ h("option", {
						value: "",
						children: "Selecionar tipo…"
					}), qp(n).map((e) => /* @__PURE__ */ h("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				})]
			}),
			/* @__PURE__ */ g("label", {
				className: "flexcol",
				children: ["Nível", /* @__PURE__ */ h("input", {
					type: "number",
					min: 0,
					max: 20,
					step: 1,
					value: c.level,
					onChange: (e) => l((t) => ({
						...t,
						level: e.target.value
					}))
				})]
			}),
			/* @__PURE__ */ g("label", {
				className: "flexcol",
				children: [Yp(c.type), /* @__PURE__ */ h("textarea", {
					value: c.summary,
					onChange: (e) => l((t) => ({
						...t,
						summary: e.target.value
					}))
				})]
			}),
			c.type === "HitPoints" ? /* @__PURE__ */ g("fieldset", {
				className: "flexcol",
				children: [/* @__PURE__ */ h("legend", { children: "Pontos de vida da classe" }), ap(r).map((e) => /* @__PURE__ */ h("span", { children: e }, e))]
			}) : /* @__PURE__ */ h(hp, {
				type: c.type,
				value: u,
				onChange: (e) => {
					d(e), m(!0), v("");
				}
			}),
			/* @__PURE__ */ h("p", {
				className: "color-text-lighter font-default-small",
				children: "Definição declarada. Escolhas, concessões, fórmulas e valores efetivos são resolvidos e validados no Host."
			}),
			_ && /* @__PURE__ */ h("p", {
				role: "alert",
				children: _
			}),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-primary",
					disabled: !c.title.trim() || !c.type,
					onClick: () => {
						let t = Qp(s?.id ?? crypto.randomUUID(), c, s, n);
						if (!t) {
							v("Informe o título, um tipo permitido para este item e um nível inteiro de 0 a 20.");
							return;
						}
						if (p) {
							if (!rp(u, t.type)) {
								v("Revise a configuração da progressão.");
								return;
							}
							u ? t.configuration = u : delete t.configuration;
						}
						let r = $p(e, s, t);
						r ? a(r) : v(em);
					},
					children: "Salvar progressão"
				}), /* @__PURE__ */ h("button", {
					type: "button",
					className: "button button-secondary",
					onClick: o,
					children: "Cancelar"
				})]
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/advancement-management.ts
function rm(e) {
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
function im(e, t, n, r, i) {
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
var am = [{
	key: "value",
	label: "Valor",
	widthRems: 4,
	priority: 250
}], om = (e) => ({ "--tidy-table-column-width": e + "rem" });
function sm(e) {
	let { entries: t, subtype: n, hitDie: r, unlocked: i, theme: a, onChange: o } = e, c = i && o !== void 0, l = c && qp(n).length > 0, { openMenu: u, closeMenu: p } = ua(), { useContextMenu: _ } = xe(), v = d(null), y = Jo(v), [b, x] = f(null), [S, C] = f(""), w = d(e);
	w.current = e;
	let T = d(!0);
	s(() => (T.current = !0, () => {
		T.current = !1, p();
	}), [p]), s(() => {
		c || x(null);
	}, [c]);
	let E = rm(t), D = c ? ko(3) : 0, O = Yo(am, y, typeof document > "u" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, D), k = (e, t = 1) => {
		let n = w.current;
		T.current && n.unlocked && n.onChange && (e || qp(n.subtype).length) && (e && !n.entries.some((t) => t.id === e.id && JSON.stringify(t) === JSON.stringify(e)) ? C("A progressão mudou. Abra novamente.") : (C(""), x(e ? { entry: e } : { level: t })));
	}, A = (e, t) => {
		if (!T.current || !w.current.unlocked || !w.current.onChange || t === "delete" && !window.confirm("Remover esta progressão?")) return;
		let n = w.current, r = im(n.entries, e, t, n.unlocked, t === "duplicate" ? crypto.randomUUID() : void 0);
		r ? (C(""), x((t) => t?.entry?.id === e.id ? null : t), n.onChange?.({ advancements: r })) : C("A progressão mudou. Abra novamente.");
	}, j = c && b && /* @__PURE__ */ h(nm, {
		entries: t,
		entry: b.entry,
		subtype: n,
		hitDie: r,
		initialLevel: b.level ?? 1,
		onSave: (e) => {
			T.current && w.current.unlocked && w.current.onChange?.({ advancements: e }), x(null);
		},
		onCancel: () => x(null)
	}, b.entry?.id ?? "new:" + b.level);
	return /* @__PURE__ */ g("div", {
		ref: v,
		className: "tidy-table-container",
		"data-tidy-sheet-part": "advancement-tables",
		children: [
			S && /* @__PURE__ */ h("p", {
				role: "alert",
				children: S
			}),
			l && !E.length && /* @__PURE__ */ g("button", {
				type: "button",
				className: "button button-primary",
				onClick: () => k(),
				children: [/* @__PURE__ */ h("i", {
					className: "fas fa-plus",
					"aria-hidden": "true"
				}), " Criar progressão"]
			}),
			!l && !E.length && /* @__PURE__ */ h("div", {
				className: "empty-state-container",
				children: "Nenhuma etapa de progressão listada."
			}),
			b && !b.entry && j,
			E.map((e) => /* @__PURE__ */ g("section", {
				className: "tidy-table",
				"data-tidy-section-key": e.key,
				children: [/* @__PURE__ */ g("header", {
					className: "tidy-table-header-row theme-dark",
					"data-tidy-sheet-part": "table-header-row",
					children: [
						/* @__PURE__ */ h("div", {
							className: "tidy-table-header-cell header-label-cell primary",
							children: /* @__PURE__ */ h("h3", { children: e.label })
						}),
						O.map((e) => /* @__PURE__ */ h("div", {
							className: "tidy-table-header-cell",
							"data-tidy-column-key": e.key,
							style: om(e.widthRems),
							children: e.label
						}, e.key)),
						c && /* @__PURE__ */ h("div", {
							className: "tidy-table-header-cell header-cell-actions",
							"data-tidy-column-key": "row-actions",
							style: om(D),
							children: l && /* @__PURE__ */ h("button", {
								type: "button",
								className: "tidy-table-button button button-borderless button-icon-only",
								title: "Criar progressão",
								"aria-label": "Criar progressão: " + e.label,
								onClick: () => k(void 0, e.level ?? 1),
								children: /* @__PURE__ */ h("i", {
									className: "fas fa-plus",
									"aria-hidden": "true"
								})
							})
						})
					]
				}), /* @__PURE__ */ h("div", {
					className: "item-table-body",
					children: e.rows.map((e) => {
						let t = c ? [
							{
								id: "edit",
								label: "Editar progressão",
								icon: "fas fa-pen-to-square",
								onSelect: () => k(e)
							},
							{
								id: "duplicate",
								label: "Duplicar progressão",
								icon: "fas fa-copy",
								onSelect: () => A(e, "duplicate")
							},
							{
								id: "delete",
								label: "Remover progressão",
								icon: "fas fa-trash",
								group: "danger",
								danger: !0,
								onSelect: () => A(e, "delete")
							}
						] : [], n = (e) => u(e, t, a);
						return /* @__PURE__ */ g("div", {
							className: "tidy-table-row-container activity",
							"data-id": e.id,
							children: [
								/* @__PURE__ */ g("div", {
									className: "tidy-table-row tidy-table-row-v2 advancement-item",
									"data-tidy-table-row": "",
									"data-tidy-sheet-part": "advancement-table-row",
									onContextMenu: n,
									children: [
										/* @__PURE__ */ h("div", { className: "highlight" }),
										/* @__PURE__ */ g("button", {
											type: "button",
											className: "tidy-table-row-use-button",
											disabled: !c,
											"aria-label": "Editar " + e.title,
											onClick: () => k(e),
											children: [/* @__PURE__ */ h(ya, {
												name: "feature",
												className: "item-image"
											}), /* @__PURE__ */ h("span", {
												className: "roll-prompt",
												children: /* @__PURE__ */ h("i", {
													className: "fas fa-pen-to-square",
													"aria-hidden": "true"
												})
											})]
										}),
										/* @__PURE__ */ h("div", {
											className: "tidy-table-cell primary item-label text-cell",
											children: /* @__PURE__ */ h("div", {
												className: "item-name",
												children: /* @__PURE__ */ g("div", {
													className: "cell-text",
													children: [/* @__PURE__ */ h("div", {
														className: "cell-name",
														children: e.title
													}), /* @__PURE__ */ g("div", {
														className: "advancement-cell-context",
														children: [Jp(e.type), e.summary && /* @__PURE__ */ g(m, { children: [" · ", e.summary] })]
													})]
												})
											})
										}),
										O.map((e) => /* @__PURE__ */ h("div", {
											className: "tidy-table-cell",
											"data-tidy-column-key": e.key,
											style: om(e.widthRems),
											children: /* @__PURE__ */ h("span", {
												className: "color-text-disabled",
												children: "—"
											})
										}, e.key)),
										c && /* @__PURE__ */ g("div", {
											className: "tidy-table-cell tidy-table-actions",
											"data-tidy-column-key": "row-actions",
											style: om(D),
											children: [
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Editar " + e.title,
													onClick: () => k(e),
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-pen-to-square",
														"aria-hidden": "true"
													})
												}),
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Remover " + e.title,
													onClick: () => A(e, "delete"),
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-trash",
														"aria-hidden": "true"
													})
												}),
												_ ? /* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Opções de " + e.title,
													onClick: n,
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-ellipsis-vertical",
														"aria-hidden": "true"
													})
												}) : /* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Duplicar " + e.title,
													onClick: () => A(e, "duplicate"),
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-copy",
														"aria-hidden": "true"
													})
												})
											]
										})
									]
								}),
								(e.configuration || e.type === "HitPoints") && /* @__PURE__ */ h("div", {
									className: "editor-rendered-content",
									"data-tidy-sheet-part": "advancement-configuration",
									children: (e.type === "HitPoints" ? ap(r) : op(e.configuration)).map((e, t) => /* @__PURE__ */ h("p", { children: e }, t))
								}),
								b?.entry?.id === e.id && j
							]
						}, e.id);
					})
				})]
			}, e.key))
		]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-management.ts
function cm(e, t, n, r, i, a = []) {
	if (!r || t.type === "order") return;
	let o = e.find((e) => e.id === t.id);
	if (o && JSON.stringify(o) === JSON.stringify(t)) {
		if (n === "delete") return zp(e, o.id) || cd(a, o.id) ? void 0 : e.filter((e) => e.id !== o.id);
		if (i && !e.some((e) => e.id === i)) return [...e, {
			...structuredClone(o),
			id: i,
			name: o.name + " (cópia)"
		}];
	}
}
//#endregion
//#region src/projeto-rpg/sheets/item/activity-uses.ts
function lm(e) {
	if (!e || !Number.isSafeInteger(e.available) || !Number.isSafeInteger(e.max) || e.available < 0 || e.max < 0 || e.available > e.max || e.scope !== "item" && e.scope !== "activity") return;
	let t = `${e.available}/${e.max}`;
	return {
		text: t,
		title: [
			e.scope === "item" ? "Cargas compartilhadas do item" : "Usos da atividade",
			t,
			e.recovery
		].filter(Boolean).join(" · ")
	};
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemActivitiesTab.tsx
var um = [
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
], dm = (e) => ({ "--tidy-table-column-width": e + "rem" });
function fm(e) {
	let t = ma("activities"), { itemId: n, entries: r, effects: i = [], unlocked: a, theme: o, onChange: c, onUseActivity: l, renderActivityControls: u } = e, p = a && c !== void 0, { openMenu: _, closeMenu: v } = ua(), { useContextMenu: y } = xe(), b = d(null), x = Jo(b), [S, C] = f(null), [w, T] = f(), [E, D] = f(""), O = d(e);
	O.current = e;
	let k = d(!0);
	s(() => (k.current = !0, () => {
		k.current = !1, v();
	}), [v]), s(() => {
		p || C(null);
	}, [p]);
	let A = p ? 3 : +!!y, j = A ? ko(A) : 0, M = Yo(um, x, typeof document > "u" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, j, 10), N = (e) => {
		let t = O.current.entries.find((t) => t.id === e.id);
		return t && JSON.stringify(t) === JSON.stringify(e) ? t : void 0;
	}, P = (e) => {
		k.current && O.current.unlocked && O.current.onChange && e?.type !== "order" && (e && !N(e) ? D("A atividade mudou. Abra novamente.") : (D(""), T(void 0), C(e ? { entry: e } : {})));
	}, F = (e, t) => {
		if (!k.current || !O.current.unlocked || !O.current.onChange || e.type === "order") return;
		if (t === "delete" && (zp(O.current.entries, e.id) || cd(O.current.effects ?? [], e.id))) {
			D("Remova os vínculos de encaminhamento ou encantamento antes de excluir a atividade.");
			return;
		}
		if (t === "delete" && !window.confirm("Remover esta atividade?")) return;
		let n = O.current, r = cm(n.entries, e, t, n.unlocked, t === "duplicate" ? crypto.randomUUID() : void 0, n.effects ?? []);
		r ? (D(""), S?.entry?.id === e.id && C(null), w === e.id && T(void 0), n.onChange?.({ activities: r })) : D("A atividade mudou. Abra novamente.");
	}, ee = p && S && /* @__PURE__ */ h(tm, {
		entries: r,
		entry: S.entry,
		effects: i,
		onSave: (e) => {
			k.current && O.current.unlocked && O.current.onChange?.({ activities: e }), C(null);
		},
		onCancel: () => C(null)
	}, S.entry?.id ?? "new"), te = /* @__PURE__ */ g("button", {
		type: "button",
		className: "button button-primary",
		onClick: () => P(),
		children: [/* @__PURE__ */ h("i", {
			className: "fas fa-plus",
			"aria-hidden": "true"
		}), " Criar atividade"]
	});
	return /* @__PURE__ */ h("div", {
		...t,
		children: /* @__PURE__ */ g("div", {
			ref: b,
			className: "tab-content",
			children: [E && /* @__PURE__ */ h("p", {
				role: "alert",
				children: E
			}), r.length ? /* @__PURE__ */ g("section", {
				className: "tidy-table",
				"data-tidy-sheet-part": "activity-table",
				children: [/* @__PURE__ */ g("header", {
					className: "tidy-table-header-row theme-dark",
					"data-tidy-sheet-part": "table-header-row",
					children: [
						/* @__PURE__ */ h("div", {
							className: "tidy-table-header-cell header-label-cell primary",
							children: /* @__PURE__ */ h("h3", { children: "Atividades" })
						}),
						M.map((e) => /* @__PURE__ */ h("div", {
							className: "tidy-table-header-cell",
							"data-tidy-column-key": e.key,
							style: dm(e.widthRems),
							children: e.label
						}, e.key)),
						j > 0 && /* @__PURE__ */ h("div", {
							className: "tidy-table-header-cell header-cell-actions",
							"data-tidy-column-key": "row-actions",
							style: dm(j),
							children: p && /* @__PURE__ */ h("button", {
								type: "button",
								className: "tidy-table-button button button-borderless button-icon-only",
								title: "Criar atividade",
								"aria-label": "Criar atividade",
								onClick: () => P(),
								children: /* @__PURE__ */ h("i", {
									className: "fas fa-plus",
									"aria-hidden": "true"
								})
							})
						})
					]
				}), /* @__PURE__ */ g("div", {
					className: "item-table-body",
					children: [S && !S.entry && ee, r.map((e) => {
						let t = Lp(r, e), a = e.type !== "forward" || t !== void 0, s = a ? u?.(e) : void 0, c = s != null && s !== !1, d = () => k.current && N(e) && (e.type !== "forward" || Lp(O.current.entries, e) !== void 0), f = c ? () => {
							d() && (C(null), T((t) => t === e.id ? void 0 : e.id));
						} : a && !u && l ? () => {
							d() && !O.current.renderActivityControls && O.current.onUseActivity?.(e.id);
						} : void 0, v = () => {
							if (!k.current || !N(e)) return;
							let n = Lp(O.current.entries, e);
							if (!n || !t || n.id !== t.id) {
								D("O vínculo mudou. Abra novamente.");
								return;
							}
							let r = Array.from(b.current?.querySelectorAll("[data-activity-id]") ?? []).find((e) => e.dataset.activityId === n.id);
							r && (r.scrollIntoView({ block: "nearest" }), r.focus());
						}, x = p && e.type !== "order", E = Da({
							canEdit: x,
							onUse: f,
							onEdit: () => P(e),
							onDuplicate: () => F(e, "duplicate"),
							onDelete: () => F(e, "delete")
						}), A = (e) => _(e, E, o), te = lm(e.uses), ne = Gf(e.configuration, i), re = {
							time: e.activation,
							formulas: e.damage,
							uses: te?.text
						}, ie = S?.entry?.id === e.id;
						return /* @__PURE__ */ g("div", {
							className: "tidy-table-row-container activity",
							"data-item-id": n,
							"data-activity-id": e.id,
							"data-configurable": x,
							tabIndex: -1,
							children: [
								/* @__PURE__ */ g("div", {
									className: "tidy-table-row tidy-table-row-v2",
									"data-tidy-table-row": "",
									"data-tidy-sheet-part": "activity-table-row",
									"data-context-menu": "activities",
									onContextMenu: A,
									children: [
										/* @__PURE__ */ h("div", { className: "highlight" }),
										/* @__PURE__ */ g("button", {
											type: "button",
											className: "tidy-table-row-use-button",
											"aria-label": "Usar " + e.name,
											disabled: !f,
											onClick: f,
											"aria-expanded": c ? w === e.id : void 0,
											children: [/* @__PURE__ */ h(ya, {
												name: e.type === "attack" ? "weapon" : e.type === "cast" ? "spell" : "feature",
												className: "item-image"
											}), /* @__PURE__ */ h("span", {
												className: "roll-prompt",
												children: /* @__PURE__ */ h("i", {
													className: "fas fa-dice-d20",
													"aria-hidden": "true"
												})
											})]
										}),
										/* @__PURE__ */ h("div", {
											className: "tidy-table-cell primary item-label text-cell",
											children: /* @__PURE__ */ h("span", {
												className: "item-name",
												children: /* @__PURE__ */ g("span", {
													className: "cell-text",
													children: [/* @__PURE__ */ h("span", {
														className: "cell-name",
														children: e.name
													}), /* @__PURE__ */ h("span", {
														className: "cell-context",
														children: Vp(e.type)
													})]
												})
											})
										}),
										M.map((e) => /* @__PURE__ */ h("div", {
											className: "tidy-table-cell" + (e.key === "uses" ? " inline-uses" : ""),
											"data-tidy-column-key": e.key,
											style: dm(e.widthRems),
											children: /* @__PURE__ */ h("span", {
												className: re[e.key] ? "truncate" : "color-text-disabled",
												title: e.key === "uses" ? te?.title : re[e.key],
												children: re[e.key] || "—"
											})
										}, e.key)),
										j > 0 && /* @__PURE__ */ g("div", {
											className: "tidy-table-cell tidy-table-actions",
											"data-tidy-column-key": "row-actions",
											style: dm(j),
											children: [x && /* @__PURE__ */ g(m, { children: [
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Editar " + e.name,
													title: "Editar atividade",
													onClick: () => P(e),
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-pen-to-square",
														"aria-hidden": "true"
													})
												}),
												/* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Remover " + e.name,
													title: "Remover atividade",
													onClick: () => F(e, "delete"),
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-trash",
														"aria-hidden": "true"
													})
												}),
												!y && /* @__PURE__ */ h("button", {
													type: "button",
													className: "tidy-table-button button button-borderless button-icon-only",
													"aria-label": "Duplicar " + e.name,
													title: "Duplicar atividade",
													onClick: () => F(e, "duplicate"),
													children: /* @__PURE__ */ h("i", {
														className: "fas fa-copy",
														"aria-hidden": "true"
													})
												})
											] }), y && /* @__PURE__ */ h("button", {
												type: "button",
												className: "tidy-table-button button button-borderless button-icon-only",
												"aria-label": "Opções de " + e.name,
												disabled: !E.length,
												onClick: A,
												children: /* @__PURE__ */ h("i", {
													className: "fas fa-ellipsis-vertical",
													"aria-hidden": "true"
												})
											})]
										})
									]
								}),
								(e.description || e.save || ne.length > 0 || te && !M.some((e) => e.key === "uses") || e.activation && !M.some((e) => e.key === "time") || e.damage && !M.some((e) => e.key === "formulas")) && /* @__PURE__ */ g("div", {
									className: "editor-rendered-content",
									"data-tidy-sheet-part": "activity-details",
									children: [
										te && !M.some((e) => e.key === "uses") && /* @__PURE__ */ g("span", {
											title: te.title,
											children: [
												"Usos: ",
												te.text,
												" · "
											]
										}),
										e.activation && !M.some((e) => e.key === "time") && /* @__PURE__ */ g("span", { children: [
											"Tempo: ",
											e.activation,
											" · "
										] }),
										e.damage && !M.some((e) => e.key === "formulas") && /* @__PURE__ */ g("span", { children: [
											"Fórmula: ",
											e.damage,
											" · "
										] }),
										e.save && /* @__PURE__ */ g("span", { children: ["Salvaguarda: ", e.save] }),
										e.description && /* @__PURE__ */ h("p", {
											className: "user-select-text",
											children: e.description
										}),
										ne.length > 0 && /* @__PURE__ */ g("div", {
											"data-tidy-sheet-part": "activity-configuration",
											children: [/* @__PURE__ */ h("span", {
												className: "color-text-lighter",
												children: "Configuração declarada (Host valida)"
											}), ne.map((e, t) => /* @__PURE__ */ h("p", { children: e }, t))]
										})
									]
								}),
								e.type === "forward" && /* @__PURE__ */ h("div", {
									className: "editor-rendered-content",
									"data-tidy-sheet-part": "activity-forward-link",
									children: t ? /* @__PURE__ */ g("button", {
										type: "button",
										className: "button button-borderless",
										onClick: v,
										children: ["Abrir atividade vinculada: ", t.name]
									}) : /* @__PURE__ */ h("span", {
										className: "color-text-disabled",
										children: "Atividade vinculada indisponível."
									})
								}),
								ie && ee,
								w === e.id && c && /* @__PURE__ */ g("div", {
									className: "tidy5e-embedded-panel",
									"data-tidy-sheet-part": "activity-use",
									children: [/* @__PURE__ */ h("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										"aria-label": "Fechar uso de " + e.name,
										onClick: () => T(void 0),
										children: /* @__PURE__ */ h("i", {
											className: "fas fa-times",
											"aria-hidden": "true"
										})
									}), s]
								})
							]
						}, e.id);
					})]
				})]
			}) : /* @__PURE__ */ g(m, { children: [p ? te : /* @__PURE__ */ h("div", {
				className: "empty-state-container",
				children: "Nenhuma atividade configurada neste item."
			}), ee] })]
		})
	});
}
//#endregion
//#region src/projeto-rpg/sheets/item/ItemSubtypeDetails.tsx
var pm = {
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
function mm({ subtype: e, details: t, editable: n, onChangeDetail: r }) {
	let i = pm[e], a = new Set(i.map((e) => e.key)), o = Object.entries(t).filter(([e, t]) => !a.has(e) && t !== void 0 && t !== ""), s = {
		background: "rgba(0, 0, 0, 0.22)",
		color: "var(--t5e-color-text-default)",
		border: "1px solid rgba(159, 146, 117, 0.35)",
		borderRadius: "4px",
		padding: "0.2rem 0.45rem",
		minWidth: "10rem"
	};
	return /* @__PURE__ */ g("div", {
		className: "item-table-body",
		children: [i.map((e) => {
			let i = t[e.key];
			return /* @__PURE__ */ g("div", {
				className: "tidy-table-row flexrow",
				style: {
					padding: "0.4rem 0.65rem",
					justifyContent: "space-between",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ h("label", {
					className: "font-label-medium color-text-gold",
					htmlFor: `item-detail-${e.key}`,
					children: e.label
				}), n && r ? e.kind === "boolean" ? /* @__PURE__ */ h("input", {
					id: `item-detail-${e.key}`,
					type: "checkbox",
					checked: !!i,
					onChange: (t) => {
						r(e.key, t.target.checked);
					}
				}) : e.kind === "select" && e.options ? /* @__PURE__ */ g("select", {
					id: `item-detail-${e.key}`,
					style: s,
					value: typeof i == "string" ? i : "",
					onChange: (t) => {
						r(e.key, t.target.value);
					},
					children: [/* @__PURE__ */ h("option", {
						value: "",
						children: "—"
					}), e.options.map((e) => /* @__PURE__ */ h("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				}) : e.kind === "number" ? /* @__PURE__ */ h("input", {
					id: `item-detail-${e.key}`,
					type: "number",
					style: s,
					value: typeof i == "number" || typeof i == "string" ? i : "",
					onChange: (t) => {
						let n = Number(t.target.value);
						r(e.key, Number.isFinite(n) ? n : 0);
					}
				}) : /* @__PURE__ */ h("input", {
					id: `item-detail-${e.key}`,
					type: "text",
					style: s,
					placeholder: e.placeholder,
					value: i === void 0 ? "" : String(i),
					onChange: (t) => {
						r(e.key, t.target.value);
					}
				}) : /* @__PURE__ */ h("span", {
					className: "font-data-medium color-text-default",
					children: e.kind === "boolean" ? i ? "Sim" : "Não" : e.kind === "select" && e.options ? e.options.find((e) => e.value === i)?.label ?? (i ? String(i) : "—") : i !== void 0 && i !== "" ? String(i) : "—"
				})]
			}, e.key);
		}), o.map(([e, t]) => /* @__PURE__ */ g("div", {
			className: "tidy-table-row flexrow",
			style: {
				padding: "0.4rem 0.65rem",
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ h("span", {
				className: "font-label-medium color-text-lighter",
				children: e
			}), /* @__PURE__ */ h("span", {
				className: "font-data-medium color-text-default",
				children: typeof t == "boolean" ? t ? "Sim" : "Não" : String(t)
			})]
		}, e))]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyItemSheet.tsx
var hm = {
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
function gm(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.item.id,
		e.item.subtype,
		e.canEdit ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(_m, { ...e }) }, n);
}
function _m({ item: e, canEdit: t = !1, onChange: n, instancePanel: r, advancementPanel: i, initialTab: a = "description", onUseActivity: o, renderActivityControls: s, floating: c = !1, onClose: l, api: u = bi }) {
	let [d, p] = f(a === "advancement" && (hm[e.subtype].hasAdvancement || e.advancements?.length || i != null) ? "advancement" : "description"), [m, _] = f(u.config.defaultTheme), [v, y] = f(!1), b = t && n !== void 0 && v;
	vi({
		id: e.id,
		documentName: "Item",
		type: e.subtype
	});
	let x = hm[e.subtype], S = !!(x.hasAdvancement || e.advancements && e.advancements.length > 0 || i != null), w = {
		sheetKind: "item",
		item: e,
		canEdit: t,
		unlocked: b
	}, T = u.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, w)), E = u.getRegisteredItemTabs().filter((e) => C(e.id, e.enabled, w)), O = [
		{
			id: "description",
			title: "Descrição",
			iconClass: "fas fa-book-open"
		},
		{
			id: "details",
			title: "Detalhes",
			iconClass: "fas fa-sliders"
		},
		{
			id: "activities",
			title: "Atividades",
			iconClass: "fas fa-dice-d20",
			itemCount: () => e.activities?.length ?? 0
		},
		...S ? [{
			id: "advancement",
			title: "Progressão",
			iconClass: "fas fa-arrow-up-right-dots",
			itemCount: () => e.advancements?.length ?? 0
		}] : [],
		{
			id: "effects",
			title: "Efeitos",
			iconClass: "fas fa-bolt",
			itemCount: () => e.effects?.length ?? 0
		}
	], k = [...O, ...E.filter((e) => e.id !== "advancement" && !O.some((t) => t.id === e.id))], A = k.some((e) => e.id === d) ? d : "description", j = k.filter((e) => !O.some((t) => t.id === e.id));
	return /* @__PURE__ */ g(So, {
		floating: c,
		itemLayout: !0,
		sheetClass: `item ${e.subtype}`,
		sheetId: e.id,
		title: e.name,
		subtitle: x.label,
		iconClass: x.icon,
		theme: m,
		onToggleTheme: () => {
			_((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		canEdit: t && n !== void 0,
		unlocked: b,
		onToggleUnlocked: () => {
			y((e) => !e);
		},
		headerControls: T,
		controlContext: w,
		onClose: l,
		children: [/* @__PURE__ */ g("aside", {
			className: "sidebar theme-dark",
			children: [
				/* @__PURE__ */ h(Tc, {
					image: e.image,
					name: e.name,
					icon: x.icon,
					rarity: e.rarity
				}),
				/* @__PURE__ */ g("ul", {
					className: "pills stacked",
					children: [e.equipped !== void 0 && /* @__PURE__ */ g("li", {
						className: "pill centered",
						children: [
							/* @__PURE__ */ h("i", { className: e.equipped ? "fas fa-hand-fist" : "far fa-hand" }),
							" ",
							e.equipped ? "Equipado" : "Desequipado"
						]
					}), e.attunement && e.attunement !== "none" && /* @__PURE__ */ g("li", {
						className: "pill centered",
						children: [
							/* @__PURE__ */ h("i", { className: "fas fa-sun" }),
							" ",
							e.attunement === "attuned" ? "Sintonizado" : "Requer Sintonia"
						]
					})]
				}),
				e.properties && e.properties.length > 0 && /* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h4", { children: "Propriedades" }), /* @__PURE__ */ h("ul", {
					className: "pills stacked",
					children: e.properties.map((e) => /* @__PURE__ */ h("li", {
						className: "pill centered",
						children: Fi(e)
					}, e))
				})] })
			]
		}), /* @__PURE__ */ g("main", {
			className: "item-content",
			children: [
				/* @__PURE__ */ h("div", {
					className: "item-name-wrapper flexrow",
					children: b && n ? /* @__PURE__ */ h("input", {
						type: "text",
						className: "document-name",
						"aria-label": "Nome do item",
						value: e.name,
						onChange: (e) => n({ name: e.target.value })
					}) : /* @__PURE__ */ h("h1", {
						className: "document-name",
						title: e.name,
						children: e.name
					})
				}),
				/* @__PURE__ */ h("div", {
					className: "subtitle",
					children: e.subtitle || x.label
				}),
				/* @__PURE__ */ g("div", {
					className: "item-header-summary",
					children: [
						e.price && /* @__PURE__ */ g("div", {
							className: "item-price",
							title: "Valor",
							children: [
								/* @__PURE__ */ h("i", { className: "fas fa-coins color-text-gold" }),
								/* @__PURE__ */ h("span", {
									className: "font-data-medium",
									children: e.price.value
								}),
								/* @__PURE__ */ h("span", {
									className: "item-price-denomination font-label-medium color-text-lighter",
									children: e.price.denomination
								})
							]
						}),
						e.weight !== void 0 && /* @__PURE__ */ g("div", {
							className: "item-weight",
							title: "Peso",
							children: [
								/* @__PURE__ */ h("i", { className: "fas fa-weight-hanging color-text-gold" }),
								/* @__PURE__ */ h("span", {
									className: "font-data-medium",
									children: e.weight
								}),
								/* @__PURE__ */ h("span", {
									className: "font-label-medium color-text-lighter",
									children: "lb"
								})
							]
						}),
						e.quantity !== void 0 && /* @__PURE__ */ g("div", {
							className: "item-quantity",
							title: "Quantidade",
							children: [/* @__PURE__ */ h("i", { className: "fas fa-boxes-stacked color-text-gold" }), /* @__PURE__ */ h("span", {
								className: "font-data-medium",
								children: e.quantity
							})]
						})
					]
				}),
				/* @__PURE__ */ h(ra, {
					tabs: k,
					selectedTabId: d,
					onTabSelected: p,
					cssClass: "item-tabs",
					label: "Seções do item",
					tabContext: w
				}),
				/* @__PURE__ */ h("hr", { className: "golden-fade" }),
				/* @__PURE__ */ g("div", {
					className: "tidy-tab-contents",
					children: [
						/* @__PURE__ */ h(X, {
							active: A === "description",
							children: /* @__PURE__ */ h("div", {
								...Y("description", A === "description", "tidy-tab description"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content item-descriptions",
									children: [
										r != null && /* @__PURE__ */ h("div", {
											className: "tidy5e-embedded-panel",
											children: r
										}),
										/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h4", {
											className: "font-title-small color-text-gold",
											style: { marginBottom: "0.3rem" },
											children: "Descrição"
										}), b && n ? /* @__PURE__ */ h("textarea", {
											rows: 8,
											className: "item-description-editor",
											value: e.description ?? "",
											onChange: (e) => {
												n({ description: e.target.value });
											}
										}) : /* @__PURE__ */ h("div", {
											className: "font-default-longform color-text-default",
											style: { whiteSpace: "pre-wrap" },
											children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição cadastrada."
										})] }),
										(b || e.unidentifiedDescription && e.unidentifiedDescription.trim() !== "") && /* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h4", {
											className: "font-title-small color-text-gold",
											style: { marginBottom: "0.3rem" },
											children: "Descrição Não-Identificada"
										}), b && n ? /* @__PURE__ */ h("textarea", {
											rows: 3,
											className: "item-description-editor",
											value: e.unidentifiedDescription ?? "",
											onChange: (e) => {
												n({ unidentifiedDescription: e.target.value });
											}
										}) : /* @__PURE__ */ h("div", {
											className: "font-default-longform color-text-lighter",
											style: { whiteSpace: "pre-wrap" },
											children: e.unidentifiedDescription
										})] }),
										(b || e.chatDescription && e.chatDescription.trim() !== "") && /* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h4", {
											className: "font-title-small color-text-gold",
											style: { marginBottom: "0.3rem" },
											children: "Descrição de Chat"
										}), b && n ? /* @__PURE__ */ h("textarea", {
											rows: 2,
											className: "item-description-editor",
											value: e.chatDescription ?? "",
											onChange: (e) => {
												n({ chatDescription: e.target.value });
											}
										}) : /* @__PURE__ */ h("div", {
											className: "font-default-longform color-text-lighter",
											style: { whiteSpace: "pre-wrap" },
											children: e.chatDescription
										})] })
									]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: A === "details",
							children: /* @__PURE__ */ h("div", {
								...Y("details", A === "details", "tidy-tab details"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ h("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ h("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ g("h3", { children: ["Detalhes — ", x.label] })
											})
										}), /* @__PURE__ */ h(mm, {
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
							})
						}),
						/* @__PURE__ */ h(X, {
							active: A === "activities",
							children: /* @__PURE__ */ h(fm, {
								itemId: e.id,
								entries: e.activities ?? [],
								effects: e.effects ?? [],
								unlocked: b,
								theme: m,
								onChange: n,
								onUseActivity: o,
								renderActivityControls: s
							})
						}),
						/* @__PURE__ */ h(X, {
							active: A === "advancement",
							available: S,
							children: /* @__PURE__ */ h("div", {
								...Y("advancement", A === "advancement", "tidy-tab advancement"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [i != null && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: i
									}), /* @__PURE__ */ h(sm, {
										subtype: e.subtype,
										hitDie: e.details?.hitDie,
										entries: e.advancements ?? [],
										unlocked: b,
										theme: m,
										onChange: n
									})]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: A === "effects",
							children: /* @__PURE__ */ h("div", {
								...Y("effects", A === "effects", "tidy-tab effects"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h(Nd, {
										item: e,
										unlocked: b,
										theme: m,
										onChange: n
									})
								})
							})
						}),
						j.map((e) => /* @__PURE__ */ h(X, {
							active: A === e.id,
							children: /* @__PURE__ */ h("div", {
								...Y(e.id, A === e.id),
								"aria-label": e.title,
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h(D, {
										id: e.id,
										render: e.render,
										context: w
									})
								})
							})
						}, e.id))
					]
				})
			]
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/SecondaryActorPortrait.tsx
function vm({ image: e, name: t, icon: n }) {
	return /* @__PURE__ */ h("div", {
		className: "actor-image round secondary-actor-image",
		children: e ? /* @__PURE__ */ h("img", {
			src: e,
			alt: t
		}) : /* @__PURE__ */ h("div", {
			className: "portrait-placeholder",
			role: "img",
			"aria-label": t,
			children: /* @__PURE__ */ h("i", {
				className: n,
				"aria-hidden": "true"
			})
		})
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyGroupSheet.tsx
function ym(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.group.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(bm, { ...e }) }, n);
}
function bm({ group: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onGroupRest: i, restDisabled: a = !1, supportsBastions: o = !0, memberPanel: s, inventoryPanel: c, floating: l = !1, onClose: u, api: p = bi }) {
	let [_, v] = f(p.config.defaultTheme), [y, b] = f(null), [x, S] = f(!1), w = d(!1), { openMenu: T } = ua();
	vi({
		id: e.id,
		documentName: "Actor",
		type: "group"
	});
	let E = e.members.filter((e) => e.isCharacter !== !1).map((e) => e.id), O = {
		sheetKind: "group",
		group: e,
		isGm: t
	}, k = p.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, O)), A = p.getRegisteredGroupTabs().filter((e) => C(e.id, e.enabled, O)), j = Ku([
		{
			id: "members",
			title: `Membros (${e.members.length})`,
			iconClass: "fas fa-users"
		},
		{
			id: "inventory",
			title: "Inventário",
			iconClass: "fas fa-box-open"
		},
		{
			id: "bastions",
			title: "Bastiões",
			iconClass: "fas fa-chess-rook",
			available: o
		},
		{
			id: "description",
			title: "Descrição",
			iconClass: "fas fa-book-open"
		}
	], A, "members"), M = async (e) => {
		if (!(!t || E.length === 0 || a || w.current) && window.confirm(e === "short" ? "Iniciar descanso curto do grupo?" : "Iniciar descanso longo do grupo?")) {
			w.current = !0, S(!0), b(null);
			try {
				b(await (i ? i(e) : p.adapter.startGroupRest(E, e)));
			} catch (e) {
				b(e instanceof Error ? e.message : String(e));
			} finally {
				w.current = !1, S(!1);
			}
		}
	};
	return /* @__PURE__ */ g(So, {
		floating: l,
		sheetClass: "actor group",
		sheetId: e.id,
		title: e.name,
		subtitle: `${e.members.length} membro${e.members.length === 1 ? "" : "s"}`,
		iconClass: "fas fa-users",
		theme: _,
		onToggleTheme: () => {
			v((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: k,
		controlContext: O,
		errorBanner: y,
		onDismissError: () => {
			b(null);
		},
		onClose: u,
		children: [/* @__PURE__ */ g("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ g("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ g("div", {
					className: "actor-details-container flexcol flex1",
					children: [/* @__PURE__ */ g("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ h("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ h("span", { children: e.name })
						}), t && E.length > 0 && /* @__PURE__ */ g("div", {
							className: "sheet-header-actions flexrow",
							children: [/* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso curto para todo o grupo",
								"aria-label": "Descanso curto do grupo",
								disabled: a || x,
								onClick: () => {
									M("short");
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-utensils" })
							}), /* @__PURE__ */ h("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso longo para todo o grupo",
								"aria-label": "Descanso longo do grupo",
								disabled: a || x,
								onClick: () => {
									M("long");
								},
								children: /* @__PURE__ */ h("i", { className: "fas fa-campground" })
							})]
						})]
					}), /* @__PURE__ */ g("div", {
						className: "actor-subtitle flexrow",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ h("span", {
							className: "font-label-medium color-text-gold",
							children: "Grupo / Equipe"
						}), e.travelPace && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ g("span", {
							className: "font-default-small color-text-lighter",
							children: ["Ritmo: ", e.travelPace]
						})] })]
					})]
				}), /* @__PURE__ */ h("div", {
					className: "actor-vitals-container secondary-actor-portrait",
					children: /* @__PURE__ */ h(vm, {
						image: e.image,
						name: e.name,
						icon: "fas fa-users"
					})
				})]
			}), /* @__PURE__ */ h("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h(ra, {
					tabs: j.tabs,
					selectedTabId: j.selectedTabId,
					extraTabs: j.extraTabs,
					onTabSelected: j.selectTab,
					onExtraTab: j.onExtraTab,
					cssClass: "actor-tabs",
					label: "Seções do grupo",
					tabContext: O
				})
			})]
		}), /* @__PURE__ */ h("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ h("div", {
				className: "main-content",
				children: /* @__PURE__ */ g("div", {
					className: j.contentsClass,
					style: j.contentsStyle,
					children: [
						/* @__PURE__ */ h(X, {
							active: j.isTabActive("members"),
							available: j.isTabAvailable("members"),
							children: /* @__PURE__ */ h("div", {
								...Y("members", j.isTabActive("members"), "tidy-tab members"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [/* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ g("header", {
											className: "tidy-table-header-row theme-dark",
											children: [
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: /* @__PURE__ */ h("h3", { children: "Membros do Grupo" })
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell group-hp-column",
													"data-tidy-column-key": "hp",
													children: /* @__PURE__ */ h(wc, {
														theme: _,
														content: /* @__PURE__ */ h(gc, { members: e.members.filter((e) => e.hpKnown !== !1).map((e) => ({
															id: e.id,
															name: e.name,
															value: e.hp.value,
															max: e.hp.max,
															temp: e.hp.temp
														})) }),
														children: /* @__PURE__ */ h("span", { children: "PV" })
													})
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell group-ac-column",
													"data-tidy-column-key": "ac",
													children: "CA"
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell group-passive-column",
													"data-tidy-column-key": "passives",
													children: "Passivas"
												})
											]
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: e.members.length === 0 ? /* @__PURE__ */ h("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ h("span", {
													className: "color-text-lighter",
													children: "Nenhum membro no grupo."
												})
											}) : e.members.map((e) => {
												let i = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0;
												return /* @__PURE__ */ g("div", {
													className: "tidy-table-row secondary-member-row",
													onContextMenu: (i) => {
														T(i, Na({
															canEdit: t,
															onOpenSheet: n ? () => n(e.id) : void 0,
															onRemoveMember: r ? () => r(e.id) : void 0
														}), _);
													},
													children: [
														/* @__PURE__ */ g("div", {
															className: "tidy-table-cell primary item-label secondary-member-name-cell",
															children: [/* @__PURE__ */ h(vm, {
																image: e.image,
																name: e.name,
																icon: "fas fa-user"
															}), /* @__PURE__ */ g("div", {
																className: "item-name flexcol flex1",
																children: [n ? /* @__PURE__ */ h("button", {
																	type: "button",
																	className: "unbutton cell-name font-label-medium color-text-default",
																	style: { textAlign: "left" },
																	onClick: () => {
																		n(e.id);
																	},
																	children: e.name
																}) : /* @__PURE__ */ h("span", {
																	className: "cell-name font-label-medium color-text-default",
																	children: e.name
																}), e.subtitle && /* @__PURE__ */ h("span", {
																	className: "cell-context",
																	children: e.subtitle
																})]
															})]
														}),
														/* @__PURE__ */ h("div", {
															className: "tidy-table-cell group-hp-column",
															"data-tidy-column-key": "hp",
															children: e.hpKnown === !1 ? /* @__PURE__ */ h("span", { children: "—" }) : /* @__PURE__ */ g("div", {
																className: "hit-points-container",
																role: "meter",
																"aria-label": "Pontos de vida",
																"aria-valuemin": 0,
																"aria-valuemax": e.hp.max,
																"aria-valuenow": e.hp.value,
																children: [/* @__PURE__ */ h("div", {
																	className: `meter meter-small progress hit-points${i === 0 ? " empty" : ""}`,
																	style: {
																		"--bar-percentage": `${i}%`,
																		...e.hp.temp && e.hp.max > 0 ? {
																			"--bar-adjusted": `${Math.min(100 - i, e.hp.temp / e.hp.max * 100)}%`,
																			"--bar-adjusted-background": "var(--t5e-color-hp-temp)",
																			"--bar-adjusted-content": "''"
																		} : {}
																	}
																}), /* @__PURE__ */ g("div", {
																	className: "flexrow hit-points font-data-small",
																	children: [
																		/* @__PURE__ */ h("span", {
																			className: "value",
																			children: e.hp.value
																		}),
																		/* @__PURE__ */ h("span", {
																			className: "separator",
																			children: "/"
																		}),
																		/* @__PURE__ */ h("span", {
																			className: "max",
																			children: e.hp.max
																		}),
																		e.hp.temp ? /* @__PURE__ */ g("span", {
																			className: "color-text-gold",
																			children: ["+", e.hp.temp]
																		}) : null
																	]
																})]
															})
														}),
														/* @__PURE__ */ h("span", {
															className: "tidy-table-cell group-ac-column font-data-medium",
															"data-tidy-column-key": "ac",
															children: e.ac ?? "—"
														}),
														/* @__PURE__ */ g("span", {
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
									}), s && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: s
									})]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: j.isTabActive("inventory"),
							available: j.isTabAvailable("inventory"),
							children: /* @__PURE__ */ g("div", {
								...Y("inventory", j.isTabActive("inventory"), "tidy-tab inventory"),
								children: [/* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [/* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ h("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ g("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ h("h3", { children: "Inventário Compartilhado" }), /* @__PURE__ */ h("span", {
													className: "table-header-count",
													children: e.inventory.length
												})]
											})
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: e.inventory.length === 0 ? /* @__PURE__ */ h("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ h("span", {
													className: "color-text-lighter",
													children: "Nenhum item no estoque do grupo."
												})
											}) : e.inventory.map((e) => /* @__PURE__ */ g("div", {
												className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
												children: [/* @__PURE__ */ h("span", {
													className: "tidy-table-cell primary item-label font-label-medium",
													children: /* @__PURE__ */ h("span", {
														className: "cell-name",
														children: e.name
													})
												}), /* @__PURE__ */ g("span", {
													className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
													children: ["×", e.quantity]
												})]
											}, e.id))
										})]
									}), c && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: c
									})]
								}), /* @__PURE__ */ g("div", {
									className: "sheet-footer flexrow inventory-footer footer-pinned",
									style: {
										padding: "0.4rem 1rem",
										gap: "0.75rem"
									},
									children: [
										/* @__PURE__ */ h("span", {
											className: "font-label-medium color-text-gold",
											children: "Tesouro:"
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.pp, " PL"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.gp, " PO"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.ep, " PE"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.sp, " PP"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.cp, " PC"]
										})
									]
								})]
							})
						}),
						/* @__PURE__ */ h(X, {
							active: j.isTabActive("bastions"),
							available: j.isTabAvailable("bastions"),
							children: /* @__PURE__ */ h("div", {
								...Y("bastions", j.isTabActive("bastions"), "tidy-tab bastions"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: !e.bastions || e.bastions.length === 0 ? /* @__PURE__ */ h("p", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhum bastião registrado para este grupo."
									}) : /* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ h("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ h("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ h("h3", { children: "Bastiões" })
											})
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: e.bastions.map((e) => /* @__PURE__ */ g("div", {
												className: "tidy-table-row flexcol",
												style: { padding: "0.45rem 0.65rem" },
												children: [/* @__PURE__ */ g("div", {
													className: "flexrow",
													style: { justifyContent: "space-between" },
													children: [n && e.ownerId ? /* @__PURE__ */ h("button", {
														type: "button",
														className: "unbutton font-label-medium",
														onClick: () => n(e.ownerId),
														children: e.name
													}) : /* @__PURE__ */ h("strong", {
														className: "font-label-medium",
														children: e.name
													}), e.ownerName && /* @__PURE__ */ h("span", {
														className: "font-default-small color-text-lighter",
														children: e.ownerName
													})]
												}), e.summary && /* @__PURE__ */ h("span", {
													className: "font-default-small color-text-lighter",
													children: e.summary
												})]
											}, e.id))
										})]
									})
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: j.isTabActive("description"),
							available: j.isTabAvailable("description"),
							children: /* @__PURE__ */ h("div", {
								...Y("description", j.isTabActive("description"), "tidy-tab description"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("p", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do grupo."
									})
								})
							})
						}),
						j.customTabs.map((e) => /* @__PURE__ */ h(X, {
							active: j.isTabActive(e.id),
							children: /* @__PURE__ */ h("div", {
								...Y(e.id, j.isTabActive(e.id)),
								"aria-label": e.title,
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h(D, {
										id: e.id,
										render: e.render,
										context: O
									})
								})
							})
						}, e.id))
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyEncounterSheet.tsx
function xm(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function Sm(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.encounter.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(Cm, { ...e }) }, n);
}
function Cm({ encounter: e, isGm: t = !1, onStartCombat: n, combatPanel: r, managementPanel: i, lootPanel: a, onOpenMember: o, onRollMemberInitiative: s, onRemoveMember: c, floating: l = !1, onClose: u, api: d = bi }) {
	let [p, m] = f(d.config.defaultTheme), { openMenu: _ } = ua();
	vi({
		id: e.id,
		documentName: "Actor",
		type: "encounter"
	});
	let v = e.members.reduce((e, t) => e + t.quantity, 0), y = `${e.members.reduce((e, t) => e + (t.xpKnown === !1 ? 0 : t.xp * t.quantity), 0).toLocaleString("pt-BR")}${e.members.some((e) => e.xpKnown === !1) ? "+" : ""} XP`, b = e.round === void 0 ? [...e.members].sort((e, t) => (t.initiative ?? -99) - (e.initiative ?? -99)) : e.members, x = {
		sheetKind: "encounter",
		encounter: e,
		isGm: t
	}, S = d.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, x)), w = d.getRegisteredEncounterTabs().filter((e) => C(e.id, e.enabled, x)), T = Ku([
		{
			id: "members",
			title: `Criaturas (${v})`,
			iconClass: "fas fa-skull"
		},
		{
			id: "combat",
			title: "Combate",
			iconClass: "fas fa-dice-d20"
		},
		{
			id: "inventory",
			title: "Tesouro",
			iconClass: "fas fa-coins",
			available: e.supportsTreasure !== !1
		},
		{
			id: "description",
			title: "Descrição",
			iconClass: "fas fa-book-open"
		}
	], w, "members");
	return /* @__PURE__ */ g(So, {
		floating: l,
		sheetClass: "actor encounter",
		sheetId: e.id,
		title: e.name,
		subtitle: `${v} criatura${v === 1 ? "" : "s"} · ${y}`,
		iconClass: "fas fa-swords",
		theme: p,
		onToggleTheme: () => {
			m((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: S,
		controlContext: x,
		onClose: u,
		children: [/* @__PURE__ */ g("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ g("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [
					/* @__PURE__ */ g("div", {
						className: "actor-details-container flexcol flex1",
						children: [/* @__PURE__ */ g("div", {
							className: "actor-details-name-row",
							children: [/* @__PURE__ */ h("h1", {
								className: "actor-name flex1",
								children: /* @__PURE__ */ h("span", { children: e.name })
							}), t && n && !e.inCombat && !r && /* @__PURE__ */ g("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: n,
								children: [
									/* @__PURE__ */ h("i", { className: "fas fa-dice-d20" }),
									" ",
									e.inCombat ? "Em Combate" : "Iniciar Combate"
								]
							})]
						}), /* @__PURE__ */ h("div", {
							className: "actor-subtitle flexrow",
							style: { gap: "0.5rem" },
							children: /* @__PURE__ */ g("span", {
								className: "font-label-medium color-text-lighter",
								children: [
									v,
									" criaturas · ",
									y,
									e.round !== void 0 && ` · Rodada ${e.round}`
								]
							})
						})]
					}),
					e.difficulty && /* @__PURE__ */ h("div", {
						className: "difficulty-block theme-dark",
						children: /* @__PURE__ */ h("span", {
							className: "label difficulty font-label-medium color-text-default",
							children: e.difficulty
						})
					}),
					/* @__PURE__ */ h("div", {
						className: "actor-vitals-container secondary-actor-portrait",
						children: /* @__PURE__ */ h(vm, {
							image: e.image,
							name: e.name,
							icon: "fas fa-skull"
						})
					})
				]
			}), /* @__PURE__ */ h("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h(ra, {
					tabs: T.tabs,
					selectedTabId: T.selectedTabId,
					extraTabs: T.extraTabs,
					onTabSelected: T.selectTab,
					onExtraTab: T.onExtraTab,
					cssClass: "actor-tabs",
					label: "Seções do encontro",
					tabContext: x
				})
			})]
		}), /* @__PURE__ */ h("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ h("div", {
				className: "main-content",
				children: /* @__PURE__ */ g("div", {
					className: T.contentsClass,
					style: T.contentsStyle,
					children: [
						/* @__PURE__ */ h(X, {
							active: T.isTabActive("members"),
							available: T.isTabAvailable("members"),
							children: /* @__PURE__ */ h("div", {
								...Y("members", T.isTabActive("members"), "tidy-tab members"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [t && i != null && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: i
									}), /* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ g("header", {
											className: "tidy-table-header-row theme-dark",
											children: [
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: /* @__PURE__ */ h("h3", { children: "Criaturas" })
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell secondary-quantity-column",
													"data-tidy-column-key": "quantity",
													children: "Qtd"
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell encounter-cr-column",
													"data-tidy-column-key": "cr",
													children: "ND"
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell encounter-vitals-column",
													"data-tidy-column-key": "vitals",
													children: "CA / PV"
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell encounter-xp-column",
													"data-tidy-column-key": "xp",
													children: "XP"
												})
											]
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: e.members.length === 0 ? /* @__PURE__ */ h("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ h("span", {
													className: "color-text-lighter",
													children: "Nenhuma criatura neste encontro."
												})
											}) : e.members.map((e) => /* @__PURE__ */ g("div", {
												className: "tidy-table-row secondary-member-row",
												onContextMenu: (n) => {
													_(n, Pa({
														canEdit: t,
														onOpenSheet: o ? () => o(e.id) : void 0,
														onRollInitiative: s ? () => s(e.id) : void 0,
														onRemoveMember: c ? () => c(e.id) : void 0
													}), p);
												},
												children: [
													/* @__PURE__ */ g("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ h(vm, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ h("div", {
															className: "item-name flexcol flex1",
															children: o ? /* @__PURE__ */ h("button", {
																type: "button",
																className: "unbutton cell-name font-label-medium color-text-default",
																onClick: () => {
																	o(e.id);
																},
																children: e.name
															}) : /* @__PURE__ */ h("span", {
																className: "cell-name font-label-medium color-text-default",
																children: e.name
															})
														})]
													}),
													/* @__PURE__ */ g("span", {
														className: "tidy-table-cell secondary-quantity-column font-data-medium",
														"data-tidy-column-key": "quantity",
														children: ["×", e.quantity]
													}),
													/* @__PURE__ */ h("span", {
														className: "tidy-table-cell encounter-cr-column font-data-medium color-text-gold",
														"data-tidy-column-key": "cr",
														children: e.crKnown === !1 ? "—" : xm(e.cr)
													}),
													/* @__PURE__ */ g("span", {
														className: "tidy-table-cell encounter-vitals-column font-default-small color-text-lighter",
														"data-tidy-column-key": "vitals",
														children: [
															e.ac ?? "—",
															" / ",
															e.hp ? `${e.hp.value}/${e.hp.max}` : "—"
														]
													}),
													/* @__PURE__ */ h("span", {
														className: "tidy-table-cell encounter-xp-column font-data-small color-text-lighter",
														"data-tidy-column-key": "xp",
														children: e.xpKnown === !1 ? "—" : `${e.xp * e.quantity} XP`
													})
												]
											}, e.id))
										})]
									})]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: T.isTabActive("combat"),
							available: T.isTabAvailable("combat"),
							children: /* @__PURE__ */ h("div", {
								...Y("combat", T.isTabActive("combat"), "tidy-tab combat"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [/* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ g("header", {
											className: "tidy-table-header-row theme-dark",
											children: [/* @__PURE__ */ h("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ h("h3", { children: "Ordem de Combate" })
											}), /* @__PURE__ */ h("div", {
												className: "tidy-table-header-cell encounter-initiative-column",
												"data-tidy-column-key": "initiative",
												children: "Iniciativa"
											})]
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: b.map((e) => /* @__PURE__ */ g("div", {
												className: `tidy-table-row secondary-member-row${e.current ? " current-turn" : ""}`,
												children: [/* @__PURE__ */ g("div", {
													className: "tidy-table-cell primary item-label secondary-member-name-cell",
													children: [/* @__PURE__ */ h(vm, {
														image: e.image,
														name: e.name,
														icon: "fas fa-user"
													}), /* @__PURE__ */ g("div", {
														className: "item-name flexcol flex1",
														children: [/* @__PURE__ */ h("span", {
															className: "cell-name font-label-medium",
															children: e.name
														}), e.current && /* @__PURE__ */ h("span", {
															className: "cell-context color-text-gold",
															children: "Turno atual"
														})]
													})]
												}), /* @__PURE__ */ h("span", {
													className: "tidy-table-cell encounter-initiative-column font-data-medium color-text-gold",
													"data-tidy-column-key": "initiative",
													children: e.initiative ?? "—"
												})]
											}, e.id))
										})]
									}), r && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: r
									})]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: T.isTabActive("inventory"),
							available: T.isTabAvailable("inventory"),
							children: /* @__PURE__ */ g("div", {
								...Y("inventory", T.isTabActive("inventory"), "tidy-tab inventory"),
								children: [/* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [t && a != null && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: a
									}), /* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ h("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ g("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ h("h3", { children: "Saque & Tesouro" }), /* @__PURE__ */ h("span", {
													className: "table-header-count",
													children: e.inventory.length
												})]
											})
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: e.inventory.length === 0 ? /* @__PURE__ */ h("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ h("span", {
													className: "color-text-lighter",
													children: "Nenhum item de saque cadastrado."
												})
											}) : e.inventory.map((e) => /* @__PURE__ */ g("div", {
												className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
												children: [/* @__PURE__ */ h("span", {
													className: "tidy-table-cell primary item-label font-label-medium",
													children: /* @__PURE__ */ h("span", {
														className: "cell-name",
														children: e.name
													})
												}), /* @__PURE__ */ g("span", {
													className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
													children: ["×", e.quantity]
												})]
											}, e.id))
										})]
									})]
								}), /* @__PURE__ */ g("div", {
									className: "sheet-footer flexrow inventory-footer footer-pinned",
									style: {
										padding: "0.4rem 1rem",
										gap: "0.75rem"
									},
									children: [
										/* @__PURE__ */ h("span", {
											className: "font-label-medium color-text-gold",
											children: "Moedas:"
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.pp, " PL"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.gp, " PO"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.ep, " PE"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.sp, " PP"]
										}),
										/* @__PURE__ */ g("span", {
											className: "font-data-small",
											children: [e.currency.cp, " PC"]
										})
									]
								})]
							})
						}),
						/* @__PURE__ */ h(X, {
							active: T.isTabActive("description"),
							available: T.isTabAvailable("description"),
							children: /* @__PURE__ */ h("div", {
								...Y("description", T.isTabActive("description"), "tidy-tab description"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("p", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do encontro."
									})
								})
							})
						}),
						T.customTabs.map((e) => /* @__PURE__ */ h(X, {
							active: T.isTabActive(e.id),
							children: /* @__PURE__ */ h("div", {
								...Y(e.id, T.isTabActive(e.id)),
								"aria-label": e.title,
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h(D, {
										id: e.id,
										render: e.render,
										context: x
									})
								})
							})
						}, e.id))
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyVehicleSheet.tsx
function wm(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.vehicle.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(Tm, { ...e }) }, n);
}
function Tm({ vehicle: e, isGm: t = !1, onRollAbility: n, onRollSave: r, onSwitchMemberRole: i, onRemoveMember: a, hiredCrew: o = 0, supportsEffects: s = !0, statusPanel: c, crewPanel: l, cargoPanel: u, floating: p = !1, onClose: _, api: v = bi }) {
	let y = d(null), b = qi(y, Ci.length, e.abilities !== void 0 || e.saves !== void 0), [x, S] = f(v.config.defaultTheme), { openMenu: w } = ua();
	vi({
		id: e.id,
		documentName: "Actor",
		type: "vehicle"
	});
	let T = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0, E = (e.crewAndPassengers ?? []).filter((e) => e.role === "crew"), O = (e.crewAndPassengers ?? []).filter((e) => e.role === "passenger"), k = {
		sheetKind: "vehicle",
		vehicle: e,
		isGm: t
	}, A = v.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, k)), j = v.getRegisteredVehicleTabs().filter((e) => C(e.id, e.enabled, k)), M = Ku([
		{
			id: "statblock",
			title: "Veículo",
			iconClass: "fas fa-compass"
		},
		{
			id: "crew",
			title: "Tripulação",
			iconClass: "fas fa-users"
		},
		{
			id: "cargo",
			title: "Carga",
			iconClass: "fas fa-boxes-stacked"
		},
		{
			id: "effects",
			title: "Efeitos",
			iconClass: "fas fa-bolt",
			available: s
		},
		{
			id: "description",
			title: "Descrição",
			iconClass: "fas fa-book-open"
		}
	], j, "statblock"), N = xi("vehicle", M.selectedTabId);
	return /* @__PURE__ */ g(So, {
		floating: p,
		sheetClass: "actor vehicle",
		sheetId: e.id,
		title: e.name,
		subtitle: e.vehicleType ?? "Veículo",
		iconClass: "fas fa-ship",
		theme: x,
		onToggleTheme: () => {
			S((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: A,
		controlContext: k,
		onClose: _,
		children: [/* @__PURE__ */ g("header", {
			ref: y,
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ g("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "1rem"
				},
				children: [/* @__PURE__ */ g("div", {
					className: "actor-details-container flexcol flex1",
					children: [
						/* @__PURE__ */ h("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: /* @__PURE__ */ h("span", { children: e.name })
						}),
						/* @__PURE__ */ g("div", {
							className: "actor-subtitle flexrow",
							style: {
								gap: "0.5rem",
								flexWrap: "wrap"
							},
							children: [
								e.size && /* @__PURE__ */ h("span", {
									className: "font-label-medium color-text-gold",
									children: Vi(e.size)
								}),
								e.vehicleType && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ h("span", {
									className: "font-label-medium color-text-lighter",
									children: e.vehicleType
								})] }),
								e.speed && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ h("span", {
									className: "font-default-medium",
									children: e.speed
								})] }),
								e.damageThreshold !== void 0 && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ g("span", {
									className: "font-label-medium color-text-gold",
									children: ["Limiar de Dano ", e.damageThreshold]
								})] }),
								e.mishapThreshold !== void 0 && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("div", { className: "divider-dot" }), /* @__PURE__ */ g("span", {
									className: "font-label-medium color-text-lighter",
									children: ["Avaria ", e.mishapThreshold]
								})] })
							]
						}),
						!e.abilities && !e.saves && /* @__PURE__ */ g("span", {
							className: "font-label-medium",
							children: ["CA ", e.ac]
						}),
						(e.abilities || e.saves) && /* @__PURE__ */ h("div", {
							className: `abilities-container ${b}`,
							children: /* @__PURE__ */ g("div", {
								className: "abilities-container-inner",
								children: [/* @__PURE__ */ h("div", {
									className: "ac-container flexcol",
									children: /* @__PURE__ */ g("div", {
										className: "shield",
										children: [/* @__PURE__ */ h("span", {
											className: "ac-value color-text-default",
											children: e.ac
										}), /* @__PURE__ */ h("span", {
											className: "ac-label font-label-medium color-text-gold",
											children: "CA"
										})]
									})
								}), Ci.map((i) => /* @__PURE__ */ h(gu, {
									ability: i,
									score: e.abilities?.[i],
									save: e.saves?.[i],
									proficient: e.saveProficiencies?.includes(i) === !0,
									onCheck: t && n && e.abilities?.[i] !== void 0 ? () => n(i) : void 0,
									onSave: t && r && e.saves?.[i] !== void 0 ? () => r(i) : void 0
								}, i))]
							})
						})
					]
				}), /* @__PURE__ */ g("div", {
					className: "actor-vitals-container",
					children: [/* @__PURE__ */ h("div", {
						className: "actor-image round",
						children: e.image ? /* @__PURE__ */ h("img", {
							src: e.image,
							alt: e.name
						}) : /* @__PURE__ */ h("div", {
							className: "portrait-placeholder",
							children: /* @__PURE__ */ h("i", { className: "fas fa-ship" })
						})
					}), /* @__PURE__ */ h("div", {
						className: "actor-vitals npc-vitals theme-dark view-only",
						children: /* @__PURE__ */ g("div", {
							className: "hp-row flexrow",
							children: [/* @__PURE__ */ h("div", {
								className: `meter progress hit-points${T === 0 ? " empty" : ""}`,
								style: { "--bar-percentage": `${T}%` },
								children: /* @__PURE__ */ g("span", {
									className: "label",
									children: [
										/* @__PURE__ */ h("span", {
											className: "value",
											children: e.hp.value
										}),
										/* @__PURE__ */ h("span", {
											className: "separator",
											children: "/"
										}),
										/* @__PURE__ */ h("span", {
											className: "max",
											children: e.hp.max
										})
									]
								})
							}), e.hp.temp ? /* @__PURE__ */ g("span", {
								className: "temp-hp label",
								children: ["+", e.hp.temp]
							}) : null]
						})
					})]
				})]
			}), /* @__PURE__ */ g("div", {
				className: "tabs-row",
				children: [/* @__PURE__ */ h(Si, {
					expanded: N.expanded,
					onToggle: N.toggle
				}), /* @__PURE__ */ h(ra, {
					tabs: M.tabs,
					selectedTabId: M.selectedTabId,
					extraTabs: M.extraTabs,
					onTabSelected: M.selectTab,
					onExtraTab: M.onExtraTab,
					cssClass: "actor-tabs",
					label: "Seções do veículo",
					tabContext: k
				})]
			})]
		}), /* @__PURE__ */ h("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ g("div", {
				className: "main-content",
				children: [/* @__PURE__ */ h("div", {
					className: `sidebar flexcol${N.expanded ? " expanded" : ""}`,
					inert: !N.expanded,
					"data-tidy-sheet-part": "sidebar-container",
					children: /* @__PURE__ */ h("div", {
						className: "vehicle-sidebar flexcol",
						children: /* @__PURE__ */ g("div", {
							className: "traits list",
							children: [
								e.speed && /* @__PURE__ */ g("div", {
									className: "list-entry trait-horizontal",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "Deslocamento"
									}), /* @__PURE__ */ h("span", {
										className: "trait-values",
										children: e.speed
									})]
								}),
								/* @__PURE__ */ g("div", {
									className: "list-entry trait-horizontal",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "CA"
									}), /* @__PURE__ */ h("span", {
										className: "trait-values",
										children: e.ac
									})]
								}),
								e.damageThreshold !== void 0 && /* @__PURE__ */ g("div", {
									className: "list-entry trait-horizontal",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "Limiar de dano"
									}), /* @__PURE__ */ h("span", {
										className: "trait-values",
										children: e.damageThreshold
									})]
								}),
								e.mishapThreshold !== void 0 && /* @__PURE__ */ g("div", {
									className: "list-entry trait-horizontal",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "Avaria"
									}), /* @__PURE__ */ h("span", {
										className: "trait-values",
										children: e.mishapThreshold
									})]
								}),
								e.crewCapacity !== void 0 && /* @__PURE__ */ g("div", {
									className: "list-entry trait-horizontal",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "Tripulação"
									}), /* @__PURE__ */ g("span", {
										className: "trait-values",
										children: [
											E.length + o,
											"/",
											e.crewCapacity
										]
									})]
								}),
								e.passengerCapacity !== void 0 && /* @__PURE__ */ g("div", {
									className: "list-entry trait-horizontal",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "Passageiros"
									}), /* @__PURE__ */ g("span", {
										className: "trait-values",
										children: [
											O.length,
											"/",
											e.passengerCapacity
										]
									})]
								}),
								e.cargoCapacity && /* @__PURE__ */ g("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ h("h4", {
										className: "list-label",
										children: "Carga"
									}), /* @__PURE__ */ g("span", {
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
				}), /* @__PURE__ */ g("div", {
					className: M.contentsClass,
					style: M.contentsStyle,
					children: [
						/* @__PURE__ */ h(X, {
							active: M.isTabActive("statblock"),
							available: M.isTabAvailable("statblock"),
							children: /* @__PURE__ */ h("div", {
								...Y("statblock", M.isTabActive("statblock"), "tidy-tab statblock"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ g("div", {
										className: "tidy-table-container",
										children: [
											c && /* @__PURE__ */ h("div", {
												className: "tidy5e-embedded-panel",
												children: c
											}),
											e.traits && e.traits.length > 0 && /* @__PURE__ */ g("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ h("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ h("div", {
														className: "tidy-table-header-cell header-label-cell primary",
														children: /* @__PURE__ */ h("h3", { children: "Traços do Veículo" })
													})
												}), /* @__PURE__ */ h("div", {
													className: "item-table-body",
													children: e.traits.map((e) => /* @__PURE__ */ g("div", {
														className: "tidy-table-row flexcol",
														style: { padding: "0.45rem 0.65rem" },
														children: [/* @__PURE__ */ h("strong", {
															className: "font-label-medium",
															children: e.name
														}), e.description && /* @__PURE__ */ h("p", {
															className: "font-default-small color-text-lighter",
															style: { margin: "0.2rem 0 0" },
															children: e.description
														})]
													}, e.id))
												})]
											}),
											(!c || (e.actions?.length ?? 0) > 0) && /* @__PURE__ */ g("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ h("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ g("div", {
														className: "tidy-table-header-cell header-label-cell primary",
														children: [/* @__PURE__ */ h("h3", { children: "Estações & Ações" }), /* @__PURE__ */ h("span", {
															className: "table-header-count",
															children: e.actions?.length ?? 0
														})]
													})
												}), /* @__PURE__ */ h("div", {
													className: "item-table-body",
													children: !e.actions || e.actions.length === 0 ? /* @__PURE__ */ h("div", {
														className: "empty-state-container",
														style: { padding: "1rem" },
														children: /* @__PURE__ */ h("span", {
															className: "color-text-lighter",
															children: "Nenhuma estação ou ação configurada."
														})
													}) : e.actions.map((e) => /* @__PURE__ */ g("div", {
														className: "tidy-table-row flexcol",
														style: { padding: "0.45rem 0.65rem" },
														children: [/* @__PURE__ */ g("div", {
															className: "flexrow",
															style: { gap: "0.5rem" },
															children: [
																/* @__PURE__ */ h("strong", {
																	className: "font-label-medium flex1",
																	children: e.name
																}),
																e.crewRequired !== void 0 && /* @__PURE__ */ g("span", {
																	className: "pill pill-small",
																	children: ["Tripulação: ", e.crewRequired]
																}),
																e.activation && /* @__PURE__ */ h("span", {
																	className: "pill pill-small",
																	children: e.activation
																})
															]
														}), e.description && /* @__PURE__ */ h("p", {
															className: "font-default-small color-text-lighter",
															style: { margin: "0.2rem 0 0" },
															children: e.description
														})]
													}, e.id))
												})]
											})
										]
									})
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: M.isTabActive("crew"),
							available: M.isTabAvailable("crew"),
							children: /* @__PURE__ */ h("div", {
								...Y("crew", M.isTabActive("crew"), "tidy-tab crew-and-passengers"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ g("div", {
										className: "tidy-table-container",
										children: [
											/* @__PURE__ */ g("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ h("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ g("div", {
														className: "tidy-table-header-cell header-label-cell primary",
														children: [/* @__PURE__ */ h(wc, {
															theme: x,
															content: /* @__PURE__ */ h(xc, {
																title: "Tripulação",
																occupants: E.map((e) => ({
																	id: e.id,
																	name: e.name,
																	role: e.station
																})),
																capacity: e.crewCapacity
															}),
															children: /* @__PURE__ */ h("h3", { children: "Tripulação" })
														}), /* @__PURE__ */ g("span", {
															className: "table-header-count",
															children: [E.length + o, e.crewCapacity === void 0 ? "" : `/${e.crewCapacity} mínimo`]
														})]
													})
												}), /* @__PURE__ */ g("div", {
													className: "item-table-body",
													children: [o > 0 && /* @__PURE__ */ g("p", {
														className: "font-default-small",
														children: [o, " tripulante(s) contratado(s)"]
													}), E.length === 0 && o === 0 ? /* @__PURE__ */ h("div", {
														className: "empty-state-container",
														style: { padding: "0.75rem" },
														children: /* @__PURE__ */ h("span", {
															className: "color-text-lighter",
															children: "Nenhum tripulante designado."
														})
													}) : E.map((e) => /* @__PURE__ */ g("div", {
														className: "tidy-table-row flexrow",
														style: { padding: "0.4rem 0.65rem" },
														onContextMenu: (n) => {
															w(n, Fa({
																canEdit: t,
																role: "crew",
																onSwitchRole: i ? () => i(e.id) : void 0,
																onRemove: a ? () => a(e.id) : void 0
															}), x);
														},
														children: [/* @__PURE__ */ g("div", {
															className: "tidy-table-cell primary item-label secondary-member-name-cell",
															children: [/* @__PURE__ */ h(vm, {
																image: e.image,
																name: e.name,
																icon: "fas fa-user"
															}), /* @__PURE__ */ h("span", {
																className: "cell-name font-label-medium",
																children: e.name
															})]
														}), e.station && /* @__PURE__ */ h("span", {
															className: "pill pill-small",
															children: e.station
														})]
													}, e.id))]
												})]
											}),
											/* @__PURE__ */ g("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ h("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ g("div", {
														className: "tidy-table-header-cell header-label-cell primary",
														children: [/* @__PURE__ */ h("h3", { children: "Passageiros" }), /* @__PURE__ */ g("span", {
															className: "table-header-count",
															children: [O.length, e.passengerCapacity === void 0 ? "" : `/${e.passengerCapacity}`]
														})]
													})
												}), /* @__PURE__ */ h("div", {
													className: "item-table-body",
													children: O.length === 0 ? /* @__PURE__ */ h("div", {
														className: "empty-state-container",
														style: { padding: "0.75rem" },
														children: /* @__PURE__ */ h("span", {
															className: "color-text-lighter",
															children: "Nenhum passageiro a bordo."
														})
													}) : O.map((e) => /* @__PURE__ */ h("div", {
														className: "tidy-table-row flexrow",
														style: { padding: "0.4rem 0.65rem" },
														children: /* @__PURE__ */ g("div", {
															className: "tidy-table-cell primary item-label secondary-member-name-cell",
															children: [/* @__PURE__ */ h(vm, {
																image: e.image,
																name: e.name,
																icon: "fas fa-user"
															}), /* @__PURE__ */ h("span", {
																className: "cell-name font-label-medium",
																children: e.name
															})]
														})
													}, e.id))
												})]
											}),
											l && /* @__PURE__ */ h("div", {
												className: "tidy5e-embedded-panel",
												children: l
											})
										]
									})
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: M.isTabActive("cargo"),
							available: M.isTabAvailable("cargo"),
							children: /* @__PURE__ */ h("div", {
								...Y("cargo", M.isTabActive("cargo"), "tidy-tab cargo"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [/* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ g("header", {
											className: "tidy-table-header-row theme-dark",
											children: [/* @__PURE__ */ g("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ h("h3", { children: "Carga" }), /* @__PURE__ */ h("span", {
													className: "table-header-count",
													children: e.cargo?.length ?? 0
												})]
											}), e.cargoCapacity && /* @__PURE__ */ g("div", {
												className: "tidy-table-header-cell",
												children: [
													e.cargoCapacity.value,
													"/",
													e.cargoCapacity.max,
													" ",
													e.cargoCapacity.units ?? "ton"
												]
											})]
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: !e.cargo || e.cargo.length === 0 ? /* @__PURE__ */ h("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ h("span", {
													className: "color-text-lighter",
													children: "Porão vazio."
												})
											}) : e.cargo.map((e) => /* @__PURE__ */ g("div", {
												className: `tidy-table-row secondary-inventory-row${e.equipped ? " equipped" : ""}`,
												children: [/* @__PURE__ */ h("span", {
													className: "tidy-table-cell primary item-label font-label-medium",
													children: /* @__PURE__ */ h("span", {
														className: "cell-name",
														children: e.name
													})
												}), /* @__PURE__ */ g("span", {
													className: "tidy-table-cell secondary-quantity-column font-data-medium color-text-lighter",
													children: ["×", e.quantity]
												})]
											}, e.id))
										})]
									}), u && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: u
									})]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: M.isTabActive("effects"),
							available: M.isTabAvailable("effects"),
							children: /* @__PURE__ */ h("div", {
								...Y("effects", M.isTabActive("effects"), "tidy-tab effects"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: !e.conditions || e.conditions.length === 0 ? /* @__PURE__ */ h("p", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhuma condição ativa neste veículo."
									}) : /* @__PURE__ */ h("ul", {
										className: "pills",
										children: e.conditions.map((e) => /* @__PURE__ */ h("li", {
											className: "pill pill-medium",
											children: zi(e)
										}, e))
									})
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: M.isTabActive("description"),
							available: M.isTabAvailable("description"),
							children: /* @__PURE__ */ h("div", {
								...Y("description", M.isTabActive("description"), "tidy-tab description"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("p", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do veículo."
									})
								})
							})
						}),
						M.customTabs.map((e) => /* @__PURE__ */ h(X, {
							active: M.isTabActive(e.id),
							children: /* @__PURE__ */ h("div", {
								...Y(e.id, M.isTabActive(e.id)),
								"aria-label": e.title,
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h(D, {
										id: e.id,
										render: e.render,
										context: k
									})
								})
							})
						}, e.id))
					]
				})]
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyFactionSheet.tsx
function Em(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.faction.id,
		e.isGm ?? !1
	]);
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(Dm, { ...e }) }, n);
}
function Dm({ faction: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, managementPanel: i, relationshipsPanel: a, floating: o = !1, onClose: s, api: c = bi }) {
	let [l, u] = f(c.config.defaultTheme), { openMenu: d } = ua();
	vi({
		id: e.id,
		documentName: "Actor",
		type: "faction"
	});
	let p = {
		sheetKind: "faction",
		faction: e,
		isGm: t
	}, m = c.getRegisteredHeaderControls().filter((e) => C(e.id, e.visible, p)), _ = c.getRegisteredFactionTabs().filter((e) => C(e.id, e.enabled, p)), v = Ku([
		{
			id: "members",
			title: `Membros (${e.members.length})`,
			iconClass: "fas fa-users"
		},
		{
			id: "description",
			title: "Descrição",
			iconClass: "fas fa-book-open"
		},
		{
			id: "relationships",
			title: "Relações",
			iconClass: "fas fa-handshake",
			available: a != null
		}
	], _, "members");
	return /* @__PURE__ */ g(So, {
		floating: o,
		sheetClass: "actor group faction",
		sheetId: e.id,
		title: e.name,
		subtitle: "Facção",
		iconClass: "fas fa-flag",
		theme: l,
		onToggleTheme: () => {
			u((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: m,
		controlContext: p,
		onClose: s,
		children: [/* @__PURE__ */ g("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ g("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ g("div", {
					className: "actor-details-container flexcol flex1",
					children: [/* @__PURE__ */ h("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ h("span", { children: e.name })
					}), e.motto && /* @__PURE__ */ g("span", {
						className: "font-default-small color-text-gold",
						style: { fontStyle: "italic" },
						children: [
							"“",
							e.motto,
							"”"
						]
					})]
				}), /* @__PURE__ */ h("div", {
					className: "actor-vitals-container secondary-actor-portrait",
					children: /* @__PURE__ */ h(vm, {
						image: e.image,
						name: e.name,
						icon: "fas fa-flag"
					})
				})]
			}), /* @__PURE__ */ h("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ h(ra, {
					tabs: v.tabs,
					selectedTabId: v.selectedTabId,
					extraTabs: v.extraTabs,
					onTabSelected: v.selectTab,
					onExtraTab: v.onExtraTab,
					cssClass: "actor-tabs",
					label: "Seções da facção",
					tabContext: p
				})
			})]
		}), /* @__PURE__ */ h("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ h("div", {
				className: "main-content",
				children: /* @__PURE__ */ g("div", {
					className: v.contentsClass,
					style: v.contentsStyle,
					children: [
						/* @__PURE__ */ h(X, {
							active: v.isTabActive("members"),
							available: v.isTabAvailable("members"),
							children: /* @__PURE__ */ h("div", {
								...Y("members", v.isTabActive("members"), "tidy-tab members"),
								children: /* @__PURE__ */ g("div", {
									className: "tab-content",
									children: [/* @__PURE__ */ g("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ g("header", {
											className: "tidy-table-header-row theme-dark",
											children: [
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: /* @__PURE__ */ h("h3", { children: "Membros" })
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell faction-rank-column",
													"data-tidy-column-key": "rank",
													children: "Patente"
												}),
												/* @__PURE__ */ h("div", {
													className: "tidy-table-header-cell faction-renown-column",
													"data-tidy-column-key": "renown",
													children: "Renome"
												})
											]
										}), /* @__PURE__ */ h("div", {
											className: "item-table-body",
											children: e.members.length === 0 ? /* @__PURE__ */ h("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ h("span", {
													className: "color-text-lighter",
													children: "Nenhum membro listado."
												})
											}) : e.members.map((e) => /* @__PURE__ */ g("div", {
												className: "tidy-table-row secondary-member-row",
												onContextMenu: (i) => {
													d(i, Na({
														canEdit: t,
														onOpenSheet: n ? () => n(e.id) : void 0,
														onRemoveMember: r ? () => r(e.id) : void 0
													}), l);
												},
												children: [
													/* @__PURE__ */ g("div", {
														className: "tidy-table-cell primary item-label secondary-member-name-cell",
														children: [/* @__PURE__ */ h(vm, {
															image: e.image,
															name: e.name,
															icon: "fas fa-user"
														}), /* @__PURE__ */ h("div", {
															className: "item-name flexcol flex1",
															children: n ? /* @__PURE__ */ h("button", {
																type: "button",
																className: "unbutton cell-name font-label-medium color-text-default",
																onClick: () => {
																	n(e.id);
																},
																children: e.name
															}) : /* @__PURE__ */ h("span", {
																className: "cell-name font-label-medium color-text-default",
																children: e.name
															})
														})]
													}),
													/* @__PURE__ */ h("span", {
														className: "tidy-table-cell faction-rank-column font-default-small color-text-lighter",
														"data-tidy-column-key": "rank",
														children: e.rank ?? "—"
													}),
													/* @__PURE__ */ h("span", {
														className: "tidy-table-cell faction-renown-column font-data-medium color-text-gold",
														"data-tidy-column-key": "renown",
														children: e.renown ?? "—"
													})
												]
											}, e.id))
										})]
									}), t && i != null && /* @__PURE__ */ h("div", {
										className: "tidy5e-embedded-panel",
										children: i
									})]
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: v.isTabActive("description"),
							available: v.isTabAvailable("description"),
							children: /* @__PURE__ */ h("div", {
								...Y("description", v.isTabActive("description"), "tidy-tab description"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h("p", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição da facção."
									})
								})
							})
						}),
						/* @__PURE__ */ h(X, {
							active: v.isTabActive("relationships"),
							available: v.isTabAvailable("relationships"),
							children: /* @__PURE__ */ h("div", {
								...Y("relationships", v.isTabActive("relationships"), "tidy-tab relationships"),
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: a
								})
							})
						}),
						v.customTabs.map((e) => /* @__PURE__ */ h(X, {
							active: v.isTabActive(e.id),
							children: /* @__PURE__ */ h("div", {
								...Y(e.id, v.isTabActive(e.id)),
								"aria-label": e.title,
								children: /* @__PURE__ */ h("div", {
									className: "tab-content",
									children: /* @__PURE__ */ h(D, {
										id: e.id,
										render: e.render,
										context: p
									})
								})
							})
						}, e.id))
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/projeto-rpg/sheets/TidyActorLimitedSheet.tsx
function Om(e) {
	let { scope: t } = L(), n = JSON.stringify([
		t?.campaignId,
		t?.playerId,
		e.actor.id
	]);
	return /* @__PURE__ */ h(km, { ...e }, n);
}
function km({ actor: e, floating: t = !1, onClose: n, api: r = bi }) {
	let [i, a] = f(r.config.defaultTheme);
	return /* @__PURE__ */ h(So, {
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
		children: /* @__PURE__ */ h("div", {
			className: "sheet-body",
			style: {
				padding: "1rem",
				overflowY: "auto"
			},
			children: /* @__PURE__ */ g("div", {
				className: "flexrow",
				style: {
					gap: "1.25rem",
					alignItems: "flex-start"
				},
				children: [/* @__PURE__ */ h("div", {
					className: "actor-image round",
					style: {
						width: "9rem",
						height: "9rem",
						flexShrink: 0,
						overflow: "hidden",
						borderRadius: "8px"
					},
					children: e.image ? /* @__PURE__ */ h("img", {
						src: e.image,
						alt: e.name,
						style: {
							width: "100%",
							height: "100%",
							objectFit: "cover"
						}
					}) : /* @__PURE__ */ h("div", {
						className: "portrait-placeholder",
						children: /* @__PURE__ */ h("i", { className: "fas fa-user" })
					})
				}), /* @__PURE__ */ g("div", {
					className: "flexcol flex1",
					style: { gap: "0.75rem" },
					children: [
						/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: e.name
						}), e.subtitle && /* @__PURE__ */ h("p", {
							className: "font-label-medium color-text-gold",
							style: { margin: "0.25rem 0 0" },
							children: e.subtitle
						})] }),
						e.appearance && /* @__PURE__ */ g("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ h("h4", {
								className: "font-title-small color-text-gold",
								children: "Aparência"
							}), /* @__PURE__ */ h("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.appearance
							})]
						}),
						e.sharedJournal === void 0 && /* @__PURE__ */ g("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ h("h4", {
								className: "font-title-small color-text-gold",
								children: "Biografia"
							}), /* @__PURE__ */ h("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.biography && e.biography.trim() !== "" ? e.biography : "Nenhuma informação pública disponível."
							})]
						}),
						e.sharedJournal !== void 0 && /* @__PURE__ */ g("section", {
							className: "tidy5e-embedded-panel",
							children: [
								/* @__PURE__ */ h("h4", {
									className: "font-title-small color-text-gold",
									children: "Diário compartilhado"
								}),
								e.sharedJournal.filter((e) => e.visibility === "shared").map((e) => /* @__PURE__ */ g("article", { children: [/* @__PURE__ */ h("h5", { children: e.title }), /* @__PURE__ */ h("p", {
									className: "font-default-longform",
									style: {
										whiteSpace: "pre-wrap",
										overflowWrap: "anywhere"
									},
									children: e.content || "—"
								})] }, e.id)),
								!e.sharedJournal.some((e) => e.visibility === "shared") && /* @__PURE__ */ h("p", { children: "Nenhuma anotação compartilhada." })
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
function Am() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 16) : Math.random().toString(36).slice(2, 18);
}
var jm = class e {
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
		if (!ai(e)) return;
		let n = {
			documentNames: void 0,
			filter: void 0,
			filterMode: "basic",
			id: Am(),
			name: t,
			isWorldDefault: !1,
			settings: {},
			sort: 0,
			types: void 0
		};
		if (e.version === 1 && ai(e.variables)) return {
			...n,
			settings: li({ accentColor: e.variables["--t5e-primary-accent-color"] })
		};
		if (e.version === 2) return {
			...n,
			settings: li(e)
		};
		if (e.version === 3) return ui(e, n);
	}
	static serializeTheme(t) {
		let n = "settings" in t ? t : {
			filterMode: "basic",
			id: Am(),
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
		Mm(`${n}${k.THEME_EXTENSION_WITH_DOT}`, r);
	}
	static downloadBundle(t, n = "themes") {
		let r = e.serializeBundle(t);
		Mm(`${n}${k.THEME_BUNDLE_EXTENSION_WITH_DOT}`, r);
	}
};
function Mm(e, t) {
	if (typeof document > "u") return;
	let n = new Blob([t], { type: "application/json;charset=utf-8" }), r = URL.createObjectURL(n), i = document.createElement("a");
	i.href = r, i.download = e, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(r);
}
//#endregion
//#region src/projeto-rpg/applications/SettingsDialogs.tsx
function Nm(e) {
	let { scope: t } = L(), n = {
		...e.doc,
		scope: e.doc.scope ?? t
	};
	return /* @__PURE__ */ h(Pm, {
		...e,
		doc: n
	}, JSON.stringify([
		n.scope?.campaignId,
		n.scope?.playerId,
		n.id
	]));
}
function Pm({ doc: e, sheetTitle: t, onClose: n }) {
	let r = J.getSheetThemeSettings({ doc: e }), [i, a] = f(r), o = Qr(i.accentColor), s = (e, t) => {
		a((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ h(Co, {
		dialogClass: "tidy-sheet-settings",
		title: "Configurações da Ficha",
		subtitle: t,
		iconClass: "fas fa-palette",
		confirmLabel: "Salvar Tema",
		onConfirm: () => {
			J.saveSheetThemeSettings(e, i), n();
		},
		onClose: n,
		children: /* @__PURE__ */ g("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ g("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [/* @__PURE__ */ h("h4", {
						className: "font-title-small color-text-gold",
						children: "Cor de Destaque (Theme 3.0)"
					}), /* @__PURE__ */ g("div", {
						className: "flexrow",
						style: { gap: "0.6rem" },
						children: [
							/* @__PURE__ */ h("input", {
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
							/* @__PURE__ */ h("input", {
								type: "text",
								className: "flex1",
								value: i.accentColor,
								onChange: (e) => {
									s("accentColor", e.target.value);
								}
							}),
							/* @__PURE__ */ g("span", {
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
				/* @__PURE__ */ g("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ h("h4", {
							className: "font-title-small color-text-gold",
							children: "Cabeçalho & Retrato"
						}),
						/* @__PURE__ */ h(Vo, {
							checked: i.useHeaderBackground,
							label: "Usar imagem de fundo no cabeçalho",
							onChange: (e) => {
								s("useHeaderBackground", e);
							}
						}),
						/* @__PURE__ */ g("label", {
							className: "flexcol",
							style: { gap: "0.25rem" },
							children: [/* @__PURE__ */ h("span", {
								className: "font-label-small color-text-lighter",
								children: "URL da imagem de cabeçalho"
							}), /* @__PURE__ */ h("input", {
								type: "text",
								placeholder: "vtt-asset://... ou caminho relativo",
								value: i.actorHeaderBackground,
								onChange: (e) => {
									s("actorHeaderBackground", e.target.value);
								}
							})]
						}),
						/* @__PURE__ */ g("label", {
							className: "flexrow",
							style: {
								justifyContent: "space-between",
								gap: "0.5rem"
							},
							children: [/* @__PURE__ */ h("span", {
								className: "font-label-medium",
								children: "Formato do Retrato"
							}), /* @__PURE__ */ h("select", {
								value: i.portraitShape ?? "round",
								onChange: (e) => {
									s("portraitShape", e.target.value);
								},
								children: gi.getActorPortraitShapes().map((e) => /* @__PURE__ */ h("option", {
									value: e,
									children: e
								}, e))
							})]
						})
					]
				}),
				/* @__PURE__ */ h("div", { children: /* @__PURE__ */ g("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						J.clearSheetThemeSettings(e), a(J.getWorldTheme(e));
					},
					children: [/* @__PURE__ */ h("i", { className: "fas fa-rotate-left" }), " Restaurar Padrão da Mesa"]
				}) })
			]
		})
	});
}
function Fm(e) {
	return e.persistenceScope ? /* @__PURE__ */ h(be, {
		scope: e.persistenceScope,
		children: /* @__PURE__ */ h(Im, { ...e })
	}) : /* @__PURE__ */ h(Im, { ...e });
}
function Im({ onClose: e, preferenceSync: t }) {
	let { scope: n } = L();
	return /* @__PURE__ */ h(la, { children: /* @__PURE__ */ h(Lm, {
		onClose: e,
		preferenceSync: t
	}) }, JSON.stringify([n?.campaignId, n?.playerId]));
}
function Lm({ onClose: e, preferenceSync: t }) {
	let n = L(), { scope: r } = n, i = xe(), [a, o] = f("general"), [s, c] = f(() => Object.values(J.getWorldThemes(r)).sort((e, t) => e.sort - t.sort)), [l, u] = f(""), [d, p] = f("#741b2b"), { openMenu: m } = ua(), _ = () => {
		c(Object.values(J.getWorldThemes(r)).sort((e, t) => e.sort - t.sort));
	};
	return /* @__PURE__ */ h(Co, {
		dialogClass: "tidy-sheet-settings",
		title: "Configurações Globais Tidy 5e",
		subtitle: "Mesa & Preferências",
		iconClass: "fas fa-gears",
		onClose: e,
		children: /* @__PURE__ */ g("div", {
			className: "tidy-sheet-settings settings-layout",
			children: [/* @__PURE__ */ h("nav", {
				className: "settings-nav",
				"aria-label": "Configurações",
				children: /* @__PURE__ */ g("div", {
					className: "nav-tab-list",
					children: [/* @__PURE__ */ g("button", {
						type: "button",
						className: `button nav-tab icon-start${a === "general" ? " active" : ""}`,
						"aria-pressed": a === "general",
						onClick: () => {
							o("general");
						},
						children: [/* @__PURE__ */ h("i", { className: "fas fa-sliders nav-tab-icon" }), /* @__PURE__ */ h("span", {
							className: "nav-tab-title",
							children: "Geral"
						})]
					}), /* @__PURE__ */ g("button", {
						type: "button",
						className: `button nav-tab icon-start${a === "themes" ? " active" : ""}`,
						"aria-pressed": a === "themes",
						onClick: () => {
							o("themes");
						},
						children: [/* @__PURE__ */ h("i", { className: "fas fa-palette nav-tab-icon" }), /* @__PURE__ */ g("span", {
							className: "nav-tab-title",
							children: [
								"Temas da Mesa (",
								s.length,
								")"
							]
						})]
					})]
				})
			}), /* @__PURE__ */ g("div", {
				className: "settings-pane",
				children: [a === "general" && /* @__PURE__ */ g("div", {
					className: "settings-form-section flexcol",
					style: { gap: "0.6rem" },
					children: [
						t && /* @__PURE__ */ h(Rm, { sync: t }),
						/* @__PURE__ */ h(Vo, {
							checked: i.useContextMenu,
							label: "Ativar menus de contexto com botão direito",
							onChange: (e) => {
								n.set("useContextMenu", e);
							}
						}),
						/* @__PURE__ */ h(Vo, {
							checked: i.swapAbilityScoreAndBonus,
							label: "Inverter posição de Valor e Modificador nos atributos",
							onChange: (e) => {
								n.set("swapAbilityScoreAndBonus", e);
							}
						}),
						/* @__PURE__ */ h(Vo, {
							checked: i.applyThemeToEmbeddedDocuments,
							label: "Herdar tema da ficha para documentos embutidos (itens/magias)",
							onChange: (e) => {
								n.set("applyThemeToEmbeddedDocuments", e);
							}
						}),
						/* @__PURE__ */ h(Vo, {
							checked: i.referenceTooltipCondition,
							label: "Exibir tooltips de referência em condições",
							onChange: (e) => {
								n.set("referenceTooltipCondition", e);
							}
						}),
						/* @__PURE__ */ h(Vo, {
							checked: i.actionListIncludeConsumables,
							label: "Incluir consumíveis na aba de Ações",
							onChange: (e) => {
								n.set("actionListIncludeConsumables", e);
							}
						}),
						/* @__PURE__ */ h("div", {
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ g("button", {
								type: "button",
								className: "button button-secondary button-small",
								onClick: () => {
									n.reset();
								},
								children: [/* @__PURE__ */ h("i", { className: "fas fa-rotate-left" }), " Restaurar Padrões"]
							})
						})
					]
				}), a === "themes" && /* @__PURE__ */ g("div", {
					className: "flexcol",
					style: { gap: "0.75rem" },
					children: [/* @__PURE__ */ g("div", {
						className: "settings-form-section flexrow",
						style: {
							gap: "0.5rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ h("input", {
								type: "color",
								value: d,
								onChange: (e) => {
									p(e.target.value);
								},
								style: {
									width: "2.5rem",
									height: "1.85rem",
									padding: 0
								}
							}),
							/* @__PURE__ */ h("input", {
								type: "text",
								className: "flex1",
								placeholder: "Nome do novo tema da mesa…",
								value: l,
								onChange: (e) => {
									u(e.target.value);
								}
							}),
							/* @__PURE__ */ g("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: () => {
									let e = l.trim() || `Tema ${s.length + 1}`, t = {
										id: `theme-${Date.now()}`,
										name: e,
										isWorldDefault: s.length === 0,
										sort: s.length,
										filterMode: "basic",
										settings: { accentColor: d }
									};
									J.upsertWorldTheme(t, r), u(""), _();
								},
								children: [/* @__PURE__ */ h("i", { className: "fas fa-plus" }), " Criar Tema"]
							}),
							/* @__PURE__ */ g("label", {
								className: "button button-secondary button-small",
								style: { cursor: "pointer" },
								children: [
									/* @__PURE__ */ h("i", { className: "fas fa-file-import" }),
									" Importar",
									/* @__PURE__ */ h("input", {
										type: "file",
										accept: ".tidy5e-theme,.tidy5e-themes,.json",
										style: { display: "none" },
										onChange: (e) => {
											let t = e.target.files?.[0];
											t && jm.importFromFile(t).then((e) => {
												e && (J.upsertWorldTheme(e, r), _());
											});
										}
									})
								]
							})
						]
					}), /* @__PURE__ */ g("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ h("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ h("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ h("h3", { children: "Temas Configurados" })
							})
						}), /* @__PURE__ */ h("div", {
							className: "item-table-body",
							children: s.length === 0 ? /* @__PURE__ */ h("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ h("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhum tema personalizado cadastrado."
								})
							}) : s.map((e) => /* @__PURE__ */ g("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.4rem 0.65rem",
									gap: "0.5rem"
								},
								onContextMenu: (t) => {
									m(t, Ia({
										isWorldDefault: e.isWorldDefault,
										onEdit: () => {},
										onExport: () => {
											jm.downloadTheme(e, e.name || "theme");
										},
										onSetDefault: () => {
											let t = J.getWorldThemes(r);
											for (let n of Object.values(t)) n.isWorldDefault = n.id === e.id;
											J.saveWorldThemes(t, r), _();
										},
										onDelete: () => {
											J.removeWorldTheme(e.id, r), _();
										}
									}), i.colorScheme);
								},
								children: [
									/* @__PURE__ */ h("span", { style: {
										width: "1rem",
										height: "1rem",
										borderRadius: "50%",
										background: e.settings.accentColor ?? "#741b2b",
										border: "1px solid rgba(255,255,255,0.35)"
									} }),
									/* @__PURE__ */ h("span", {
										className: "font-label-medium flex1",
										children: e.name
									}),
									e.isWorldDefault && /* @__PURE__ */ h("span", {
										className: "pill pill-small color-text-gold",
										children: "Padrão"
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Exportar tema",
										onClick: () => {
											jm.downloadTheme(e, e.name || "theme");
										},
										children: /* @__PURE__ */ h("i", { className: "fas fa-file-export color-text-lighter" })
									}),
									/* @__PURE__ */ h("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Excluir tema",
										onClick: () => {
											J.removeWorldTheme(e.id, r), _();
										},
										children: /* @__PURE__ */ h("i", { className: "fas fa-trash color-text-lighter" })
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
function Rm({ sync: e }) {
	let t = L(), [n, r] = f(!1), [i, a] = f(null), o = d(!1), s = () => {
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
	return /* @__PURE__ */ g("section", {
		className: "settings-form-section flexcol",
		children: [
			/* @__PURE__ */ h("h4", { children: "Preferências entre dispositivos" }),
			/* @__PURE__ */ h("p", { children: "Perfil pessoal desta campanha: tema, menus, organização e tooltips. As alterações locais não são enviadas automaticamente." }),
			/* @__PURE__ */ h("p", { children: e.record ? `Perfil salvo · revisão ${e.record.revision}` : "Nenhum perfil salvo." }),
			/* @__PURE__ */ g("div", {
				className: "flexrow",
				children: [/* @__PURE__ */ h("button", {
					type: "button",
					disabled: n,
					onClick: () => {
						c();
					},
					children: "Salvar na campanha"
				}), /* @__PURE__ */ h("button", {
					type: "button",
					disabled: n || !e.record,
					onClick: () => {
						e.record && window.confirm("Substituir as preferências visuais locais pelo perfil salvo?") && (t.update(e.record.settings), a("Preferências carregadas."));
					},
					children: "Carregar perfil"
				})]
			}),
			i && /* @__PURE__ */ h("p", {
				role: "status",
				children: i
			})
		]
	});
}
//#endregion
//#region src/projeto-rpg/features/filtering.ts
function zm(e) {
	return e === null || e !== !0 && null;
}
function Bm(e) {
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
function Vm(e) {
	let [t, n] = f(""), [r, i] = f({}), [o, s] = f(e.initialSort ?? "manual");
	return {
		search: t,
		setSearch: n,
		filterStates: r,
		toggleFilter: a((e) => {
			i((t) => ({
				...t,
				[e]: zm(t[e] ?? null)
			}));
		}, []),
		clearFilters: a(() => {
			n(""), i({});
		}, []),
		activeFilterCount: u(() => Object.values(r).filter((e) => e !== null).length, [r]),
		sortMode: o,
		setSortMode: s,
		visibleItems: u(() => Bm({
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
export { Ci as ABILITIES, Di as ABILITY_LABEL, nl as ActionsTab, Fl as AdjustmentPanel, sl as AttributesTab, pc as AttunementSummaryTooltip, Vr as BASE_CARD_COLOR, Br as BASE_THEME_FOREGROUNDS, wl as BastionTab, Nl as BiographyTab, Ai as CONDITION_LABEL, Ho as CollapsibleSection, ac as CompendiumBrowser, mc as ContainerCapacityTooltip, ki as DAMAGE_LABEL, de as DEFAULT_TIDY_SETTINGS, Co as DocumentSheetDialog, ks as EMPTY_BIO_STUB, Il as EffectsTab, Qs as FeaturesTab, Ko as FiligreeDivider, oe as FoundryBridgeAdapter, hc as GroupAbilityTooltip, gc as GroupMemberHpTooltip, _c as GroupSkillTooltip, vc as GroupToolTooltip, yc as GroupTraitTooltip, pm as ITEM_SUBTYPE_FIELDS, Uo as InlineDrawer, Bc as InventoryTab, mm as ItemSubtypeDetails, wo as JournalEntryDialog, ql as JournalTab, bc as ListItemsTooltip, Ei as MAX_EXHAUSTION_LEVEL, Eo as MaxPreparedSpellsDialog, zo as MeterBar, xc as OccupantSummaryTooltip, Wo as PillList, Go as PinCard, Bo as PipTracker, yi as ProjetoRpgTidyApi, ji as SENSE_LABEL, Mi as SIZE_LABEL, wi as SKILLS, Oi as SKILL_LABEL, qo as SearchActionBar, To as SectionSelectorDialog, So as SheetWindow, Jc as SpellbookTab, Ti as TABLE_CONDITIONS, Lr as TEXT_COLOR_DARK, Ir as TEXT_COLOR_LIGHT, zr as THEME_CLASS_DARK, Rr as THEME_CLASS_LIGHT, oc as TIDY_DRAG_MIME, jm as ThemeImportService, ii as ThemeStylesProvider, Om as TidyActorLimitedSheet, eu as TidyCharacterSheet, Dc as TidyContainerSheet, la as TidyContextMenuProvider, Sm as TidyEncounterSheet, Em as TidyFactionSheet, ym as TidyGroupSheet, aa as TidyHeader, gm as TidyItemSheet, nd as TidyNpcSheet, be as TidySettingsScope, ge as TidySettingsStore, Nm as TidySheetSettingsDialog, Ds as TidySidebar, gi as TidyThemeEngine, Vo as TidyToggle, wc as TidyTooltip, wm as TidyVehicleSheet, Fm as TidyWorldSettingsDialog, Sc as WeightDistributionTooltip, Bm as applyTableFiltersAndSort, Ui as availableHitDice, js as buildAbilities, Da as buildActivityContextMenu, Ea as buildEffectContextMenu, Pa as buildEncounterMemberContextMenu, Ma as buildFacilityContextMenu, ka as buildFavoriteContextMenu, Na as buildGroupMemberContextMenu, Ta as buildItemContextMenu, ja as buildJournalContextMenu, Aa as buildSectionContextMenu, Ps as buildSenses, Oa as buildSkillRollContextMenu, Ms as buildSkills, Ns as buildSpeeds, Fs as buildSubtitleClasses, Fa as buildVehicleMemberContextMenu, Ia as buildWorldThemeContextMenu, ei as checkContrastBoth, Gi as combatantOptions, Is as computeHitDiceSummary, Ls as computeHpSummary, zi as conditionLabel, zs as createDefaultRoller, uc as createDragHandlers, dc as createDropZoneHandlers, Vs as createTidyActions, F as createWindowVttBridge, Hi as currentHitPoints, zm as cycleTriState, Ri as damageLabel, Hr as deriveDarkerAccent, Wi as formatVisionSummary, Qr as getColorWithContrast, $r as getForegroundAtContrast, Fi as humanizeId, Pi as isTableCondition, Xa as loadCustomSections, no as loadSheetPins, Ii as nameOf, lc as parseDragPayload, fc as reorderArray, As as resolveCharacterPortrait, Rs as resolveHeaderMetadata, Ua as resolveVisibleColumns, Za as saveCustomSections, ce as scopedStorageKey, Bi as senseLabel, sc as serializeDragPayload, Li as signed, Vi as sizeLabel, Os as splitModifier, bi as tidy5eProjetoRpgApi, _e as tidySettingsStore, J as tidyThemeEngine, Qa as useCustomSections, io as useExpansionTracker, Jo as useResizeWidth, ro as useSheetPins, Vm as useTableFilterSort, ua as useTidyContextMenu, Se as useTidySetting, xe as useTidySettings, L as useTidySettingsStore, vi as useTidyTheme };

//# sourceMappingURL=tidy-5e-projeto-rpg.js.map