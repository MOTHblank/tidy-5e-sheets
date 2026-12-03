import { createContext as e, useCallback as t, useContext as n, useEffect as r, useLayoutEffect as i, useMemo as a, useRef as o, useState as s, useSyncExternalStore as c } from "react";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
import { createPortal as f } from "react-dom";
// src/constants.ts
var p = "tidy5e-sheet", m = {
	MODULE_ID: p,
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
	ROLL_REQUEST_ABILITY_KEY: `${p}.ability`,
	ROLL_REQUEST_SAVE_KEY: `${p}.save`,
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
}, h = {
	TAB_ID_CHARACTER_ATTRIBUTES: m.TAB_CHARACTER_ATTRIBUTES,
	TAB_ID_CHARACTER_INVENTORY: m.TAB_ACTOR_INVENTORY,
	TAB_ID_CHARACTER_SPELLBOOK: m.TAB_ACTOR_SPELLBOOK,
	TAB_ID_CHARACTER_FEATURES: m.TAB_CHARACTER_FEATURES,
	TAB_ID_CHARACTER_EFFECTS: m.TAB_EFFECTS,
	TAB_ID_CHARACTER_BIOGRAPHY: m.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_CHARACTER_JOURNAL: m.TAB_CHARACTER_JOURNAL,
	TAB_ID_GROUP_MEMBERS: m.TAB_MEMBERS,
	TAB_ID_GROUP_INVENTORY: m.TAB_ACTOR_INVENTORY,
	TAB_ID_GROUP_DESCRIPTION: m.TAB_DESCRIPTION,
	TAB_ID_GROUP_EFFECTS: m.TAB_EFFECTS,
	TAB_ID_NPC_ABILITIES: m.TAB_NPC_ABILITIES,
	TAB_ID_NPC_SPELLBOOK: m.TAB_ACTOR_SPELLBOOK,
	TAB_ID_NPC_EFFECTS: m.TAB_EFFECTS,
	TAB_ID_NPC_BIOGRAPHY: m.TAB_ACTOR_BIOGRAPHY,
	TAB_ID_NPC_JOURNAL: m.TAB_NPC_JOURNAL,
	TAB_ID_VEHICLE_ATTRIBUTES: m.TAB_VEHICLE_ATTRIBUTES,
	TAB_ID_VEHICLE_CARGO_AND_CREW: m.TAB_VEHICLE_CARGO_LEGACY,
	TAB_ID_VEHICLE_EFFECTS: m.TAB_EFFECTS,
	TAB_ID_VEHICLE_DESCRIPTION: m.TAB_VEHICLE_DESCRIPTION_LEGACY,
	TAB_ID_ACTOR_ACTIONS: m.TAB_ACTOR_ACTIONS,
	SHEET_PART_ATTRIBUTE: m.SHEET_PART_ATTRIBUTE,
	SHEET_PARTS: m.SHEET_PARTS
}, g = {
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
function _() {
	let e = () => globalThis.vtt;
	return {
		async characterSheet(t) {
			let n = e();
			return n ? n.characterSheet(t) : {
				ok: !1,
				error: {
					code: "NO_HOST",
					message: "window.vtt bridge not available"
				}
			};
		},
		async monsterBlock(t) {
			let n = e();
			return n?.monsterBlock ? n.monsterBlock(t) : {
				ok: !1,
				error: {
					code: "NO_HOST",
					message: "window.vtt.monsterBlock not available"
				}
			};
		},
		async sendIntent(t) {
			let n = e();
			return n ? n.sendIntent(t) : {
				ok: !1,
				error: {
					code: "NO_HOST",
					message: "window.vtt bridge not available"
				}
			};
		},
		async searchItems(t) {
			let n = e();
			return n?.searchItems ? n.searchItems(t) : {
				ok: !0,
				value: []
			};
		},
		async importAsset() {
			let t = e();
			return t?.importAsset ? t.importAsset() : {
				ok: !1,
				error: {
					code: "NO_HOST",
					message: "window.vtt.importAsset not available"
				}
			};
		}
	};
}
// src/projeto-rpg/FoundryBridgeAdapter.ts
var v = "tidy5e:projeto-rpg:setting:", y = class {
	bridge;
	isGmFlag = !1;
	localeMap;
	constructor(e = _()) {
		this.bridge = e, this.localeMap = b(g);
	}
	setHostBridge(e) {
		this.bridge = e;
	}
	getHostBridge() {
		return this.bridge;
	}
	setUserIsGm(e) {
		this.isGmFlag = e;
	}
	userIsGm() {
		return this.bridge.getViewerRole ? this.bridge.getViewerRole() === "gm" : this.isGmFlag;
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
			let n = globalThis.localStorage?.getItem(`${v}${e}`);
			return n == null ? t : JSON.parse(n);
		} catch {
			return t;
		}
	}
	setTidySetting(e, t) {
		try {
			globalThis.localStorage?.setItem(`${v}${e}`, JSON.stringify(t));
		} catch {}
	}
	async dispatch(e) {
		let t = await this.bridge.sendIntent(e);
		if (!t.ok) return t.error.message;
		let n = t.value;
		return "status" in n ? n.status === "rejected" ? n.message ?? "Ação recusada pelo Host." : null : n.accepted ? null : n.reason ?? "Ação recusada pelo Host.";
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
		let e = await this.bridge.importAsset();
		return e.ok ? {
			ok: !0,
			asset: e.value
		} : {
			ok: !1,
			error: e.error.message
		};
	}
	removeCharacter(e) {
		return this.dispatch({
			kind: "character.remove",
			data: { characterId: e }
		});
	}
	changeHitPoints(e, t, n) {
		return this.dispatch({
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
	updateInventoryItem(e, t, n) {
		return this.dispatch({
			kind: "inventory.update",
			data: {
				characterId: e,
				instanceId: t,
				...n
			}
		});
	}
	readInventoryItem(e, t) {
		return this.dispatch({
			kind: "item.read",
			data: {
				characterId: e,
				instanceId: t
			}
		});
	}
	removeInventoryItem(e, t, n) {
		return this.dispatch({
			kind: "inventory.remove",
			data: {
				characterId: e,
				instanceId: t,
				...n === void 0 ? {} : { quantity: n }
			}
		});
	}
	updateCurrency(e, t) {
		return this.dispatch({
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
		return this.dispatch({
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
function b(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = t ? `${t}.${r}` : r;
		typeof i == "string" ? n[e] = i : typeof i == "object" && i && !Array.isArray(i) && b(i, e, n);
	}
	return n;
}
// src/projeto-rpg/settings/store.ts
var x = "tidy5e:projeto-rpg:settings:v1", S = {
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
}, C = class e {
	static _instance;
	storage;
	state;
	listeners = /* @__PURE__ */ new Set();
	constructor(e) {
		this.storage = e ?? (globalThis.localStorage === void 0 ? void 0 : globalThis.localStorage), this.state = this.load();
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
		this.state = { ...S }, this.persist(), this.notify();
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	load() {
		try {
			let e = this.storage?.getItem(x);
			if (!e) return { ...S };
			let t = JSON.parse(e);
			return typeof t != "object" || !t ? { ...S } : {
				...S,
				...t
			};
		} catch {
			return { ...S };
		}
	}
	persist() {
		try {
			this.storage?.setItem(x, JSON.stringify(this.state));
		} catch {}
	}
	notify() {
		for (let e of this.listeners) e();
	}
}, w = C.getInstance();
function T() {
	return c(w.subscribe, w.getSnapshot, w.getSnapshot);
}
function ee(e) {
	return [T()[e], (t) => {
		w.set(e, t);
	}];
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/limit.js
var { min: E, max: te } = Math, D = (e, t = 0, n = 1) => E(te(t, e), n), O = (e) => {
	e._clipped = !1, e._unclipped = e.slice(0);
	for (let t = 0; t <= 3; t++) t < 3 ? ((e[t] < 0 || e[t] > 255) && (e._clipped = !0), e[t] = D(e[t], 0, 255)) : t === 3 && e.length > 3 && (e[t] = D(e[t], 0, 1));
	return e;
}, k = {};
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
]) k[`[object ${e}]`] = e.toLowerCase();
function A(e) {
	return k[Object.prototype.toString.call(e)] || "object";
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/unpack.js
var j = (e, t = null) => e.length >= 3 ? Array.prototype.slice.call(e) : A(e[0]) == "object" && t ? t.split("").filter((t) => e[0][t] !== void 0).map((t) => e[0][t]) : e[0].slice(0), M = (e) => {
	if (e.length < 2) return null;
	let t = e.length - 1;
	return A(e[t]) == "string" ? e[t].toLowerCase() : null;
}, { PI: N, min: P, max: ne } = Math, F = (e) => Math.round(e * 100) / 100, re = (e) => Math.round(e * 100) / 100, I = N * 2, ie = N / 3, L = N / 180, ae = 180 / N;
function R(e) {
	return [...e.slice(0, 3).reverse(), ...e.slice(3)];
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/input.js
var z = {
	format: {},
	autodetect: []
}, B = class {
	constructor(...e) {
		let t = this;
		if (A(e[0]) === "object" && e[0].constructor && e[0].constructor === this.constructor) return e[0];
		let n = M(e), r = !1;
		if (!n) {
			r = !0, z.sorted ||= (z.autodetect = z.autodetect.sort((e, t) => t.p - e.p), !0);
			for (let t of z.autodetect) if (n = t.test(...e), n) break;
		}
		if (z.format[n]) t._rgb = O(z.format[n].apply(null, r ? e : e.slice(0, -1)));
		else throw Error("unknown format: " + e);
		t._rgb.length === 3 && t._rgb.push(1);
	}
	toString() {
		return A(this.hex) == "function" ? this.hex() : `[${this._rgb.join(",")}]`;
	}
}, oe = "3.3.0", V = (...e) => new B(...e);
V.version = oe;
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/colors/w3cx11.js
var H = {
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
}, U = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, se = /^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/, ce = (e) => {
	if (e.match(U)) {
		(e.length === 4 || e.length === 7) && (e = e.substr(1)), e.length === 3 && (e = e.split(""), e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]);
		let t = parseInt(e, 16);
		return [
			t >> 16,
			t >> 8 & 255,
			t & 255,
			1
		];
	}
	if (e.match(se)) {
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
}, { round: le } = Math, ue = (...e) => {
	let [t, n, r, i] = j(e, "rgba"), a = M(e) || "auto";
	i === void 0 && (i = 1), a === "auto" && (a = i < 1 ? "rgba" : "rgb"), t = le(t), n = le(n), r = le(r);
	let o = "000000" + (t << 16 | n << 8 | r).toString(16);
	o = o.substr(o.length - 6);
	let s = "0" + le(i * 255).toString(16);
	switch (s = s.substr(s.length - 2), a.toLowerCase()) {
		case "rgba": return `#${o}${s}`;
		case "argb": return `#${s}${o}`;
		default: return `#${o}`;
	}
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/clipped.js
B.prototype.name = function() {
	let e = ue(this._rgb, "rgb");
	for (let t of Object.keys(H)) if (H[t] === e) return t.toLowerCase();
	return e;
}, z.format.named = (e) => {
	if (e = e.toLowerCase(), H[e]) return ce(H[e]);
	throw Error("unknown color name: " + e);
}, z.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && A(e) === "string" && H[e.toLowerCase()]) return "named";
	}
}), B.prototype.alpha = function(e, t = !1) {
	return e !== void 0 && A(e) === "number" ? t ? (this._rgb[3] = e, this) : new B([
		this._rgb[0],
		this._rgb[1],
		this._rgb[2],
		e
	], "rgb") : this._rgb[3];
}, B.prototype.clipped = function() {
	return this._rgb._clipped || !1;
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/lab/lab-constants.js
var de = {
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
}, fe = /* @__PURE__ */ new Map([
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
function pe(e) {
	let t = fe.get(String(e).toLowerCase());
	if (!t) throw Error("unknown Lab illuminant " + e);
	de.labWhitePoint = e, de.Xn = t[0], de.Zn = t[1];
}
function me() {
	return de.labWhitePoint;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/lab/lab2rgb.js
var he = (...e) => {
	e = j(e, "lab");
	let [t, n, r] = e, [i, a, o] = ge(t, n, r), [s, c, l] = ve(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, ge = (e, t, n) => {
	let { kE: r, kK: i, kKE: a, Xn: o, Yn: s, Zn: c } = de, l = (e + 16) / 116, u = .002 * t + l, d = l - .005 * n, f = u * u * u, p = d * d * d, m = f > r ? f : (116 * u - 16) / i, h = e > a ? ((e + 16) / 116) ** 3 : e / i, g = p > r ? p : (116 * d - 16) / i;
	return [
		m * o,
		h * s,
		g * c
	];
}, _e = (e) => {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055) * t;
}, ve = (e, t, n) => {
	let { MtxAdaptMa: r, MtxAdaptMaI: i, MtxXYZ2RGB: a, RefWhiteRGB: o, Xn: s, Yn: c, Zn: l } = de, u = s * r.m00 + c * r.m10 + l * r.m20, d = s * r.m01 + c * r.m11 + l * r.m21, f = s * r.m02 + c * r.m12 + l * r.m22, p = o.X * r.m00 + o.Y * r.m10 + o.Z * r.m20, m = o.X * r.m01 + o.Y * r.m11 + o.Z * r.m21, h = o.X * r.m02 + o.Y * r.m12 + o.Z * r.m22, g = (e * r.m00 + t * r.m10 + n * r.m20) * (p / u), _ = (e * r.m01 + t * r.m11 + n * r.m21) * (m / d), v = (e * r.m02 + t * r.m12 + n * r.m22) * (h / f), y = g * i.m00 + _ * i.m10 + v * i.m20, b = g * i.m01 + _ * i.m11 + v * i.m21, x = g * i.m02 + _ * i.m12 + v * i.m22, S = _e(y * a.m00 + b * a.m10 + x * a.m20), C = _e(y * a.m01 + b * a.m11 + x * a.m21), w = _e(y * a.m02 + b * a.m12 + x * a.m22);
	return [
		S * 255,
		C * 255,
		w * 255
	];
}, ye = (...e) => {
	let [t, n, r, ...i] = j(e, "rgb"), [a, o, s] = Se(t, n, r), [c, l, u] = be(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function be(e, t, n) {
	let { Xn: r, Yn: i, Zn: a, kE: o, kK: s } = de, c = e / r, l = t / i, u = n / a, d = c > o ? c ** (1 / 3) : (s * c + 16) / 116, f = l > o ? l ** (1 / 3) : (s * l + 16) / 116, p = u > o ? u ** (1 / 3) : (s * u + 16) / 116;
	return [
		116 * f - 16,
		500 * (d - f),
		200 * (f - p)
	];
}
function xe(e) {
	let t = Math.sign(e);
	return e = Math.abs(e), (e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4) * t;
}
var Se = (e, t, n) => {
	e = xe(e / 255), t = xe(t / 255), n = xe(n / 255);
	let { MtxRGB2XYZ: r, MtxAdaptMa: i, MtxAdaptMaI: a, Xn: o, Yn: s, Zn: c, As: l, Bs: u, Cs: d } = de, f = e * r.m00 + t * r.m10 + n * r.m20, p = e * r.m01 + t * r.m11 + n * r.m21, m = e * r.m02 + t * r.m12 + n * r.m22, h = o * i.m00 + s * i.m10 + c * i.m20, g = o * i.m01 + s * i.m11 + c * i.m21, _ = o * i.m02 + s * i.m12 + c * i.m22, v = f * i.m00 + p * i.m10 + m * i.m20, y = f * i.m01 + p * i.m11 + m * i.m21, b = f * i.m02 + p * i.m12 + m * i.m22;
	return v *= h / l, y *= g / u, b *= _ / d, f = v * a.m00 + y * a.m10 + b * a.m20, p = v * a.m01 + y * a.m11 + b * a.m21, m = v * a.m02 + y * a.m12 + b * a.m22, [
		f,
		p,
		m
	];
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/get.js
B.prototype.lab = function() {
	return ye(this._rgb);
}, Object.assign(V, {
	lab: (...e) => new B(...e, "lab"),
	getLabWhitePoint: me,
	setLabWhitePoint: pe
}), z.format.lab = he, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "lab"), A(e) === "array" && e.length === 3) return "lab";
	}
}), B.prototype.darken = function(e = 1) {
	let t = this, n = t.lab();
	return n[0] -= de.Kn * e, new B(n, "lab").alpha(t.alpha(), !0);
}, B.prototype.brighten = function(e = 1) {
	return this.darken(-e);
}, B.prototype.darker = B.prototype.darken, B.prototype.brighter = B.prototype.brighten, B.prototype.get = function(e) {
	let [t, n] = e.split("."), r = this[t]();
	if (n) {
		let e = t.indexOf(n) - (t.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) return r[e];
		throw Error(`unknown channel ${n} in mode ${t}`);
	}
	return r;
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/luminance.js
var { pow: Ce } = Math, we = 1e-7, Te = 20;
B.prototype.luminance = function(e, t = "rgb") {
	if (e !== void 0 && A(e) === "number") {
		if (e === 0) return new B([
			0,
			0,
			0,
			this._rgb[3]
		], "rgb");
		if (e === 1) return new B([
			255,
			255,
			255,
			this._rgb[3]
		], "rgb");
		let n = this.luminance(), r = Te, i = (n, a) => {
			let o = n.interpolate(a, .5, t), s = o.luminance();
			return Math.abs(e - s) < we || !r-- ? o : s > e ? i(n, o) : i(o, a);
		};
		return new B([...(n > e ? i(new B([
			0,
			0,
			0
		]), this) : i(this, new B([
			255,
			255,
			255
		]))).rgb(), this._rgb[3]]);
	}
	return Ee(...this._rgb.slice(0, 3));
};
var Ee = (e, t, n) => (e = De(e), t = De(t), n = De(n), .2126 * e + .7152 * t + .0722 * n), De = (e) => (e /= 255, e <= .03928 ? e / 12.92 : Ce((e + .055) / 1.055, 2.4)), W = {}, Oe = (e, t, n = .5, ...r) => {
	let i = r[0] || "lrgb";
	if (!W[i] && !r.length && (i = Object.keys(W)[0]), !W[i]) throw Error(`interpolation mode ${i} is not defined`);
	return A(e) !== "object" && (e = new B(e)), A(t) !== "object" && (t = new B(t)), W[i](e, t, n).alpha(e.alpha() + n * (t.alpha() - e.alpha()));
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/ops/premultiply.js
B.prototype.mix = B.prototype.interpolate = function(e, t = .5, ...n) {
	return Oe(this, e, t, ...n);
}, B.prototype.premultiply = function(e = !1) {
	let t = this._rgb, n = t[3];
	return e ? (this._rgb = [
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], this) : new B([
		t[0] * n,
		t[1] * n,
		t[2] * n,
		n
	], "rgb");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/lch/lch2lab.js
var { sin: ke, cos: Ae } = Math, je = (...e) => {
	let [t, n, r] = j(e, "lch");
	return isNaN(r) && (r = 0), r *= L, [
		t,
		Ae(r) * n,
		ke(r) * n
	];
}, Me = (...e) => {
	e = j(e, "lch");
	let [t, n, r] = e, [i, a, o] = je(t, n, r), [s, c, l] = he(i, a, o);
	return [
		s,
		c,
		l,
		e.length > 3 ? e[3] : 1
	];
}, Ne = (...e) => Me(...R(j(e, "hcl"))), { sqrt: Pe, atan2: Fe, round: Ie } = Math, Le = (...e) => {
	let [t, n, r] = j(e, "lab"), i = Pe(n * n + r * r), a = (Fe(r, n) * ae + 360) % 360;
	return Ie(i * 1e4) === 0 && (a = NaN), [
		t,
		i,
		a
	];
}, Re = (...e) => {
	let [t, n, r, ...i] = j(e, "rgb"), [a, o, s] = ye(t, n, r), [c, l, u] = Le(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
B.prototype.lch = function() {
	return Re(this._rgb);
}, B.prototype.hcl = function() {
	return R(Re(this._rgb));
}, Object.assign(V, {
	lch: (...e) => new B(...e, "lch"),
	hcl: (...e) => new B(...e, "hcl")
}), z.format.lch = Me, z.format.hcl = Ne, ["lch", "hcl"].forEach((e) => z.autodetect.push({
	p: 2,
	test: (...t) => {
		if (t = j(t, e), A(t) === "array" && t.length === 3) return e;
	}
})), B.prototype.saturate = function(e = 1) {
	let t = this, n = t.lch();
	return n[1] += de.Kn * e, n[1] < 0 && (n[1] = 0), new B(n, "lch").alpha(t.alpha(), !0);
}, B.prototype.desaturate = function(e = 1) {
	return this.saturate(-e);
}, B.prototype.set = function(e, t, n = !1) {
	let [r, i] = e.split("."), a = this[r]();
	if (i) {
		let e = r.indexOf(i) - (r.substr(0, 2) === "ok" ? 2 : 0);
		if (e > -1) {
			if (A(t) == "string") switch (t.charAt(0)) {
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
			else if (A(t) === "number") a[e] = t;
			else throw Error("unsupported value for Color.set");
			let i = new B(a, r).alpha(this.alpha(), !0);
			return n ? (this._rgb = i._rgb, this) : i;
		}
		throw Error(`unknown channel ${i} in mode ${r}`);
	}
	return a;
}, B.prototype.tint = function(e = .5, ...t) {
	return Oe(this, "white", e, ...t);
}, B.prototype.shade = function(e = .5, ...t) {
	return Oe(this, "black", e, ...t);
}, W.rgb = (e, t, n) => {
	let r = e._rgb, i = t._rgb;
	return new B(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "rgb");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/interpolator/lrgb.js
var { sqrt: ze, pow: Be } = Math;
W.lrgb = (e, t, n) => {
	let [r, i, a] = e._rgb, [o, s, c] = t._rgb;
	return new B(ze(Be(r, 2) * (1 - n) + Be(o, 2) * n), ze(Be(i, 2) * (1 - n) + Be(s, 2) * n), ze(Be(a, 2) * (1 - n) + Be(c, 2) * n), "rgb");
}, W.lab = (e, t, n) => {
	let r = e.lab(), i = t.lab();
	return new B(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "lab");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/interpolator/_hsx.js
var Ve = (e, t, n, r) => {
	let i, a;
	r === "hsl" ? (i = e.hsl(), a = t.hsl()) : r === "hsv" ? (i = e.hsv(), a = t.hsv()) : r === "hcg" ? (i = e.hcg(), a = t.hcg()) : r === "hsi" ? (i = e.hsi(), a = t.hsi()) : r === "lch" || r === "hcl" ? (r = "hcl", i = e.hcl(), a = t.hcl()) : r === "oklch" && (i = e.oklch().reverse(), a = t.oklch().reverse());
	let o, s, c, l, u, d;
	(r.substr(0, 1) === "h" || r === "oklch") && ([o, c, u] = i, [s, l, d] = a);
	let f, p, m, h;
	return !isNaN(o) && !isNaN(s) ? (h = s > o && s - o > 180 ? s - (o + 360) : s < o && o - s > 180 ? s + 360 - o : s - o, p = o + n * h) : isNaN(o) ? isNaN(s) ? p = NaN : (p = s, n > 0 && (u == 1 || u == 0) && r != "hsv" && (f = l)) : (p = o, n < 1 && (d == 1 || d == 0) && r != "hsv" && (f = c)), f === void 0 && (f = c + n * (l - c)), m = u + n * (d - u), r === "oklch" ? new B([
		m,
		f,
		p
	], r) : new B([
		p,
		f,
		m
	], r);
}, He = (e, t, n) => Ve(e, t, n, "lch");
W.lch = He, W.hcl = He;
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/num/num2rgb.js
var Ue = (e) => {
	if (A(e) == "number" && e >= 0 && e <= 0xffffff) return [
		e >> 16,
		e >> 8 & 255,
		e & 255,
		1
	];
	throw Error("unknown num color: " + e);
}, We = (...e) => {
	let [t, n, r] = j(e, "rgb");
	return (t << 16) + (n << 8) + r;
};
B.prototype.num = function() {
	return We(this._rgb);
}, Object.assign(V, { num: (...e) => new B(...e, "num") }), z.format.num = Ue, z.autodetect.push({
	p: 5,
	test: (...e) => {
		if (e.length === 1 && A(e[0]) === "number" && e[0] >= 0 && e[0] <= 0xffffff) return "num";
	}
}), W.num = (e, t, n) => {
	let r = e.num();
	return new B(r + n * (t.num() - r), "num");
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hcg/hcg2rgb.js
var { floor: Ge } = Math, Ke = (...e) => {
	e = j(e, "hcg");
	let [t, n, r] = e, i, a, o;
	r *= 255;
	let s = n * 255;
	if (n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = Ge(t), c = t - e, l = r * (1 - n), u = l + s * (1 - c), d = l + s * c, f = l + s;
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
}, qe = (...e) => {
	let [t, n, r] = j(e, "rgb").map((e) => e / 255), i = P(t, n, r), a = ne(t, n, r), o = a - i, s = o, c = o < 1 ? i / (1 - o) : 0, l;
	return o === 0 ? l = NaN : (t === a && (l = (n - r) / o), n === a && (l = 2 + (r - t) / o), r === a && (l = 4 + (t - n) / o), l *= 60, l < 0 && (l += 360)), [
		l,
		s,
		c
	];
};
B.prototype.hcg = function() {
	return qe(this._rgb);
}, V.hcg = (...e) => new B(...e, "hcg"), z.format.hcg = Ke, z.autodetect.push({
	p: 1,
	test: (...e) => {
		if (e = j(e, "hcg"), A(e) === "array" && e.length === 3) return "hcg";
	}
}), W.hcg = (e, t, n) => Ve(e, t, n, "hcg");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hsi/hsi2rgb.js
var { cos: Je } = Math, Ye = (...e) => {
	e = j(e, "hsi");
	let [t, n, r] = e, i, a, o;
	return isNaN(t) && (t = 0), isNaN(n) && (n = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 360, t < 1 / 3 ? (o = (1 - n) / 3, i = (1 + n * Je(I * t) / Je(ie - I * t)) / 3, a = 1 - (o + i)) : t < 2 / 3 ? (t -= 1 / 3, i = (1 - n) / 3, a = (1 + n * Je(I * t) / Je(ie - I * t)) / 3, o = 1 - (i + a)) : (t -= 2 / 3, a = (1 - n) / 3, o = (1 + n * Je(I * t) / Je(ie - I * t)) / 3, i = 1 - (a + o)), i = D(r * i * 3), a = D(r * a * 3), o = D(r * o * 3), [
		i * 255,
		a * 255,
		o * 255,
		e.length > 3 ? e[3] : 1
	];
}, { min: Xe, sqrt: Ze, acos: Qe } = Math, $e = (...e) => {
	let [t, n, r] = j(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i, a = Xe(t, n, r), o = (t + n + r) / 3, s = o > 0 ? 1 - a / o : 0;
	return s === 0 ? i = NaN : (i = (t - n + (t - r)) / 2, i /= Ze((t - n) * (t - n) + (t - r) * (n - r)), i = Qe(i), r > n && (i = I - i), i /= I), [
		i * 360,
		s,
		o
	];
};
B.prototype.hsi = function() {
	return $e(this._rgb);
}, V.hsi = (...e) => new B(...e, "hsi"), z.format.hsi = Ye, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "hsi"), A(e) === "array" && e.length === 3) return "hsi";
	}
}), W.hsi = (e, t, n) => Ve(e, t, n, "hsi");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hsl/hsl2rgb.js
var et = (...e) => {
	e = j(e, "hsla");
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
}, tt = (...e) => {
	e = j(e, "rgba");
	let [t, n, r] = e;
	t /= 255, n /= 255, r /= 255;
	let i = P(t, n, r), a = ne(t, n, r), o = (a + i) / 2, s, c;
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
B.prototype.hsl = function() {
	return tt(this._rgb);
}, V.hsl = (...e) => new B(...e, "hsl"), z.format.hsl = et, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "hsl"), A(e) === "array" && e.length === 3) return "hsl";
	}
}), W.hsl = (e, t, n) => Ve(e, t, n, "hsl");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/hsv/hsv2rgb.js
var { floor: nt } = Math, rt = (...e) => {
	e = j(e, "hsv");
	let [t, n, r] = e, i, a, o;
	if (r *= 255, n === 0) i = a = o = r;
	else {
		t === 360 && (t = 0), t > 360 && (t -= 360), t < 0 && (t += 360), t /= 60;
		let e = nt(t), s = t - e, c = r * (1 - n), l = r * (1 - n * s), u = r * (1 - n * (1 - s));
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
}, { min: it, max: at } = Math, ot = (...e) => {
	e = j(e, "rgb");
	let [t, n, r] = e, i = it(t, n, r), a = at(t, n, r), o = a - i, s, c, l;
	return l = a / 255, a === 0 ? (s = NaN, c = 0) : (c = o / a, t === a && (s = (n - r) / o), n === a && (s = 2 + (r - t) / o), r === a && (s = 4 + (t - n) / o), s *= 60, s < 0 && (s += 360)), [
		s,
		c,
		l
	];
};
B.prototype.hsv = function() {
	return ot(this._rgb);
}, V.hsv = (...e) => new B(...e, "hsv"), z.format.hsv = rt, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "hsv"), A(e) === "array" && e.length === 3) return "hsv";
	}
}), W.hsv = (e, t, n) => Ve(e, t, n, "hsv");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/multiply-matrices.js
function st(e, t) {
	let n = e.length;
	Array.isArray(e[0]) || (e = [e]), Array.isArray(t[0]) || (t = t.map((e) => [e]));
	let r = t[0].length, i = t[0].map((e, n) => t.map((e) => e[n])), a = e.map((e) => i.map((t) => Array.isArray(e) ? e.reduce((e, n, r) => e + n * (t[r] || 0), 0) : t.reduce((t, n) => t + n * e, 0)));
	return n === 1 && (a = a[0]), r === 1 ? a.map((e) => e[0]) : a;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/oklab/oklab2rgb.js
var ct = (...e) => {
	e = j(e, "lab");
	let [t, n, r, ...i] = e, [a, o, s] = lt([
		t,
		n,
		r
	]), [c, l, u] = ve(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
};
function lt(e) {
	return st([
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
	], st([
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
var ut = (...e) => {
	let [t, n, r, ...i] = j(e, "rgb");
	return [...dt(Se(t, n, r)), ...i.length > 0 && i[0] < 1 ? [i[0]] : []];
};
function dt(e) {
	return st([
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
	], st([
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
B.prototype.oklab = function() {
	return ut(this._rgb);
}, Object.assign(V, { oklab: (...e) => new B(...e, "oklab") }), z.format.oklab = ct, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "oklab"), A(e) === "array" && e.length === 3) return "oklab";
	}
}), W.oklab = (e, t, n) => {
	let r = e.oklab(), i = t.oklab();
	return new B(r[0] + n * (i[0] - r[0]), r[1] + n * (i[1] - r[1]), r[2] + n * (i[2] - r[2]), "oklab");
}, W.oklch = (e, t, n) => Ve(e, t, n, "oklch");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/average.js
var { pow: ft, sqrt: pt, PI: mt, cos: ht, sin: gt, atan2: _t } = Math, vt = (e, t = "lrgb", n = null) => {
	let r = e.length;
	n ||= Array.from(Array(r)).map(() => 1);
	let i = r / n.reduce(function(e, t) {
		return e + t;
	});
	if (n.forEach((e, t) => {
		n[t] *= i;
	}), e = e.map((e) => new B(e)), t === "lrgb") return yt(e, n);
	let a = e.shift(), o = a.get(t), s = [], c = 0, l = 0;
	for (let e = 0; e < o.length; e++) if (s.push(isNaN(o[e]) ? 0 : n[0]), t.charAt(e) === "h") {
		if (!isNaN(o[e])) {
			let t = o[e] / 180 * mt;
			c += ht(t) * n[0], l += gt(t) * n[0];
		}
		o[e] = 0;
	} else o[e] = (o[e] || 0) * n[0];
	let u = a.alpha() * n[0];
	e.forEach((e, r) => {
		let i = e.get(t);
		u += e.alpha() * n[r + 1];
		for (let e = 0; e < o.length; e++) if (!isNaN(i[e])) {
			if (s[e] += n[r + 1], t.charAt(e) === "h") {
				let t = i[e] / 180 * mt;
				c += ht(t) * n[r + 1], l += gt(t) * n[r + 1];
			} else o[e] += i[e] * n[r + 1];
		}
	});
	for (let e = 0; e < o.length; e++) if (t.charAt(e) === "h") {
		let t = _t(l / s[e], c / s[e]) / mt * 180;
		for (; t < 0;) t += 360;
		for (; t >= 360;) t -= 360;
		o[e] = t;
	} else o[e] = o[e] / s[e];
	return u /= r, new B(o, t).alpha(u > .99999 ? 1 : u, !0);
}, yt = (e, t) => {
	let n = e.length, r = [
		0,
		0,
		0,
		0
	];
	for (let i = 0; i < e.length; i++) {
		let a = e[i], o = t[i] / n, s = a._rgb;
		r[0] += ft(s[0], 2) * o, r[1] += ft(s[1], 2) * o, r[2] += ft(s[2], 2) * o, r[3] += s[3] * o;
	}
	return r[0] = pt(r[0]), r[1] = pt(r[1]), r[2] = pt(r[2]), r[3] > .9999999 && (r[3] = 1), new B(O(r));
}, { pow: bt } = Math;
function xt(e) {
	let t = "rgb", n = V("#ccc"), r = 0, i = [0, 1], a = [0, 1], o = [], s = [0, 0], c = !1, l = null, u = [], d = !1, f = 0, p = 1, m = !1, h = {}, g = !0, _ = 1, v = function(e) {
		if (e ||= ["#fff", "#000"], e && A(e) === "string" && V.brewer && V.brewer[e.toLowerCase()] && (e = V.brewer[e.toLowerCase()]), A(e) === "array") {
			e.length === 1 && (e = [e[0], e[0]]), e = e.slice(0);
			for (let t = 0; t < e.length; t++) e[t] = V(e[t]);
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
		a = r ? e : c && c.length > 2 ? y(e) / (c.length - 2) : p === f ? 1 : (e - f) / (p - f), a = x(a), r || (a = b(a)), _ !== 1 && (a = bt(D(a, 0, 1), _)), a = s[0] + a * (1 - s[0] - s[1]), a = D(a, 0, 1);
		let l = Math.floor(a * 1e4);
		if (g && h[l]) i = h[l];
		else {
			if (A(u) === "array") for (let e = 0; e < o.length; e++) {
				let n = o[e];
				if (a <= n || a >= n && e === o.length - 1) {
					i = u[e];
					break;
				}
				if (a > n && a < o[e + 1]) {
					a = (a - n) / (o[e + 1] - n), i = V.interpolate(u[e], u[e + 1], a, t);
					break;
				}
			}
			else A(u) === "function" && (i = u(a));
			g && (h[l] = i);
		}
		return i;
	};
	var C = () => h = {};
	v(e);
	let w = function(e) {
		let t = V(S(e));
		return d && t[d] ? t[d]() : t;
	};
	return w.classes = function(e) {
		if (e != null) {
			if (A(e) === "array") l = null, c = e, i = [e[0], e[e.length - 1]];
			else {
				l = e;
				let t = V.analyze(i);
				c = e === 0 ? [t.min, t.max] : V.limits(t, "e", e);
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
		return e == null ? s : (A(e) === "number" && (e = [e, e]), s = e, w);
	}, w.colors = function(t, n) {
		arguments.length < 2 && (n = "hex");
		let r = [];
		if (arguments.length === 0) r = u.slice(0);
		else if (t === 1) r = [w(.5)];
		else if (t > 1) {
			let e = i[0], n = i[1] - e;
			r = St(0, t, !1).map((r) => w(e + r / (t - 1) * n));
		} else {
			e = [];
			let t = [];
			if (c && c.length > 2) for (let e = 1, n = c.length, r = 1 <= n; r ? e < n : e > n; r ? e++ : e--) t.push((c[e - 1] + c[e]) * .5);
			else t = i;
			r = t.map((e) => w(e));
		}
		return V[n] && (r = r.map((e) => e[n]())), r;
	}, w.cache = function(e) {
		return e == null ? g : (g = e, w);
	}, w.gamma = function(e) {
		return e == null ? _ : (_ = e, w);
	}, w.nodata = function(e) {
		return e == null ? n : (n = V(e), w);
	}, w;
}
function St(e, t, n) {
	let r = [], i = e < t, a = n ? i ? t + 1 : t - 1 : t;
	for (let t = e; i ? t < a : t > a; i ? t++ : t--) r.push(t);
	return r;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/bezier.js
var Ct = function(e) {
	let t = [1, 1];
	for (let n = 1; n < e; n++) {
		let e = [1];
		for (let n = 1; n <= t.length; n++) e[n] = (t[n] || 0) + t[n - 1];
		t = e;
	}
	return t;
}, wt = function(e) {
	let t, n, r, i;
	if (e = e.map((e) => new B(e)), e.length === 2) [n, r] = e.map((e) => e.lab()), t = function(e) {
		return new B([
			0,
			1,
			2
		].map((t) => n[t] + e * (r[t] - n[t])), "lab");
	};
	else if (e.length === 3) [n, r, i] = e.map((e) => e.lab()), t = function(e) {
		return new B([
			0,
			1,
			2
		].map((t) => (1 - e) * (1 - e) * n[t] + 2 * (1 - e) * e * r[t] + e * e * i[t]), "lab");
	};
	else if (e.length === 4) {
		let a;
		[n, r, i, a] = e.map((e) => e.lab()), t = function(e) {
			return new B([
				0,
				1,
				2
			].map((t) => (1 - e) * (1 - e) * (1 - e) * n[t] + 3 * (1 - e) * (1 - e) * e * r[t] + 3 * (1 - e) * e * e * i[t] + e * e * e * a[t]), "lab");
		};
	} else if (e.length >= 5) {
		let n, r, i;
		n = e.map((e) => e.lab()), i = e.length - 1, r = Ct(i), t = function(e) {
			let t = 1 - e;
			return new B([
				0,
				1,
				2
			].map((a) => n.reduce((n, o, s) => n + r[s] * t ** (i - s) * e ** s * o[a], 0)), "lab");
		};
	} else throw RangeError("No point in running bezier with only one color.");
	return t;
}, Tt = (e) => {
	let t = wt(e);
	return t.scale = () => xt(t), t;
}, { round: Et } = Math;
B.prototype.rgb = function(e = !0) {
	return e === !1 ? this._rgb.slice(0, 3) : this._rgb.slice(0, 3).map(Et);
}, B.prototype.rgba = function(e = !0) {
	return this._rgb.slice(0, 4).map((t, n) => n < 3 ? e === !1 ? t : Et(t) : t);
}, Object.assign(V, { rgb: (...e) => new B(...e, "rgb") });
var Dt = (e) => A(e) === "number" && !Number.isNaN(e);
z.format.rgb = (...e) => {
	let t = j(e, "rgba");
	if (!t.slice(0, 3).every(Dt) || t[3] !== void 0 && !Dt(t[3])) throw Error("invalid rgb color");
	return t[3] === void 0 && (t[3] = 1), t;
}, z.autodetect.push({
	p: 3,
	test: (...e) => {
		if (e = j(e, "rgba"), A(e) === "array" && e.slice(0, 3).every(Dt) && (e.length === 3 || e.length === 4 && A(e[3]) == "number" && e[3] >= 0 && e[3] <= 1)) return "rgb";
	}
});
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/blend.js
var Ot = (e, t, n) => {
	if (!Ot[n]) throw Error("unknown blend mode " + n);
	return Ot[n](e, t);
}, kt = (e) => (t, n) => {
	let r = V(n).rgba(), i = V(t).rgba();
	r[3] = D(r[3], 0, 1), i[3] = D(i[3], 0, 1);
	let a = r[3] + i[3] * (1 - r[3]);
	if (a === 0) return V.rgb(0, 0, 0, 0);
	if (r[3] === 0) return V.rgb(i);
	if (i[3] === 0) return V.rgb(r);
	let o = e(r, i);
	if (r[3] === 1 && i[3] === 1) return V.rgb(o);
	for (let e = 0; e < 3; e++) o[e] = (r[3] * (1 - i[3]) * r[e] + r[3] * i[3] * D(o[e], 0, 255) + (1 - r[3]) * i[3] * i[e]) / a;
	return V.rgb(...o, a);
}, At = (e) => (t, n) => {
	let r = [];
	return r[0] = e(t[0], n[0]), r[1] = e(t[1], n[1]), r[2] = e(t[2], n[2]), r;
};
Ot.normal = kt(At((e) => e)), Ot.multiply = kt(At((e, t) => e * t / 255)), Ot.screen = kt(At((e, t) => 255 * (1 - (1 - e / 255) * (1 - t / 255)))), Ot.overlay = kt(At((e, t) => t < 128 ? 2 * e * t / 255 : 255 * (1 - 2 * (1 - e / 255) * (1 - t / 255)))), Ot.darken = kt(At((e, t) => e > t ? t : e)), Ot.lighten = kt(At((e, t) => e > t ? e : t)), Ot.dodge = kt(At((e, t) => e === 255 ? 255 : (e = t / 255 * 255 / (1 - e / 255), e > 255 ? 255 : e))), Ot.burn = kt(At((e, t) => t === 255 ? 255 : 255 * (1 - (1 - t / 255) / (e / 255))));
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/cubehelix.js
var { pow: jt, sin: Mt, cos: Nt } = Math;
function Pt(e = 300, t = -1.5, n = 1, r = 1, i = [0, 1]) {
	let a = 0, o;
	A(i) === "array" ? o = i[1] - i[0] : (o = 0, i = [i, i]);
	let s = function(s) {
		let c = I * ((e + 120) / 360 + t * s), l = jt(i[0] + o * s, r), u = (a === 0 ? n : n[0] + s * a) * l * (1 - l) / 2, d = Nt(c), f = Mt(c), p = l + u * (-.14861 * d + 1.78277 * f), m = l + u * (-.29227 * d - .90649 * f), h = l + 1.97294 * d * u;
		return V(O([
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
		return e == null ? n : (n = e, A(n) === "array" ? (a = n[1] - n[0], a === 0 && (n = n[1])) : a = 0, s);
	}, s.lightness = function(e) {
		return e == null ? i : (A(e) === "array" ? (i = e, o = e[1] - e[0]) : (i = [e, e], o = 0), s);
	}, s.scale = () => V.scale(s), s.hue(n), s;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/generator/random.js
var Ft = "0123456789abcdef", { floor: It, random: Lt } = Math, Rt = (e = Lt) => {
	let t = "#";
	for (let n = 0; n < 6; n++) t += Ft.charAt(It(e() * 16));
	return new B(t, "hex");
}, { log: zt, pow: Bt, floor: Vt, abs: Ht } = Math;
function Ut(e, t = null) {
	let n = {
		min: Number.MAX_VALUE,
		max: Number.MAX_VALUE * -1,
		sum: 0,
		values: [],
		count: 0
	};
	return A(e) === "object" && (e = Object.values(e)), e.forEach((e) => {
		t && A(e) === "object" && (e = e[t]), e != null && !isNaN(e) && (n.values.push(e), n.sum += e, e < n.min && (n.min = e), e > n.max && (n.max = e), n.count += 1);
	}), n.domain = [n.min, n.max], n.limits = (e, t) => Wt(n, e, t), n;
}
function Wt(e, t = "equal", n = 7) {
	A(e) == "array" && (e = Ut(e));
	let { min: r, max: i } = e, a = e.values.sort((e, t) => e - t);
	if (n === 1) return [r, i];
	let o = [];
	if (t.substr(0, 1) === "c" && (o.push(r), o.push(i)), t.substr(0, 1) === "e") {
		o.push(r);
		for (let e = 1; e < n; e++) o.push(r + e / n * (i - r));
		o.push(i);
	} else if (t.substr(0, 1) === "l") {
		if (r <= 0) throw Error("Logarithmic scales are only possible for values > 0");
		let e = Math.LOG10E * zt(r), t = Math.LOG10E * zt(i);
		o.push(r);
		for (let r = 1; r < n; r++) o.push(Bt(10, e + r / n * (t - e)));
		o.push(i);
	} else if (t.substr(0, 1) === "q") {
		o.push(r);
		for (let e = 1; e < n; e++) {
			let t = (a.length - 1) * e / n, r = Vt(t);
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
					let n = Ht(d[e] - t);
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
var Gt = (e, t) => {
	e = new B(e), t = new B(t);
	let n = e.luminance(), r = t.luminance();
	return n > r ? (n + .05) / (r + .05) : (r + .05) / (n + .05);
}, Kt = .027, qt = 5e-4, Jt = .1, Yt = 1.14, Xt = .022, Zt = 1.414, Qt = (e, t) => {
	e = new B(e), t = new B(t), e.alpha() < 1 && (e = Oe(t, e, e.alpha(), "rgb"));
	let n = $t(...e.rgb()), r = $t(...t.rgb()), i = n >= Xt ? n : n + (Xt - n) ** +Zt, a = r >= Xt ? r : r + (Xt - r) ** +Zt, o = a ** .56 - i ** .57, s = a ** .65 - i ** .62, c = Math.abs(a - i) < qt ? 0 : i < a ? o * Yt : s * Yt;
	return (Math.abs(c) < Jt ? 0 : c > 0 ? c - Kt : c + Kt) * 100;
};
function $t(e, t, n) {
	return .2126729 * (e / 255) ** 2.4 + .7151522 * (t / 255) ** 2.4 + .072175 * (n / 255) ** 2.4;
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/delta-e.js
var { sqrt: en, pow: G, min: tn, max: nn, atan2: rn, abs: an, cos: on, sin: sn, exp: cn, PI: ln } = Math;
function un(e, t, n = 1, r = 1, i = 1) {
	var a = function(e) {
		return 360 * e / (2 * ln);
	}, o = function(e) {
		return 2 * ln * e / 360;
	};
	e = new B(e), t = new B(t);
	let [s, c, l] = Array.from(e.lab()), [u, d, f] = Array.from(t.lab()), p = (s + u) / 2, m = (en(G(c, 2) + G(l, 2)) + en(G(d, 2) + G(f, 2))) / 2, h = .5 * (1 - en(G(m, 7) / (G(m, 7) + G(25, 7)))), g = c * (1 + h), _ = d * (1 + h), v = en(G(g, 2) + G(l, 2)), y = en(G(_, 2) + G(f, 2)), b = (v + y) / 2, x = a(rn(l, g)), S = a(rn(f, _)), C = x >= 0 ? x : x + 360, w = S >= 0 ? S : S + 360, T = an(C - w) > 180 ? (C + w + 360) / 2 : (C + w) / 2, ee = 1 - .17 * on(o(T - 30)) + .24 * on(o(2 * T)) + .32 * on(o(3 * T + 6)) - .2 * on(o(4 * T - 63)), E = w - C;
	E = an(E) <= 180 ? E : w <= C ? E + 360 : E - 360, E = 2 * en(v * y) * sn(o(E) / 2);
	let te = u - s, D = y - v, O = 1 + .015 * G(p - 50, 2) / en(20 + G(p - 50, 2)), k = 1 + .045 * b, A = 1 + .015 * b * ee, j = 30 * cn(-G((T - 275) / 25, 2)), M = -(2 * en(G(b, 7) / (G(b, 7) + G(25, 7)))) * sn(2 * o(j));
	return nn(0, tn(100, en(G(te / (n * O), 2) + G(D / (r * k), 2) + G(E / (i * A), 2) + M * (D / (r * k)) * (E / (i * A)))));
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/distance.js
function dn(e, t, n = "lab") {
	e = new B(e), t = new B(t);
	let r = e.get(n), i = t.get(n), a = 0;
	for (let e in r) {
		let t = (r[e] || 0) - (i[e] || 0);
		a += t * t;
	}
	return Math.sqrt(a);
}
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/utils/valid.js
var fn = (...e) => {
	try {
		return new B(...e), !0;
	} catch {
		return !1;
	}
}, pn = {
	cool() {
		return xt([V.hsl(180, 1, .9), V.hsl(250, .7, .4)]);
	},
	hot() {
		return xt([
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
}, mn = {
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
}, hn = Object.keys(mn), gn = new Map(hn.map((e) => [e.toLowerCase(), e])), _n = typeof Proxy == "function" ? new Proxy(mn, {
	get(e, t) {
		let n = t.toLowerCase();
		if (gn.has(n)) return e[gn.get(n)];
	},
	getOwnPropertyNames() {
		return Object.getOwnPropertyNames(hn);
	}
}) : mn, vn = (...e) => {
	e = j(e, "cmyk");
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
}, { max: yn } = Math, bn = (...e) => {
	let [t, n, r] = j(e, "rgb");
	t /= 255, n /= 255, r /= 255;
	let i = 1 - yn(t, yn(n, r)), a = i < 1 ? 1 / (1 - i) : 0;
	return [
		(1 - t - i) * a,
		(1 - n - i) * a,
		(1 - r - i) * a,
		i
	];
};
B.prototype.cmyk = function() {
	return bn(this._rgb);
}, Object.assign(V, { cmyk: (...e) => new B(...e, "cmyk") }), z.format.cmyk = vn, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "cmyk"), A(e) === "array" && e.length === 4) return "cmyk";
	}
});
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/css/hsl2css.js
var xn = (...e) => {
	let t = j(e, "hsla"), n = M(e) || "lsa";
	return t[0] = F(t[0] || 0) + "deg", t[1] = F(t[1] * 100) + "%", t[2] = F(t[2] * 100) + "%", n === "hsla" || t.length > 3 && t[3] < 1 ? (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "hsla") : t.length = 3, `${n.substr(0, 3)}(${t.join(" ")})`;
}, Sn = (...e) => {
	let t = j(e, "lab"), n = M(e) || "lab";
	return t[0] = F(t[0]) + "%", t[1] = F(t[1]), t[2] = F(t[2]), n === "laba" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lab(${t.join(" ")})`;
}, Cn = (...e) => {
	let t = j(e, "lch"), n = M(e) || "lab";
	return t[0] = F(t[0]) + "%", t[1] = F(t[1]), t[2] = isNaN(t[2]) ? "none" : F(t[2]) + "deg", n === "lcha" || t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `lch(${t.join(" ")})`;
}, wn = (...e) => {
	let t = j(e, "lab");
	return t[0] = F(t[0] * 100) + "%", t[1] = re(t[1]), t[2] = re(t[2]), t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklab(${t.join(" ")})`;
}, Tn = (...e) => {
	let [t, n, r, ...i] = j(e, "rgb"), [a, o, s] = ut(t, n, r), [c, l, u] = Le(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, En = (...e) => {
	let t = j(e, "lch");
	return t[0] = F(t[0] * 100) + "%", t[1] = re(t[1]), t[2] = isNaN(t[2]) ? "none" : F(t[2]) + "deg", t.length > 3 && t[3] < 1 ? t[3] = "/ " + (t.length > 3 ? t[3] : 1) : t.length = 3, `oklch(${t.join(" ")})`;
}, { round: Dn } = Math, On = (...e) => {
	let t = j(e, "rgba"), n = M(e) || "rgb";
	if (n.substr(0, 3) === "hsl") return xn(tt(t), n);
	if (n.substr(0, 3) === "lab") {
		let e = me();
		pe("d50");
		let r = Sn(ye(t), n);
		return pe(e), r;
	}
	if (n.substr(0, 3) === "lch") {
		let e = me();
		pe("d50");
		let r = Cn(Re(t), n);
		return pe(e), r;
	}
	return n.substr(0, 5) === "oklab" ? wn(ut(t)) : n.substr(0, 5) === "oklch" ? En(Tn(t)) : (t[0] = Dn(t[0]), t[1] = Dn(t[1]), t[2] = Dn(t[2]), (n === "rgba" || t.length > 3 && t[3] < 1) && (t[3] = "/ " + (t.length > 3 ? t[3] : 1), n = "rgba"), `${n.substr(0, 3)}(${t.slice(0, n === "rgb" ? 3 : 4).join(" ")})`);
}, kn = (...e) => {
	e = j(e, "lch");
	let [t, n, r, ...i] = e, [a, o, s] = je(t, n, r), [c, l, u] = ct(a, o, s);
	return [
		c,
		l,
		u,
		...i.length > 0 && i[0] < 1 ? [i[0]] : []
	];
}, An = "((?:-?\\d+)|(?:-?\\d+(?:\\.\\d+)?)%|none)", jn = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%?)|none)", Mn = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)%)|none)", Nn = "\\s*", Pn = "\\s+", Fn = "\\s*,\\s*", In = "((?:-?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:deg)?)|none)", Ln = "\\s*(?:\\/\\s*((?:[01]|[01]?\\.\\d+)|\\d+(?:\\.\\d+)?%))?", Rn = RegExp("^rgba?\\(" + Nn + [
	An,
	An,
	An
].join(Pn) + Ln + "\\)$"), zn = RegExp("^rgb\\(" + Nn + [
	An,
	An,
	An
].join(Fn) + Nn + "\\)$"), Bn = RegExp("^rgba\\(" + Nn + [
	An,
	An,
	An,
	jn
].join(Fn) + Nn + "\\)$"), Vn = RegExp("^hsla?\\(" + Nn + [
	In,
	Mn,
	Mn
].join(Pn) + Ln + "\\)$"), Hn = RegExp("^hsl?\\(" + Nn + [
	In,
	Mn,
	Mn
].join(Fn) + Nn + "\\)$"), Un = /^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/, Wn = RegExp("^lab\\(" + Nn + [
	jn,
	jn,
	jn
].join(Pn) + Ln + "\\)$"), Gn = RegExp("^lch\\(" + Nn + [
	jn,
	jn,
	In
].join(Pn) + Ln + "\\)$"), Kn = RegExp("^oklab\\(" + Nn + [
	jn,
	jn,
	jn
].join(Pn) + Ln + "\\)$"), qn = RegExp("^oklch\\(" + Nn + [
	jn,
	jn,
	In
].join(Pn) + Ln + "\\)$"), { round: Jn } = Math, Yn = (e) => e.map((e, t) => t <= 2 ? D(Jn(e), 0, 255) : e), K = (e, t = 0, n = 100, r = !1) => (typeof e == "string" && e.endsWith("%") && (e = parseFloat(e.substring(0, e.length - 1)) / 100, e = r ? t + (e + 1) * .5 * (n - t) : t + e * (n - t)), +e), q = (e, t) => e === "none" ? t : e, Xn = (e) => {
	if (e = e.toLowerCase().trim(), e === "transparent") return [
		0,
		0,
		0,
		0
	];
	let t;
	if (z.format.named) try {
		return z.format.named(e);
	} catch {}
	if ((t = e.match(Rn)) || (t = e.match(zn))) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +K(q(e[t], 0), 0, 255);
		e = Yn(e);
		let n = t[4] === void 0 ? 1 : +K(t[4], 0, 1);
		return e[3] = n, e;
	}
	if (t = e.match(Bn)) {
		let e = t.slice(1, 4);
		for (let t = 0; t < 3; t++) e[t] = +K(q(e[t], 0), 0, 255);
		return e = Yn(e), e[3] = +K(q(t[4], 0), 0, 1), e;
	}
	if ((t = e.match(Vn)) || (t = e.match(Hn))) {
		let e = t.slice(1, 4);
		e[0] = +q(e[0].replace("deg", ""), 0), e[1] = K(q(e[1], 0), 0, 100) * .01, e[2] = K(q(e[2], 0), 0, 100) * .01;
		let n = Yn(et(e));
		return n[3] = t[4] === void 0 ? 1 : +K(t[4], 0, 1), n;
	}
	if (t = e.match(Un)) {
		let e = t.slice(1, 4);
		e[1] *= .01, e[2] *= .01;
		let n = et(e);
		for (let e = 0; e < 3; e++) n[e] = Jn(n[e]);
		return n[3] = +t[4], n;
	}
	if (t = e.match(Wn)) {
		let e = t.slice(1, 4);
		e[0] = K(q(e[0], 0), 0, 100), e[1] = K(q(e[1], 0), -125, 125, !0), e[2] = K(q(e[2], 0), -125, 125, !0);
		let n = me();
		pe("d50");
		let r = Yn(he(e));
		return pe(n), r[3] = t[4] === void 0 ? 1 : +K(t[4], 0, 1), r;
	}
	if (t = e.match(Gn)) {
		let e = t.slice(1, 4);
		e[0] = K(q(e[0], 0), 0, 100), e[1] = K(q(e[1], 0), 0, 150, !1), e[2] = +q(e[2].replace("deg", ""), 0);
		let n = me();
		pe("d50");
		let r = Yn(Me(e));
		return pe(n), r[3] = t[4] === void 0 ? 1 : +K(t[4], 0, 1), r;
	}
	if (t = e.match(Kn)) {
		let e = t.slice(1, 4);
		e[0] = K(q(e[0], 0), 0, 1), e[1] = K(q(e[1], 0), -.4, .4, !0), e[2] = K(q(e[2], 0), -.4, .4, !0);
		let n = Yn(ct(e));
		return n[3] = t[4] === void 0 ? 1 : +K(t[4], 0, 1), n;
	}
	if (t = e.match(qn)) {
		let e = t.slice(1, 4);
		e[0] = K(q(e[0], 0), 0, 1), e[1] = K(q(e[1], 0), 0, .4, !1), e[2] = +q(e[2].replace("deg", ""), 0);
		let n = Yn(kn(e));
		return n[3] = t[4] === void 0 ? 1 : +K(t[4], 0, 1), n;
	}
};
Xn.test = (e) => Rn.test(e) || Vn.test(e) || Wn.test(e) || Gn.test(e) || Kn.test(e) || qn.test(e) || zn.test(e) || Bn.test(e) || Hn.test(e) || Un.test(e) || e === "transparent", B.prototype.css = function(e) {
	return On(this._rgb, e);
}, V.css = (...e) => new B(...e, "css"), z.format.css = Xn, z.autodetect.push({
	p: 5,
	test: (e, ...t) => {
		if (!t.length && A(e) === "string" && Xn.test(e)) return "css";
	}
}), z.format.gl = (...e) => {
	let t = j(e, "rgba");
	return t[0] *= 255, t[1] *= 255, t[2] *= 255, t;
}, V.gl = (...e) => new B(...e, "gl"), B.prototype.gl = function() {
	let e = this._rgb;
	return [
		e[0] / 255,
		e[1] / 255,
		e[2] / 255,
		e[3]
	];
}, B.prototype.hex = function(e) {
	return ue(this._rgb, e);
}, V.hex = (...e) => new B(...e, "hex"), z.format.hex = ce, z.autodetect.push({
	p: 4,
	test: (e, ...t) => {
		if (!t.length && A(e) === "string" && [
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
var { log: Zn } = Math, Qn = (e) => {
	let t = e / 100, n, r, i;
	return t < 66 ? (n = 255, r = t < 6 ? 0 : -155.25485562709179 - .44596950469579133 * (r = t - 2) + 104.49216199393888 * Zn(r), i = t < 20 ? 0 : -254.76935184120902 + .8274096064007395 * (i = t - 10) + 115.67994401066147 * Zn(i)) : (n = 351.97690566805693 + .114206453784165 * (n = t - 55) - 40.25366309332127 * Zn(n), r = 325.4494125711974 + .07943456536662342 * (r = t - 50) - 28.0852963507957 * Zn(r), i = 255), [
		n,
		r,
		i,
		1
	];
}, { round: $n } = Math, er = (...e) => {
	let t = j(e, "rgb"), n = t[0], r = t[2], i = 1e3, a = 4e4, o;
	for (; a - i > .4;) {
		o = (a + i) * .5;
		let e = Qn(o);
		e[2] / e[0] >= r / n ? a = o : i = o;
	}
	return $n(o);
};
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/src/io/temp/index.js
B.prototype.temp = B.prototype.kelvin = B.prototype.temperature = function() {
	return er(this._rgb);
};
var tr = (...e) => new B(...e, "temp");
// node_modules/.pnpm/chroma-js@3.3.0/node_modules/chroma-js/index.js
Object.assign(V, {
	temp: tr,
	kelvin: tr,
	temperature: tr
}), z.format.temp = z.format.kelvin = z.format.temperature = Qn, B.prototype.oklch = function() {
	return Tn(this._rgb);
}, Object.assign(V, { oklch: (...e) => new B(...e, "oklch") }), z.format.oklch = kn, z.autodetect.push({
	p: 2,
	test: (...e) => {
		if (e = j(e, "oklch"), A(e) === "array" && e.length === 3) return "oklch";
	}
}), Object.assign(V, {
	analyze: Ut,
	average: vt,
	bezier: Tt,
	blend: Ot,
	brewer: _n,
	Color: B,
	colors: H,
	contrast: Gt,
	contrastAPCA: Qt,
	cubehelix: Pt,
	deltaE: un,
	distance: dn,
	input: z,
	interpolate: Oe,
	limits: Wt,
	mix: Oe,
	random: Rt,
	scale: xt,
	scales: pn,
	valid: fn
});
var J = V, nr = "#ffffff", rr = "#000000", ir = "theme-light", ar = "theme-dark", or = {
	foreground: "rgb(255, 255, 255)",
	foregroundDiminished: "rgb(178, 178, 178)",
	foregroundDisabled: "rgb(122, 122, 122)",
	foregroundDarker: "rgb(255, 255, 255)",
	foregroundDarkerDiminished: "rgb(178, 178, 178)",
	foregroundDarkerDisabled: "rgb(122, 122, 122)"
}, sr = {
	[ir]: "rgb(248, 244, 241)",
	[ar]: "rgb(40, 42, 48)"
};
function cr(e) {
	try {
		let [t, n, r] = J(e).oklch();
		return J.oklch(t * .85, n * 1.2, Number.isNaN(r) ? 0 : r).css("rgb");
	} catch {
		return e;
	}
}
var lr = 90, ur = 75, dr = 60, fr = 45, pr = 30;
function mr(e) {
	switch (e) {
		case "body-high-contrast": return lr;
		case "headline": return fr;
		case "large": return dr;
		case "minimum": return pr;
		default: return ur;
	}
}
function hr(e, t) {
	try {
		let n = J.contrastAPCA(e, t);
		return Math.abs(n);
	} catch {
		return 0;
	}
}
function gr(e, t = rr, n = nr) {
	let r = hr(n, e), i = hr(t, e);
	return r >= i ? {
		foregroundColor: n,
		themeClass: ar,
		contrastLc: r
	} : {
		foregroundColor: t,
		themeClass: ir,
		contrastLc: i
	};
}
function _r(e, t, n, r = !1) {
	try {
		let i = J(e), [a, o, s] = i.lch(), c = (e) => r ? hr(e.hex(), t) : hr(t, e.hex()), l = (e) => {
			let t = e ? a : 0, r = e ? 100 : a, l = i, u = c(i);
			for (let i = 0; i < 20; i++) {
				let i = (t + r) / 2, a = Number.isNaN(s) ? J.lch(i, o, 0) : J.lch(i, o, s), d = c(a);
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
			m = Number.isNaN(s) ? J.lch(t, e, 0) : J.lch(t, e, s);
		}
		return m.css("rgb");
	} catch {
		try {
			return J(e).css("rgb");
		} catch {
			return e;
		}
	}
}
function vr(e, t = rr, n = {}) {
	let { level: r = "body", adjustBackgroundColor: i = !0, adjustForegroundColor: a = !1 } = n;
	if (!J.valid(e)) return {
		backgroundColor: e,
		foregroundColor: t,
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: 0,
		themeClass: ir,
		passesContrast: !1
	};
	let o = mr(r), { foregroundColor: s, themeClass: c, contrastLc: l } = gr(e, t), u = l >= o;
	if (u || !i && !a) return {
		backgroundColor: J(e).css("rgb"),
		foregroundColor: J(s).css("rgb"),
		wasBackgroundColorAdjusted: !1,
		wasForegroundColorAdjusted: !1,
		contrastLc: l,
		themeClass: c,
		passesContrast: u
	};
	let d = e, f = s;
	i && (d = _r(e, s, o, !1)), a && (f = _r(s, e, o, !0));
	let p = hr(f, d);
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
function yr(e, t, n, r) {
	let i = mr(n);
	try {
		if (!J.valid(e) || !J.valid(t)) return t;
		if (hr(t, e) >= i) return J(t).css("rgb");
		let n = _r(t, e, i, !0);
		if (r) {
			let [, e, r] = J(t).oklch(), [i] = J(n).oklch();
			n = J.oklch(i, e, Number.isNaN(r) ? 0 : r).css("rgb");
		}
		return n;
	} catch {
		return t;
	}
}
function br(e, t = rr, n = nr, r = {}) {
	let { level: i = "body" } = r, a = mr(i);
	if (!J.valid(e)) return {
		passesWithLightText: !1,
		passesWithDarkText: !1,
		contrastWithLight: 0,
		contrastWithDark: 0,
		minRequired: a
	};
	let o = hr(n, e), s = hr(t, e);
	return {
		passesWithLightText: o >= a,
		passesWithDarkText: s >= a,
		contrastWithLight: o,
		contrastWithDark: s,
		minRequired: a
	};
}
// src/projeto-rpg/theme/styles-provider.ts
var xr = {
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
function Sr(e) {
	return e == null || e.trim() === "";
}
function Cr(e) {
	return `url("${e.replaceAll("\"", "\\\"")}")`;
}
var wr = class {
	static worldSettingIdentifierKey = "--tidy5e-sheet-world-setting";
	static sheetSettingIdentifierKey(e, t) {
		return `--tidy5e-sheet-sheet-setting-${(t ?? e.id).replaceAll(/[^a-zA-Z0-9_-]/g, "-")}`;
	}
	static themeSettingIdentifierValue(e) {
		return `tidy5e-sheet-theme-setting-${e}`;
	}
	static create(e, t = {}) {
		let { doc: n, idOverride: r } = t, i = this.getSelectorPrefix(n, r);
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
		if (Sr(t.accentColor)) return [];
		let i = vr(t.accentColor), a = this.getDeclarationKeyRule("accentColor", n, r), o = t.accentColor, s = i.themeClass === "theme-dark" ? ar : ir, c = cr(o), l = sr[s], u = [
			a,
			{
				property: xr.themeColor,
				value: o
			},
			{
				property: xr.themeColorHighlight,
				value: yr(l, t.accentColor, "minimum", !0)
			},
			{
				property: xr.themeForeground,
				value: yr(o, or.foreground, "body")
			},
			{
				property: xr.themeForegroundDiminished,
				value: yr(o, or.foregroundDiminished, "headline")
			},
			{
				property: xr.themeForegroundDisabled,
				value: yr(o, or.foregroundDisabled, "minimum")
			},
			{
				property: xr.themeForegroundDarker,
				value: yr(c, or.foregroundDarker, "body")
			},
			{
				property: xr.themeForegroundDarkerDiminished,
				value: yr(c, or.foregroundDarkerDiminished, "headline")
			},
			{
				property: xr.themeForegroundDarkerDisabled,
				value: yr(c, or.foregroundDarkerDisabled, "minimum")
			}
		];
		return [{
			identifier: `${a.property}: "${a.value}"`,
			selector: e,
			ruleset: u
		}];
	}
	static getHeaderBackgroundColorDeclarations(e, t, n, r) {
		if (Sr(t.headerBackgroundColor)) return [];
		let i = this.getDeclarationKeyRule("headerBackgroundColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: xr.themeHeaderColor,
				value: t.headerBackgroundColor
			}]
		}];
	}
	static getActorHeaderBackgroundDeclarations(e, t, n, r) {
		if (!t.useHeaderBackground || Sr(t.actorHeaderBackground)) return [];
		let i = this.getDeclarationKeyRule("actorHeaderBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sheet-header-bg",
				value: Cr(t.actorHeaderBackground)
			}]
		}];
	}
	static getItemSidebarBackgroundDeclarations(e, t, n, r) {
		if (Sr(t.itemSidebarBackground)) return [];
		let i = this.getDeclarationKeyRule("itemSidebarBackground", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: "--t5e-sidebar-bg",
				value: Cr(t.itemSidebarBackground)
			}]
		}];
	}
	static getHeaderColorDeclarations(e, t, n, r) {
		if (Sr(t.headerColor)) return [];
		let i = this.getDeclarationKeyRule("headerColor", n, r);
		return [{
			identifier: `${i.property}: "${i.value}"`,
			selector: e,
			ruleset: [i, {
				property: xr.themeHeaderColor,
				value: t.headerColor
			}]
		}];
	}
	static getRarityColorsDeclarations(e, t, n, r) {
		return Object.entries(t.rarityColors ?? {}).filter(([, e]) => !Sr(e)).map(([t, i]) => {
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
		return Object.entries(t.spellPreparationMethodColors ?? {}).filter(([, e]) => !Sr(e)).map(([t, i]) => {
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
	static getSelectorPrefix(e, t) {
		return t ? `#${t}` : e?.sheetElementId ? `#${e.sheetElementId}` : e ? `[data-tidy-sheet-id="${e.id}"]` : ".tidy5e-sheet.application";
	}
}, Tr = "tidy5e:projeto-rpg:world-themes", Er = "tidy5e:projeto-rpg:sheet-theme:", Dr = [
	"common",
	"uncommon",
	"rare",
	"veryrare",
	"legendary",
	"artifact"
], Or = [
	"spell",
	"pact",
	"atwill",
	"innate",
	"ritual",
	"always"
], kr = class e {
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
	getWorldThemes() {
		try {
			let e = globalThis.localStorage?.getItem(Tr);
			if (!e) return {};
			let t = JSON.parse(e);
			return typeof t == "object" && t ? t : {};
		} catch {
			return {};
		}
	}
	saveWorldThemes(e) {
		try {
			globalThis.localStorage?.setItem(Tr, JSON.stringify(e));
		} catch {}
		this.applyWorldTheme(), this.notify();
	}
	upsertWorldTheme(e) {
		let t = this.getWorldThemes();
		t[e.id] = e, this.saveWorldThemes(t);
	}
	removeWorldTheme(e) {
		let t = this.getWorldThemes();
		delete t[e], this.saveWorldThemes(t);
	}
	getWorldTheme(t) {
		let n = Object.values(this.getWorldThemes()).sort((e, t) => e.sort - t.sort), r = n.find((e) => e.isWorldDefault), i = e.getDefaultThemeSettings(r?.settings);
		if (!t) return i;
		for (let e of n) if (!e.isWorldDefault && !(e.documentNames && e.documentNames.length > 0 && t.documentName && !e.documentNames.includes(t.documentName)) && !(e.types && e.types.length > 0 && t.type && !e.types.includes(t.type))) return Ar(i, e.settings);
		return i;
	}
	getRawSheetThemeSettings(e) {
		try {
			let t = globalThis.localStorage?.getItem(`${Er}${e}`);
			if (!t) return {};
			let n = JSON.parse(t);
			return typeof n == "object" && n ? n : {};
		} catch {
			return {};
		}
	}
	saveSheetThemeSettings(e, t) {
		try {
			globalThis.localStorage?.setItem(`${Er}${e.id}`, JSON.stringify(t));
		} catch {}
		this.applySheetTheme({ doc: e }), this.notify(e.id);
	}
	clearSheetThemeSettings(e) {
		try {
			globalThis.localStorage?.removeItem(`${Er}${e.id}`);
		} catch {}
		this.declarationsByScope.delete(e.id), this.flushStylesheet(), this.notify(e.id);
	}
	getSheetThemeSettings(t = {}) {
		let n = t.applyWorldThemeSetting ?? !0 ? this.getWorldTheme(t.doc) : e.getDefaultThemeSettings(t.alternateDefaults);
		if (t.doc?.parentId) {
			let e = this.getRawSheetThemeSettings(t.doc.parentId);
			n = Ar(n, e);
		}
		let r = t.settingsOverride ?? (t.doc ? this.getRawSheetThemeSettings(t.doc.id) : {});
		return Ar(n, r);
	}
	applyWorldTheme() {
		let e = this.getWorldTheme(), t = wr.create(e, {});
		this.declarationsByScope.set("__world__", t), this.flushStylesheet();
	}
	applySheetTheme(e) {
		let t = this.getSheetThemeSettings(e), n = wr.create(t, e), r = e.idOverride ?? e.doc?.id ?? "__world__";
		this.declarationsByScope.set(r, n), this.flushStylesheet();
	}
	buildCssText() {
		let e = [];
		for (let t of Dr) e.push(`.tidy5e-sheet .rarity.${t} { --t5e-item-color: var(--t5e-color-rarity-${t}); }`);
		for (let t of Or) e.push(`.tidy5e-sheet .method-${t} { --t5e-method-color: var(--t5e-color-spellcasting-${t}); }`);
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
function Ar(e, t) {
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
var Y = kr.getInstance();
function jr(e) {
	let [t, n] = s(() => (Y.ensureInitialized(), Y.getSheetThemeSettings({ doc: e })));
	return r(() => (Y.ensureInitialized(), e && Y.applySheetTheme({ doc: e }), n(Y.getSheetThemeSettings({ doc: e })), Y.subscribe((t) => {
		t && e && t !== e.id && t !== e.parentId || (e && Y.applySheetTheme({ doc: e }), n(Y.getSheetThemeSettings({ doc: e })));
	})), [
		e?.id,
		e?.documentName,
		e?.type,
		e?.parentId,
		e?.sheetElementId
	]), t;
}
// src/projeto-rpg/ProjetoRpgTidyApi.ts
var Mr = class e {
	static _instance;
	constants = h;
	adapter;
	theme = Y;
	settings = w;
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
	constructor(e = _()) {
		this.adapter = new y(e);
	}
	static getInstance() {
		return e._instance ??= new e(), e._instance;
	}
	setHostBridge(e) {
		this.adapter.setHostBridge(e);
	}
	getHostBridge() {
		return this.adapter.getHostBridge();
	}
	markReady() {
		this.initialized = !0;
		for (let e of this.readyListeners) e(this);
	}
	onReady(e) {
		return this.initialized ? (e(this), () => {}) : (this.readyListeners.add(e), () => {
			this.readyListeners.delete(e);
		});
	}
	getSheetPartSelector(e) {
		return `[${m.SHEET_PART_ATTRIBUTE}="${e}"]`;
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
		this.characterTabs.some((t) => t.id === e.id) || this.characterTabs.push(e);
	}
	getRegisteredCharacterTabs() {
		return this.characterTabs;
	}
	registerCharacterContent(e) {
		this.characterContent.some((t) => t.id === e.id) || this.characterContent.push(e);
	}
	getRegisteredCharacterContent() {
		return this.characterContent;
	}
	registerNpcTab(e) {
		this.npcTabs.some((t) => t.id === e.id) || this.npcTabs.push(e);
	}
	getRegisteredNpcTabs() {
		return this.npcTabs;
	}
	registerItemTab(e) {
		this.itemTabs.some((t) => t.id === e.id) || this.itemTabs.push(e);
	}
	getRegisteredItemTabs() {
		return this.itemTabs;
	}
	registerContainerTab(e) {
		this.containerTabs.some((t) => t.id === e.id) || this.containerTabs.push(e);
	}
	getRegisteredContainerTabs() {
		return this.containerTabs;
	}
	registerGroupTab(e) {
		this.groupTabs.some((t) => t.id === e.id) || this.groupTabs.push(e);
	}
	getRegisteredGroupTabs() {
		return this.groupTabs;
	}
	registerEncounterTab(e) {
		this.encounterTabs.some((t) => t.id === e.id) || this.encounterTabs.push(e);
	}
	getRegisteredEncounterTabs() {
		return this.encounterTabs;
	}
	registerVehicleTab(e) {
		this.vehicleTabs.some((t) => t.id === e.id) || this.vehicleTabs.push(e);
	}
	getRegisteredVehicleTabs() {
		return this.vehicleTabs;
	}
	registerFactionTab(e) {
		this.factionTabs.some((t) => t.id === e.id) || this.factionTabs.push(e);
	}
	getRegisteredFactionTabs() {
		return this.factionTabs;
	}
	registerHeaderControl(e) {
		this.headerControls.some((t) => t.id === e.id) || this.headerControls.push(e);
	}
	getRegisteredHeaderControls() {
		return this.headerControls;
	}
	useDefaultSheet(e, t = !0) {
		this.config.defaultSheets[e] = t;
	}
	loadCharacterSheet(e) {
		return this.adapter.getHostBridge().characterSheet(e);
	}
	loadMonsterBlock(e) {
		let t = this.adapter.getHostBridge();
		return t.monsterBlock ? t.monsterBlock(e) : Promise.resolve({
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
}, Nr = Mr.getInstance(), Pr = [
	"str",
	"dex",
	"con",
	"int",
	"wis",
	"cha"
], Fr = [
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
], Ir = [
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
], Lr = 6, X = {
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
}, Rr = {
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
}, zr = {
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
}, Br = {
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
}, Vr = {
	blindsight: "Percepção às Cegas",
	darkvision: "Visão no Escuro",
	tremorsense: "Sentido Sísmico",
	truesight: "Visão Verdadeira"
}, Hr = {
	tiny: "Miúdo",
	small: "Pequeno",
	medium: "Médio",
	large: "Grande",
	huge: "Enorme",
	gargantuan: "Imenso"
}, Ur = {
	simple: "Armas simples",
	martial: "Armas marciais",
	light: "Armaduras leves",
	medium: "Armaduras médias",
	heavy: "Armaduras pesadas",
	shield: "Escudos",
	shields: "Escudos"
};
function Wr(e) {
	return Ir.includes(e);
}
function Z(e) {
	let t = e.replaceAll("_", " ");
	return t.charAt(0).toUpperCase() + t.slice(1);
}
function Q(e, t) {
	return t[e] ?? Ur[e] ?? Z(e);
}
function Gr(e) {
	return e < 0 ? `−${-e}` : `+${e}`;
}
function Kr(e) {
	return zr[e] ?? Z(e);
}
function qr(e) {
	return Br[e] ?? Z(e);
}
function Jr(e) {
	return Vr[e] ?? Z(e);
}
function Yr(e) {
	return Hr[e] ?? Z(e);
}
function Xr(e, t) {
	return Math.max(0, e - t.damage);
}
function Zr(e, t) {
	return e.map(({ die: e, count: n }) => {
		let r = Math.max(0, t[String(e)] ?? 0);
		return {
			die: e,
			count: n,
			available: Math.max(0, n - r)
		};
	});
}
function Qr(e) {
	if (!e) return [];
	if (e.blinded) {
		let t = ["Cego (sentidos visuais desativados)"];
		return e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), t;
	}
	let t = [e.normalRangeFeet === null ? "Visão normal: ilimitada (na luz)" : `Visão normal: ${e.normalRangeFeet} ft`];
	return e.darkvisionFeet > 0 && t.push(`Visão no Escuro: ${e.darkvisionFeet} ft (P&B na escuridão)`), e.magicalDarknessVisionFeet > 0 && t.push(`Escuridão mágica: ${e.magicalDarknessVisionFeet} ft`), e.blindsightFeet > 0 && t.push(`Percepção às Cegas: ${e.blindsightFeet} ft`), e.tremorsenseFeet > 0 && t.push(`Sentido Sísmico: ${e.tremorsenseFeet} ft`), e.truesightFeet > 0 && t.push(`Visão Verdadeira: ${e.truesightFeet} ft`), t;
}
function $r(e) {
	return (e.combat?.combatants ?? []).map((t) => ({
		tokenId: t.tokenId,
		name: e.tokens[t.tokenId]?.name ?? "Fora da visão"
	}));
}
// src/projeto-rpg/TidyHeader.tsx
var ei = [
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
], ti = [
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
function ni({ ctx: e, activeTab: t, onSelectTab: n, customTabs: i = [], sidebarExpanded: a, onToggleSidebar: c, onOpenScoreEditor: f }) {
	let { character: p, sheet: m, canEdit: h, unlocked: g, actions: _, setDetail: v } = e, [y, b] = s(p.name), [x, S] = s(p.name);
	x !== p.name && (S(p.name), b(p.name));
	let [C, w] = s(!1), [T, ee] = s(String(e.hp.value)), E = o(null), [te, D] = s(!1), [O, k] = s(String(e.hp.temp)), [A, j] = s("0"), M = o(null), [N, P] = s(!1), ne = () => {
		ee(String(e.hp.value)), w(!0);
	}, F = () => {
		k(String(e.hp.temp)), D(!0);
	};
	r(() => {
		C && (E.current?.focus(), E.current?.select());
	}, [C]), r(() => {
		te && (M.current?.focus(), M.current?.select());
	}, [te]);
	let re = () => {
		w(!1), T.trim() !== String(e.hp.value) && _.applyHpValue(T);
	}, I = () => {
		O.trim() !== String(e.hp.temp) && _.applyTempHp(O), D(!1);
	}, ie = p.deathSaves.dead || e.hp.value === 0 && e.hp.max > 0 && p.deathSaves.failures >= 3 && p.deathSaves.successes < 3, L = p.inspiration !== null, ae = p.heroicInspiration === !0;
	return /* @__PURE__ */ d("header", {
		className: "sheet-header flexcol theme-dark",
		children: [/* @__PURE__ */ d("div", {
			className: "sheet-header-content flexrow",
			children: [/* @__PURE__ */ d("div", {
				className: "actor-details-container flexcol",
				children: [/* @__PURE__ */ d("div", {
					className: "actor-context-row flexrow",
					children: [/* @__PURE__ */ d("div", {
						className: "flexcol flex1",
						children: [/* @__PURE__ */ d("div", {
							className: "actor-details-name-row",
							"data-tidy-sheet-part": "name-header-row",
							children: [g && h ? /* @__PURE__ */ u("input", {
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
									e.key === "Enter" ? e.currentTarget.blur() : e.key === "Escape" && (b(p.name), e.currentTarget.blur());
								}
							}) : /* @__PURE__ */ u("h1", {
								className: "actor-name flex1",
								"data-tidy-sheet-part": "actor-name",
								title: p.name,
								children: /* @__PURE__ */ u("span", { children: p.name })
							}), h && /* @__PURE__ */ d("div", {
								className: "sheet-header-actions flexrow",
								"data-tidy-sheet-part": "sheet-header-actions-container",
								children: [/* @__PURE__ */ u("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso curto" : "Descanso curto (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso curto",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										_.startRest("short");
									},
									children: /* @__PURE__ */ u("i", { className: "fas fa-utensils" })
								}), /* @__PURE__ */ u("button", {
									type: "button",
									className: "button button-icon-only button-gold",
									title: e.isGm ? "Iniciar descanso longo" : "Descanso longo (somente o mestre inicia descansos na mesa)",
									"aria-label": "Descanso longo",
									disabled: !e.isGm || e.view.state.combat !== null,
									onClick: () => {
										_.startRest("long");
									},
									children: /* @__PURE__ */ u("i", { className: "fas fa-campground" })
								})]
							})]
						}), /* @__PURE__ */ u("div", {
							className: "actor-details-subtitle-row",
							"data-tidy-sheet-part": "actor-details-row",
							children: /* @__PURE__ */ d("div", {
								className: "actor-subtitle flexrow",
								"data-tidy-sheet-part": "subtitle-row",
								children: [
									e.speeds.map((e) => /* @__PURE__ */ d("span", {
										className: "speed main-speed flexrow",
										style: { gap: "0.25rem" },
										children: [/* @__PURE__ */ d("button", {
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
												/* @__PURE__ */ u("span", {
													className: "color-text-gold font-label-medium",
													children: e.label
												}),
												/* @__PURE__ */ u("span", {
													className: "color-text-default font-data-medium",
													children: e.value
												}),
												/* @__PURE__ */ u("span", {
													className: "color-text-lighter font-label-medium",
													children: e.units
												})
											]
										}), /* @__PURE__ */ u("div", { className: "divider-dot" })]
									}, e.key)),
									e.senses.map((e) => /* @__PURE__ */ d("span", {
										className: "sense main-sense hide-under-600 flexrow",
										style: { gap: "0.25rem" },
										children: [
											/* @__PURE__ */ u("span", {
												className: "color-text-gold font-label-medium",
												children: e.label
											}),
											/* @__PURE__ */ u("span", {
												className: "color-text-default font-data-medium",
												children: e.value
											}),
											/* @__PURE__ */ u("span", {
												className: "color-text-lighter font-label-medium",
												children: e.units
											}),
											/* @__PURE__ */ u("div", { className: "divider-dot" })
										]
									}, e.key)),
									e.sizeLabel && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("span", {
										className: "size",
										children: /* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: e.sizeLabel
										})
									}), /* @__PURE__ */ u("div", { className: "divider-dot" })] }),
									e.speciesName && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("span", {
										className: "species hide-under-600",
										children: /* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: e.speciesName
										})
									}), /* @__PURE__ */ u("div", { className: "divider-dot hide-under-600" })] }),
									e.backgroundName && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("span", {
										className: "species hide-under-700",
										children: /* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: e.backgroundName
										})
									}), /* @__PURE__ */ u("div", { className: "divider-dot hide-under-700" })] }),
									e.classes.map((t, n) => /* @__PURE__ */ d("span", {
										className: "class flexrow",
										style: { gap: "0.25rem" },
										children: [
											/* @__PURE__ */ d("span", {
												className: "color-text-gold font-label-medium",
												children: [t.name, t.subclassName ? ` (${t.subclassName})` : ""]
											}),
											/* @__PURE__ */ u("span", {
												className: "color-text-default font-data-medium",
												children: t.levels
											}),
											t.spellcasting && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ d("span", {
												className: "color-text-lighter font-label-medium dc",
												children: [t.spellcasting.ability, " CD"]
											}), /* @__PURE__ */ u("span", {
												className: "color-text-default font-data-medium",
												children: t.spellcasting.dc
											})] }),
											n < e.classes.length - 1 && /* @__PURE__ */ u("div", { className: "divider-dot" })
										]
									}, t.classId))
								]
							})
						})]
					}), /* @__PURE__ */ d("div", {
						className: "level-container flex0 flexrow",
						children: [/* @__PURE__ */ u("div", {
							className: `inspiration-badge theme-dark ${L ? "stacked" : "single"}`,
							"data-tidy-sheet-part": "inspiration-tracker-container",
							children: /* @__PURE__ */ u("button", {
								type: "button",
								className: `inspiration button button-borderless button-icon-only single${ae || L ? " inspired" : ""}`,
								"aria-label": "Inspiração Heroica",
								"aria-pressed": ae,
								disabled: !h && !L,
								title: ae ? "Inspiração Heroica ativa — clique para gastar/desativar" : p.inspiration ? `${p.inspiration.name} (${p.inspiration.dice}) — clique para ativar Inspiração Heroica` : "Inspiração Heroica — clique para ativar",
								onClick: () => {
									h ? _.setHeroicInspiration(!ae) : p.inspiration && v({
										title: p.inspiration.name,
										text: `Dado guardado: ${p.inspiration.dice} (concedido por ${p.inspiration.giverName}).`
									});
								},
								children: L && /* @__PURE__ */ u("span", {
									className: "inspiration-level theme-dark",
									children: /* @__PURE__ */ u("span", {
										className: "level font-data-small color-text-inverse",
										children: p.inspiration?.dice
									})
								})
							})
						}), /* @__PURE__ */ d("div", {
							className: "level-block",
							children: [/* @__PURE__ */ u("span", {
								className: "level bonus font-data-xlarge color-text-default",
								title: "Nível do personagem",
								children: m.level
							}), /* @__PURE__ */ d("div", {
								className: "proficiency-bonus flexrow",
								title: "Bônus de Proficiência",
								children: [
									/* @__PURE__ */ u("span", {
										className: "label font-label-medium color-text-gold",
										children: "BP"
									}),
									/* @__PURE__ */ u("span", {
										className: "modifier font-label-medium color-text-lightest",
										children: e.proficiencyBonus.sign
									}),
									/* @__PURE__ */ u("span", {
										className: "value font-data-medium color-text-default",
										children: e.proficiencyBonus.value
									})
								]
							})]
						})]
					})]
				}), /* @__PURE__ */ u("div", {
					className: "abilities-container",
					children: /* @__PURE__ */ d("div", {
						className: "abilities-container-inner",
						children: [
							/* @__PURE__ */ d("div", {
								className: "ac-container flexcol aux-config",
								children: [/* @__PURE__ */ d("div", {
									className: "shield pointer",
									role: "button",
									tabIndex: 0,
									title: "Classe de Armadura — clique para ver a conta",
									onClick: () => {
										v({
											title: "Classe de Armadura",
											stat: m.ac,
											signedTotal: !1
										});
									},
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), v({
											title: "Classe de Armadura",
											stat: m.ac,
											signedTotal: !1
										}));
									},
									children: [/* @__PURE__ */ u("span", {
										className: "ac-value color-text-default",
										children: m.ac.total
									}), /* @__PURE__ */ u("span", {
										className: "ac-label font-label-medium color-text-gold",
										children: "CA"
									})]
								}), /* @__PURE__ */ d("div", {
									className: "ability-labels flexcol",
									children: [
										/* @__PURE__ */ u("span", {
											className: "label font-label-medium color-text-gold",
											children: "Valor"
										}),
										/* @__PURE__ */ u("span", { className: "divider" }),
										/* @__PURE__ */ u("span", {
											className: "label font-label-medium color-text-gold",
											children: "Salv."
										})
									]
								})]
							}),
							e.abilities.map((e) => /* @__PURE__ */ d("div", {
								className: `ability aux-config ${e.key}${e.saveProficient ? " has-proficiency" : ""}`,
								"data-tidy-sheet-part": "ability-container",
								children: [
									/* @__PURE__ */ u("div", {
										className: `ability-bonus-container${e.saveProficient ? " proficient" : ""}`,
										"data-tidy-sheet-part": "ability-mod-container",
										children: /* @__PURE__ */ d("button", {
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
											children: [/* @__PURE__ */ u("span", {
												className: "ability-abbr color-text-gold",
												children: e.abbr
											}), /* @__PURE__ */ d("span", {
												className: "ability-label-container",
												children: [/* @__PURE__ */ u("span", {
													className: "modifier font-label-xlarge color-text-lightest",
													"data-tidy-sheet-part": "ability-mod",
													children: e.mod.sign
												}), /* @__PURE__ */ u("span", {
													className: "value bonus font-data-xlarge color-text-default",
													"data-tidy-sheet-part": "ability-value",
													children: e.mod.value
												})]
											})]
										})
									}),
									/* @__PURE__ */ d("div", {
										className: "ability-score-container",
										children: [/* @__PURE__ */ d("button", {
											type: "button",
											className: "ability-score unbutton",
											title: g ? `Editar atributos (${e.label}: ${e.score})` : `${e.label}: ${e.score} — clique para ver a conta`,
											"data-tidy-sheet-part": "ability-score",
											onClick: () => {
												g && h ? f() : v({
													title: e.label,
													stat: e.stat,
													signedTotal: !1
												});
											},
											children: [/* @__PURE__ */ u("span", {
												className: "font-title-small color-text-default",
												children: e.score
											}), e.saveProficient && /* @__PURE__ */ u("span", { className: `ability-proficiency-indicator${g ? " config-button-visible" : ""}` })]
										}), h && /* @__PURE__ */ u("button", {
											type: "button",
											"aria-label": `Editar atributos (${e.label})`,
											title: "Abrir editor de atributos base",
											className: `button button-borderless button-icon-only button-config aux-config-target${g ? "" : " hidden"}`,
											onClick: f,
											children: /* @__PURE__ */ u("i", { className: "fas fa-cog" })
										})]
									}),
									/* @__PURE__ */ u("div", {
										className: "ability-save-container",
										children: /* @__PURE__ */ d("button", {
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
												/* @__PURE__ */ u("span", {
													className: "modifier font-label-medium color-text-lightest",
													children: e.save.sign
												}),
												/* @__PURE__ */ u("span", {
													className: "value save font-data-medium color-text-default",
													children: e.save.value
												}),
												/* @__PURE__ */ u("span", {
													className: "icon",
													children: /* @__PURE__ */ u("i", { className: "fas fa-shield-heart" })
												})
											]
										})
									})
								]
							}, e.key)),
							/* @__PURE__ */ d("div", {
								className: "ability initiative flexcol aux-config",
								children: [/* @__PURE__ */ u("div", {
									className: "initiative-score-container",
									title: "Iniciativa — clique para rolar, clique direito para ver a conta",
									children: /* @__PURE__ */ d("button", {
										type: "button",
										className: "ability-roll-button button-borderless",
										disabled: !h,
										onClick: () => {
											_.rollInitiative();
										},
										onContextMenu: (e) => {
											e.preventDefault(), v({
												title: "Iniciativa",
												stat: m.initiative,
												signedTotal: !0
											});
										},
										children: [/* @__PURE__ */ u("span", {
											className: "ability-abbr color-text-gold",
											children: "INI"
										}), /* @__PURE__ */ d("span", {
											className: "ability-label-container initiative-bonus",
											children: [/* @__PURE__ */ u("span", {
												className: "modifier color-text-lightest",
												children: e.initiative.sign
											}), /* @__PURE__ */ u("span", {
												className: "bonus color-text-default",
												children: e.initiative.value
											})]
										})]
									})
								}), /* @__PURE__ */ d("div", {
									className: "concentration flexcol aux-config",
									children: [/* @__PURE__ */ d("div", {
										className: "flexrow concentration-bonus",
										children: [
											e.isConcentrating ? /* @__PURE__ */ u("i", {
												className: "active-concentration-icon fas fa-arrow-rotate-left fa-spin fa-spin-reverse color-text-gold-emphasis",
												title: `Concentrando em ${p.concentration?.name ?? "magia"}`
											}) : /* @__PURE__ */ u("i", { className: "fas fa-head-side-brain color-text-gold" }),
											/* @__PURE__ */ u("span", {
												className: "modifier font-label-medium color-text-lightest",
												children: e.concentrationSave.sign
											}),
											/* @__PURE__ */ u("span", {
												className: "value font-data-medium color-text-default",
												children: e.concentrationSave.value
											})
										]
									}), /* @__PURE__ */ u("button", {
										type: "button",
										className: "unbutton concentration-roll-button",
										disabled: !h,
										title: "Rolar salvaguarda de Concentração (CON)",
										onClick: () => {
											_.rollConcentration();
										},
										children: /* @__PURE__ */ u("span", {
											className: "label font-label-medium color-text-gold",
											children: "Conc."
										})
									})]
								})]
							})
						]
					})
				})]
			}), /* @__PURE__ */ d("div", {
				className: "actor-vitals-container",
				children: [
					/* @__PURE__ */ d("div", {
						className: `actor-image ${e.portraitShape}${e.showDeathSaves ? " death-saves-open" : ""}${ie ? " dead" : ""}${h && g ? " portrait-editable" : ""}`,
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
							e.portraitSrc ? /* @__PURE__ */ u("img", {
								src: e.portraitSrc,
								alt: p.name,
								className: `${h && g ? "pointer" : ""}${ie ? " dead" : ""}`
							}) : /* @__PURE__ */ u("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ u("i", { className: "fas fa-user-shield" })
							}),
							h && g && !e.showDeathSaves && /* @__PURE__ */ u("div", {
								className: "portrait-edit-overlay",
								"aria-hidden": "true",
								children: /* @__PURE__ */ u("i", { className: "fas fa-camera" })
							}),
							ie && /* @__PURE__ */ u("div", { className: "dead-overlay" })
						]
					}),
					e.showDeathSaves && /* @__PURE__ */ d("div", {
						className: "death-saves-overlay",
						children: [
							/* @__PURE__ */ u("div", {
								className: "failures flexcol",
								"data-tidy-sheet-part": "death-save-failures",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = p.deathSaves.failures >= t + 1;
									return /* @__PURE__ */ u("button", {
										type: "button",
										"aria-label": "Falha na salvaguarda contra a morte",
										title: "Falha na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? p.deathSaves.failures - 1 : p.deathSaves.failures + 1;
											_.setDeathSaves(p.deathSaves.successes, e);
										},
										children: /* @__PURE__ */ u("i", { className: "fas fa-skull" })
									}, `fail-${t}`);
								})
							}),
							/* @__PURE__ */ u("button", {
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
								children: /* @__PURE__ */ u("i", { className: "fas fa-dice-d20" })
							}),
							/* @__PURE__ */ u("div", {
								className: "successes flexcol",
								"data-tidy-sheet-part": "death-save-successes",
								children: [
									0,
									1,
									2
								].map((t) => {
									let n = p.deathSaves.successes >= t + 1;
									return /* @__PURE__ */ u("button", {
										type: "button",
										"aria-label": "Sucesso na salvaguarda contra a morte",
										title: "Sucesso na salvaguarda contra a morte",
										className: `button button-borderless button-icon-only${n ? " checked" : ""}`,
										disabled: !e.isGm,
										onClick: () => {
											let e = n ? p.deathSaves.successes - 1 : p.deathSaves.successes + 1;
											_.setDeathSaves(e, p.deathSaves.failures);
										},
										children: /* @__PURE__ */ u("i", { className: "fas fa-heart" })
									}, `succ-${t}`);
								})
							})
						]
					}),
					g && /* @__PURE__ */ d("div", {
						className: "portrait-shape-config",
						children: [/* @__PURE__ */ u("button", {
							type: "button",
							className: "button button-borderless button-icon-only button-config",
							title: "Formato do retrato",
							"aria-label": "Formato do retrato",
							children: /* @__PURE__ */ u("i", { className: "fas fa-gear" })
						}), /* @__PURE__ */ d("div", {
							className: "portrait-shape-options",
							role: "group",
							children: [ti.map(({ shape: t, label: n, icon: r }) => /* @__PURE__ */ u("button", {
								type: "button",
								className: `button button-borderless button-icon-only button-config${t === e.portraitShape ? " active" : ""}`,
								"aria-pressed": t === e.portraitShape,
								"aria-label": n,
								title: n,
								onClick: () => {
									e.setPortraitShape(t);
								},
								children: /* @__PURE__ */ u("i", { className: `fas ${r}` })
							}, t)), e.portraitSrc && /* @__PURE__ */ u("button", {
								type: "button",
								className: "button button-borderless button-icon-only button-config",
								"aria-label": "Remover retrato",
								title: "Remover retrato",
								onClick: () => {
									_.removePortrait();
								},
								children: /* @__PURE__ */ u("i", { className: "fas fa-trash" })
							})]
						})]
					}),
					/* @__PURE__ */ d("div", {
						className: "actor-vitals theme-dark",
						children: [/* @__PURE__ */ d("div", {
							className: "hp-row flexrow aux-config",
							children: [
								/* @__PURE__ */ u("div", {
									className: "meter progress hit-points",
									style: { "--bar-percentage": `${e.hp.pct}%` },
									children: C ? /* @__PURE__ */ u("input", {
										ref: E,
										type: "text",
										className: "hp-input uninput",
										"aria-label": "Alterar pontos de vida (aceita +N, -N ou valor)",
										value: T,
										onChange: (e) => {
											ee(e.target.value);
										},
										onBlur: re,
										onKeyDown: (t) => {
											t.key === "Enter" ? (t.preventDefault(), re()) : t.key === "Escape" && (t.preventDefault(), ee(String(e.hp.value)), w(!1));
										}
									}) : /* @__PURE__ */ d("button", {
										type: "button",
										className: "label pointer",
										disabled: !h,
										title: "Clique para alterar PV (ex.: -5, +10 ou valor exato). Clique direito para PV temporários.",
										onClick: ne,
										onContextMenu: (e) => {
											e.preventDefault(), h && F();
										},
										children: [
											/* @__PURE__ */ u("div", {
												className: "value",
												"aria-label": "PV atuais",
												children: e.hp.value
											}),
											/* @__PURE__ */ u("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ u("div", {
												className: "max",
												"aria-label": "PV máximos",
												children: e.hp.max
											})
										]
									})
								}),
								!g && (e.hp.temp > 0 ? /* @__PURE__ */ d("button", {
									type: "button",
									className: "temp-hp label pointer unbutton",
									title: "PV temporários — clique para editar",
									disabled: !h,
									onClick: F,
									children: [/* @__PURE__ */ u("span", {
										className: "modifier font-label-large color-text-lighter",
										children: "+"
									}), /* @__PURE__ */ u("span", {
										className: "value font-data-large color-text-default",
										children: e.hp.temp
									})]
								}) : h ? /* @__PURE__ */ u("button", {
									type: "button",
									"aria-label": "PV temporários",
									title: "Definir PV temporários",
									className: "button button-borderless button-icon-only temp-hp",
									onClick: F,
									children: /* @__PURE__ */ u("i", { className: "fas fa-hand-holding-heart" })
								}) : null),
								te && /* @__PURE__ */ d("div", {
									className: "hp-overlay-bar flexrow",
									children: [
										/* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: "Max"
										}),
										/* @__PURE__ */ u("input", {
											type: "text",
											className: "hp-temp-input uninput",
											"aria-label": "PV máximo temporário (stub)",
											title: "TODO: Temp Max ainda não suportado no protocolo",
											value: A,
											onChange: (e) => {
												j(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), _.applyTempMaxStub(), D(!1)) : e.key === "Escape" && D(!1);
											}
										}),
										/* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: "Temp"
										}),
										/* @__PURE__ */ u("input", {
											ref: M,
											type: "text",
											className: "hp-temp-input uninput",
											"aria-label": "PV temporários",
											value: O,
											onChange: (e) => {
												k(e.target.value);
											},
											onKeyDown: (e) => {
												e.key === "Enter" ? (e.preventDefault(), I()) : e.key === "Escape" && D(!1);
											}
										}),
										/* @__PURE__ */ u("button", {
											type: "button",
											"aria-label": "Aplicar PV temporários",
											title: "Aplicar",
											className: "button-borderless button-icon-only",
											onClick: I,
											children: /* @__PURE__ */ u("i", { className: "fas fa-check" })
										}),
										/* @__PURE__ */ u("button", {
											type: "button",
											"aria-label": "Fechar",
											className: "button-borderless button-icon-only",
											onClick: () => {
												D(!1);
											},
											children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
										})
									]
								})
							]
						}), /* @__PURE__ */ u("div", {
							className: "actor-vitals-row",
							children: N ? /* @__PURE__ */ d("div", {
								className: "exhaustion-bar flexrow",
								children: [Array.from({ length: 7 }, (t, n) => /* @__PURE__ */ u("button", {
									type: "button",
									"aria-label": `Exaustão nível ${n}`,
									title: `Exaustão nível ${n}`,
									className: `button button-borderless button-icon-only button-config${n === e.exhaustion ? " active" : ""}`,
									onClick: () => {
										_.setExhaustion(n), P(!1);
									},
									children: n
								}, n)), /* @__PURE__ */ u("button", {
									type: "button",
									"aria-label": "Fechar barra de exaustão",
									className: "button button-borderless button-icon-only button-config",
									onClick: () => {
										P(!1);
									},
									children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
								})]
							}) : /* @__PURE__ */ d(l, { children: [
								/* @__PURE__ */ u("div", {
									className: "hd-row-container aux-config",
									children: /* @__PURE__ */ u("button", {
										type: "button",
										className: "unbutton hd-row aux-config-target",
										title: "Dados de Vida — clique para ver a conta de PV máximos",
										onClick: () => {
											v({
												title: "Pontos de Vida máximos",
												stat: m.hpMax,
												signedTotal: !1
											});
										},
										children: /* @__PURE__ */ u("div", {
											className: "meter progress hit-die view-only",
											style: { "--bar-percentage": `${e.hd.pct}%` },
											children: /* @__PURE__ */ d("span", {
												className: "label",
												children: [
													/* @__PURE__ */ u("div", {
														className: "value",
														children: e.hd.current
													}),
													/* @__PURE__ */ u("div", {
														className: "separator color-text-gold",
														children: "/"
													}),
													/* @__PURE__ */ u("div", {
														className: "max",
														children: e.hd.max
													}),
													/* @__PURE__ */ u("div", {
														className: "hd-label",
														children: "DV"
													})
												]
											})
										})
									})
								}),
								e.api.config.showExhaustionBar && (h || e.exhaustion > 0) && /* @__PURE__ */ u("div", {
									className: `exhaustion${e.exhaustion > 0 ? " exhausted" : ""}`,
									children: /* @__PURE__ */ d("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										"aria-label": "Exaustão",
										title: `Exaustão: nível ${e.exhaustion}`,
										disabled: !h,
										onClick: () => {
											P(!0);
										},
										children: [/* @__PURE__ */ u("i", { className: "fas fa-heart-pulse" }), /* @__PURE__ */ u("span", {
											className: "value",
											children: e.exhaustion
										})]
									})
								}),
								e.api.config.showDeathSavesToggle && (h || g) && /* @__PURE__ */ u("div", {
									className: `death-saves aux-config${e.showDeathSaves ? " dying" : ""}`,
									children: /* @__PURE__ */ u("button", {
										type: "button",
										className: `button button-borderless button-icon-only button-death-saves${ie ? " dead" : ""}`,
										"aria-label": e.showDeathSaves ? "Ocultar salvaguardas contra a morte" : "Mostrar salvaguardas contra a morte",
										title: "Alternar salvaguardas contra a morte no retrato",
										onClick: () => {
											e.setShowDeathSaves(!e.showDeathSaves);
										},
										children: /* @__PURE__ */ u("i", { className: "fas fa-skull" })
									})
								})
							] })
						})]
					})
				]
			})]
		}), /* @__PURE__ */ d("div", {
			className: "tabs-row",
			children: [/* @__PURE__ */ u("button", {
				type: "button",
				className: "sidebar-toggle button button-borderless",
				title: a ? "Recolher barra lateral" : "Expandir barra lateral",
				"aria-label": a ? "Recolher barra lateral" : "Expandir barra lateral",
				onClick: c,
				children: a ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("i", { className: "fa-solid fa-caret-left" }), /* @__PURE__ */ u("i", { className: "fa-solid fa-sidebar-flip" })] }) : /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("i", { className: "fa-solid fa-sidebar" }), /* @__PURE__ */ u("i", { className: "fa-solid fa-caret-right" })] })
			}), /* @__PURE__ */ d("nav", {
				className: "tidy-tabs actor-tabs",
				role: "tablist",
				"aria-label": "Seções da ficha",
				children: [ei.map((e) => {
					let r = t === e.id;
					return /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": r,
						className: `tab-option item${r ? " active" : ""}`,
						"data-tab": e.id,
						onClick: () => {
							n(e.id);
						},
						children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id);
				}), i.map((e) => {
					let r = t === e.id;
					return /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": r,
						className: `tab-option item${r ? " active" : ""}`,
						"data-tab": e.id,
						onClick: () => {
							n(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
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
var ri = e(null);
function ii({ children: e }) {
	let [n, a] = s(null), [c, l] = s({
		left: 0,
		top: 0
	}), p = o(null), m = t(() => {
		a(null);
	}, []), h = t((e, t, n = "theme-dark") => {
		let r = t.filter((e) => e.visible !== !1);
		r.length !== 0 && (e.preventDefault(), e.stopPropagation(), l({
			left: e.clientX,
			top: e.clientY
		}), a({
			x: e.clientX,
			y: e.clientY,
			items: r,
			theme: n
		}));
	}, []);
	i(() => {
		if (!n || !p.current) return;
		let e = p.current.getBoundingClientRect(), t = Math.max(8, window.innerWidth - e.width - 8), r = Math.max(8, window.innerHeight - e.height - 8);
		l({
			left: Math.min(n.x, t),
			top: Math.min(n.y, r)
		});
	}, [n]), r(() => {
		if (!n) return;
		let e = (e) => {
			p.current && !p.current.contains(e.target) && m();
		}, t = (e) => {
			e.key === "Escape" && m();
		};
		return window.addEventListener("pointerdown", e, !0), window.addEventListener("keydown", t), window.addEventListener("scroll", m, !0), () => {
			window.removeEventListener("pointerdown", e, !0), window.removeEventListener("keydown", t), window.removeEventListener("scroll", m, !0);
		};
	}, [n, m]);
	let g = [];
	if (n) for (let e of n.items) {
		let t = g[g.length - 1];
		t && t.name === e.group ? t.items.push(e) : g.push({
			name: e.group,
			items: [e]
		});
	}
	return /* @__PURE__ */ d(ri.Provider, {
		value: {
			openMenu: h,
			closeMenu: m
		},
		children: [e, n && typeof document < "u" && f(/* @__PURE__ */ u("div", {
			ref: p,
			className: `tidy5e-sheet floating-context-menu themed ${n.theme}`,
			role: "menu",
			style: {
				position: "fixed",
				left: `${c.left}px`,
				top: `${c.top}px`,
				zIndex: 9999,
				minWidth: "12rem",
				padding: "0.3rem 0",
				borderRadius: "6px",
				background: n.theme === "theme-dark" ? "#1c1e24" : "#f5f1e8",
				border: "1px solid var(--t5e-color-gold, #9f9275)",
				boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)"
			},
			children: /* @__PURE__ */ u("ul", {
				className: "unlist context-items",
				children: g.map((e, t) => /* @__PURE__ */ d("li", {
					role: "none",
					children: [t > 0 && /* @__PURE__ */ u("hr", { style: {
						border: "none",
						borderTop: "1px solid rgba(159, 146, 117, 0.28)",
						margin: "0.25rem 0.5rem"
					} }), /* @__PURE__ */ u("ul", {
						className: "unlist",
						children: e.items.map((e) => /* @__PURE__ */ u("li", {
							role: "none",
							children: /* @__PURE__ */ d("button", {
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
									m(), e.disabled || e.onSelect();
								},
								children: [e.icon && /* @__PURE__ */ u("i", {
									className: e.icon,
									style: {
										width: "1rem",
										textAlign: "center",
										opacity: .85
									}
								}), /* @__PURE__ */ u("span", {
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
function $() {
	return n(ri) || {
		openMenu: () => {},
		closeMenu: () => {}
	};
}
// src/projeto-rpg/context-menu/builders.ts
function ai(e) {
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
function oi(e) {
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
function si(e) {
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
function ci(e) {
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
function li(e) {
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
function ui(e) {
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
function di(e) {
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
function fi(e) {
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
function pi(e) {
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
function mi(e) {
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
function hi(e) {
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
function gi(e) {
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
function _i(e) {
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
function vi({ icon: e, label: t, items: n }) {
	return n.length === 0 ? null : /* @__PURE__ */ d("div", {
		className: "list-entry",
		children: [/* @__PURE__ */ u("div", {
			className: "list-label flexrow",
			children: /* @__PURE__ */ d("h4", {
				className: "font-weight-label",
				children: [
					/* @__PURE__ */ u("i", { className: e }),
					" ",
					t
				]
			})
		}), /* @__PURE__ */ u("div", {
			className: "list-content",
			children: /* @__PURE__ */ u("div", {
				className: "list-values",
				children: /* @__PURE__ */ u("ul", {
					className: "pills",
					children: n.map((e) => /* @__PURE__ */ u("li", {
						className: "pill pill-medium trait-pill",
						children: /* @__PURE__ */ u("span", {
							className: "label font-label-medium",
							children: e
						})
					}, e))
				})
			})
		})]
	});
}
function yi({ ctx: e, expanded: t }) {
	let [n, r] = s("skills"), [i, a] = s(!1), { openMenu: o } = $(), { sheet: c, sheetView: f, canEdit: p, actions: m, setDetail: h, theme: g } = e, { names: _ } = f, v = i ? e.skills.filter((e) => e.proficiency !== "none") : e.skills, y = Qr(c.vision), { defenses: b, proficiencies: x } = c, S = c.attacks.filter((t) => e.favorites.has(`attack:${t.instanceId}`)), C = c.inventory.filter((t) => e.favorites.has(`item:${t.instanceId}`)), w = c.features.filter((t) => e.favorites.has(`feature:${t.source.id}:${t.feature.id}`));
	return /* @__PURE__ */ d("div", {
		className: `sidebar flexcol${t ? " expanded" : ""}`,
		"data-tidy-sheet-part": "sidebar-container",
		children: [/* @__PURE__ */ u("div", {
			className: "sidebar-header",
			"data-tidy-sheet-part": "sidebar-header",
			children: /* @__PURE__ */ u("div", {
				className: "flexrow",
				children: /* @__PURE__ */ d("div", {
					className: "sidebar-tab-strip button-group wrap flexrow flex1",
					role: "tablist",
					"aria-label": "Barra lateral",
					children: [
						/* @__PURE__ */ u("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "skills",
							className: `button button-secondary button-toggle${n === "skills" ? " active" : ""}`,
							onClick: () => {
								r("skills");
							},
							children: "Perícias"
						}),
						/* @__PURE__ */ u("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "traits",
							className: `button button-secondary button-toggle${n === "traits" ? " active" : ""}`,
							onClick: () => {
								r("traits");
							},
							children: "Traços"
						}),
						/* @__PURE__ */ u("button", {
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
						/* @__PURE__ */ u("button", {
							type: "button",
							role: "tab",
							"aria-selected": n === "favorites",
							className: `button button-secondary button-toggle${n === "favorites" ? " active" : ""}`,
							onClick: () => {
								r("favorites");
							},
							children: /* @__PURE__ */ u("i", { className: "fas fa-star" })
						})
					]
				})
			})
		}), /* @__PURE__ */ d("div", {
			className: "sidebar-tab-contents flexcol",
			style: {
				overflowY: "auto",
				flex: "1 1 0%"
			},
			children: [
				(n === "skills" || n === "skills-and-traits") && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ d("div", {
					className: "skills card",
					children: [/* @__PURE__ */ d("div", {
						className: "card-header flexrow",
						children: [/* @__PURE__ */ d("button", {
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
							children: [/* @__PURE__ */ d("h3", { children: [/* @__PURE__ */ u("i", { className: "fas fa-briefcase" }), " Perícias"] }), /* @__PURE__ */ u("i", { className: `fas fa-chevron-${i ? "right" : "down"} font-default-small color-text-lighter` })]
						}), /* @__PURE__ */ u("span", {
							className: "legend font-label-small color-text-lighter",
							children: "Mod / Pass."
						})]
					}), /* @__PURE__ */ u("ul", {
						className: "skill-list unlist use-ability-list",
						"data-tidy-sheet-part": "skills-list",
						children: v.map((e) => {
							let t = _i(e.proficiency);
							return /* @__PURE__ */ d("li", {
								className: "skill-list-item aux-config",
								"data-key": e.key,
								children: [
									/* @__PURE__ */ u("span", {
										className: `proficiency-icon ${t.cls}`,
										title: t.label,
										style: {
											width: "1rem",
											textAlign: "center",
											fontSize: "0.7rem",
											color: e.proficiency === "none" ? "var(--t5e-color-text-lightest)" : "var(--t5e-color-gold)"
										},
										children: /* @__PURE__ */ u("i", { className: t.icon })
									}),
									/* @__PURE__ */ u("span", {
										className: "skill-ability font-label-medium color-text-gold-emphasis",
										children: e.abilityAbbr
									}),
									/* @__PURE__ */ u("button", {
										type: "button",
										className: "button button-borderless use-ability-roll-button",
										disabled: !p,
										"aria-label": `Rolar ${e.label}`,
										title: `Rolar ${e.label} (clique direito para ver a conta)`,
										onClick: () => {
											m.rollSkill(e.key);
										},
										onContextMenu: (t) => {
											o(t, ci({
												label: e.label,
												canRoll: p,
												onRollNormal: () => {
													m.rollSkill(e.key);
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
									/* @__PURE__ */ d("button", {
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
										children: [/* @__PURE__ */ u("span", {
											className: "color-text-lightest font-label-medium",
											children: e.modifier.sign
										}), /* @__PURE__ */ u("span", {
											className: "font-data-medium",
											children: e.modifier.value
										})]
									}),
									/* @__PURE__ */ u("span", {
										className: "passive color-text-lighter",
										title: `Passiva: ${e.passive}`,
										children: e.passive
									})
								]
							}, e.key);
						})
					})]
				}), x.tools.length > 0 && /* @__PURE__ */ d("div", {
					className: "tools card",
					style: { marginTop: "0.5rem" },
					children: [/* @__PURE__ */ u("div", {
						className: "card-header flexrow",
						children: /* @__PURE__ */ d("h3", { children: [/* @__PURE__ */ u("i", { className: "fas fa-hammer" }), " Ferramentas"] })
					}), /* @__PURE__ */ u("ul", {
						className: "unlist use-ability-list",
						children: x.tools.map((e) => /* @__PURE__ */ d("li", {
							className: "skill-list-item",
							children: [/* @__PURE__ */ u("span", {
								style: {
									width: "1rem",
									textAlign: "center",
									fontSize: "0.7rem",
									color: "var(--t5e-color-gold)"
								},
								title: e.level === "expertise" ? "Especialização" : "Proficiente",
								children: /* @__PURE__ */ u("i", { className: e.level === "expertise" ? "fas fa-angles-up" : "fas fa-circle" })
							}), /* @__PURE__ */ u("span", {
								className: "flex1 font-default-medium",
								children: Q(e.id, _)
							})]
						}, e.id))
					})]
				})] }),
				(n === "traits" || n === "skills-and-traits") && /* @__PURE__ */ d("div", {
					className: "list traits",
					children: [
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-eye",
							label: "Visão",
							items: y
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-binoculars",
							label: "Sentidos",
							items: c.senses.map((e) => `${Jr(e.sense)} ${e.range} ft`)
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-shield-halved",
							label: "Resistências",
							items: b.resistances.map((e) => Kr(e.damageType))
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-shield",
							label: "Imunidades",
							items: [...b.damageImmunities.map((e) => Kr(e.damageType)), ...b.conditionImmunities.map((e) => qr(e.condition))]
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-heart-crack",
							label: "Vulnerabilidades",
							items: b.vulnerabilities.map((e) => Kr(e.damageType))
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-vest",
							label: "Armaduras",
							items: x.armor.map((e) => Q(e, _))
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-gavel",
							label: "Armas",
							items: x.weapons.map((e) => Q(e, _))
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-award",
							label: "Maestrias",
							items: c.weaponMasteries.map((e) => Q(e, _))
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-comments",
							label: "Idiomas",
							items: x.languages.map((e) => Q(e, _))
						}),
						/* @__PURE__ */ u(vi, {
							icon: "fas fa-star",
							label: "Talentos",
							items: c.feats.map((e) => e.source.name)
						})
					]
				}),
				n === "favorites" && /* @__PURE__ */ u("div", {
					className: "list favorites",
					style: { padding: "0.25rem 0.5rem" },
					children: S.length === 0 && C.length === 0 && w.length === 0 ? /* @__PURE__ */ u("p", {
						className: "color-text-lighter font-default-small",
						style: { padding: "0.5rem" },
						children: "Clique na estrela em ataques, itens ou características para fixá-los aqui."
					}) : /* @__PURE__ */ d("ul", {
						className: "unlist",
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "0.35rem"
						},
						children: [
							S.map((t) => /* @__PURE__ */ u("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ d("button", {
									type: "button",
									className: "button button-secondary flex1",
									style: { justifyContent: "space-between" },
									disabled: !e.roller,
									onClick: () => {
										e.roller?.attack(t);
									},
									onContextMenu: (n) => {
										o(n, li({
											onUse: e.roller ? () => e.roller?.attack(t) : void 0,
											onRemoveFavorite: () => {
												e.toggleFavorite(`attack:${t.instanceId}`);
											}
										}), g);
									},
									children: [/* @__PURE__ */ d("span", { children: [
										/* @__PURE__ */ u("i", { className: "fas fa-sword" }),
										" ",
										t.name
									] }), /* @__PURE__ */ u("strong", { children: Gr(t.attack.total) })]
								})
							}, `fav-atk-${t.instanceId}`)),
							C.map((e) => /* @__PURE__ */ u("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ d("span", {
									className: "pill pill-medium flex1",
									children: [
										/* @__PURE__ */ u("i", { className: "fas fa-box-open" }),
										" ",
										e.name,
										" ×",
										e.quantity
									]
								})
							}, `fav-item-${e.instanceId}`)),
							w.map((e, t) => /* @__PURE__ */ u("li", {
								className: "flexrow",
								style: { gap: "0.35rem" },
								children: /* @__PURE__ */ d("button", {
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
										/* @__PURE__ */ u("i", { className: "fas fa-star" }),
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
function bi(e) {
	return {
		sign: e < 0 ? "-" : "+",
		value: String(Math.abs(e))
	};
}
var xi = {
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
function Si(e, t) {
	let n = e.state.characters[t];
	if (n?.portrait) return `vtt-asset://${n.portrait}`;
	for (let n of Object.values(e.state.tokens)) if (n.characterId === t && n.image) return `vtt-asset://${n.image}`;
	return null;
}
function Ci(e) {
	return Pr.map((t) => {
		let n = e.abilities[t], r = e.saves[t];
		return {
			key: t,
			abbr: X[t].short.toUpperCase(),
			label: X[t].long,
			score: n.total,
			mod: bi(n.modifier),
			save: bi(r.total),
			saveProficient: r.proficient,
			stat: n,
			saveStat: r
		};
	});
}
function wi(e) {
	return [...Fr].sort((e, t) => Rr[e].localeCompare(Rr[t], "pt-BR")).map((t) => {
		let n = e.skills[t];
		return {
			key: t,
			label: Rr[t],
			ability: n.ability,
			abilityAbbr: X[n.ability].short.toUpperCase(),
			proficiency: n.proficiency,
			modifier: bi(n.total),
			passive: n.passive.total,
			stat: n
		};
	});
}
function Ti(e) {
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
function Ei(e) {
	return e.senses.map((e) => ({
		key: e.sense,
		label: Jr(e.sense),
		value: e.range,
		units: "ft"
	}));
}
function Di(e, t) {
	return e.classes.map((n) => {
		let r = e.spellcasting.classes.find((e) => e.classId === n.classId);
		return {
			classId: n.classId,
			name: Q(n.classId, t),
			...n.subclassId ? { subclassName: Q(n.subclassId, t) } : {},
			levels: n.level,
			...r ? { spellcasting: {
				ability: X[r.ability].short.toUpperCase(),
				dc: r.saveDc.total
			} } : {}
		};
	});
}
function Oi(e, t) {
	let n = Zr(e.hitDice, t.hitDiceSpent), r = n.reduce((e, t) => e + t.available, 0), i = n.reduce((e, t) => e + t.count, 0);
	return {
		current: r,
		max: i,
		pct: i > 0 ? Math.round(r / i * 100) : 0
	};
}
function ki(e, t) {
	let n = e.hpMax.total, r = Xr(n, t.hp), i = n > 0 ? Math.max(0, Math.min(100, Math.round(r / n * 100))) : 0;
	return {
		value: r,
		max: n,
		temp: t.hp.temp,
		pct: i
	};
}
function Ai(e, t) {
	return {
		speciesName: t.speciesId ? Q(t.speciesId, e.names) : null,
		backgroundName: t.backgroundId ? Q(t.backgroundId, e.names) : null,
		sizeLabel: t.size ? Yr(t.size) : null
	};
}
function ji(e, t, n) {
	let r = (e) => {
		e.then((e) => {
			e && n(e);
		});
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
function Mi(e, t) {
	let n = e.trim();
	if (n === "") return null;
	if (n.startsWith("+") || n.startsWith("-")) {
		let e = Number.parseInt(n, 10);
		return Number.isFinite(e) ? { delta: e } : null;
	}
	let r = Number.parseInt(n, 10);
	return !Number.isFinite(r) || r < 0 ? null : { delta: r - t };
}
function Ni(e) {
	let { character: t, sheet: n, adapter: r, roller: i, onError: a } = e, o = t.id, s = async (e) => {
		let t = await e;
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
			let i = Mi(e, Xr(n.hpMax.total, t.hp));
			return !i || i.delta === 0 ? null : i.delta < 0 ? s(r.changeHitPoints(o, "damage", Math.abs(i.delta))) : s(r.changeHitPoints(o, "healing", i.delta));
		},
		applyTempHp: async (e) => {
			let n = e.trim();
			if (n === "") return null;
			let i;
			if (n.startsWith("+") || n.startsWith("-")) {
				let e = Number.parseInt(n, 10);
				if (!Number.isFinite(e)) return null;
				i = Math.max(0, t.hp.temp + e);
			} else {
				let e = Number.parseInt(n, 10);
				if (!Number.isFinite(e) || e < 0) return null;
				i = e;
			}
			return s(r.changeHitPoints(o, "temp", i));
		},
		applyTempMaxStub: () => s(r.setTempMaxHpStub(o, 0)),
		setExhaustion: async (e) => {
			let t = Math.max(0, Math.min(6, Math.round(e)));
			return s(r.setExhaustion(o, t));
		},
		setHeroicInspiration: async (e) => s(r.setHeroicInspiration(o, e)),
		toggleCondition: async (e, t) => Wr(e) ? s(r.toggleCondition(o, e, t)) : null,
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
		setQuantity: async (e, t) => s(r.updateInventoryItem(o, e, { quantity: Math.max(1, Math.floor(t)) })),
		readItem: async (e) => s(r.readInventoryItem(o, e)),
		removeItem: async (e) => s(r.removeInventoryItem(o, e)),
		updateCurrency: async (e) => s(r.updateCurrency(o, e)),
		rollAbility: (e) => {
			let i = n.abilities[e].modifier;
			s(r.rollAbilityCheck(t.name, X[e].long, i));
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
function Pi({ ctx: e }) {
	let { character: t, sheet: n, view: r, canEdit: i, roller: a, setDetail: o, slots: c } = e, [f, p] = s(""), [m, h] = s(!0), g = f.trim().toLowerCase(), _ = n.attacks.filter((e) => g === "" || e.name.toLowerCase().includes(g)), v = r.state.combat?.combatants.some((e) => r.state.tokens[e.tokenId]?.characterId === t.id) ?? !1, y = Object.values(r.state.tokens).filter((e) => e.mapId === r.state.activeMapId && e.characterId !== t.id).map((e) => ({
		id: e.id,
		name: e.name
	})), b = Xr(n.hpMax.total, t.hp), x = n.attackAction ?? {
		attacks: 1,
		pactAttacks: 1
	}, S = c.hitDiceControl !== void 0 || c.resourcesControl !== void 0 || c.heldInspiration !== void 0;
	return /* @__PURE__ */ d("div", {
		className: "tidy-tab active",
		"data-tab": "actions",
		children: [
			/* @__PURE__ */ u("div", {
				className: "action-bar",
				children: /* @__PURE__ */ d("div", {
					className: "search-container flex1",
					children: [
						/* @__PURE__ */ u("i", { className: "fas fa-search" }),
						/* @__PURE__ */ u("input", {
							type: "search",
							className: "search uninput",
							placeholder: "Filtrar ataques e ações…",
							value: f,
							onChange: (e) => {
								p(e.target.value);
							}
						}),
						f !== "" && /* @__PURE__ */ u("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							"aria-label": "Limpar busca",
							onClick: () => {
								p("");
							},
							children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
						})
					]
				})
			}),
			i && c.rollToolbar && /* @__PURE__ */ u("div", {
				className: "tidy5e-roll-toolbar-bar tidy5e-embedded-panel",
				children: c.rollToolbar({
					ctx: e,
					targets: y
				})
			}),
			/* @__PURE__ */ u("div", {
				className: "tab-content",
				children: /* @__PURE__ */ d("div", {
					className: "tidy-table-container",
					children: [
						/* @__PURE__ */ d("section", {
							className: "tidy-table",
							"aria-label": "Ataques",
							"data-tidy-section-key": "attacks",
							children: [/* @__PURE__ */ d("header", {
								className: "tidy-table-header-row theme-dark",
								children: [
									/* @__PURE__ */ d("button", {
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
											/* @__PURE__ */ u("i", { className: `fas fa-chevron-${m ? "down" : "right"} font-default-small` }),
											/* @__PURE__ */ u("h3", { children: "Ataques" }),
											/* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: _.length
											}),
											(x.attacks > 1 || x.pactAttacks > 1) && /* @__PURE__ */ d("span", {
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
									/* @__PURE__ */ u("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "3.75rem",
											flexShrink: 0,
											justifyContent: "center"
										},
										children: "Acerto"
									}),
									/* @__PURE__ */ u("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "7.5rem",
											flexShrink: 0,
											justifyContent: "center"
										},
										children: "Dano"
									}),
									/* @__PURE__ */ u("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "3.75rem",
											flexShrink: 0,
											justifyContent: "center"
										},
										children: "Alcance"
									}),
									/* @__PURE__ */ u("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "10.75rem",
											flexShrink: 0,
											justifyContent: "flex-end"
										},
										children: "Ações"
									})
								]
							}), m && /* @__PURE__ */ u("div", {
								className: "item-table-body",
								children: _.length === 0 ? /* @__PURE__ */ u("div", {
									className: "empty-state-container",
									style: { padding: "0.75rem" },
									children: /* @__PURE__ */ u("span", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhum ataque disponível. Equipe uma arma no Inventário."
									})
								}) : _.map((t) => {
									let n = t.damage.bonus.total, r = `${t.damage.dice}${n === 0 ? "" : Gr(n)} ${Kr(t.damage.type).toLowerCase()}`, i = t.range ? `${t.range.normal}/${t.range.long} ft` : `${t.reach} ft`, s = `attack:${t.instanceId}`, c = e.favorites.has(s);
									return /* @__PURE__ */ d("div", {
										role: "row",
										className: "tidy-table-row flexrow",
										style: {
											padding: "0.35rem 0.5rem",
											gap: "0.4rem"
										},
										children: [
											/* @__PURE__ */ d("div", {
												className: "tidy-table-cell primary flex1 flexrow",
												style: {
													gap: "0.45rem",
													minWidth: 0
												},
												children: [/* @__PURE__ */ u("button", {
													type: "button",
													className: "button button-borderless button-icon-only",
													title: c ? "Remover dos favoritos" : "Fixar nos favoritos",
													onClick: () => {
														e.toggleFavorite(s);
													},
													children: /* @__PURE__ */ u("i", { className: `${c ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
												}), /* @__PURE__ */ d("div", {
													className: "flexcol",
													style: { minWidth: 0 },
													children: [/* @__PURE__ */ u("span", {
														className: "font-label-medium color-text-default",
														style: {
															overflow: "hidden",
															textOverflow: "ellipsis",
															whiteSpace: "nowrap"
														},
														children: t.name
													}), /* @__PURE__ */ d("span", {
														className: "font-default-small color-text-lighter",
														children: [
															!t.proficient && "Sem proficiência · ",
															t.pact && "Arma do pacto · ",
															t.mastery?.available ? `Maestria: ${Z(t.mastery.property)}` : "",
															t.versatileDice ? ` · Versátil (${t.versatileDice})` : ""
														]
													})]
												})]
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-cell",
												style: {
													width: "3.75rem",
													flexShrink: 0,
													justifyContent: "center"
												},
												children: /* @__PURE__ */ u("button", {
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
													children: Gr(t.attack.total)
												})
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-cell",
												style: {
													width: "7.5rem",
													flexShrink: 0,
													justifyContent: "center",
													textAlign: "center"
												},
												children: /* @__PURE__ */ d("button", {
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
													children: [r, t.extraDamage.length > 0 && /* @__PURE__ */ d("span", {
														className: "color-text-lighter",
														children: [" ", t.extraDamage.map((e) => `+${e.dice} ${Kr(e.type).toLowerCase()}`).join(" ")]
													})]
												})
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-cell font-default-small color-text-lighter",
												style: {
													width: "3.75rem",
													flexShrink: 0,
													justifyContent: "center"
												},
												children: i
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-cell flexrow",
												style: {
													width: "10.75rem",
													flexShrink: 0,
													justifyContent: "flex-end",
													gap: "0.25rem"
												},
												children: a && /* @__PURE__ */ d(l, { children: [
													/* @__PURE__ */ u("button", {
														type: "button",
														className: "button button-primary button-small",
														"aria-label": "atacar",
														title: "Rolar ataque",
														onClick: () => {
															a.attack(t);
														},
														children: /* @__PURE__ */ u("i", { className: "fas fa-dice-d20" })
													}),
													/* @__PURE__ */ u("button", {
														type: "button",
														className: "button button-secondary button-small",
														title: "Rolar dano",
														onClick: () => {
															a.damage(t.instanceId, !1);
														},
														children: "Dano"
													}),
													/* @__PURE__ */ u("button", {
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
						c.deathSavesPanel?.({
							ctx: e,
							currentHp: b,
							inCombat: v
						}),
						S && /* @__PURE__ */ d("div", {
							className: "tidy5e-embedded-panel",
							children: [
								/* @__PURE__ */ u("h4", {
									className: "font-title-small color-text-gold",
									style: { marginBottom: "0.4rem" },
									children: "Recursos & Dados de Vida"
								}),
								c.hitDiceControl && /* @__PURE__ */ u("div", {
									style: { marginBottom: "0.5rem" },
									children: c.hitDiceControl({ ctx: e })
								}),
								c.resourcesControl?.({ ctx: e }),
								c.heldInspiration?.({ ctx: e })
							]
						}),
						i && c.featureUses && /* @__PURE__ */ u("div", {
							className: "tidy5e-embedded-panel",
							children: c.featureUses({ ctx: e })
						}),
						i && r.state.activeMapId !== null && c.saveEffectForm && /* @__PURE__ */ u("div", {
							className: "tidy5e-embedded-panel",
							children: c.saveEffectForm({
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
function Fi({ value: e, max: t, variant: n = "hit-points", label: r, title: i, onClick: a }) {
	let o = t > 0 ? Math.max(0, Math.min(100, Math.round(e / t * 100))) : 0;
	return /* @__PURE__ */ u("div", {
		className: `meter progress ${n}`,
		style: { "--bar-percentage": `${o}%` },
		title: i,
		children: a ? /* @__PURE__ */ u("button", {
			type: "button",
			className: "label pointer",
			onClick: a,
			children: r ?? /* @__PURE__ */ d(l, { children: [
				/* @__PURE__ */ u("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ u("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ u("div", {
					className: "max",
					children: t
				})
			] })
		}) : /* @__PURE__ */ u("span", {
			className: "label",
			children: r ?? /* @__PURE__ */ d(l, { children: [
				/* @__PURE__ */ u("div", {
					className: "value",
					children: e
				}),
				/* @__PURE__ */ u("div", {
					className: "separator",
					children: "/"
				}),
				/* @__PURE__ */ u("div", {
					className: "max",
					children: t
				})
			] })
		})
	});
}
function Ii({ current: e, max: t, canEdit: n = !1, label: r, onChange: i }) {
	return t <= 0 ? null : /* @__PURE__ */ u("div", {
		className: "pips flexrow",
		role: "group",
		"aria-label": r ?? "Usos",
		style: { gap: "0.2rem" },
		children: Array.from({ length: t }, (a, o) => {
			let s = o < e;
			return /* @__PURE__ */ u("button", {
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
function Li({ checked: e, label: t, disabled: n = !1, onChange: r }) {
	return /* @__PURE__ */ d("label", {
		className: "tidy-switch flexrow",
		style: {
			gap: "0.45rem",
			cursor: n ? "default" : "pointer"
		},
		children: [/* @__PURE__ */ u("input", {
			type: "checkbox",
			checked: e,
			disabled: n,
			onChange: (e) => {
				r(e.target.checked);
			}
		}), t && /* @__PURE__ */ u("span", {
			className: "font-label-medium",
			children: t
		})]
	});
}
function Ri({ sectionKey: e, title: t, icon: n, count: r, open: i, onToggle: a, onContextMenu: o, headerColumns: s, children: c }) {
	return /* @__PURE__ */ d("section", {
		className: "tidy-table",
		"data-tidy-section-key": e,
		children: [/* @__PURE__ */ d("header", {
			className: "tidy-table-header-row theme-dark",
			onContextMenu: o,
			children: [/* @__PURE__ */ d("button", {
				type: "button",
				className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
				style: {
					gap: "0.4rem",
					flex: "1 1 0%"
				},
				"aria-expanded": i,
				onClick: a,
				children: [
					/* @__PURE__ */ u("i", { className: `fas fa-chevron-${i ? "down" : "right"} font-default-small` }),
					n && /* @__PURE__ */ u("i", { className: n }),
					/* @__PURE__ */ u("h3", { children: t }),
					r !== void 0 && /* @__PURE__ */ u("span", {
						className: "table-header-count",
						children: r
					})
				]
			}), s]
		}), i && /* @__PURE__ */ u("div", {
			className: "item-table-body",
			children: c
		})]
	});
}
function zi({ open: e, children: t }) {
	return e ? /* @__PURE__ */ u("div", {
		className: "item-summary",
		style: {
			padding: "0.45rem 0.75rem 0.6rem 1.75rem",
			borderTop: "1px solid rgba(159, 146, 117, 0.18)",
			background: "rgba(0, 0, 0, 0.14)"
		},
		children: t
	}) : null;
}
function Bi({ items: e, size: t = "small" }) {
	return e.length === 0 ? null : /* @__PURE__ */ u("ul", {
		className: "pills",
		children: e.map((e) => /* @__PURE__ */ u("li", {
			className: `pill pill-${t}`,
			children: /* @__PURE__ */ u("span", {
				className: "label font-label-small",
				children: e
			})
		}, e))
	});
}
function Vi({ title: e, subtitle: t, badge: n, icon: r = "fas fa-star", onClick: i, onUnpin: a, onContextMenu: o }) {
	return /* @__PURE__ */ d("div", {
		className: "pin-card flexrow",
		style: {
			padding: "0.35rem 0.55rem",
			gap: "0.45rem",
			borderRadius: "5px",
			background: "var(--t5e-component-card-default, rgba(0,0,0,0.2))",
			border: "1px solid rgba(159, 146, 117, 0.3)"
		},
		onContextMenu: o,
		children: [/* @__PURE__ */ d("button", {
			type: "button",
			className: "unbutton flexrow flex1",
			style: {
				gap: "0.45rem",
				textAlign: "left",
				minWidth: 0
			},
			onClick: i,
			children: [
				/* @__PURE__ */ u("i", { className: `${r} color-text-gold` }),
				/* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					style: { minWidth: 0 },
					children: [/* @__PURE__ */ u("span", {
						className: "font-label-medium color-text-default truncate",
						children: e
					}), t && /* @__PURE__ */ u("span", {
						className: "font-default-small color-text-lighter truncate",
						children: t
					})]
				}),
				n && /* @__PURE__ */ u("strong", {
					className: "font-data-medium color-text-gold",
					children: n
				})
			]
		}), a && /* @__PURE__ */ u("button", {
			type: "button",
			className: "button button-borderless button-icon-only",
			title: "Desafixar",
			"aria-label": "Desafixar",
			onClick: a,
			children: /* @__PURE__ */ u("i", { className: "fas fa-times font-default-small color-text-lighter" })
		})]
	});
}
function Hi() {
	return /* @__PURE__ */ u("div", {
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
function Ui({ value: e, placeholder: t, onChange: n, trailing: r }) {
	return /* @__PURE__ */ d("div", {
		className: "action-bar flexrow",
		style: { gap: "0.5rem" },
		children: [/* @__PURE__ */ d("div", {
			className: "search-container flex1",
			children: [
				/* @__PURE__ */ u("i", { className: "fas fa-search" }),
				/* @__PURE__ */ u("input", {
					type: "search",
					className: "search uninput",
					placeholder: t,
					value: e,
					onChange: (e) => {
						n(e.target.value);
					}
				}),
				e !== "" && /* @__PURE__ */ u("button", {
					type: "button",
					className: "button button-borderless button-icon-only",
					"aria-label": "Limpar busca",
					onClick: () => {
						n("");
					},
					children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
				})
			]
		}), r]
	});
}
function Wi(e) {
	let [t, n] = s(0);
	return r(() => {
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
function Gi(e, t, n = 220) {
	if (t <= 0) return [...e];
	let r = Math.max(0, t - n), i = e.filter((e) => e.required), a = e.filter((e) => !e.required).sort((e, t) => t.priority - e.priority), o = i.reduce((e, t) => e + t.widthPx, 0), s = new Set(i.map((e) => e.key));
	for (let e of a) o + e.widthPx <= r && (s.add(e.key), o += e.widthPx);
	return e.filter((e) => s.has(e.key));
}
var Ki = "tidy5e:projeto-rpg:custom-sections:";
function qi(e) {
	try {
		let t = globalThis.localStorage?.getItem(`${Ki}${e}`);
		if (!t) return {
			assignments: {},
			sectionOrder: []
		};
		let n = JSON.parse(t);
		return {
			assignments: n.assignments ?? {},
			sectionOrder: Array.isArray(n.sectionOrder) ? n.sectionOrder : []
		};
	} catch {
		return {
			assignments: {},
			sectionOrder: []
		};
	}
}
function Ji(e, t) {
	try {
		globalThis.localStorage?.setItem(`${Ki}${e}`, JSON.stringify(t));
	} catch {}
}
function Yi(e) {
	let [n, r] = s(() => qi(e)), i = t((t, n) => {
		r((r) => {
			let i = { ...r.assignments };
			n === null || n.trim() === "" ? delete i[t] : i[t] = n.trim();
			let a = {
				...r,
				assignments: i
			};
			return Ji(e, a), a;
		});
	}, [e]), a = t((t) => {
		r((n) => {
			let r = {
				...n,
				sectionOrder: t
			};
			return Ji(e, r), r;
		});
	}, [e]);
	return {
		assignments: n.assignments,
		sectionOrder: n.sectionOrder,
		assignSection: i,
		setSectionOrder: a
	};
}
var Xi = "tidy5e:projeto-rpg:pins:";
function Zi(e) {
	try {
		let t = globalThis.localStorage?.getItem(`${Xi}${e}`);
		if (!t) return [];
		let n = JSON.parse(t);
		return Array.isArray(n) ? n : [];
	} catch {
		return [];
	}
}
function Qi(e) {
	let [n, r] = s(() => Zi(e)), i = t((t) => {
		try {
			globalThis.localStorage?.setItem(`${Xi}${e}`, JSON.stringify(t));
		} catch {}
	}, [e]);
	return {
		pins: n,
		togglePin: t((e) => {
			r((t) => {
				let n = t.some((t) => t.id === e.id) ? t.filter((t) => t.id !== e.id) : [...t, e];
				return i(n), n;
			});
		}, [i]),
		reorderPins: t((e) => {
			r(e), i(e);
		}, [i]),
		isPinned: t((e) => n.some((t) => t.id === e), [n])
	};
}
function $i(e) {
	let [n, r] = s(() => w.get("sectionExpansionState")[e] ?? {});
	return {
		isExpanded: t((e, t = !0) => n[e] ?? t, [n]),
		toggle: t((t, n = !0) => {
			r((r) => {
				let i = r[t] ?? n, a = {
					...r,
					[t]: !i
				}, o = w.get("sectionExpansionState");
				return w.set("sectionExpansionState", {
					...o,
					[e]: a
				}), a;
			});
		}, [e]),
		expandAll: t((t) => {
			r((n) => {
				let r = { ...n };
				for (let e of t) r[e] = !0;
				let i = w.get("sectionExpansionState");
				return w.set("sectionExpansionState", {
					...i,
					[e]: r
				}), r;
			});
		}, [e]),
		collapseAll: t((t) => {
			r((n) => {
				let r = { ...n };
				for (let e of t) r[e] = !1;
				let i = w.get("sectionExpansionState");
				return w.set("sectionExpansionState", {
					...i,
					[e]: r
				}), r;
			});
		}, [e])
	};
}
// src/projeto-rpg/tabs/AttributesTab.tsx
function ea({ ctx: e }) {
	let { character: t, sheet: n, sheetView: r, canEdit: i, actions: a, setDetail: o, theme: s } = e, { names: c } = r, { openMenu: l } = $(), { pins: f, togglePin: p } = Qi(t.id);
	return /* @__PURE__ */ u("div", {
		className: "tidy-tab active",
		"data-tab": "attributes",
		children: /* @__PURE__ */ u("div", {
			className: "tab-content",
			children: /* @__PURE__ */ d("div", {
				className: "tidy-table-container",
				children: [
					f.length > 0 && /* @__PURE__ */ d("section", {
						className: "tidy-table",
						"data-tidy-section-key": "pins",
						children: [/* @__PURE__ */ u("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ d("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: [/* @__PURE__ */ d("h3", { children: [/* @__PURE__ */ u("i", { className: "fas fa-thumbtack" }), " Fixados na Ficha"] }), /* @__PURE__ */ u("span", {
									className: "table-header-count",
									children: f.length
								})]
							})
						}), /* @__PURE__ */ u("div", {
							className: "item-table-body",
							style: {
								display: "grid",
								gridTemplateColumns: "repeat(auto-fill, minmax(12rem, 1fr))",
								gap: "0.45rem",
								padding: "0.5rem"
							},
							children: f.map((e) => /* @__PURE__ */ u(Vi, {
								title: e.label,
								subtitle: e.subtitle,
								badge: e.badge,
								onUnpin: () => {
									p(e);
								},
								onContextMenu: (t) => {
									l(t, li({ onRemoveFavorite: () => {
										p(e);
									} }), s);
								}
							}, e.id))
						})]
					}),
					/* @__PURE__ */ d("section", {
						className: "tidy-table",
						"data-tidy-section-key": "abilities-summary",
						children: [/* @__PURE__ */ d("header", {
							className: "tidy-table-header-row theme-dark",
							children: [
								/* @__PURE__ */ u("div", {
									className: "tidy-table-header-cell header-label-cell primary",
									children: /* @__PURE__ */ u("h3", { children: "Atributos & Salvaguardas" })
								}),
								/* @__PURE__ */ u("div", {
									className: "tidy-table-header-cell",
									style: {
										width: "4.5rem",
										justifyContent: "center"
									},
									children: "Valor"
								}),
								/* @__PURE__ */ u("div", {
									className: "tidy-table-header-cell",
									style: {
										width: "5rem",
										justifyContent: "center"
									},
									children: "Teste"
								}),
								/* @__PURE__ */ u("div", {
									className: "tidy-table-header-cell",
									style: {
										width: "5.5rem",
										justifyContent: "center"
									},
									children: "Salvaguarda"
								})
							]
						}), /* @__PURE__ */ u("div", {
							className: "item-table-body",
							children: e.abilities.map((e) => /* @__PURE__ */ d("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.35rem 0.65rem",
									gap: "0.5rem"
								},
								children: [
									/* @__PURE__ */ d("div", {
										className: "flexrow flex1",
										style: { gap: "0.45rem" },
										children: [
											/* @__PURE__ */ u("span", {
												className: "font-label-medium color-text-gold",
												style: { width: "2.2rem" },
												children: e.abbr
											}),
											/* @__PURE__ */ u("span", {
												className: "font-label-medium color-text-default",
												children: e.label
											}),
											e.saveProficient && /* @__PURE__ */ u("span", {
												className: "pill pill-small color-text-gold",
												children: "Proficiente"
											})
										]
									}),
									/* @__PURE__ */ u("button", {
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
									/* @__PURE__ */ d("button", {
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
									/* @__PURE__ */ d("button", {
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
					/* @__PURE__ */ d("section", {
						className: "tidy-table",
						"data-tidy-section-key": "defenses-movement",
						children: [/* @__PURE__ */ u("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ u("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ u("h3", { children: "Deslocamentos, Sentidos & Defesas" })
							})
						}), /* @__PURE__ */ d("div", {
							className: "item-table-body",
							style: {
								padding: "0.6rem",
								display: "flex",
								flexDirection: "column",
								gap: "0.6rem"
							},
							children: [
								/* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Deslocamentos"
								}), /* @__PURE__ */ u(Bi, { items: e.speeds.map((e) => `${e.label}: ${e.value} ${e.units}`) })] }),
								n.senses.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Sentidos"
								}), /* @__PURE__ */ u(Bi, { items: n.senses.map((e) => `${Jr(e.sense)} ${e.range} ft`) })] }),
								n.defenses.resistances.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Resistências"
								}), /* @__PURE__ */ u(Bi, { items: n.defenses.resistances.map((e) => Kr(e.damageType)) })] }),
								(n.defenses.damageImmunities.length > 0 || n.defenses.conditionImmunities.length > 0) && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Imunidades"
								}), /* @__PURE__ */ u(Bi, { items: [...n.defenses.damageImmunities.map((e) => Kr(e.damageType)), ...n.defenses.conditionImmunities.map((e) => qr(e.condition))] })] }),
								n.defenses.vulnerabilities.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Vulnerabilidades"
								}), /* @__PURE__ */ u(Bi, { items: n.defenses.vulnerabilities.map((e) => Kr(e.damageType)) })] })
							]
						})]
					}),
					/* @__PURE__ */ d("section", {
						className: "tidy-table",
						"data-tidy-section-key": "proficiencies",
						children: [/* @__PURE__ */ u("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ u("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ u("h3", { children: "Proficiências & Maestrias" })
							})
						}), /* @__PURE__ */ d("div", {
							className: "item-table-body",
							style: {
								padding: "0.6rem",
								display: "flex",
								flexDirection: "column",
								gap: "0.6rem"
							},
							children: [
								/* @__PURE__ */ d("div", {
									className: "flexrow",
									style: { gap: "0.5rem" },
									children: [/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-gold",
										children: "Bônus de Proficiência:"
									}), /* @__PURE__ */ u("strong", {
										className: "font-data-medium",
										children: Gr(n.proficiencyBonus)
									})]
								}),
								n.proficiencies.armor.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Armaduras"
								}), /* @__PURE__ */ u(Bi, { items: n.proficiencies.armor.map((e) => Q(e, c)) })] }),
								n.proficiencies.weapons.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Armas"
								}), /* @__PURE__ */ u(Bi, { items: n.proficiencies.weapons.map((e) => Q(e, c)) })] }),
								n.weaponMasteries.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Maestrias de Armas"
								}), /* @__PURE__ */ u(Bi, { items: n.weaponMasteries.map((e) => Q(e, c)) })] }),
								n.proficiencies.languages.length > 0 && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
									className: "font-weight-label color-text-gold",
									style: { marginBottom: "0.25rem" },
									children: "Idiomas"
								}), /* @__PURE__ */ u(Bi, { items: n.proficiencies.languages.map((e) => Q(e, c)) })] })
							]
						})]
					})
				]
			})
		})
	});
}
// src/projeto-rpg/tabs/BastionTab.tsx
var ta = {
	cramped: "Apertada (4 q.)",
	roomy: "Espaçosa (16 q.)",
	vast: "Vasta (36 q.)"
}, na = [
	"Craft",
	"Empower",
	"Harvest",
	"Maintain",
	"Recruit",
	"Research",
	"Trade"
];
function ra(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		if (!t) return [];
		let n = JSON.parse(t);
		return Array.isArray(n) ? n : [];
	} catch {
		return [];
	}
}
function ia({ ctx: e }) {
	let { character: n, canEdit: r, theme: i } = e, a = `vtt:tidy5e:bastion:${n.id}`, [o, c] = s(() => ra(a)), [f, p] = s(""), [m, h] = s("special"), [g, _] = s("roomy"), { openMenu: v } = $(), y = t((e) => {
		c((t) => {
			let n = e(t);
			try {
				globalThis.localStorage?.setItem(a, JSON.stringify(n));
			} catch {}
			return n;
		});
	}, [a]), b = () => {
		let e = f.trim();
		e && (y((t) => [...t, {
			id: `fac-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
			name: e,
			kind: m,
			size: g,
			order: "Maintain",
			hirelings: +(m === "special"),
			defenders: 0,
			disabled: !1,
			notes: ""
		}]), p(""));
	}, x = o.reduce((e, t) => e + t.defenders, 0), S = o.reduce((e, t) => e + t.hirelings, 0), C = o.filter((e) => e.kind === "special"), w = o.filter((e) => e.kind === "basic"), T = (e, t) => /* @__PURE__ */ d("section", {
		className: "tidy-table",
		children: [/* @__PURE__ */ d("header", {
			className: "tidy-table-header-row theme-dark",
			children: [
				/* @__PURE__ */ d("div", {
					className: "tidy-table-header-cell header-label-cell primary",
					children: [/* @__PURE__ */ u("h3", { children: e }), /* @__PURE__ */ u("span", {
						className: "table-header-count",
						children: t.length
					})]
				}),
				/* @__PURE__ */ u("div", {
					className: "tidy-table-header-cell",
					style: {
						width: "7.5rem",
						justifyContent: "center"
					},
					children: "Tamanho"
				}),
				/* @__PURE__ */ u("div", {
					className: "tidy-table-header-cell",
					style: {
						width: "7rem",
						justifyContent: "center"
					},
					children: "Ordem"
				}),
				/* @__PURE__ */ u("div", {
					className: "tidy-table-header-cell",
					style: {
						width: "6rem",
						justifyContent: "flex-end"
					},
					children: "Ações"
				})
			]
		}), /* @__PURE__ */ u("div", {
			className: "item-table-body",
			children: t.length === 0 ? /* @__PURE__ */ u("div", {
				className: "empty-state-container",
				style: { padding: "0.75rem" },
				children: /* @__PURE__ */ u("span", {
					className: "color-text-lighter font-default-small",
					children: "Nenhuma instalação cadastrada."
				})
			}) : t.map((e) => /* @__PURE__ */ d("div", {
				className: "tidy-table-row flexrow",
				style: {
					padding: "0.4rem 0.6rem",
					gap: "0.45rem",
					opacity: e.disabled ? .55 : 1
				},
				onContextMenu: (t) => {
					v(t, fi({
						canEdit: r,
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
					/* @__PURE__ */ d("div", {
						className: "flexcol flex1",
						style: { minWidth: 0 },
						children: [/* @__PURE__ */ u("strong", {
							className: "font-label-medium color-text-default",
							children: e.name
						}), /* @__PURE__ */ d("span", {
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
					/* @__PURE__ */ u("span", {
						className: "font-default-small color-text-lighter",
						style: {
							width: "7.5rem",
							textAlign: "center"
						},
						children: ta[e.size]
					}),
					/* @__PURE__ */ u("div", {
						style: {
							width: "7rem",
							textAlign: "center"
						},
						children: r ? /* @__PURE__ */ u("select", {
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
							children: na.map((e) => /* @__PURE__ */ u("option", {
								value: e,
								children: e
							}, e))
						}) : /* @__PURE__ */ u("span", {
							className: "pill pill-small",
							children: e.order
						})
					}),
					/* @__PURE__ */ u("div", {
						className: "flexrow",
						style: {
							width: "6rem",
							justifyContent: "flex-end",
							gap: "0.2rem"
						},
						children: r && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							title: "Adicionar defensor",
							onClick: () => {
								y((t) => t.map((t) => t.id === e.id ? {
									...t,
									defenders: t.defenders + 1
								} : t));
							},
							children: /* @__PURE__ */ u("i", { className: "fas fa-shield-halved color-text-gold" })
						}), /* @__PURE__ */ u("button", {
							type: "button",
							className: "button button-borderless button-icon-only",
							title: "Remover instalação",
							onClick: () => {
								y((t) => t.filter((t) => t.id !== e.id));
							},
							children: /* @__PURE__ */ u("i", { className: "fas fa-trash color-text-lighter" })
						})] })
					})
				]
			}, e.id))
		})]
	});
	return /* @__PURE__ */ u("div", {
		className: "tidy-tab active",
		"data-tab": "bastion",
		children: /* @__PURE__ */ d("div", {
			className: "tab-content",
			children: [/* @__PURE__ */ d("div", {
				className: "tidy5e-embedded-panel flexrow",
				style: {
					gap: "1rem",
					flexWrap: "wrap",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ d("div", {
					className: "flexrow",
					style: { gap: "0.75rem" },
					children: [
						/* @__PURE__ */ d("span", {
							className: "pill pill-medium color-text-gold",
							children: [
								/* @__PURE__ */ u("i", { className: "fas fa-chess-rook" }),
								" Instalações: ",
								o.length
							]
						}),
						/* @__PURE__ */ d("span", {
							className: "pill pill-medium",
							children: [
								/* @__PURE__ */ u("i", { className: "fas fa-shield-halved" }),
								" Defensores: ",
								x
							]
						}),
						/* @__PURE__ */ d("span", {
							className: "pill pill-medium",
							children: [
								/* @__PURE__ */ u("i", { className: "fas fa-users" }),
								" Ajudantes: ",
								S
							]
						})
					]
				}), r && /* @__PURE__ */ d("div", {
					className: "flexrow",
					style: { gap: "0.4rem" },
					children: [
						/* @__PURE__ */ u("input", {
							type: "text",
							placeholder: "Nova instalação (ex.: Biblioteca Arcana)…",
							value: f,
							onChange: (e) => {
								p(e.target.value);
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
						/* @__PURE__ */ d("select", {
							value: m,
							onChange: (e) => {
								h(e.target.value === "basic" ? "basic" : "special");
							},
							style: {
								background: "rgba(0,0,0,0.25)",
								border: "1px solid rgba(159, 146, 117, 0.35)",
								borderRadius: "4px",
								padding: "0.25rem 0.4rem"
							},
							children: [/* @__PURE__ */ u("option", {
								value: "special",
								children: "Especial"
							}), /* @__PURE__ */ u("option", {
								value: "basic",
								children: "Básica"
							})]
						}),
						/* @__PURE__ */ d("select", {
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
								/* @__PURE__ */ u("option", {
									value: "cramped",
									children: "Apertada"
								}),
								/* @__PURE__ */ u("option", {
									value: "roomy",
									children: "Espaçosa"
								}),
								/* @__PURE__ */ u("option", {
									value: "vast",
									children: "Vasta"
								})
							]
						}),
						/* @__PURE__ */ d("button", {
							type: "button",
							className: "button button-primary button-small",
							onClick: b,
							children: [/* @__PURE__ */ u("i", { className: "fas fa-plus" }), " Adicionar"]
						})
					]
				})]
			}), /* @__PURE__ */ d("div", {
				className: "tidy-table-container",
				children: [T("Instalações Especiais", C), T("Instalações Básicas", w)]
			})]
		})
	});
}
// src/projeto-rpg/tabs/BiographyTab.tsx
var aa = [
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
], oa = [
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
], sa = [{
	field: "appearance",
	icon: "fa-image-portrait",
	label: "Aparência"
}, {
	field: "biography",
	icon: "fa-book-user",
	label: "Biografia"
}];
function ca({ ctx: e }) {
	let { bioStub: t, setBioStubField: n, unlocked: r, setUnlocked: i, canEdit: a } = e, [o, c] = s(/* @__PURE__ */ new Set()), l = (e) => {
		c((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, f = (e) => {
		let i = !o.has(e.field), s = t[e.field];
		return /* @__PURE__ */ d("article", {
			className: "biography-editor-container collapsible-editor",
			children: [/* @__PURE__ */ u("div", {
				className: "biography-editor-title",
				children: /* @__PURE__ */ u("h3", {
					className: "font-title-small flexrow",
					children: /* @__PURE__ */ d("button", {
						type: "button",
						className: "title unbutton flexrow flex1",
						style: {
							gap: "0.4rem",
							alignItems: "center"
						},
						onClick: () => {
							l(e.field);
						},
						children: [
							/* @__PURE__ */ u("i", { className: `fa-solid ${e.icon} flexshrink` }),
							/* @__PURE__ */ u("span", {
								className: "flex1",
								children: e.label
							}),
							/* @__PURE__ */ u("i", { className: `fas fa-angle-right fa-fw expand-indicator${i ? " expanded" : ""}` })
						]
					})
				})
			}), i && /* @__PURE__ */ u("div", {
				className: "editor",
				style: { paddingTop: "0.35rem" },
				children: r && a ? /* @__PURE__ */ u("textarea", {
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
				}) : /* @__PURE__ */ u("div", {
					className: "user-select-text font-default-longform color-text-lighter",
					children: s === "" ? "—" : s
				})
			})]
		}, e.field);
	};
	return /* @__PURE__ */ u("div", {
		className: "tidy-tab active",
		"data-tab": "biography",
		children: /* @__PURE__ */ d("div", {
			className: "tab-content",
			children: [
				/* @__PURE__ */ d("div", {
					className: "tidy5e-stub-banner",
					children: [/* @__PURE__ */ u("i", { className: "fas fa-flask" }), /* @__PURE__ */ d("span", { children: [/* @__PURE__ */ u("strong", { children: "STUB (local):" }), " Campos de biografia e personalidade ainda não existem no protocolo do servidor; as alterações aqui ficam salvas localmente neste navegador até o suporte ser adicionado."] })]
				}),
				/* @__PURE__ */ u("div", {
					className: "tidy-tab-column flexcol",
					style: {
						gap: "0.75rem",
						marginBottom: "0.75rem"
					},
					children: sa.map(f)
				}),
				/* @__PURE__ */ d("div", {
					className: "tidy-tab-row flexrow",
					style: {
						gap: "1rem",
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ u("div", {
						className: "tidy-tab-column flexcol flex1",
						style: { gap: "0.75rem" },
						children: oa.map(f)
					}), /* @__PURE__ */ d("div", {
						className: "tidy-tab-column flexcol flex1",
						children: [/* @__PURE__ */ u("div", {
							className: "biography-editor-title title-underlined",
							children: /* @__PURE__ */ d("h3", {
								className: "font-title-small flexrow",
								style: { gap: "0.4rem" },
								children: [/* @__PURE__ */ u("i", { className: "fa-solid fa-address-card flexshrink" }), /* @__PURE__ */ u("span", {
									className: "flex1",
									children: "Características Físicas"
								})]
							})
						}), /* @__PURE__ */ u("ul", {
							className: "biography-entries unlist",
							children: aa.map(({ field: e, label: i }) => /* @__PURE__ */ d("li", {
								className: "form-group flexrow",
								style: {
									gap: "0.5rem",
									marginBottom: "0.35rem"
								},
								children: [/* @__PURE__ */ u("label", {
									className: "biography-entry-label",
									htmlFor: `bio-${e}`,
									style: { width: "6.5rem" },
									children: i
								}), /* @__PURE__ */ u("div", {
									className: "form-fields flex1",
									children: /* @__PURE__ */ u("input", {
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
				a && !r && /* @__PURE__ */ u("div", {
					className: "sheet-footer flexrow biography-footer",
					style: { marginTop: "0.75rem" },
					children: /* @__PURE__ */ u("div", {
						className: "footer-content-right flexrow",
						children: /* @__PURE__ */ d("button", {
							type: "button",
							className: "button button-primary button-small",
							onClick: () => {
								i(!0);
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-feather" }), " Modo Edição"]
						})
					})
				})
			]
		})
	});
}
// src/projeto-rpg/tabs/EffectsTab.tsx
function la({ ctx: e }) {
	let { character: t, view: n, canEdit: r, actions: i, slots: a } = e, o = new Set(t.conditions.active.map((e) => e.condition)), s = $r(n.state);
	return /* @__PURE__ */ u("div", {
		className: "tidy-tab active",
		"data-tab": "effects",
		children: /* @__PURE__ */ u("div", {
			className: "tab-content",
			children: /* @__PURE__ */ d("div", {
				className: "tidy-table-container",
				children: [
					/* @__PURE__ */ d("section", {
						className: "tidy-table",
						"data-tidy-section-key": "conditions",
						children: [/* @__PURE__ */ u("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ u("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ u("h3", { children: "Condições" })
							})
						}), /* @__PURE__ */ d("ul", {
							className: "conditions-list",
							children: [Ir.map((e) => {
								let t = o.has(e);
								return /* @__PURE__ */ u("li", {
									className: `condition${t ? " active" : ""}`,
									"data-condition-id": e,
									children: /* @__PURE__ */ d("button", {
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
										children: [/* @__PURE__ */ u("i", { className: `fas ${t ? "fa-circle-check color-text-gold" : "fa-circle color-text-lightest"}` }), /* @__PURE__ */ u("span", {
											className: "font-label-medium",
											children: Br[e]
										})]
									})
								}, e);
							}), /* @__PURE__ */ u("li", {
								className: `condition exhaustion${e.exhaustion > 0 ? " active" : ""}`,
								children: /* @__PURE__ */ d("div", {
									className: "flexrow",
									style: {
										width: "100%",
										gap: "0.35rem",
										padding: "0.35rem 0.5rem",
										alignItems: "center"
									},
									children: [
										/* @__PURE__ */ u("i", { className: `fas fa-heart-pulse ${e.exhaustion > 0 ? "color-text-gold" : "color-text-lightest"}` }),
										/* @__PURE__ */ d("span", {
											className: "font-label-medium flex1",
											children: [
												Br.exhaustion,
												" (",
												e.exhaustion,
												"/",
												6,
												")"
											]
										}),
										r && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("button", {
											type: "button",
											className: "button button-borderless button-icon-only",
											disabled: e.exhaustion <= 0,
											"aria-label": "Diminuir exaustão",
											onClick: () => {
												i.setExhaustion(e.exhaustion - 1);
											},
											children: /* @__PURE__ */ u("i", { className: "fas fa-minus" })
										}), /* @__PURE__ */ u("button", {
											type: "button",
											className: "button button-borderless button-icon-only",
											disabled: e.exhaustion >= 6,
											"aria-label": "Aumentar exaustão",
											onClick: () => {
												i.setExhaustion(e.exhaustion + 1);
											},
											children: /* @__PURE__ */ u("i", { className: "fas fa-plus" })
										})] })
									]
								})
							})]
						})]
					}),
					r && s.length > 0 && a.conditionsControl && /* @__PURE__ */ d("div", {
						className: "tidy5e-embedded-panel",
						children: [/* @__PURE__ */ u("h4", {
							className: "font-title-small color-text-gold",
							style: { marginBottom: "0.35rem" },
							children: "Condições com duração em combate"
						}), a.conditionsControl({
							ctx: e,
							combatants: s
						})]
					}),
					a.adjustments && /* @__PURE__ */ u("div", {
						className: "tidy5e-embedded-panel",
						children: a.adjustments({ ctx: e })
					})
				]
			})
		})
	});
}
// src/projeto-rpg/tabs/FeaturesTab.tsx
function ua({ ctx: e }) {
	let { sheet: t, canEdit: n, setDetail: r, slots: i } = e, [a, o] = s(""), [c, f] = s(/* @__PURE__ */ new Set()), p = a.trim().toLowerCase(), m = t.pending ?? [], h = t.issues ?? [], g = /* @__PURE__ */ new Map();
	for (let e of t.features) {
		if (p !== "" && !e.feature.name.toLowerCase().includes(p) && !e.source.name.toLowerCase().includes(p)) continue;
		let t = g.get(e.source.name) ?? [];
		t.push(e), g.set(e.source.name, t);
	}
	let _ = (e) => {
		f((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	};
	return /* @__PURE__ */ d("div", {
		className: "tidy-tab active",
		"data-tab": "features",
		children: [/* @__PURE__ */ u("div", {
			className: "action-bar",
			children: /* @__PURE__ */ d("div", {
				className: "search-container flex1",
				children: [/* @__PURE__ */ u("i", { className: "fas fa-search" }), /* @__PURE__ */ u("input", {
					type: "search",
					className: "search uninput",
					placeholder: "Filtrar características e talentos…",
					value: a,
					onChange: (e) => {
						o(e.target.value);
					}
				})]
			})
		}), /* @__PURE__ */ d("div", {
			className: "tab-content",
			children: [
				!n && (m.length > 0 || h.length > 0) && /* @__PURE__ */ d("div", {
					className: "tidy5e-embedded-panel",
					children: [m.length > 0 && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("h4", {
						className: "font-title-small color-text-gold",
						children: "Escolhas pendentes"
					}), /* @__PURE__ */ u("ul", {
						className: "unlist",
						children: m.map((e, t) => /* @__PURE__ */ d("li", {
							className: "font-default-small",
							children: [
								e.source.name,
								": ",
								Z(e.choiceId),
								" (",
								e.count,
								")"
							]
						}, t))
					})] }), h.map((e, t) => /* @__PURE__ */ u("p", {
						className: e.severity === "error" ? "error" : "color-text-lighter font-default-small",
						children: e.message
					}, t))]
				}),
				n && i.buildPanel && /* @__PURE__ */ u("div", {
					className: "tidy5e-embedded-panel",
					children: i.buildPanel({ ctx: e })
				}),
				/* @__PURE__ */ u("div", {
					className: "tidy-table-container",
					children: g.size === 0 ? /* @__PURE__ */ u("div", {
						className: "empty-state-container",
						style: { padding: "1rem" },
						children: /* @__PURE__ */ u("span", {
							className: "color-text-lighter font-default-medium",
							children: "Nenhuma característica encontrada."
						})
					}) : [...g.entries()].map(([t, n]) => /* @__PURE__ */ d("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ u("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ d("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: [/* @__PURE__ */ u("h3", { children: t }), /* @__PURE__ */ u("span", {
									className: "table-header-count",
									children: n.length
								})]
							})
						}), /* @__PURE__ */ u("div", {
							className: "item-table-body",
							children: n.map((t, n) => {
								let i = `${t.source.id}:${t.feature.id}:${n}`, a = `feature:${t.source.id}:${t.feature.id}`, o = e.favorites.has(a), s = c.has(i);
								return /* @__PURE__ */ d("div", {
									className: "tidy-table-row flexcol",
									style: {
										padding: "0.35rem 0.6rem",
										gap: "0.35rem"
									},
									children: [/* @__PURE__ */ d("div", {
										className: "flexrow",
										style: {
											gap: "0.4rem",
											width: "100%"
										},
										children: [
											/* @__PURE__ */ u("button", {
												type: "button",
												className: "button button-borderless button-icon-only",
												title: o ? "Remover dos favoritos" : "Fixar nos favoritos",
												onClick: () => {
													e.toggleFavorite(a);
												},
												children: /* @__PURE__ */ u("i", { className: `${o ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
											}),
											/* @__PURE__ */ d("button", {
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
												children: [/* @__PURE__ */ u("i", { className: `fas fa-chevron-${s ? "down" : "right"} font-default-small color-text-lighter` }), /* @__PURE__ */ u("span", {
													className: "font-label-medium color-text-default",
													children: t.feature.name
												})]
											}),
											/* @__PURE__ */ u("button", {
												type: "button",
												className: "button button-borderless button-icon-only",
												title: "Abrir descrição no painel de detalhes",
												onClick: () => {
													r({
														title: t.feature.name,
														text: t.feature.description
													});
												},
												children: /* @__PURE__ */ u("i", { className: "fas fa-circle-info color-text-lighter" })
											})
										]
									}), s && /* @__PURE__ */ u("p", {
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
// src/projeto-rpg/tabs/InventoryTab.tsx
var da = [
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
	}
], fa = [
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
], pa = (e) => e.kind === "weapon" || e.kind === "armor" || e.kind === "magic_item";
function ma({ ctx: e }) {
	let { character: t, sheet: n, canEdit: r, actions: i, slots: a } = e, [o, c] = s(""), [l, f] = s(!1), [p, m] = s(null), [h, g] = s(/* @__PURE__ */ new Set()), _ = t.inventory.currency, [v, y] = s(_), [b, x] = s(_);
	b !== _ && (x(_), y(_));
	let S = o.trim().toLowerCase(), C = n.inventory.filter((e) => S === "" || e.name.toLowerCase().includes(S)), w = n.attunement.used, T = n.attunement.limit, ee = (e) => {
		g((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	};
	return /* @__PURE__ */ d("div", {
		className: "tidy-tab active",
		role: "region",
		"aria-label": "Inventário",
		"data-tab": "inventory",
		children: [
			/* @__PURE__ */ d("div", {
				className: "action-bar flexrow",
				style: { gap: "0.5rem" },
				children: [/* @__PURE__ */ d("div", {
					className: "search-container flex1",
					children: [/* @__PURE__ */ u("i", { className: "fas fa-search" }), /* @__PURE__ */ u("input", {
						type: "search",
						className: "search uninput",
						placeholder: "Filtrar inventário…",
						value: o,
						onChange: (e) => {
							c(e.target.value);
						}
					})]
				}), r && a.inventoryDrawer && /* @__PURE__ */ d("button", {
					type: "button",
					className: `button button-small ${l ? "button-primary" : "button-secondary"}`,
					onClick: () => {
						f((e) => !e);
					},
					children: [
						/* @__PURE__ */ u("i", { className: `fas fa-${l ? "times" : "plus"}` }),
						" ",
						l ? "Fechar compêndio" : "Adicionar item"
					]
				})]
			}),
			/* @__PURE__ */ d("div", {
				className: "tab-content",
				children: [l && r && a.inventoryDrawer && /* @__PURE__ */ u("div", {
					className: "tidy5e-embedded-panel",
					children: a.inventoryDrawer({ ctx: e })
				}), /* @__PURE__ */ u("div", {
					className: "tidy-table-container",
					children: C.length === 0 ? /* @__PURE__ */ u("div", {
						className: "empty-state-container",
						style: { padding: "1rem" },
						children: /* @__PURE__ */ u("span", {
							className: "color-text-lighter font-default-medium",
							children: n.inventory.length === 0 ? "O inventário está vazio. Use \"Adicionar item\" para buscar no compêndio." : "Nenhum item corresponde à busca."
						})
					}) : da.map(({ kind: t, label: n, icon: o }) => {
						let s = C.filter((e) => e.kind === t);
						if (s.length === 0) return null;
						let c = !h.has(t);
						return /* @__PURE__ */ d("section", {
							className: "tidy-table",
							"data-tidy-section-key": t,
							children: [/* @__PURE__ */ d("header", {
								className: "tidy-table-header-row theme-dark",
								children: [
									/* @__PURE__ */ d("button", {
										type: "button",
										className: "tidy-table-header-cell header-label-cell primary unbutton flexrow",
										style: {
											gap: "0.4rem",
											flex: "1 1 0%"
										},
										onClick: () => {
											ee(t);
										},
										children: [
											/* @__PURE__ */ u("i", { className: `fas fa-chevron-${c ? "down" : "right"} font-default-small` }),
											/* @__PURE__ */ u("i", { className: o }),
											/* @__PURE__ */ u("h3", { children: n }),
											/* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: s.length
											})
										]
									}),
									/* @__PURE__ */ u("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "5rem",
											justifyContent: "center"
										},
										children: "Qtd"
									}),
									/* @__PURE__ */ u("div", {
										className: "tidy-table-header-cell",
										style: {
											width: "7rem",
											justifyContent: "flex-end"
										},
										children: "Controles"
									})
								]
							}), c && /* @__PURE__ */ u("div", {
								className: "item-table-body",
								role: "list",
								children: s.map((t) => {
									let n = `item:${t.instanceId}`, o = e.favorites.has(n);
									return /* @__PURE__ */ d("div", {
										role: "listitem",
										className: "tidy-table-row flexcol",
										style: {
											padding: "0.35rem 0.5rem",
											gap: "0.25rem"
										},
										children: [/* @__PURE__ */ d("div", {
											className: "flexrow",
											style: {
												gap: "0.4rem",
												width: "100%"
											},
											children: [
												/* @__PURE__ */ d("div", {
													className: "tidy-table-cell primary flex1 flexrow",
													style: {
														gap: "0.4rem",
														minWidth: 0
													},
													children: [
														/* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: o ? "Remover dos favoritos" : "Fixar nos favoritos",
															onClick: () => {
																e.toggleFavorite(n);
															},
															children: /* @__PURE__ */ u("i", { className: `${o ? "fas color-text-gold" : "far color-text-lightest"} fa-star` })
														}),
														/* @__PURE__ */ d("span", {
															className: "font-label-medium color-text-default",
															style: {
																overflow: "hidden",
																textOverflow: "ellipsis",
																whiteSpace: "nowrap"
															},
															children: [t.name, t.scroll?.spell != null && `: ${t.scroll.spell}`]
														}),
														t.scroll?.problem !== void 0 && /* @__PURE__ */ u("span", {
															className: "pill pill-small",
															children: t.scroll.problem
														}),
														t.scroll?.checkDc !== void 0 && /* @__PURE__ */ d("span", {
															className: "font-default-small color-text-lighter",
															children: ["teste CD ", t.scroll.checkDc]
														}),
														t.equipped && /* @__PURE__ */ u("span", {
															className: "pill pill-small color-text-gold",
															children: "Equipado"
														}),
														t.attuned && /* @__PURE__ */ u("span", {
															className: "pill pill-small color-text-gold",
															children: "Sintonizado"
														})
													]
												}),
												/* @__PURE__ */ d("div", {
													className: "tidy-table-cell flexrow",
													style: {
														width: "5rem",
														justifyContent: "center",
														gap: "0.25rem"
													},
													children: [
														r && /* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															"aria-label": "Diminuir quantidade",
															disabled: t.quantity <= 1,
															onClick: () => {
																i.setQuantity(t.instanceId, t.quantity - 1);
															},
															children: /* @__PURE__ */ u("i", { className: "fas fa-minus" })
														}),
														/* @__PURE__ */ d("span", {
															className: "font-data-medium",
															children: ["× ", t.quantity]
														}),
														r && /* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															"aria-label": "Aumentar quantidade",
															onClick: () => {
																i.setQuantity(t.instanceId, t.quantity + 1);
															},
															children: /* @__PURE__ */ u("i", { className: "fas fa-plus" })
														})
													]
												}),
												/* @__PURE__ */ d("div", {
													className: "tidy-table-cell flexrow",
													style: {
														width: "7.5rem",
														justifyContent: "flex-end",
														gap: "0.2rem"
													},
													children: [
														r && t.scroll?.spell != null && /* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: "Ler pergaminho",
															"aria-label": "ler",
															onClick: () => {
																i.readItem(t.instanceId);
															},
															children: /* @__PURE__ */ u("i", { className: "fas fa-scroll color-text-gold" })
														}),
														r && t.use !== void 0 && a.itemUseForm !== void 0 && /* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: "Usar item",
															"aria-label": "usar",
															onClick: () => {
																m(p === t.instanceId ? null : t.instanceId);
															},
															children: /* @__PURE__ */ u("i", { className: `fas fa-bolt ${p === t.instanceId ? "color-text-gold" : "color-text-lightest"}` })
														}),
														r && pa(t) && /* @__PURE__ */ u("button", {
															type: "button",
															role: "checkbox",
															"aria-checked": t.equipped,
															className: "button button-borderless button-icon-only",
															title: t.equipped ? "Desequipar" : "Equipar",
															"aria-label": "equipado",
															onClick: () => {
																i.toggleEquip(t.instanceId, !t.equipped);
															},
															children: /* @__PURE__ */ u("i", { className: `fas fa-shield-alt ${t.equipped ? "color-text-gold" : "color-text-lightest"}` })
														}),
														r && t.requiresAttunement && /* @__PURE__ */ u("button", {
															type: "button",
															role: "checkbox",
															"aria-checked": t.attuned,
															className: "button button-borderless button-icon-only",
															title: t.attuned ? "Encerrar sintonia" : "Sintonizar",
															"aria-label": "sintonizado",
															onClick: () => {
																i.toggleAttune(t.instanceId, !t.attuned);
															},
															children: /* @__PURE__ */ u("i", { className: `fas fa-sun ${t.attuned ? "color-text-gold" : "color-text-lightest"}` })
														}),
														r && /* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															title: "Remover item",
															"aria-label": "Remover item",
															onClick: () => {
																i.removeItem(t.instanceId);
															},
															children: /* @__PURE__ */ u("i", { className: "fas fa-trash color-text-lighter" })
														})
													]
												})
											]
										}), r && ((t.charges !== void 0 || t.spells !== void 0) && a.itemChargesControl !== void 0 || t.use !== void 0 && p === t.instanceId && a.itemUseForm !== void 0) && /* @__PURE__ */ d("div", {
											className: "flexrow",
											style: {
												gap: "0.5rem",
												paddingLeft: "1.75rem",
												flexWrap: "wrap"
											},
											children: [(t.charges !== void 0 || t.spells !== void 0) && a.itemChargesControl?.({
												ctx: e,
												line: t
											}), t.use !== void 0 && p === t.instanceId && a.itemUseForm?.({
												ctx: e,
												line: t,
												onDone: () => {
													m(null);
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
			/* @__PURE__ */ d("div", {
				className: "sheet-footer flexrow inventory-footer footer-pinned",
				children: [
					/* @__PURE__ */ u("div", {
						className: "footer-content-left flexrow flexshrink",
						children: /* @__PURE__ */ d("div", {
							className: `attunement-tracker flexshrink pill pill-medium${w > 0 ? " attuned" : ""}${w > T ? " overattuned" : ""}`,
							title: "Itens sintonizados",
							children: [
								/* @__PURE__ */ u("i", { className: `fa-sun ${w > 0 ? "fas highlighted color-icon-theme-highlight" : "far color-text-lighter"}` }),
								/* @__PURE__ */ u("span", {
									className: "value font-data-medium",
									children: w
								}),
								/* @__PURE__ */ u("span", {
									className: "separator",
									children: "/"
								}),
								/* @__PURE__ */ u("span", {
									className: "max font-label-medium",
									children: T
								}),
								/* @__PURE__ */ u("span", {
									className: "font-label-medium color-text-lighter",
									children: "Sinton."
								})
							]
						})
					}),
					/* @__PURE__ */ u("div", {
						className: "currency-container flexrow flex1",
						children: fa.map(({ key: e, abbr: t, label: n }) => /* @__PURE__ */ d("label", {
							className: "input-group",
							title: n,
							children: [
								/* @__PURE__ */ u("i", {
									className: `currency ${e}`,
									"aria-label": n
								}),
								/* @__PURE__ */ u("input", {
									type: "text",
									inputMode: "numeric",
									className: `currency-item uninput currency-${e}`,
									value: v[e],
									disabled: !r,
									onChange: (t) => {
										let n = Math.max(0, Math.floor(Number(t.target.value) || 0));
										y((t) => ({
											...t,
											[e]: n
										}));
									},
									onBlur: () => {
										v[e] !== _[e] && i.updateCurrency(v);
									},
									onKeyDown: (e) => {
										e.key === "Enter" && e.currentTarget.blur();
									}
								}),
								/* @__PURE__ */ u("span", {
									className: `denomination ${e}`,
									"data-denom": e,
									children: t
								})
							]
						}, e))
					}),
					r && a.inventoryDrawer && /* @__PURE__ */ u("div", {
						className: "footer-content-right flexrow flexshrink",
						children: /* @__PURE__ */ u("button", {
							type: "button",
							"aria-label": "Adicionar item",
							title: "Adicionar item do compêndio",
							className: "button button-icon-only button-primary item-create flexshrink",
							onClick: () => {
								f((e) => !e);
							},
							children: /* @__PURE__ */ u("i", { className: "fas fa-plus" })
						})
					})
				]
			})
		]
	});
}
// src/projeto-rpg/tabs/JournalTab.tsx
function ha(e) {
	try {
		let t = globalThis.localStorage?.getItem(e);
		if (!t) return [];
		let n = JSON.parse(t);
		return Array.isArray(n) ? n : [];
	} catch {
		return [];
	}
}
function ga({ ctx: e }) {
	let { character: n, canEdit: r, theme: i } = e, a = `vtt:tidy5e:journal:${n.id}`, [o, c] = s(() => ha(a)), [f, p] = s(() => o[0]?.id ?? null), [m, h] = s(""), { openMenu: g } = $(), _ = t((e) => {
		c((t) => {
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
		_((t) => [e, ...t]), p(e.id);
	}, y = (e) => {
		_((t) => t.filter((t) => t.id !== e)), p((t) => t === e ? null : t);
	}, b = m.trim().toLowerCase(), x = o.filter((e) => b === "" || e.title.toLowerCase().includes(b) || e.content.toLowerCase().includes(b)), S = o.find((e) => e.id === f) ?? x[0] ?? null;
	return /* @__PURE__ */ d("div", {
		className: "tidy-tab active",
		"data-tab": "journal",
		children: [/* @__PURE__ */ u(Ui, {
			value: m,
			placeholder: "Buscar no diário…",
			onChange: h,
			trailing: r ? /* @__PURE__ */ d("button", {
				type: "button",
				className: "button button-primary button-small",
				onClick: v,
				children: [/* @__PURE__ */ u("i", { className: "fas fa-plus" }), " Nova Anotação"]
			}) : null
		}), /* @__PURE__ */ d("div", {
			className: "tab-content",
			style: {
				display: "flex",
				gap: "0.75rem",
				minHeight: 0
			},
			children: [/* @__PURE__ */ u("div", {
				style: {
					width: "14rem",
					flexShrink: 0,
					overflowY: "auto"
				},
				children: /* @__PURE__ */ d("section", {
					className: "tidy-table",
					children: [/* @__PURE__ */ u("header", {
						className: "tidy-table-header-row theme-dark",
						children: /* @__PURE__ */ d("div", {
							className: "tidy-table-header-cell header-label-cell primary",
							children: [/* @__PURE__ */ u("h3", { children: "Entradas" }), /* @__PURE__ */ u("span", {
								className: "table-header-count",
								children: x.length
							})]
						})
					}), /* @__PURE__ */ u("div", {
						className: "item-table-body",
						children: x.length === 0 ? /* @__PURE__ */ u("div", {
							className: "empty-state-container",
							style: { padding: "0.75rem" },
							children: /* @__PURE__ */ u("span", {
								className: "color-text-lighter font-default-small",
								children: "Nenhuma anotação ainda."
							})
						}) : x.map((e) => {
							let t = S?.id === e.id;
							return /* @__PURE__ */ u("div", {
								className: `tidy-table-row flexrow${t ? " active" : ""}`,
								style: {
									padding: "0.4rem 0.55rem",
									background: t ? "rgba(159, 146, 117, 0.2)" : void 0
								},
								onContextMenu: (t) => {
									g(t, di({
										canEdit: r,
										onOpen: () => {
											p(e.id);
										},
										onDelete: () => {
											y(e.id);
										}
									}), i);
								},
								children: /* @__PURE__ */ d("button", {
									type: "button",
									className: "unbutton flex1 truncate font-label-medium",
									style: { textAlign: "left" },
									onClick: () => {
										p(e.id);
									},
									children: [/* @__PURE__ */ u("i", {
										className: "fas fa-book-open color-text-gold",
										style: { marginRight: "0.35rem" }
									}), e.title]
								})
							}, e.id);
						})
					})]
				})
			}), /* @__PURE__ */ u("div", {
				className: "flexcol flex1",
				style: {
					gap: "0.5rem",
					minWidth: 0
				},
				children: S ? /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ d("div", {
					className: "flexrow",
					style: { gap: "0.5rem" },
					children: [/* @__PURE__ */ u("input", {
						type: "text",
						className: "flex1 font-title-small",
						disabled: !r,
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
					}), r && /* @__PURE__ */ u("button", {
						type: "button",
						className: "button button-secondary button-small",
						title: "Excluir anotação",
						onClick: () => {
							y(S.id);
						},
						children: /* @__PURE__ */ u("i", { className: "fas fa-trash" })
					})]
				}), /* @__PURE__ */ u("textarea", {
					rows: 14,
					disabled: !r,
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
				})] }) : /* @__PURE__ */ u("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ u("span", {
						className: "color-text-lighter font-default-medium",
						children: "Selecione ou crie uma anotação no diário."
					})
				})
			})]
		})]
	});
}
// src/projeto-rpg/tabs/SpellbookTab.tsx
function _a({ ctx: e }) {
	let { sheet: t, sheetView: n, canEdit: r, setDetail: i, slots: a } = e, { names: o } = n, [c, f] = s(""), [p, m] = s(!1), h = c.trim().toLowerCase(), { classes: g, granted: _ } = t.spellcasting, v = g.length > 0 || _.length > 0, y = a.concentrationControl !== void 0 || a.spellSlotsControl !== void 0 || r && a.castSpellForm !== void 0;
	return /* @__PURE__ */ d("div", {
		className: "tidy-tab active",
		"data-tab": "spellbook",
		children: [
			/* @__PURE__ */ d("div", {
				className: "action-bar flexrow",
				style: { gap: "0.5rem" },
				children: [/* @__PURE__ */ d("div", {
					className: "search-container flex1",
					children: [/* @__PURE__ */ u("i", { className: "fas fa-search" }), /* @__PURE__ */ u("input", {
						type: "search",
						className: "search uninput",
						placeholder: "Filtrar magias…",
						value: c,
						onChange: (e) => {
							f(e.target.value);
						}
					})]
				}), y && /* @__PURE__ */ d("button", {
					type: "button",
					className: `button button-small ${p ? "button-primary" : "button-secondary"}`,
					onClick: () => {
						m((e) => !e);
					},
					children: [
						/* @__PURE__ */ u("i", { className: `fas fa-${p ? "times" : "wand-sparkles"}` }),
						" ",
						p ? "Fechar espaços" : "Espaços & Conjurar"
					]
				})]
			}),
			/* @__PURE__ */ u("div", {
				className: "tab-content",
				children: v ? /* @__PURE__ */ d("div", {
					className: "tidy-table-container",
					children: [
						p && y && /* @__PURE__ */ d(l, { children: [(a.concentrationControl || a.spellSlotsControl) && /* @__PURE__ */ d("div", {
							className: "tidy5e-embedded-panel",
							children: [a.concentrationControl?.({ ctx: e }), a.spellSlotsControl?.({ ctx: e })]
						}), r && a.castSpellForm && /* @__PURE__ */ u("div", {
							className: "tidy5e-embedded-panel",
							children: a.castSpellForm({ ctx: e })
						})] }),
						g.map((e) => {
							let n = e.cantrips.map((e) => ({
								id: e,
								name: Q(e, o)
							})).filter((e) => h === "" || e.name.toLowerCase().includes(h)), r = e.spells.map((e) => ({
								id: e,
								name: Q(e, o)
							})).filter((e) => h === "" || e.name.toLowerCase().includes(h));
							return /* @__PURE__ */ d("div", {
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "0.5rem"
								},
								children: [n.length > 0 && /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ d("h3", { children: ["Truques — ", Q(e.classId, o)] }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: n.length
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: n.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.35rem 0.65rem" },
											children: [/* @__PURE__ */ d("span", {
												className: "font-label-medium color-text-default flex1",
												children: [/* @__PURE__ */ u("i", {
													className: "fas fa-sparkles color-text-gold",
													style: { marginRight: "0.4rem" }
												}), e.name]
											}), /* @__PURE__ */ u("span", {
												className: "font-default-small color-text-lighter",
												children: "Truque"
											})]
										}, e.id))
									})]
								}), r.length > 0 && /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ d("h3", { children: ["Magias — ", Q(e.classId, o)] }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: r.length
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: r.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.35rem 0.65rem" },
											children: [/* @__PURE__ */ d("span", {
												className: "font-label-medium color-text-default flex1",
												children: [/* @__PURE__ */ u("i", {
													className: "fas fa-hat-wizard color-text-gold",
													style: { marginRight: "0.4rem" }
												}), e.name]
											}), t.spellcasting.concentration.includes(e.id) && /* @__PURE__ */ u("span", {
												className: "pill pill-small color-text-gold",
												children: "Concentração"
											})]
										}, e.id))
									})]
								})]
							}, e.classId);
						}),
						_.length > 0 && /* @__PURE__ */ d("section", {
							className: "tidy-table",
							children: [/* @__PURE__ */ u("header", {
								className: "tidy-table-header-row theme-dark",
								children: /* @__PURE__ */ d("div", {
									className: "tidy-table-header-cell header-label-cell primary",
									children: [/* @__PURE__ */ u("h3", { children: "Magias Concedidas" }), /* @__PURE__ */ u("span", {
										className: "table-header-count",
										children: _.length
									})]
								})
							}), /* @__PURE__ */ u("div", {
								className: "item-table-body",
								children: _.filter((e) => h === "" || Q(e.spellId, o).toLowerCase().includes(h)).map((e, t) => /* @__PURE__ */ d("div", {
									className: "tidy-table-row flexrow",
									style: { padding: "0.35rem 0.65rem" },
									children: [/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-default flex1",
										children: Q(e.spellId, o)
									}), /* @__PURE__ */ u("span", {
										className: "font-default-small color-text-lighter",
										children: e.source.name
									})]
								}, `${e.spellId}-${t}`))
							})]
						})
					]
				}) : /* @__PURE__ */ u("div", {
					className: "empty-state-container",
					style: { padding: "1.5rem" },
					children: /* @__PURE__ */ u("span", {
						className: "color-text-lighter font-default-medium",
						children: "Este personagem ainda não possui conjuração ou magias concedidas."
					})
				})
			}),
			g.length > 0 && /* @__PURE__ */ u("div", {
				className: `sheet-footer spellbook-footer flexrow${g.length > 1 ? " multiclass" : ""}`,
				children: /* @__PURE__ */ u("div", {
					className: "sheet-footer-left spellcasting-cards flexrow",
					style: {
						gap: "0.5rem",
						flexWrap: "wrap"
					},
					children: g.map((e) => /* @__PURE__ */ d("div", {
						className: "spellcasting-class-card flexrow",
						style: {
							gap: "0.75rem",
							padding: "0.35rem 0.65rem"
						},
						children: [
							/* @__PURE__ */ u("span", {
								className: "font-title-small color-text-gold",
								children: Q(e.classId, o)
							}),
							/* @__PURE__ */ u("span", {
								className: "font-label-medium color-text-lighter",
								children: X[e.ability].short.toUpperCase()
							}),
							/* @__PURE__ */ d("button", {
								type: "button",
								className: "unbutton font-data-medium color-text-default",
								title: "Ver conta do ataque mágico",
								onClick: () => {
									i({
										title: `Ataque mágico (${Q(e.classId, o)})`,
										stat: e.attack,
										signedTotal: !0
									});
								},
								children: ["Atq ", Gr(e.attack.total)]
							}),
							/* @__PURE__ */ d("button", {
								type: "button",
								className: "unbutton font-data-medium color-text-default",
								title: "Ver conta da CD de magia",
								onClick: () => {
									i({
										title: `CD de magia (${Q(e.classId, o)})`,
										stat: e.saveDc,
										signedTotal: !1
									});
								},
								children: ["CD ", e.saveDc.total]
							}),
							/* @__PURE__ */ d("span", {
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
var va = {};
function ya(e, t, n) {
	let [i, a] = s({ status: "loading" });
	return r(() => {
		let n = !0;
		return e.loadCharacterSheet(t).then((e) => {
			n && a(e.ok ? {
				status: "ready",
				view: e.value
			} : {
				status: "error",
				message: e.error.message
			});
		}), () => {
			n = !1;
		};
	}, [
		e,
		t,
		n
	]), i;
}
function ba(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return /* @__PURE__ */ new Set();
		let n = JSON.parse(t);
		return Array.isArray(n) ? new Set(n.filter((e) => typeof e == "string")) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}
function xa(e) {
	try {
		let t = window.localStorage.getItem(e);
		if (!t) return xi;
		let n = JSON.parse(t);
		return typeof n != "object" || !n ? xi : {
			...xi,
			...n
		};
	} catch {
		return xi;
	}
}
function Sa({ view: e, characterId: n, onClose: i, floating: o = !1, api: c = Nr, slots: f = va, rollState: p }) {
	let m = e.state.characters[n], h = e.info.role === "gm", g = m !== void 0 && (h || m.ownerId === e.info.playerId), _ = ya(c, n, JSON.stringify(m ?? null)), [v, y] = s("actions"), [b, x] = s(!0), [S, C] = s(!1), [w, T] = s(c.config.defaultTheme), ee = jr({
		id: n,
		documentName: "Actor",
		type: "character"
	}), [E, te] = s(ee.portraitShape ?? c.config.defaultPortraitShape), [D, O] = s(!1), [k, A] = s(!1), [j, M] = s(null), [N, P] = s(null), ne = `vtt:tidy5e:favorites:${n}`, F = `vtt:tidy5e:bio:${n}`, [re, I] = s(() => ba(ne)), [ie, L] = s(() => xa(F));
	r(() => {
		c.adapter.setUserIsGm(h);
	}, [c, h]);
	let ae = a(() => ({
		roller: ji(n, c.adapter, P),
		error: N
	}), [
		n,
		c.adapter,
		N
	]), R = p ?? ae, z = g ? R.roller : void 0;
	r(() => {
		m || i();
	}, [m, i]), r(() => {
		let e = (e) => {
			e.key === "Escape" && (j === null ? i() : M(null));
		};
		return window.addEventListener("keydown", e), () => {
			window.removeEventListener("keydown", e);
		};
	}, [i, j]);
	let B = t((e) => {
		I((t) => {
			let n = new Set(t);
			n.has(e) ? n.delete(e) : n.add(e);
			try {
				window.localStorage.setItem(ne, JSON.stringify([...n]));
			} catch {}
			return n;
		});
	}, [ne]), oe = t((e, t) => {
		L((n) => {
			let r = {
				...n,
				[e]: t
			};
			try {
				window.localStorage.setItem(F, JSON.stringify(r));
			} catch {}
			return r;
		});
	}, [F]), V = _.status === "ready" ? _.view : null, H = V?.sheet ?? null, U = a(() => {
		if (!m || !V || !H) return null;
		let t = ki(H, m), r = Oi(H, m), i = Ai(V, H), a = Ni({
			character: m,
			sheet: H,
			adapter: c.adapter,
			roller: z,
			onError: P
		});
		return {
			api: c,
			adapter: c.adapter,
			slots: f,
			view: e,
			character: m,
			sheetView: V,
			sheet: H,
			ownerName: e.state.players[m.ownerId]?.displayName ?? "Desconhecido",
			isGm: h,
			canEdit: g,
			unlocked: S,
			setUnlocked: C,
			theme: w,
			setTheme: T,
			portraitSrc: Si(e, n),
			portraitShape: E,
			setPortraitShape: te,
			showDeathSaves: D || t.value === 0 && t.max > 0,
			setShowDeathSaves: O,
			hp: t,
			hd: r,
			exhaustion: m.conditions.exhaustion,
			isConcentrating: m.concentration !== null,
			concentrationSave: bi(H.saves.con.total),
			initiative: bi(H.initiative.total),
			proficiencyBonus: bi(H.proficiencyBonus),
			abilities: Ci(H),
			skills: wi(H),
			speeds: Ti(H),
			senses: Ei(H),
			classes: Di(H, V.names),
			speciesName: i.speciesName,
			backgroundName: i.backgroundName,
			sizeLabel: i.sizeLabel,
			rolls: R,
			roller: z,
			actions: a,
			detail: j,
			setDetail: M,
			errorBanner: N,
			setErrorBanner: P,
			favorites: re,
			toggleFavorite: B,
			bioStub: ie,
			setBioStubField: oe
		};
	}, [
		c,
		f,
		m,
		V,
		H,
		e,
		n,
		h,
		g,
		S,
		w,
		E,
		D,
		R,
		z,
		j,
		N,
		re,
		B,
		ie,
		oe
	]);
	if (!m) return null;
	let se = e.state.players[m.ownerId]?.displayName ?? "Desconhecido", ce = g && f.abilityScoresEditor !== void 0 && (m.baseScores === null || k), le = U ? c.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(U)) : [], ue = U ? c.getRegisteredCharacterTabs().filter((e) => !e.enabled || e.enabled(U)) : [], de = U ? c.getRegisteredCharacterContent().filter((e) => !e.enabled || e.enabled(U)) : [], fe = ue.find((e) => e.id === v), pe = /* @__PURE__ */ d("div", {
		className: `tidy5e-sheet application quadrone actor character themed ${w}${o ? " floating" : ""}`,
		"data-tidy-sheet-id": n,
		role: "dialog",
		"aria-modal": !o,
		"aria-labelledby": "tidy-sheet-title",
		children: [
			/* @__PURE__ */ d("div", {
				className: "window-header",
				children: [/* @__PURE__ */ d("div", {
					className: "window-header-left",
					children: [
						/* @__PURE__ */ u("i", { className: "fas fa-scroll color-text-gold" }),
						/* @__PURE__ */ u("h2", {
							id: "tidy-sheet-title",
							className: "window-title",
							children: m.name
						}),
						/* @__PURE__ */ d("span", {
							className: "font-default-small color-text-lighter",
							children: [
								"(",
								se,
								")"
							]
						})
					]
				}), /* @__PURE__ */ d("div", {
					className: "window-controls",
					children: [
						le.map((e) => /* @__PURE__ */ d("button", {
							type: "button",
							className: "header-control",
							title: e.label,
							"aria-label": e.label,
							onClick: () => {
								e.onClick(U);
							},
							children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", { children: e.label })]
						}, e.id)),
						g && /* @__PURE__ */ d("button", {
							type: "button",
							className: `header-control${S ? " active" : ""}`,
							title: S ? "Alternar para Modo Jogo (bloquear edição)" : "Alternar para Modo Edição",
							onClick: () => {
								C((e) => !e);
							},
							children: [/* @__PURE__ */ u("i", { className: `fas fa-${S ? "lock-open" : "lock"}` }), /* @__PURE__ */ u("span", { children: S ? "Edição" : "Jogo" })]
						}),
						/* @__PURE__ */ u("button", {
							type: "button",
							className: "header-control",
							title: w === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
							onClick: () => {
								T((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
							},
							children: /* @__PURE__ */ u("i", { className: `fas fa-${w === "theme-dark" ? "sun" : "moon"}` })
						}),
						g && /* @__PURE__ */ u("button", {
							type: "button",
							className: "header-control danger",
							title: "Excluir personagem",
							"aria-label": "Excluir personagem",
							onClick: () => {
								window.confirm(`Excluir ${m.name}? Isso não pode ser desfeito.`) && U && U.actions.remove();
							},
							children: /* @__PURE__ */ u("i", { className: "fas fa-trash" })
						}),
						/* @__PURE__ */ u("button", {
							type: "button",
							className: "header-control",
							"aria-label": "Fechar ficha",
							title: "Fechar ficha (Esc)",
							onClick: i,
							children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
						})
					]
				})]
			}),
			/* @__PURE__ */ d("div", {
				className: "window-content",
				children: [
					N && /* @__PURE__ */ d("div", {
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
							/* @__PURE__ */ u("i", { className: "fas fa-triangle-exclamation" }),
							/* @__PURE__ */ u("span", {
								className: "flex1 font-default-small",
								children: N
							}),
							/* @__PURE__ */ u("button", {
								type: "button",
								className: "unbutton",
								"aria-label": "Dispensar aviso",
								onClick: () => {
									P(null);
								},
								children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
							})
						]
					}),
					ce && f.abilityScoresEditor && /* @__PURE__ */ u("div", {
						style: {
							padding: "0.75rem 1rem",
							overflowY: "auto"
						},
						children: /* @__PURE__ */ u("div", {
							className: "tidy5e-embedded-panel",
							children: f.abilityScoresEditor({
								character: m,
								isGm: h,
								onDone: () => {
									A(!1);
								}
							})
						})
					}),
					_.status === "loading" && /* @__PURE__ */ u("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ u("p", {
							className: "color-text-lighter",
							children: "Calculando a ficha…"
						})
					}),
					_.status === "error" && /* @__PURE__ */ u("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ u("p", {
							className: "error",
							children: _.message
						})
					}),
					_.status === "ready" && _.view.sheet === null && !g && /* @__PURE__ */ u("div", {
						style: { padding: "1.5rem" },
						children: /* @__PURE__ */ u("p", {
							className: "color-text-lighter",
							children: "Os atributos ainda não foram definidos."
						})
					}),
					U && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u(ni, {
						ctx: U,
						activeTab: v,
						onSelectTab: y,
						customTabs: ue,
						sidebarExpanded: b,
						onToggleSidebar: () => {
							x((e) => !e);
						},
						onOpenScoreEditor: () => {
							A(!0);
						}
					}), /* @__PURE__ */ u("div", {
						className: "sheet-body",
						children: /* @__PURE__ */ d("div", {
							className: "main-content",
							children: [/* @__PURE__ */ u(yi, {
								ctx: U,
								expanded: b
							}), /* @__PURE__ */ d("div", {
								className: "tidy-tab-contents",
								children: [
									v === "actions" && /* @__PURE__ */ u(Pi, { ctx: U }),
									v === "attributes" && /* @__PURE__ */ u(ea, { ctx: U }),
									v === "inventory" && /* @__PURE__ */ u(ma, { ctx: U }),
									v === "spellbook" && /* @__PURE__ */ u(_a, { ctx: U }),
									v === "features" && /* @__PURE__ */ u(ua, { ctx: U }),
									v === "effects" && /* @__PURE__ */ u(la, { ctx: U }),
									v === "biography" && /* @__PURE__ */ u(ca, { ctx: U }),
									v === "journal" && /* @__PURE__ */ u(ga, { ctx: U }),
									v === "bastion" && /* @__PURE__ */ u(ia, { ctx: U }),
									fe && /* @__PURE__ */ u("div", {
										className: "tidy-tab active",
										"data-tab": fe.id,
										children: /* @__PURE__ */ u("div", {
											className: "tab-content",
											children: fe.render?.(U) ?? null
										})
									}),
									de.length > 0 && /* @__PURE__ */ u("div", {
										className: "tidy5e-custom-content",
										children: de.map((e) => /* @__PURE__ */ u("div", {
											"data-tidy-custom-content": e.id,
											children: e.render?.(U) ?? null
										}, e.id))
									})
								]
							})]
						})
					})] })
				]
			}),
			j && /* @__PURE__ */ d("aside", {
				className: "tidy5e-detail-drawer",
				"aria-label": "Detalhes",
				children: [/* @__PURE__ */ d("div", {
					className: "tidy5e-detail-drawer-header",
					children: [/* @__PURE__ */ u("h4", { children: j.title }), /* @__PURE__ */ u("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Fechar detalhes",
						onClick: () => {
							M(null);
						},
						children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
					})]
				}), "text" in j ? /* @__PURE__ */ u("p", {
					className: "font-default-longform",
					style: {
						margin: 0,
						whiteSpace: "pre-wrap"
					},
					children: j.text
				}) : /* @__PURE__ */ d("table", {
					className: "breakdown",
					children: [/* @__PURE__ */ u("tbody", { children: j.stat.parts.map((e, t) => /* @__PURE__ */ d("tr", { children: [/* @__PURE__ */ u("td", { children: e.label }), /* @__PURE__ */ u("td", { children: Gr(e.value) })] }, t)) }), /* @__PURE__ */ u("tfoot", { children: /* @__PURE__ */ d("tr", { children: [/* @__PURE__ */ u("td", { children: "Total" }), /* @__PURE__ */ u("td", { children: j.signedTotal ? Gr(j.stat.total) : j.stat.total })] }) })]
				})]
			})
		]
	});
	return /* @__PURE__ */ u(ii, { children: o ? pe : /* @__PURE__ */ u("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && i();
		},
		children: pe
	}) });
}
// src/projeto-rpg/sheets/SheetWindow.tsx
function Ca({ sheetClass: e, sheetId: t, floating: n = !1, title: i, subtitle: a, iconClass: o = "fas fa-scroll", theme: s, onToggleTheme: c, canEdit: l = !1, unlocked: f = !1, onToggleUnlocked: p, headerControls: m = [], controlContext: h, extraHeaderActions: g, errorBanner: _, onDismissError: v, onClose: y, children: b }) {
	r(() => {
		let e = (e) => {
			e.key === "Escape" && y();
		};
		return window.addEventListener("keydown", e), () => {
			window.removeEventListener("keydown", e);
		};
	}, [y]);
	let x = /* @__PURE__ */ d("div", {
		className: `tidy5e-sheet application quadrone ${e} themed ${s}${n ? " floating" : ""}`,
		...t ? { "data-tidy-sheet-id": t } : {},
		role: "dialog",
		"aria-modal": !n,
		"aria-label": i,
		children: [/* @__PURE__ */ d("div", {
			className: "window-header",
			children: [/* @__PURE__ */ d("div", {
				className: "window-header-left",
				children: [
					/* @__PURE__ */ u("i", { className: `${o} color-text-gold` }),
					/* @__PURE__ */ u("h2", {
						className: "window-title",
						children: i
					}),
					a && /* @__PURE__ */ d("span", {
						className: "font-default-small color-text-lighter",
						children: [
							"(",
							a,
							")"
						]
					})
				]
			}), /* @__PURE__ */ d("div", {
				className: "window-controls",
				children: [
					m.map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						className: "header-control",
						title: e.label,
						"aria-label": e.label,
						onClick: () => {
							e.onClick(h);
						},
						children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", { children: e.label })]
					}, e.id)),
					g,
					l && p && /* @__PURE__ */ d("button", {
						type: "button",
						className: `header-control${f ? " active" : ""}`,
						title: f ? "Alternar para Modo Jogo" : "Alternar para Modo Edição",
						onClick: p,
						children: [/* @__PURE__ */ u("i", { className: `fas fa-${f ? "lock-open" : "lock"}` }), /* @__PURE__ */ u("span", { children: f ? "Edição" : "Jogo" })]
					}),
					/* @__PURE__ */ u("button", {
						type: "button",
						className: "header-control",
						title: s === "theme-dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
						onClick: c,
						children: /* @__PURE__ */ u("i", { className: `fas fa-${s === "theme-dark" ? "sun" : "moon"}` })
					}),
					/* @__PURE__ */ u("button", {
						type: "button",
						className: "header-control",
						"aria-label": "Fechar ficha",
						title: "Fechar ficha (Esc)",
						onClick: y,
						children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
					})
				]
			})]
		}), /* @__PURE__ */ d("div", {
			className: "window-content",
			children: [_ && /* @__PURE__ */ d("div", {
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
					/* @__PURE__ */ u("i", { className: "fas fa-triangle-exclamation" }),
					/* @__PURE__ */ u("span", {
						className: "flex1 font-default-small",
						children: _
					}),
					v && /* @__PURE__ */ u("button", {
						type: "button",
						className: "unbutton",
						"aria-label": "Dispensar aviso",
						onClick: v,
						children: /* @__PURE__ */ u("i", { className: "fas fa-times" })
					})
				]
			}), b]
		})]
	});
	return /* @__PURE__ */ u(ii, { children: n ? x : /* @__PURE__ */ u("div", {
		className: "tidy5e-modal-backdrop",
		role: "presentation",
		onClick: (e) => {
			e.target === e.currentTarget && y();
		},
		children: x
	}) });
}
// src/projeto-rpg/sheets/TidyNpcSheet.tsx
var wa = [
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
], Ta = {
	day: "por dia",
	short_rest: "por descanso curto/longo",
	long_rest: "por descanso longo",
	turn: "por turno",
	round: "por rodada"
};
function Ea(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function Da(e) {
	return Math.floor((e - 10) / 2);
}
function Oa(e, t, n) {
	if ("recharge" in e) {
		let n = t > 0 ? 0 : 1;
		return {
			text: `Recarga ${e.recharge === 6 ? "6" : `${e.recharge}–6`}${n === 0 ? " · gasta" : ""}`,
			available: n
		};
	}
	let r = n && e.lairCount !== void 0 ? e.lairCount : e.count, i = Math.max(0, r - t);
	return {
		text: `${i}/${r} ${Ta[e.per] ?? e.per}`,
		available: i
	};
}
function ka({ token: e, block: t, isGm: n = !1, floating: i = !1, onClose: a, api: o = Nr }) {
	let [c, f] = s(t ?? null), [p, m] = s(t === void 0 && e?.monsterId != null), [h, g] = s(null), [_, v] = s("statblock"), [y, b] = s(o.config.defaultTheme), [x, S] = s(""), [C, w] = s(null), { openMenu: T } = $(), ee = e?.id ?? t?.creature.id ?? "npc";
	jr({
		id: ee,
		documentName: "Actor",
		type: "npc"
	});
	let E = `vtt:tidy5e:npc-journal:${ee}`, [te, D] = s(() => {
		try {
			return globalThis.localStorage?.getItem(E) ?? "";
		} catch {
			return "";
		}
	}), O = e?.monsterId ?? null;
	r(() => {
		if (t !== void 0) {
			f(t), m(!1);
			return;
		}
		if (!O) {
			m(!1);
			return;
		}
		let e = !0;
		return m(!0), o.loadMonsterBlock(O).then((t) => {
			e && (m(!1), t.ok ? t.value === null ? g("Este monstro não está no compêndio.") : f(t.value) : g(t.error.message));
		}), () => {
			e = !1;
		};
	}, [
		o,
		O,
		t
	]);
	let k = c?.creature ?? null, A = c?.spells ?? [], j = c?.defenses, M = e?.id, N = e?.uses ?? {
		spent: {},
		lair: !1
	}, P = e?.conditions ?? {
		active: [],
		exhaustion: 0
	}, ne = new Set(P.active.map((e) => e.condition)), F = e?.hp?.max ?? k?.hp.average ?? 0, re = e?.hp?.current ?? F, I = e?.hp?.temp ?? 0, ie = F > 0 ? Math.max(0, Math.min(100, Math.round(re / F * 100))) : 0, L = n && M !== void 0, ae = e?.image ? `vtt-asset://${e.image}` : null, R = e?.name ?? k?.name ?? "PdM / Monstro", z = {
		sheetKind: "npc",
		token: e,
		block: c,
		isGm: n
	}, B = o.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(z)), oe = o.getRegisteredNpcTabs().filter((e) => !e.enabled || e.enabled(z)), V = oe.find((e) => e.id === _), H = (e) => {
		e.then((e) => {
			g(e);
		});
	}, U = () => {
		let e = C?.trim() ?? "";
		if (w(null), !M || e === "") return;
		let t;
		if (e.startsWith("+") || e.startsWith("-")) t = Number.parseInt(e, 10);
		else {
			let n = Number.parseInt(e, 10);
			t = Number.isFinite(n) ? n - re : NaN;
		}
		Number.isFinite(t) && t !== 0 && H(o.adapter.changeTokenHitPoints(M, t < 0 ? "damage" : "healing", Math.abs(t)));
	}, se = x.trim().toLowerCase(), ce = (e, t) => se === "" || e.toLowerCase().includes(se) || (t?.toLowerCase().includes(se) ?? !1), le = (e) => {
		let t = N.spent[e.id] ?? 0, n = e.limit ? Oa(e.limit, t, N.lair) : null, r = "activation" in e && e.activation === "legendary";
		return /* @__PURE__ */ d("div", {
			className: "tidy-table-row flexcol",
			style: {
				padding: "0.45rem 0.65rem",
				gap: "0.25rem"
			},
			children: [/* @__PURE__ */ d("div", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					width: "100%"
				},
				children: [
					/* @__PURE__ */ u("strong", {
						className: "font-label-medium color-text-default flex1",
						children: e.name
					}),
					n && /* @__PURE__ */ u("span", {
						className: "pill pill-small color-text-gold",
						children: n.text
					}),
					L && (n || r) && /* @__PURE__ */ d("div", {
						className: "flexrow",
						style: { gap: "0.25rem" },
						children: [/* @__PURE__ */ u("button", {
							type: "button",
							className: "button button-secondary button-small",
							disabled: n !== null && n.available === 0,
							onClick: () => {
								H(o.adapter.monsterUse(M, e.id, "spend"));
							},
							children: "Usar"
						}), t > 0 && /* @__PURE__ */ u("button", {
							type: "button",
							className: "button button-borderless button-small",
							onClick: () => {
								H(o.adapter.monsterUse(M, e.id, "restore"));
							},
							children: "Recuperar"
						})]
					})
				]
			}), e.description && /* @__PURE__ */ u("p", {
				className: "font-default-longform color-text-lighter",
				style: {
					margin: 0,
					whiteSpace: "pre-wrap"
				},
				children: e.description
			})]
		}, e.id);
	}, ue = [];
	return k && (ue.push(`${k.speed.walk} ft`), k.speed.fly && ue.push(`Voo ${k.speed.fly} ft${k.speed.hover ? " (pairar)" : ""}`), k.speed.swim && ue.push(`Natação ${k.speed.swim} ft`), k.speed.climb && ue.push(`Escalada ${k.speed.climb} ft`), k.speed.burrow && ue.push(`Escavação ${k.speed.burrow} ft`)), /* @__PURE__ */ d(Ca, {
		sheetClass: "actor npc",
		sheetId: ee,
		floating: i,
		title: R,
		subtitle: k ? `ND ${Ea(k.cr)} · ${k.xp} XP` : void 0,
		iconClass: "fas fa-skull",
		theme: y,
		onToggleTheme: () => {
			b((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: B,
		controlContext: z,
		errorBanner: h,
		onDismissError: () => {
			g(null);
		},
		onClose: a,
		children: [
			p && /* @__PURE__ */ u("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ u("p", {
					className: "color-text-lighter",
					children: "Carregando bloco de criatura…"
				})
			}),
			!p && !k && /* @__PURE__ */ u("div", {
				style: { padding: "1.5rem" },
				children: /* @__PURE__ */ u("p", {
					className: "color-text-lighter",
					children: "Nenhum dado de criatura disponível."
				})
			}),
			k && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ d("header", {
				className: "sheet-header flexcol theme-dark",
				children: [/* @__PURE__ */ d("div", {
					className: "sheet-header-content flexrow",
					children: [/* @__PURE__ */ d("div", {
						className: "actor-details-container flexcol",
						children: [/* @__PURE__ */ d("div", {
							className: "actor-context-row flexrow",
							children: [/* @__PURE__ */ d("div", {
								className: "flexcol flex1",
								children: [/* @__PURE__ */ d("div", {
									className: "actor-details-name-row",
									children: [/* @__PURE__ */ u("h1", {
										className: "actor-name flex1",
										children: /* @__PURE__ */ u("span", { children: R })
									}), L && /* @__PURE__ */ d("div", {
										className: "sheet-header-actions flexrow",
										children: [
											/* @__PURE__ */ d("button", {
												type: "button",
												className: `button button-small ${N.lair ? "button-primary" : "button-secondary"}`,
												title: "Alternar modo no covil (ajusta usos lendários)",
												onClick: () => {
													H(o.adapter.monsterSetLair(M, !N.lair));
												},
												children: [/* @__PURE__ */ u("i", { className: "fas fa-dungeon" }), " Covil"]
											}),
											/* @__PURE__ */ u("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso curto do monstro",
												"aria-label": "Descanso curto",
												onClick: () => {
													H(o.adapter.monsterRest(M, "short"));
												},
												children: /* @__PURE__ */ u("i", { className: "fas fa-utensils" })
											}),
											/* @__PURE__ */ u("button", {
												type: "button",
												className: "button button-icon-only button-gold",
												title: "Descanso longo do monstro",
												"aria-label": "Descanso longo",
												onClick: () => {
													H(o.adapter.monsterRest(M, "long"));
												},
												children: /* @__PURE__ */ u("i", { className: "fas fa-campground" })
											})
										]
									})]
								}), /* @__PURE__ */ u("div", {
									className: "actor-details-subtitle-row",
									children: /* @__PURE__ */ d("div", {
										className: "actor-subtitle flexrow",
										children: [
											/* @__PURE__ */ d("span", {
												className: "font-label-medium color-text-gold",
												children: [
													k.size.map(Yr).join(" / "),
													" · ",
													Z(k.type),
													k.tags && k.tags.length > 0 ? ` (${k.tags.join(", ")})` : ""
												]
											}),
											k.alignment && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", { className: "divider-dot" }), /* @__PURE__ */ u("span", {
												className: "font-label-medium color-text-lighter",
												children: k.alignment
											})] }),
											/* @__PURE__ */ u("div", { className: "divider-dot" }),
											/* @__PURE__ */ u("span", {
												className: "font-default-medium color-text-default",
												children: ue.join(", ")
											}),
											/* @__PURE__ */ u("div", { className: "divider-dot" }),
											/* @__PURE__ */ d("span", {
												className: "font-label-medium color-text-lighter",
												children: ["Perc. Passiva ", k.passivePerception]
											})
										]
									})
								})]
							}), /* @__PURE__ */ u("div", {
								className: "level-container flex0 flexrow",
								children: /* @__PURE__ */ d("div", {
									className: "level-block",
									children: [/* @__PURE__ */ u("span", {
										className: "level bonus font-data-xlarge color-text-default",
										title: "Nível de Desafio",
										children: Ea(k.cr)
									}), /* @__PURE__ */ d("div", {
										className: "proficiency-bonus flexrow",
										title: "Pontos de Experiência",
										children: [/* @__PURE__ */ u("span", {
											className: "label font-label-medium color-text-gold",
											children: "ND"
										}), /* @__PURE__ */ d("span", {
											className: "value font-data-small color-text-lighter",
											children: [k.xp, " XP"]
										})]
									})]
								})
							})]
						}), /* @__PURE__ */ u("div", {
							className: "abilities-container",
							children: /* @__PURE__ */ d("div", {
								className: "abilities-container-inner",
								children: [
									/* @__PURE__ */ d("div", {
										className: "ac-container flexcol",
										children: [/* @__PURE__ */ d("div", {
											className: "shield",
											title: "Classe de Armadura",
											children: [/* @__PURE__ */ u("span", {
												className: "ac-value color-text-default",
												children: k.ac
											}), /* @__PURE__ */ u("span", {
												className: "ac-label font-label-medium color-text-gold",
												children: "CA"
											})]
										}), /* @__PURE__ */ d("div", {
											className: "ability-labels flexcol",
											children: [
												/* @__PURE__ */ u("span", {
													className: "label font-label-medium color-text-gold",
													children: "Valor"
												}),
												/* @__PURE__ */ u("span", { className: "divider" }),
												/* @__PURE__ */ u("span", {
													className: "label font-label-medium color-text-gold",
													children: "Salv."
												})
											]
										})]
									}),
									Pr.map((e) => {
										let t = k.abilities[e], n = Da(t), r = k.saves?.[e] ?? n, i = bi(n), a = bi(r), s = k.saves?.[e] !== void 0;
										return /* @__PURE__ */ d("div", {
											className: `ability ${e}${s ? " has-proficiency" : ""}`,
											children: [
												/* @__PURE__ */ u("div", {
													className: `ability-bonus-container${s ? " proficient" : ""}`,
													children: /* @__PURE__ */ d("button", {
														type: "button",
														className: "button-borderless ability-roll-button",
														title: `Rolar teste de ${X[e].long}`,
														onClick: () => {
															H(o.adapter.rollAbilityCheck(R, X[e].long, n));
														},
														children: [/* @__PURE__ */ u("span", {
															className: "ability-abbr color-text-gold",
															children: X[e].short
														}), /* @__PURE__ */ d("span", {
															className: "ability-label-container",
															children: [/* @__PURE__ */ u("span", {
																className: "modifier font-label-xlarge color-text-lightest",
																children: i.sign
															}), /* @__PURE__ */ u("span", {
																className: "value bonus font-data-xlarge color-text-default",
																children: i.value
															})]
														})]
													})
												}),
												/* @__PURE__ */ u("div", {
													className: "ability-score-container",
													children: /* @__PURE__ */ u("span", {
														className: "ability-score font-title-small color-text-default",
														children: t
													})
												}),
												/* @__PURE__ */ u("div", {
													className: "ability-save-container",
													children: /* @__PURE__ */ d("button", {
														type: "button",
														className: "button-borderless ability-save flexrow saving-throw",
														title: `Rolar salvaguarda de ${X[e].long}`,
														onClick: () => {
															H(o.adapter.rollAbilityCheck(R, `Salvaguarda de ${X[e].long}`, r));
														},
														children: [/* @__PURE__ */ u("span", {
															className: "modifier font-label-medium color-text-lightest",
															children: a.sign
														}), /* @__PURE__ */ u("span", {
															className: "value save font-data-medium color-text-default",
															children: a.value
														})]
													})
												})
											]
										}, e);
									}),
									/* @__PURE__ */ u("div", {
										className: "ability initiative flexcol",
										children: /* @__PURE__ */ u("div", {
											className: "initiative-score-container",
											children: /* @__PURE__ */ d("button", {
												type: "button",
												className: "ability-roll-button button-borderless",
												title: "Rolar Iniciativa",
												onClick: () => {
													H(o.adapter.rollAbilityCheck(R, "Iniciativa", k.initiative));
												},
												children: [/* @__PURE__ */ u("span", {
													className: "ability-abbr color-text-gold",
													children: "INI"
												}), /* @__PURE__ */ d("span", {
													className: "ability-label-container initiative-bonus",
													children: [/* @__PURE__ */ u("span", {
														className: "modifier color-text-lightest",
														children: k.initiative < 0 ? "-" : "+"
													}), /* @__PURE__ */ u("span", {
														className: "bonus color-text-default",
														children: Math.abs(k.initiative)
													})]
												})]
											})
										})
									})
								]
							})
						})]
					}), /* @__PURE__ */ d("div", {
						className: "actor-vitals-container",
						children: [/* @__PURE__ */ u("div", {
							className: "actor-image round",
							style: { position: "relative" },
							children: ae ? /* @__PURE__ */ u("img", {
								src: ae,
								alt: R
							}) : /* @__PURE__ */ u("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ u("i", { className: "fas fa-dragon" })
							})
						}), /* @__PURE__ */ u("div", {
							className: "actor-vitals theme-dark",
							children: /* @__PURE__ */ d("div", {
								className: "hp-row flexrow",
								children: [/* @__PURE__ */ u("div", {
									className: "meter progress hit-points",
									style: { "--bar-percentage": `${ie}%` },
									children: C === null ? /* @__PURE__ */ d("button", {
										type: "button",
										className: "label pointer",
										disabled: !L,
										title: `PV (${k.hp.formula})${L ? " — clique para alterar (-N, +N ou valor)" : ""}`,
										onClick: () => {
											w(String(re));
										},
										children: [
											/* @__PURE__ */ u("div", {
												className: "value",
												children: re
											}),
											/* @__PURE__ */ u("div", {
												className: "separator",
												children: "/"
											}),
											/* @__PURE__ */ u("div", {
												className: "max",
												children: F
											})
										]
									}) : /* @__PURE__ */ u("input", {
										type: "text",
										className: "hp-input uninput",
										autoFocus: !0,
										value: C,
										onChange: (e) => {
											w(e.target.value);
										},
										onBlur: U,
										onKeyDown: (e) => {
											e.key === "Enter" ? U() : e.key === "Escape" && w(null);
										}
									})
								}), I > 0 && /* @__PURE__ */ d("span", {
									className: "temp-hp font-data-medium color-text-gold",
									children: ["+", I]
								})]
							})
						})]
					})]
				}), /* @__PURE__ */ u("div", {
					className: "tabs-row",
					children: /* @__PURE__ */ d("nav", {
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
						].map((e) => /* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": _ === e.id,
							className: `item${_ === e.id ? " active" : ""}`,
							onClick: () => {
								v(e.id);
							},
							children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: e.label
							})]
						}, e.id)), oe.map((e) => /* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": _ === e.id,
							className: `item${_ === e.id ? " active" : ""}`,
							onClick: () => {
								v(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))]
					})
				})]
			}), /* @__PURE__ */ u("div", {
				className: "sheet-body",
				children: /* @__PURE__ */ d("div", {
					className: "main-content",
					children: [/* @__PURE__ */ u("div", {
						className: "sidebar flexcol expanded",
						children: /* @__PURE__ */ d("div", {
							className: "sidebar-tab-contents flexcol",
							style: {
								overflowY: "auto",
								flex: "1 1 0%",
								padding: "0.5rem",
								gap: "0.6rem"
							},
							children: [
								k.skills && Object.keys(k.skills).length > 0 && /* @__PURE__ */ d("div", {
									className: "skills card",
									children: [/* @__PURE__ */ u("div", {
										className: "card-header flexrow",
										children: /* @__PURE__ */ d("h3", { children: [/* @__PURE__ */ u("i", { className: "fas fa-briefcase" }), " Perícias"] })
									}), /* @__PURE__ */ u("ul", {
										className: "skill-list unlist",
										children: Object.entries(k.skills).map(([e, t]) => {
											if (t === void 0) return null;
											let n = Rr[e] ?? Z(e);
											return /* @__PURE__ */ d("li", {
												className: "skill-list-item flexrow",
												style: {
													justifyContent: "space-between",
													padding: "0.2rem 0.4rem"
												},
												children: [/* @__PURE__ */ u("button", {
													type: "button",
													className: "button button-borderless flex1",
													style: { justifyContent: "flex-start" },
													onClick: () => {
														H(o.adapter.rollAbilityCheck(R, n, t));
													},
													onContextMenu: (e) => {
														T(e, ci({
															label: n,
															canRoll: !0,
															onRollNormal: () => {
																H(o.adapter.rollAbilityCheck(R, n, t));
															}
														}), y);
													},
													children: n
												}), /* @__PURE__ */ u("strong", {
													className: "font-data-medium",
													children: Gr(t)
												})]
											}, e);
										})
									})]
								}),
								j?.senses && j.senses.length > 0 && /* @__PURE__ */ d("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ u("h4", {
										className: "font-weight-label color-text-gold",
										children: "Sentidos"
									}), /* @__PURE__ */ u("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: j.senses.join(", ")
									})]
								}),
								j?.resistances && j.resistances.length > 0 && /* @__PURE__ */ d("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ u("h4", {
										className: "font-weight-label color-text-gold",
										children: "Resistências"
									}), /* @__PURE__ */ u("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: j.resistances.join(", ")
									})]
								}),
								j?.immunities && j.immunities.length > 0 && /* @__PURE__ */ d("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ u("h4", {
										className: "font-weight-label color-text-gold",
										children: "Imunidades a Dano"
									}), /* @__PURE__ */ u("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: j.immunities.join(", ")
									})]
								}),
								j?.conditionImmunities && j.conditionImmunities.length > 0 && /* @__PURE__ */ d("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ u("h4", {
										className: "font-weight-label color-text-gold",
										children: "Imunidades a Condições"
									}), /* @__PURE__ */ u("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: j.conditionImmunities.join(", ")
									})]
								}),
								k.languages && /* @__PURE__ */ d("div", {
									className: "list-entry",
									children: [/* @__PURE__ */ u("h4", {
										className: "font-weight-label color-text-gold",
										children: "Idiomas"
									}), /* @__PURE__ */ d("p", {
										className: "font-default-small color-text-lighter",
										style: { margin: "0.2rem 0 0" },
										children: [k.languages, k.telepathy ? ` · Telepatia ${k.telepathy} ft` : ""]
									})]
								})
							]
						})
					}), /* @__PURE__ */ d("div", {
						className: "tidy-tab-contents",
						children: [
							_ === "statblock" && /* @__PURE__ */ d("div", {
								className: "tidy-tab active",
								"data-tab": "statblock",
								children: [/* @__PURE__ */ u("div", {
									className: "action-bar",
									children: /* @__PURE__ */ d("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ u("i", { className: "fas fa-search" }), /* @__PURE__ */ u("input", {
											type: "search",
											className: "search uninput",
											placeholder: "Filtrar traços e ações…",
											value: x,
											onChange: (e) => {
												S(e.target.value);
											}
										})]
									})
								}), /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: /* @__PURE__ */ d("div", {
										className: "tidy-table-container",
										children: [k.traits && k.traits.length > 0 && /* @__PURE__ */ d("section", {
											className: "tidy-table",
											children: [/* @__PURE__ */ u("header", {
												className: "tidy-table-header-row theme-dark",
												children: /* @__PURE__ */ d("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ u("h3", { children: "Traços" }), /* @__PURE__ */ u("span", {
														className: "table-header-count",
														children: k.traits.length
													})]
												})
											}), /* @__PURE__ */ u("div", {
												className: "item-table-body",
												children: k.traits.filter((e) => ce(e.name, e.description)).map(le)
											})]
										}), wa.map(({ activation: e, title: t, icon: n }) => {
											let r = (k.actions ?? []).filter((t) => (t.activation ?? "action") === e && ce(t.name, t.description));
											return r.length === 0 ? null : /* @__PURE__ */ d("section", {
												className: "tidy-table",
												children: [/* @__PURE__ */ u("header", {
													className: "tidy-table-header-row theme-dark",
													children: /* @__PURE__ */ d("div", {
														className: "tidy-table-header-cell header-label-cell primary flexrow",
														style: { gap: "0.4rem" },
														children: [
															/* @__PURE__ */ u("i", { className: n }),
															/* @__PURE__ */ u("h3", { children: t }),
															/* @__PURE__ */ u("span", {
																className: "table-header-count",
																children: r.length
															})
														]
													})
												}), /* @__PURE__ */ u("div", {
													className: "item-table-body",
													children: r.map(le)
												})]
											}, e);
										})]
									})
								})]
							}),
							_ === "inventory" && /* @__PURE__ */ u("div", {
								className: "tidy-tab active",
								"data-tab": "inventory",
								children: /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ d("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ u("h3", { children: "Equipamento" }), /* @__PURE__ */ u("span", {
													className: "table-header-count",
													children: k.gear?.length ?? 0
												})]
											})
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: !k.gear || k.gear.length === 0 ? /* @__PURE__ */ u("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ u("span", {
													className: "color-text-lighter font-default-medium",
													children: "Nenhum equipamento listado no bloco."
												})
											}) : k.gear.map((e, t) => /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												children: [/* @__PURE__ */ u("span", {
													className: "font-label-medium color-text-default flex1",
													children: e.name
												}), /* @__PURE__ */ d("span", {
													className: "font-data-medium color-text-lighter",
													children: ["×", e.quantity ?? 1]
												})]
											}, `${e.name}-${t}`))
										})]
									})
								})
							}),
							_ === "spellbook" && /* @__PURE__ */ u("div", {
								className: "tidy-tab active",
								"data-tab": "spellbook",
								children: /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ d("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ u("h3", { children: "Magias" }), /* @__PURE__ */ u("span", {
													className: "table-header-count",
													children: A.length
												})]
											})
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: A.length === 0 ? /* @__PURE__ */ u("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ u("span", {
													className: "color-text-lighter font-default-medium",
													children: "Esta criatura não possui magias listadas."
												})
											}) : A.map((e) => /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.4rem 0.65rem",
													gap: "0.5rem"
												},
												children: [/* @__PURE__ */ d("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ u("span", {
														className: "font-label-medium color-text-default",
														children: e.name
													}), /* @__PURE__ */ d("span", {
														className: "font-default-small color-text-lighter",
														children: [
															e.level === 0 ? "Truque" : `${e.level}º círculo`,
															e.concentration ? " · Concentração" : "",
															e.note ? ` · ${e.note}` : ""
														]
													})]
												}), L && /* @__PURE__ */ u("button", {
													type: "button",
													className: "button button-primary button-small",
													onClick: () => {
														H(o.adapter.monsterCast(M, e.spellId, e.action?.id));
													},
													children: "Conjurar"
												})]
											}, `${e.action?.id ?? ""}:${e.spellId}`))
										})]
									})
								})
							}),
							_ === "effects" && /* @__PURE__ */ u("div", {
								className: "tidy-tab active",
								"data-tab": "effects",
								children: /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ u("h3", { children: "Condições" })
											})
										}), /* @__PURE__ */ d("ul", {
											className: "conditions-list",
											children: [Ir.map((e) => {
												let t = ne.has(e);
												return /* @__PURE__ */ u("li", {
													className: `condition${t ? " active" : ""}`,
													children: /* @__PURE__ */ d("button", {
														type: "button",
														className: "unbutton flexrow",
														style: {
															width: "100%",
															gap: "0.45rem",
															padding: "0.35rem 0.5rem"
														},
														disabled: !L,
														"aria-pressed": t,
														onClick: () => {
															M && H(o.adapter.toggleTokenCondition(M, e, t));
														},
														children: [/* @__PURE__ */ u("i", { className: `fas ${t ? "fa-circle-check color-text-gold" : "fa-circle color-text-lightest"}` }), /* @__PURE__ */ u("span", {
															className: "font-label-medium",
															children: Br[e]
														})]
													})
												}, e);
											}), /* @__PURE__ */ u("li", {
												className: `condition exhaustion${P.exhaustion > 0 ? " active" : ""}`,
												children: /* @__PURE__ */ d("div", {
													className: "flexrow",
													style: {
														width: "100%",
														gap: "0.35rem",
														padding: "0.35rem 0.5rem"
													},
													children: [
														/* @__PURE__ */ u("i", { className: "fas fa-heart-pulse color-text-gold" }),
														/* @__PURE__ */ d("span", {
															className: "font-label-medium flex1",
															children: [
																"Exaustão (",
																P.exhaustion,
																"/",
																6,
																")"
															]
														}),
														L && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: P.exhaustion <= 0,
															onClick: () => {
																H(o.adapter.setTokenExhaustion(M, P.exhaustion - 1));
															},
															children: /* @__PURE__ */ u("i", { className: "fas fa-minus" })
														}), /* @__PURE__ */ u("button", {
															type: "button",
															className: "button button-borderless button-icon-only",
															disabled: P.exhaustion >= 6,
															onClick: () => {
																H(o.adapter.setTokenExhaustion(M, P.exhaustion + 1));
															},
															children: /* @__PURE__ */ u("i", { className: "fas fa-plus" })
														})] })
													]
												})
											})]
										})]
									})
								})
							}),
							_ === "biography" && /* @__PURE__ */ u("div", {
								className: "tidy-tab active",
								"data-tab": "biography",
								children: /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: k.notes && k.notes.length > 0 ? /* @__PURE__ */ d("div", {
										className: "tidy5e-embedded-panel",
										children: [/* @__PURE__ */ u("h4", {
											className: "font-title-small color-text-gold",
											children: "Notas do Bloco"
										}), /* @__PURE__ */ u("ul", {
											className: "unlist",
											style: {
												display: "flex",
												flexDirection: "column",
												gap: "0.35rem"
											},
											children: k.notes.map((e, t) => /* @__PURE__ */ u("li", {
												className: "font-default-longform color-text-default",
												children: e
											}, t))
										})]
									}) : /* @__PURE__ */ u("p", {
										className: "color-text-lighter font-default-medium",
										children: "Nenhuma nota adicional para esta criatura."
									})
								})
							}),
							_ === "journal" && /* @__PURE__ */ u("div", {
								className: "tidy-tab active",
								"data-tab": "journal",
								children: /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: /* @__PURE__ */ u("textarea", {
										rows: 14,
										disabled: !n,
										placeholder: "Anotações do mestre sobre este PdM / Monstro…",
										value: te,
										onChange: (e) => {
											let t = e.target.value;
											D(t);
											try {
												globalThis.localStorage?.setItem(E, t);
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
							V && /* @__PURE__ */ u("div", {
								className: "tidy-tab active",
								"data-tab": V.id,
								children: /* @__PURE__ */ u("div", {
									className: "tab-content",
									children: V.render?.(z) ?? null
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
var Aa = {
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
function ja({ subtype: e, details: t, editable: n, onChangeDetail: r }) {
	let i = Aa[e], a = new Set(i.map((e) => e.key)), o = Object.entries(t).filter(([e, t]) => !a.has(e) && t !== void 0 && t !== ""), s = {
		background: "rgba(0, 0, 0, 0.22)",
		color: "var(--t5e-color-text-default)",
		border: "1px solid rgba(159, 146, 117, 0.35)",
		borderRadius: "4px",
		padding: "0.2rem 0.45rem",
		minWidth: "10rem"
	};
	return /* @__PURE__ */ d("div", {
		className: "item-table-body",
		children: [i.map((e) => {
			let i = t[e.key];
			return /* @__PURE__ */ d("div", {
				className: "tidy-table-row flexrow",
				style: {
					padding: "0.4rem 0.65rem",
					justifyContent: "space-between",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ u("label", {
					className: "font-label-medium color-text-gold",
					htmlFor: `item-detail-${e.key}`,
					children: e.label
				}), n && r ? e.kind === "boolean" ? /* @__PURE__ */ u("input", {
					id: `item-detail-${e.key}`,
					type: "checkbox",
					checked: !!i,
					onChange: (t) => {
						r(e.key, t.target.checked);
					}
				}) : e.kind === "select" && e.options ? /* @__PURE__ */ d("select", {
					id: `item-detail-${e.key}`,
					style: s,
					value: typeof i == "string" ? i : "",
					onChange: (t) => {
						r(e.key, t.target.value);
					},
					children: [/* @__PURE__ */ u("option", {
						value: "",
						children: "—"
					}), e.options.map((e) => /* @__PURE__ */ u("option", {
						value: e.value,
						children: e.label
					}, e.value))]
				}) : e.kind === "number" ? /* @__PURE__ */ u("input", {
					id: `item-detail-${e.key}`,
					type: "number",
					style: s,
					value: typeof i == "number" || typeof i == "string" ? i : "",
					onChange: (t) => {
						let n = Number(t.target.value);
						r(e.key, Number.isFinite(n) ? n : 0);
					}
				}) : /* @__PURE__ */ u("input", {
					id: `item-detail-${e.key}`,
					type: "text",
					style: s,
					placeholder: e.placeholder,
					value: i === void 0 ? "" : String(i),
					onChange: (t) => {
						r(e.key, t.target.value);
					}
				}) : /* @__PURE__ */ u("span", {
					className: "font-data-medium color-text-default",
					children: e.kind === "boolean" ? i ? "Sim" : "Não" : e.kind === "select" && e.options ? e.options.find((e) => e.value === i)?.label ?? (i ? String(i) : "—") : i !== void 0 && i !== "" ? String(i) : "—"
				})]
			}, e.key);
		}), o.map(([e, t]) => /* @__PURE__ */ d("div", {
			className: "tidy-table-row flexrow",
			style: {
				padding: "0.4rem 0.65rem",
				justifyContent: "space-between"
			},
			children: [/* @__PURE__ */ u("span", {
				className: "font-label-medium color-text-lighter",
				children: e
			}), /* @__PURE__ */ u("span", {
				className: "font-data-medium color-text-default",
				children: typeof t == "boolean" ? t ? "Sim" : "Não" : String(t)
			})]
		}, e))]
	});
}
// src/projeto-rpg/sheets/TidyItemSheet.tsx
var Ma = {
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
function Na({ item: e, canEdit: t = !1, onChange: n, onUseActivity: r, onClose: i, api: a = Nr }) {
	let [o, c] = s("description"), [l, f] = s(a.config.defaultTheme), [p, m] = s(!1), { openMenu: h } = $();
	jr({
		id: e.id,
		documentName: "Item",
		type: e.subtype
	});
	let g = Ma[e.subtype], _ = !!(g.hasAdvancement || e.advancements && e.advancements.length > 0), v = {
		sheetKind: "item",
		item: e,
		canEdit: t,
		unlocked: p
	}, y = a.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(v)), b = a.getRegisteredItemTabs().filter((e) => !e.enabled || e.enabled(v)), x = b.find((e) => e.id === o);
	return /* @__PURE__ */ d(Ca, {
		sheetClass: `item ${e.subtype}`,
		sheetId: e.id,
		title: e.name,
		subtitle: g.label,
		iconClass: g.icon,
		theme: l,
		onToggleTheme: () => {
			f((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		canEdit: t && n !== void 0,
		unlocked: p,
		onToggleUnlocked: () => {
			m((e) => !e);
		},
		headerControls: y,
		controlContext: v,
		onClose: i,
		children: [/* @__PURE__ */ d("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ u("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					style: { gap: "0.25rem" },
					children: [p && n ? /* @__PURE__ */ u("input", {
						type: "text",
						className: "actor-name h1 uninput",
						"aria-label": "Nome do item",
						value: e.name,
						onChange: (e) => {
							n({ name: e.target.value });
						}
					}) : /* @__PURE__ */ u("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ u("span", { children: e.name })
					}), /* @__PURE__ */ d("div", {
						className: "actor-subtitle flexrow",
						style: {
							gap: "0.4rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ u("span", {
								className: "pill pill-small color-text-gold",
								children: g.label
							}),
							e.subtitle && /* @__PURE__ */ u("span", {
								className: "font-label-medium color-text-lighter",
								children: e.subtitle
							}),
							e.rarity && /* @__PURE__ */ u("span", {
								className: "pill pill-small",
								children: Z(e.rarity)
							}),
							e.attunement && e.attunement !== "none" && /* @__PURE__ */ u("span", {
								className: "pill pill-small color-text-gold",
								children: e.attunement === "attuned" ? "Sintonizado" : "Requer Sintonia"
							}),
							e.equipped && /* @__PURE__ */ u("span", {
								className: "pill pill-small color-text-gold",
								children: "Equipado"
							})
						]
					})]
				})
			}), /* @__PURE__ */ u("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ d("nav", {
					className: "tidy-tabs",
					role: "tablist",
					"aria-label": "Seções do item",
					children: [
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "description",
							className: `item${o === "description" ? " active" : ""}`,
							onClick: () => {
								c("description");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-book-open" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "details",
							className: `item${o === "details" ? " active" : ""}`,
							onClick: () => {
								c("details");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-sliders" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "activities",
							className: `item${o === "activities" ? " active" : ""}`,
							onClick: () => {
								c("activities");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-dice-d20" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Atividades"
							})]
						}),
						_ && /* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "advancement",
							className: `item${o === "advancement" ? " active" : ""}`,
							onClick: () => {
								c("advancement");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-arrow-up-right-dots" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Progressão"
							})]
						}),
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "effects",
							className: `item${o === "effects" ? " active" : ""}`,
							onClick: () => {
								c("effects");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-bolt" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Efeitos"
							})]
						}),
						b.map((e) => /* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === e.id,
							className: `item${o === e.id ? " active" : ""}`,
							onClick: () => {
								c(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ u("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ d("div", {
				className: "main-content",
				children: [/* @__PURE__ */ d("aside", {
					className: "sidebar flexcol expanded",
					style: {
						padding: "0.75rem",
						gap: "0.75rem"
					},
					children: [
						/* @__PURE__ */ u("div", {
							className: "actor-image square",
							style: {
								minHeight: "7rem",
								overflow: "hidden",
								borderRadius: "6px"
							},
							children: e.image ? /* @__PURE__ */ u("img", {
								src: e.image,
								alt: e.name,
								style: {
									width: "100%",
									height: "100%",
									objectFit: "cover"
								}
							}) : /* @__PURE__ */ u("div", {
								className: "portrait-placeholder",
								children: /* @__PURE__ */ u("i", { className: g.icon })
							})
						}),
						/* @__PURE__ */ d("div", {
							className: "flexcol",
							style: { gap: "0.4rem" },
							children: [
								e.quantity !== void 0 && /* @__PURE__ */ d("div", {
									className: "flexrow",
									style: { justifyContent: "space-between" },
									children: [/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-lighter",
										children: "Quantidade"
									}), /* @__PURE__ */ u("strong", {
										className: "font-data-medium",
										children: e.quantity
									})]
								}),
								e.weight !== void 0 && /* @__PURE__ */ d("div", {
									className: "flexrow",
									style: { justifyContent: "space-between" },
									children: [/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-lighter",
										children: "Peso"
									}), /* @__PURE__ */ d("strong", {
										className: "font-data-medium",
										children: [e.weight, " lb"]
									})]
								}),
								e.price && /* @__PURE__ */ d("div", {
									className: "flexrow",
									style: { justifyContent: "space-between" },
									children: [/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-lighter",
										children: "Valor"
									}), /* @__PURE__ */ d("strong", {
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
						e.properties && e.properties.length > 0 && /* @__PURE__ */ d("div", {
							className: "list-entry",
							children: [/* @__PURE__ */ u("h4", {
								className: "font-weight-label color-text-gold",
								style: { marginBottom: "0.3rem" },
								children: "Propriedades"
							}), /* @__PURE__ */ u("ul", {
								className: "pills",
								children: e.properties.map((e) => /* @__PURE__ */ u("li", {
									className: "pill pill-small",
									children: Z(e)
								}, e))
							})]
						})
					]
				}), /* @__PURE__ */ d("div", {
					className: "tidy-tab-contents",
					children: [
						o === "description" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ d("div", {
								className: "tab-content",
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição"
									}), p && n ? /* @__PURE__ */ u("textarea", {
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
									}) : /* @__PURE__ */ u("div", {
										className: "font-default-longform color-text-default",
										style: { whiteSpace: "pre-wrap" },
										children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição cadastrada."
									})] }),
									(p || e.unidentifiedDescription && e.unidentifiedDescription.trim() !== "") && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição Não-Identificada"
									}), p && n ? /* @__PURE__ */ u("textarea", {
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
									}) : /* @__PURE__ */ u("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.unidentifiedDescription
									})] }),
									(p || e.chatDescription && e.chatDescription.trim() !== "") && /* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h4", {
										className: "font-title-small color-text-gold",
										style: { marginBottom: "0.3rem" },
										children: "Descrição de Chat"
									}), p && n ? /* @__PURE__ */ u("textarea", {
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
									}) : /* @__PURE__ */ u("div", {
										className: "font-default-longform color-text-lighter",
										style: { whiteSpace: "pre-wrap" },
										children: e.chatDescription
									})] })
								]
							})
						}),
						o === "details" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "details",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ u("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ d("h3", { children: ["Detalhes — ", g.label] })
										})
									}), /* @__PURE__ */ u(ja, {
										subtype: e.subtype,
										details: e.details ?? {},
										editable: p && t && n !== void 0,
										onChangeDetail: n ? (t, r) => {
											n({ details: {
												...e.details ?? {},
												[t]: r
											} });
										} : void 0
									})]
								})
							})
						}),
						o === "activities" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "activities",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ u("h3", { children: "Atividades" }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: e.activities?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: !e.activities || e.activities.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhuma atividade configurada neste item."
											})
										}) : e.activities.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexcol",
											style: {
												padding: "0.45rem 0.65rem",
												gap: "0.25rem"
											},
											onContextMenu: (n) => {
												h(n, si({
													canEdit: t,
													onUse: r ? () => r(e.id) : void 0
												}), l);
											},
											children: [/* @__PURE__ */ d("div", {
												className: "flexrow",
												style: {
													gap: "0.5rem",
													width: "100%"
												},
												children: [
													/* @__PURE__ */ u("strong", {
														className: "font-label-medium color-text-default flex1",
														children: e.name
													}),
													/* @__PURE__ */ u("span", {
														className: "pill pill-small",
														children: Z(e.type)
													}),
													e.activation && /* @__PURE__ */ u("span", {
														className: "pill pill-small",
														children: e.activation
													}),
													e.damage && /* @__PURE__ */ u("span", {
														className: "font-data-small color-text-gold",
														children: e.damage
													}),
													e.save && /* @__PURE__ */ u("span", {
														className: "font-data-small color-text-lighter",
														children: e.save
													}),
													r && /* @__PURE__ */ u("button", {
														type: "button",
														className: "button button-primary button-small",
														onClick: () => {
															r(e.id);
														},
														children: "Usar"
													})
												]
											}), e.description && /* @__PURE__ */ u("p", {
												className: "font-default-small color-text-lighter",
												style: { margin: 0 },
												children: e.description
											})]
										}, e.id))
									})]
								})
							})
						}),
						o === "advancement" && _ && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "advancement",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ u("h3", { children: "Progressão por Nível" }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: e.advancements?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: !e.advancements || e.advancements.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhuma etapa de progressão listada."
											})
										}) : [...e.advancements].sort((e, t) => e.level - t.level).map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.5rem"
											},
											children: [
												/* @__PURE__ */ d("span", {
													className: "pill pill-small color-text-gold",
													children: ["Nv. ", e.level]
												}),
												/* @__PURE__ */ d("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ u("strong", {
														className: "font-label-medium color-text-default",
														children: e.title
													}), e.summary && /* @__PURE__ */ u("span", {
														className: "font-default-small color-text-lighter",
														children: e.summary
													})]
												}),
												/* @__PURE__ */ u("span", {
													className: "font-default-small color-text-lighter",
													children: Z(e.type)
												})
											]
										}, e.id))
									})]
								})
							})
						}),
						o === "effects" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "effects",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ u("h3", { children: "Efeitos" }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: e.effects?.length ?? 0
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: !e.effects || e.effects.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter font-default-medium",
												children: "Nenhum efeito ativo associado a este item."
											})
										}) : e.effects.map((r) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.5rem"
											},
											onContextMenu: (i) => {
												h(i, oi({
													canEdit: t,
													disabled: r.disabled,
													onToggle: n ? () => {
														n({ effects: (e.effects ?? []).map((e) => e.id === r.id ? {
															...e,
															disabled: !e.disabled
														} : e) });
													} : void 0,
													onDelete: n ? () => {
														n({ effects: (e.effects ?? []).filter((e) => e.id !== r.id) });
													} : void 0
												}), l);
											},
											children: [
												/* @__PURE__ */ u("i", { className: `fas fa-bolt ${r.disabled ? "color-text-lightest" : "color-text-gold"}` }),
												/* @__PURE__ */ d("div", {
													className: "flexcol flex1",
													children: [/* @__PURE__ */ u("strong", {
														className: "font-label-medium color-text-default",
														children: r.name
													}), r.summary && /* @__PURE__ */ u("span", {
														className: "font-default-small color-text-lighter",
														children: r.summary
													})]
												}),
												r.disabled && /* @__PURE__ */ u("span", {
													className: "pill pill-small",
													children: "Desativado"
												})
											]
										}, r.id))
									})]
								})
							})
						}),
						x && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": x.id,
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: x.render?.(v) ?? null
							})
						})
					]
				})]
			})
		})]
	});
}
// src/projeto-rpg/features/drag-and-drop.ts
var Pa = "application/x-tidy5e-drag";
function Fa(e) {
	return JSON.stringify(e);
}
function Ia(e) {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return typeof t == "object" && t && "kind" in t ? t : null;
	} catch {
		return null;
	}
}
function La(e) {
	return {
		draggable: !0,
		onDragStart: (t) => {
			t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData(Pa, Fa(e)), t.dataTransfer.setData("text/plain", Fa(e));
		}
	};
}
function Ra(e) {
	return {
		onDragOver: (t) => {
			t.preventDefault(), t.dataTransfer.dropEffect = "move", e.onDragStateChange?.(!0);
		},
		onDragLeave: () => {
			e.onDragStateChange?.(!1);
		},
		onDrop: (t) => {
			t.preventDefault(), e.onDragStateChange?.(!1);
			let n = Ia(t.dataTransfer.getData("application/x-tidy5e-drag") || t.dataTransfer.getData("text/plain"));
			n && (!e.accept || e.accept.includes(n.kind)) && e.onDrop(n, t);
		}
	};
}
function za(e, t, n) {
	if (t < 0 || n < 0 || t >= e.length || n >= e.length || t === n) return [...e];
	let r = [...e], [i] = r.splice(t, 1);
	return i !== void 0 && r.splice(n, 0, i), r;
}
// src/projeto-rpg/tooltips/QuadroneTooltips.tsx
function Ba({ attunedItems: e, max: t }) {
	return /* @__PURE__ */ d("div", {
		className: "document-list-summary-tooltip",
		children: [/* @__PURE__ */ d("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				"Itens Sintonizados (",
				e.length,
				"/",
				t,
				")"
			]
		}), e.length === 0 ? /* @__PURE__ */ u("span", {
			className: "font-default-small color-text-lighter",
			children: "Nenhum item sintonizado."
		}) : /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: e.map((e) => /* @__PURE__ */ d("li", {
				className: "font-default-small",
				children: [/* @__PURE__ */ u("i", {
					className: "fas fa-sun color-text-gold",
					style: { marginRight: "0.35rem" }
				}), e.name]
			}, e.id))
		})]
	});
}
function Va({ value: e, max: t, units: n, itemCount: r }) {
	let i = t > 0 ? Math.round(e / t * 100) : 0;
	return /* @__PURE__ */ d("div", {
		className: "container-capacity-tooltip",
		children: [
			/* @__PURE__ */ u("h4", {
				className: "font-title-small color-text-gold",
				style: { margin: "0 0 0.3rem" },
				children: "Capacidade do Recipiente"
			}),
			/* @__PURE__ */ d("div", {
				className: "font-default-small",
				children: [
					"Uso: ",
					/* @__PURE__ */ u("strong", { children: e }),
					" / ",
					t,
					" ",
					n,
					" (",
					i,
					"%)"
				]
			}),
			/* @__PURE__ */ d("div", {
				className: "font-default-small color-text-lighter",
				children: ["Itens armazenados: ", r]
			})
		]
	});
}
function Ha({ abilityLabel: e, members: t }) {
	return /* @__PURE__ */ d("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ d("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [e, " do Grupo"]
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ d("span", {
					className: "font-data-small",
					children: [
						e.score,
						" (",
						Gr(e.mod),
						") · Salv ",
						Gr(e.save)
					]
				})]
			}, e.id))
		})]
	});
}
function Ua({ members: e }) {
	return /* @__PURE__ */ d("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ u("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: "Pontos de Vida do Grupo"
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: e.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ d("span", {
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
function Wa({ skillLabel: e, members: t }) {
	return /* @__PURE__ */ d("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ u("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: e
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ d("span", {
					className: "font-data-small",
					children: [
						Gr(e.total),
						" (Pass. ",
						e.passive,
						")"
					]
				})]
			}, e.id))
		})]
	});
}
function Ga({ toolLabel: e, members: t }) {
	return /* @__PURE__ */ d("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ u("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: e
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ u("span", {
					className: "font-default-small color-text-gold",
					children: e.level
				})]
			}, e.id))
		})]
	});
}
function Ka({ traitLabel: e, members: t }) {
	return /* @__PURE__ */ d("div", {
		className: "group-tooltip",
		children: [/* @__PURE__ */ u("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: e
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), e.value && /* @__PURE__ */ u("span", {
					className: "font-data-small color-text-lighter",
					children: e.value
				})]
			}, e.id))
		})]
	});
}
function qa({ title: e, items: t }) {
	return /* @__PURE__ */ d("div", {
		className: "document-list-summary-tooltip",
		children: [/* @__PURE__ */ d("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				e,
				" (",
				t.length,
				")"
			]
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), e.detail && /* @__PURE__ */ u("span", {
					className: "font-default-small color-text-lighter",
					children: e.detail
				})]
			}, e.id))
		})]
	});
}
function Ja({ title: e, occupants: t, capacity: n }) {
	return /* @__PURE__ */ d("div", {
		className: "occupant-summary-tooltip",
		children: [/* @__PURE__ */ d("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				e,
				" (",
				t.length,
				n === void 0 ? "" : `/${n}`,
				")"
			]
		}), t.length === 0 ? /* @__PURE__ */ u("span", {
			className: "font-default-small color-text-lighter",
			children: "Nenhum ocupante."
		}) : /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: t.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.5rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), e.role && /* @__PURE__ */ u("span", {
					className: "font-default-small color-text-lighter",
					children: e.role
				})]
			}, e.id))
		})]
	});
}
function Ya({ entries: e, units: t = "lb" }) {
	let n = e.reduce((e, t) => e + t.weight, 0);
	return /* @__PURE__ */ d("div", {
		className: "weight-distribution-tooltip",
		children: [/* @__PURE__ */ d("h4", {
			className: "font-title-small color-text-gold",
			style: { margin: "0 0 0.35rem" },
			children: [
				"Distribuição de Peso (",
				n.toFixed(1),
				" ",
				t,
				")"
			]
		}), /* @__PURE__ */ u("ul", {
			className: "unlist",
			style: {
				display: "flex",
				flexDirection: "column",
				gap: "0.2rem"
			},
			children: e.map((e) => /* @__PURE__ */ d("li", {
				className: "flexrow",
				style: {
					gap: "0.75rem",
					justifyContent: "space-between"
				},
				children: [/* @__PURE__ */ u("span", {
					className: "font-default-small",
					children: e.name
				}), /* @__PURE__ */ d("span", {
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
function Xa({ content: e, theme: n = "theme-dark", delayMs: a = 220, disabled: c = !1, children: l }) {
	let [p, m] = s(!1), [h, g] = s({
		left: 0,
		top: 0
	}), _ = o(null), v = o(null), y = o(null), b = t(() => {
		y.current !== null && (window.clearTimeout(y.current), y.current = null);
	}, []), x = t(() => {
		c || (b(), y.current = window.setTimeout(() => {
			m(!0);
		}, a));
	}, [
		b,
		a,
		c
	]), S = t(() => {
		b(), m(!1);
	}, [b]);
	return r(() => b, [b]), i(() => {
		if (!p || !_.current || !v.current) return;
		let e = _.current.getBoundingClientRect(), t = v.current.getBoundingClientRect(), n = Math.max(8, Math.min(e.left + e.width / 2 - t.width / 2, window.innerWidth - t.width - 8)), r = e.top - t.height - 8, i = r >= 8 ? r : e.bottom + 8;
		g({
			left: n,
			top: i
		});
	}, [p, e]), /* @__PURE__ */ d("span", {
		ref: _,
		style: {
			display: "inline-flex",
			alignItems: "center"
		},
		onMouseEnter: x,
		onMouseLeave: S,
		onFocus: x,
		onBlur: S,
		children: [l, p && !c && typeof document < "u" && f(/* @__PURE__ */ u("div", {
			ref: v,
			role: "tooltip",
			className: `tidy5e-sheet tidy-tooltip themed ${n}`,
			style: {
				position: "fixed",
				left: `${h.left}px`,
				top: `${h.top}px`,
				zIndex: 9998,
				maxWidth: "22rem",
				padding: "0.55rem 0.75rem",
				borderRadius: "6px",
				pointerEvents: "none",
				background: n === "theme-dark" ? "#1c1e24" : "#f5f1e8",
				border: "1px solid var(--t5e-color-gold, #9f9275)",
				boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
				color: n === "theme-dark" ? "#e5e7ee" : "#1f2023"
			},
			children: e
		}), document.body)]
	});
}
// src/projeto-rpg/sheets/TidyContainerSheet.tsx
var Za = [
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
function Qa({ container: e, canEdit: t = !1, onRemoveItem: n, onOpenItem: r, onDropItem: i, onUpdateCurrency: a, onClose: o, api: c = Nr }) {
	let [l, f] = s("contents"), [p, m] = s(c.config.defaultTheme), [h, g] = s(""), [_, v] = s(e.currency), [y, b] = s(!1), { openMenu: x } = $();
	jr({
		id: e.id,
		documentName: "Item",
		type: "container"
	});
	let S = t && i ? Ra({
		accept: ["item", "compendium-item"],
		onDrop: (e) => {
			i(e);
		},
		onDragStateChange: b
	}) : {}, C = h.trim().toLowerCase(), w = e.items.filter((e) => C === "" || e.name.toLowerCase().includes(C)), T = e.capacity, ee = T && T.max > 0 ? Math.max(0, Math.min(100, Math.round(T.value / T.max * 100))) : 0, E = {
		sheetKind: "container",
		container: e,
		canEdit: t
	}, te = c.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(E)), D = c.getRegisteredContainerTabs().filter((e) => !e.enabled || e.enabled(E)), O = D.find((e) => e.id === l);
	return /* @__PURE__ */ d(Ca, {
		sheetClass: "container item",
		sheetId: e.id,
		title: e.name,
		subtitle: "Recipiente",
		iconClass: "fas fa-backpack",
		theme: p,
		onToggleTheme: () => {
			m((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: te,
		controlContext: E,
		onClose: o,
		children: [/* @__PURE__ */ d("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ u("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					style: { gap: "0.35rem" },
					children: [/* @__PURE__ */ u("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ u("span", { children: e.name })
					}), T && /* @__PURE__ */ u(Xa, {
						theme: p,
						content: /* @__PURE__ */ u(Va, {
							value: T.value,
							max: T.max,
							units: T.units ?? (T.type === "weight" ? "lb" : "itens"),
							itemCount: e.items.length
						}),
						children: /* @__PURE__ */ u("div", {
							className: "meter progress",
							style: {
								"--bar-percentage": `${ee}%`,
								minWidth: "14rem",
								maxWidth: "18rem"
							},
							children: /* @__PURE__ */ d("span", {
								className: "label font-data-small",
								children: [
									T.value,
									" / ",
									T.max,
									" ",
									T.units ?? (T.type === "weight" ? "lb" : "itens")
								]
							})
						})
					})]
				})
			}), /* @__PURE__ */ u("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ d("nav", {
					className: "tidy-tabs",
					role: "tablist",
					"aria-label": "Seções do recipiente",
					children: [
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === "contents",
							className: `item${l === "contents" ? " active" : ""}`,
							onClick: () => {
								f("contents");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-box-open" }), /* @__PURE__ */ d("span", {
								className: "tab-title",
								children: [
									"Conteúdo (",
									e.items.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === "details",
							className: `item${l === "details" ? " active" : ""}`,
							onClick: () => {
								f("details");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-sliders" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Detalhes"
							})]
						}),
						D.map((e) => /* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": l === e.id,
							className: `item${l === e.id ? " active" : ""}`,
							onClick: () => {
								f(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ u("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ u("div", {
				className: "main-content",
				children: /* @__PURE__ */ d("div", {
					className: "tidy-tab-contents",
					children: [
						l === "contents" && /* @__PURE__ */ d("div", {
							className: "tidy-tab active",
							"data-tab": "contents",
							children: [
								/* @__PURE__ */ u("div", {
									className: "action-bar",
									children: /* @__PURE__ */ d("div", {
										className: "search-container flex1",
										children: [/* @__PURE__ */ u("i", { className: "fas fa-search" }), /* @__PURE__ */ u("input", {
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
								/* @__PURE__ */ u("div", {
									className: "tab-content",
									...S,
									style: y ? {
										outline: "2px dashed var(--t5e-color-gold, #9f9275)",
										outlineOffset: "-4px"
									} : void 0,
									children: /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ d("header", {
											className: "tidy-table-header-row theme-dark",
											children: [
												/* @__PURE__ */ d("div", {
													className: "tidy-table-header-cell header-label-cell primary",
													children: [/* @__PURE__ */ u("h3", { children: "Itens" }), /* @__PURE__ */ u("span", {
														className: "table-header-count",
														children: w.length
													})]
												}),
												/* @__PURE__ */ u("div", {
													className: "tidy-table-header-cell",
													style: {
														width: "4rem",
														justifyContent: "center"
													},
													children: "Qtd"
												}),
												/* @__PURE__ */ u("div", {
													className: "tidy-table-header-cell",
													style: {
														width: "4.5rem",
														justifyContent: "center"
													},
													children: "Peso"
												})
											]
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: w.length === 0 ? /* @__PURE__ */ u("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ u("span", {
													className: "color-text-lighter font-default-medium",
													children: "O recipiente está vazio."
												})
											}) : w.map((e) => /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.35rem 0.6rem",
													gap: "0.4rem"
												},
												onContextMenu: (i) => {
													x(i, ai({
														canEdit: t,
														onInspect: r ? () => r(e.id) : void 0,
														onDelete: n ? () => n(e.id) : void 0
													}), p);
												},
												children: [
													/* @__PURE__ */ d("div", {
														className: "flexrow flex1",
														style: {
															gap: "0.4rem",
															minWidth: 0
														},
														children: [r ? /* @__PURE__ */ u("button", {
															type: "button",
															className: "unbutton font-label-medium color-text-default",
															onClick: () => {
																r(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ u("span", {
															className: "font-label-medium color-text-default",
															children: e.name
														}), e.kind && /* @__PURE__ */ u("span", {
															className: "pill pill-small",
															children: Z(e.kind)
														})]
													}),
													/* @__PURE__ */ u("span", {
														className: "font-data-medium",
														style: {
															width: "4rem",
															textAlign: "center"
														},
														children: e.quantity
													}),
													/* @__PURE__ */ u("span", {
														className: "font-default-small color-text-lighter",
														style: {
															width: "4.5rem",
															textAlign: "center"
														},
														children: e.weight === void 0 ? "—" : `${e.weight} lb`
													}),
													t && n && /* @__PURE__ */ u("button", {
														type: "button",
														className: "button button-borderless button-icon-only",
														"aria-label": "Remover item",
														onClick: () => {
															n(e.id);
														},
														children: /* @__PURE__ */ u("i", { className: "fas fa-trash color-text-lighter" })
													})
												]
											}, e.id))
										})]
									})
								}),
								/* @__PURE__ */ u("div", {
									className: "sheet-footer flexrow inventory-footer footer-pinned",
									children: /* @__PURE__ */ u("div", {
										className: "currency-container flexrow flex1",
										children: Za.map(({ key: e, abbr: n, label: r }) => /* @__PURE__ */ d("label", {
											className: "input-group",
											title: r,
											children: [
												/* @__PURE__ */ u("i", {
													className: `currency ${e}`,
													"aria-label": r
												}),
												/* @__PURE__ */ u("input", {
													type: "text",
													inputMode: "numeric",
													className: `currency-item uninput currency-${e}`,
													value: _[e],
													disabled: !t || !a,
													onChange: (t) => {
														let n = Math.max(0, Math.floor(Number(t.target.value) || 0));
														v((t) => ({
															...t,
															[e]: n
														}));
													},
													onBlur: () => {
														a?.(_);
													}
												}),
												/* @__PURE__ */ u("span", {
													className: `denomination ${e}`,
													children: n
												})
											]
										}, e))
									})
								})
							]
						}),
						l === "details" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "details",
							children: /* @__PURE__ */ d("div", {
								className: "tab-content",
								...S,
								style: y ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: [/* @__PURE__ */ d("div", {
									className: "tidy5e-embedded-panel flexcol",
									style: { gap: "0.4rem" },
									children: [/* @__PURE__ */ d("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: "Conteúdo sem peso"
										}), /* @__PURE__ */ u("span", {
											className: "font-data-medium",
											children: e.weightlessContents ? "Sim" : "Não"
										})]
									}), T && /* @__PURE__ */ d("div", {
										className: "flexrow",
										style: { justifyContent: "space-between" },
										children: [/* @__PURE__ */ u("span", {
											className: "font-label-medium color-text-gold",
											children: "Capacidade máxima"
										}), /* @__PURE__ */ d("span", {
											className: "font-data-medium",
											children: [
												T.max,
												" ",
												T.units ?? (T.type === "weight" ? "lb" : "itens")
											]
										})]
									})]
								}), /* @__PURE__ */ u("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição."
								})]
							})
						}),
						O && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": O.id,
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								...S,
								style: y ? {
									outline: "2px dashed var(--t5e-color-gold, #9f9275)",
									outlineOffset: "-4px"
								} : void 0,
								children: O.render?.(E) ?? null
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyGroupSheet.tsx
function $a({ group: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onClose: i, api: a = Nr }) {
	let [o, c] = s("members"), [f, p] = s(a.config.defaultTheme), [m, h] = s(null), { openMenu: g } = $();
	jr({
		id: e.id,
		documentName: "Actor",
		type: "group"
	});
	let _ = e.members.filter((e) => e.isCharacter !== !1).map((e) => e.id), v = {
		sheetKind: "group",
		group: e,
		isGm: t
	}, y = a.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(v)), b = a.getRegisteredGroupTabs().filter((e) => !e.enabled || e.enabled(v)), x = b.find((e) => e.id === o), S = (e) => {
		_.length !== 0 && a.adapter.startGroupRest(_, e).then(h);
	};
	return /* @__PURE__ */ d(Ca, {
		sheetClass: "actor group",
		sheetId: e.id,
		title: e.name,
		subtitle: `${e.members.length} membro${e.members.length === 1 ? "" : "s"}`,
		iconClass: "fas fa-users",
		theme: f,
		onToggleTheme: () => {
			p((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		errorBanner: m,
		onDismissError: () => {
			h(null);
		},
		onClose: i,
		children: [/* @__PURE__ */ d("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ u("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					children: [/* @__PURE__ */ d("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ u("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ u("span", { children: e.name })
						}), t && _.length > 0 && /* @__PURE__ */ d("div", {
							className: "sheet-header-actions flexrow",
							children: [/* @__PURE__ */ u("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso curto para todo o grupo",
								"aria-label": "Descanso curto do grupo",
								onClick: () => {
									S("short");
								},
								children: /* @__PURE__ */ u("i", { className: "fas fa-utensils" })
							}), /* @__PURE__ */ u("button", {
								type: "button",
								className: "button button-icon-only button-gold",
								title: "Descanso longo para todo o grupo",
								"aria-label": "Descanso longo do grupo",
								onClick: () => {
									S("long");
								},
								children: /* @__PURE__ */ u("i", { className: "fas fa-campground" })
							})]
						})]
					}), /* @__PURE__ */ d("div", {
						className: "actor-subtitle flexrow",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ u("span", {
							className: "font-label-medium color-text-gold",
							children: "Grupo / Equipe"
						}), e.travelPace && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", { className: "divider-dot" }), /* @__PURE__ */ d("span", {
							className: "font-default-small color-text-lighter",
							children: ["Ritmo: ", e.travelPace]
						})] })]
					})]
				})
			}), /* @__PURE__ */ u("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ d("nav", {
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
					].map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							c(e.id);
						},
						children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), b.map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							c(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ u("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ u("div", {
				className: "main-content",
				children: /* @__PURE__ */ d("div", {
					className: "tidy-tab-contents",
					children: [
						o === "members" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "members",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ d("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ u("h3", { children: "Membros do Grupo" })
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "9rem",
													justifyContent: "center"
												},
												children: /* @__PURE__ */ u(Xa, {
													theme: f,
													content: /* @__PURE__ */ u(Ua, { members: e.members.map((e) => ({
														id: e.id,
														name: e.name,
														value: e.hp.value,
														max: e.hp.max,
														temp: e.hp.temp
													})) }),
													children: /* @__PURE__ */ u("span", { children: "PV" })
												})
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "3.5rem",
													justifyContent: "center"
												},
												children: "CA"
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "7.5rem",
													justifyContent: "center"
												},
												children: "Passivas"
											})
										]
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter",
												children: "Nenhum membro no grupo."
											})
										}) : e.members.map((e) => {
											let i = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0;
											return /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexrow",
												style: {
													padding: "0.45rem 0.65rem",
													gap: "0.5rem"
												},
												onContextMenu: (i) => {
													g(i, pi({
														canEdit: t,
														onOpenSheet: n ? () => n(e.id) : void 0,
														onRemoveMember: r ? () => r(e.id) : void 0
													}), f);
												},
												children: [
													/* @__PURE__ */ d("div", {
														className: "flexcol flex1",
														style: { minWidth: 0 },
														children: [n ? /* @__PURE__ */ u("button", {
															type: "button",
															className: "unbutton font-label-medium color-text-default",
															style: { textAlign: "left" },
															onClick: () => {
																n(e.id);
															},
															children: e.name
														}) : /* @__PURE__ */ u("span", {
															className: "font-label-medium color-text-default",
															children: e.name
														}), e.subtitle && /* @__PURE__ */ u("span", {
															className: "font-default-small color-text-lighter",
															children: e.subtitle
														})]
													}),
													/* @__PURE__ */ u("div", {
														style: { width: "9rem" },
														children: /* @__PURE__ */ u("div", {
															className: "meter progress hit-points",
															style: { "--bar-percentage": `${i}%` },
															children: /* @__PURE__ */ d("span", {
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
													/* @__PURE__ */ u("span", {
														className: "font-data-medium",
														style: {
															width: "3.5rem",
															textAlign: "center"
														},
														children: e.ac ?? "—"
													}),
													/* @__PURE__ */ d("span", {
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
						o === "inventory" && /* @__PURE__ */ d("div", {
							className: "tidy-tab active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ u("h3", { children: "Inventário Compartilhado" }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: e.inventory.length
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: e.inventory.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter",
												children: "Nenhum item no estoque do grupo."
											})
										}) : e.inventory.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ u("span", {
												className: "font-label-medium color-text-default flex1",
												children: e.name
											}), /* @__PURE__ */ d("span", {
												className: "font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})
							}), /* @__PURE__ */ d("div", {
								className: "sheet-footer flexrow inventory-footer footer-pinned",
								style: {
									padding: "0.4rem 1rem",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-gold",
										children: "Tesouro:"
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.pp, " PL"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.gp, " PO"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.ep, " PE"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.sp, " PP"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.cp, " PC"]
									})
								]
							})]
						}),
						o === "bastions" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "bastions",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: !e.bastions || e.bastions.length === 0 ? /* @__PURE__ */ u("p", {
									className: "color-text-lighter font-default-medium",
									children: "Nenhum bastião registrado para este grupo."
								}) : /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ u("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ u("h3", { children: "Bastiões" })
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: e.bastions.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexcol",
											style: { padding: "0.45rem 0.65rem" },
											children: [/* @__PURE__ */ d("div", {
												className: "flexrow",
												style: { justifyContent: "space-between" },
												children: [/* @__PURE__ */ u("strong", {
													className: "font-label-medium",
													children: e.name
												}), e.ownerName && /* @__PURE__ */ u("span", {
													className: "font-default-small color-text-lighter",
													children: e.ownerName
												})]
											}), e.summary && /* @__PURE__ */ u("span", {
												className: "font-default-small color-text-lighter",
												children: e.summary
											})]
										}, e.id))
									})]
								})
							})
						}),
						o === "description" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ u("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do grupo."
								})
							})
						}),
						x && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": x.id,
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: x.render?.(v) ?? null
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyEncounterSheet.tsx
function eo(e) {
	return e === .125 ? "1/8" : e === .25 ? "1/4" : e === .5 ? "1/2" : String(e);
}
function to({ encounter: e, isGm: t = !1, onStartCombat: n, onOpenMember: r, onRollMemberInitiative: i, onRemoveMember: a, onClose: o, api: c = Nr }) {
	let [l, f] = s("members"), [p, m] = s(c.config.defaultTheme), { openMenu: h } = $();
	jr({
		id: e.id,
		documentName: "Actor",
		type: "encounter"
	});
	let g = e.members.reduce((e, t) => e + t.quantity, 0), _ = e.members.reduce((e, t) => e + t.xp * t.quantity, 0), v = {
		sheetKind: "encounter",
		encounter: e,
		isGm: t
	}, y = c.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(v)), b = c.getRegisteredEncounterTabs().filter((e) => !e.enabled || e.enabled(v)), x = b.find((e) => e.id === l);
	return /* @__PURE__ */ d(Ca, {
		sheetClass: "actor encounter",
		sheetId: e.id,
		title: e.name,
		subtitle: `${g} criatura${g === 1 ? "" : "s"} · ${_} XP`,
		iconClass: "fas fa-swords",
		theme: p,
		onToggleTheme: () => {
			m((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		onClose: o,
		children: [/* @__PURE__ */ d("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ u("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					children: [/* @__PURE__ */ d("div", {
						className: "actor-details-name-row",
						children: [/* @__PURE__ */ u("h1", {
							className: "actor-name flex1",
							children: /* @__PURE__ */ u("span", { children: e.name })
						}), t && n && /* @__PURE__ */ d("button", {
							type: "button",
							className: "button button-primary button-small",
							onClick: n,
							children: [
								/* @__PURE__ */ u("i", { className: "fas fa-dice-d20" }),
								" ",
								e.inCombat ? "Em Combate" : "Iniciar Combate"
							]
						})]
					}), /* @__PURE__ */ d("div", {
						className: "actor-subtitle flexrow",
						style: { gap: "0.5rem" },
						children: [e.difficulty && /* @__PURE__ */ u("span", {
							className: "pill pill-small color-text-gold",
							children: e.difficulty
						}), /* @__PURE__ */ d("span", {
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
			}), /* @__PURE__ */ u("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ d("nav", {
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
					].map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": l === e.id,
						className: `item${l === e.id ? " active" : ""}`,
						onClick: () => {
							f(e.id);
						},
						children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), b.map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": l === e.id,
						className: `item${l === e.id ? " active" : ""}`,
						onClick: () => {
							f(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ u("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ u("div", {
				className: "main-content",
				children: /* @__PURE__ */ d("div", {
					className: "tidy-tab-contents",
					children: [
						l === "members" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "members",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ d("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ u("h3", { children: "Criaturas" })
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "4rem",
													justifyContent: "center"
												},
												children: "Qtd"
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "4rem",
													justifyContent: "center"
												},
												children: "ND"
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "5rem",
													justifyContent: "center"
												},
												children: "CA / PV"
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "5.5rem",
													justifyContent: "flex-end"
												},
												children: "XP"
											})
										]
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter",
												children: "Nenhuma criatura neste encontro."
											})
										}) : e.members.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: {
												padding: "0.4rem 0.65rem",
												gap: "0.4rem"
											},
											onContextMenu: (n) => {
												h(n, mi({
													canEdit: t,
													onOpenSheet: r ? () => r(e.id) : void 0,
													onRollInitiative: i ? () => i(e.id) : void 0,
													onRemoveMember: a ? () => a(e.id) : void 0
												}), p);
											},
											children: [
												/* @__PURE__ */ u("div", {
													className: "flex1",
													children: r ? /* @__PURE__ */ u("button", {
														type: "button",
														className: "unbutton font-label-medium color-text-default",
														onClick: () => {
															r(e.id);
														},
														children: e.name
													}) : /* @__PURE__ */ u("span", {
														className: "font-label-medium color-text-default",
														children: e.name
													})
												}),
												/* @__PURE__ */ d("span", {
													className: "font-data-medium",
													style: {
														width: "4rem",
														textAlign: "center"
													},
													children: ["×", e.quantity]
												}),
												/* @__PURE__ */ u("span", {
													className: "font-data-medium color-text-gold",
													style: {
														width: "4rem",
														textAlign: "center"
													},
													children: eo(e.cr)
												}),
												/* @__PURE__ */ d("span", {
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
												/* @__PURE__ */ d("span", {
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
						l === "combat" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "combat",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ d("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ u("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: /* @__PURE__ */ u("h3", { children: "Ordem de Combate" })
										}), /* @__PURE__ */ u("div", {
											className: "tidy-table-header-cell",
											style: {
												width: "5rem",
												justifyContent: "center"
											},
											children: "Iniciativa"
										})]
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: [...e.members].sort((e, t) => (t.initiative ?? -99) - (e.initiative ?? -99)).map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ u("span", {
												className: "font-label-medium flex1",
												children: e.name
											}), /* @__PURE__ */ u("span", {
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
						l === "inventory" && /* @__PURE__ */ d("div", {
							className: "tidy-tab active",
							"data-tab": "inventory",
							children: [/* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ u("header", {
										className: "tidy-table-header-row theme-dark",
										children: /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ u("h3", { children: "Saque & Tesouro" }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: e.inventory.length
											})]
										})
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: e.inventory.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter",
												children: "Nenhum item de saque cadastrado."
											})
										}) : e.inventory.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ u("span", {
												className: "font-label-medium flex1",
												children: e.name
											}), /* @__PURE__ */ d("span", {
												className: "font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})
							}), /* @__PURE__ */ d("div", {
								className: "sheet-footer flexrow inventory-footer footer-pinned",
								style: {
									padding: "0.4rem 1rem",
									gap: "0.75rem"
								},
								children: [
									/* @__PURE__ */ u("span", {
										className: "font-label-medium color-text-gold",
										children: "Moedas:"
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.pp, " PL"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.gp, " PO"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.ep, " PE"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.sp, " PP"]
									}),
									/* @__PURE__ */ d("span", {
										className: "font-data-small",
										children: [e.currency.cp, " PC"]
									})
								]
							})]
						}),
						l === "description" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ u("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do encontro."
								})
							})
						}),
						x && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": x.id,
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: x.render?.(v) ?? null
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyVehicleSheet.tsx
function no({ vehicle: e, isGm: t = !1, onSwitchMemberRole: n, onRemoveMember: r, onClose: i, api: a = Nr }) {
	let [o, c] = s("statblock"), [f, p] = s(a.config.defaultTheme), { openMenu: m } = $();
	jr({
		id: e.id,
		documentName: "Actor",
		type: "vehicle"
	});
	let h = e.hp.max > 0 ? Math.max(0, Math.min(100, Math.round(e.hp.value / e.hp.max * 100))) : 0, g = (e.crewAndPassengers ?? []).filter((e) => e.role === "crew"), _ = (e.crewAndPassengers ?? []).filter((e) => e.role === "passenger"), v = {
		sheetKind: "vehicle",
		vehicle: e,
		isGm: t
	}, y = a.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(v)), b = a.getRegisteredVehicleTabs().filter((e) => !e.enabled || e.enabled(v)), x = b.find((e) => e.id === o);
	return /* @__PURE__ */ d(Ca, {
		sheetClass: "actor vehicle",
		sheetId: e.id,
		title: e.name,
		subtitle: e.vehicleType ?? "Veículo",
		iconClass: "fas fa-ship",
		theme: f,
		onToggleTheme: () => {
			p((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: y,
		controlContext: v,
		onClose: i,
		children: [/* @__PURE__ */ d("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ d("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "1rem"
				},
				children: [/* @__PURE__ */ d("div", {
					className: "actor-details-container flexcol flex1",
					children: [
						/* @__PURE__ */ u("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: /* @__PURE__ */ u("span", { children: e.name })
						}),
						/* @__PURE__ */ d("div", {
							className: "actor-subtitle flexrow",
							style: {
								gap: "0.5rem",
								flexWrap: "wrap"
							},
							children: [
								e.size && /* @__PURE__ */ u("span", {
									className: "font-label-medium color-text-gold",
									children: Yr(e.size)
								}),
								e.vehicleType && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", { className: "divider-dot" }), /* @__PURE__ */ u("span", {
									className: "font-label-medium color-text-lighter",
									children: e.vehicleType
								})] }),
								e.speed && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", { className: "divider-dot" }), /* @__PURE__ */ u("span", {
									className: "font-default-medium",
									children: e.speed
								})] }),
								e.damageThreshold !== void 0 && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", { className: "divider-dot" }), /* @__PURE__ */ d("span", {
									className: "font-label-medium color-text-gold",
									children: ["Limiar de Dano ", e.damageThreshold]
								})] }),
								e.mishapThreshold !== void 0 && /* @__PURE__ */ d(l, { children: [/* @__PURE__ */ u("div", { className: "divider-dot" }), /* @__PURE__ */ d("span", {
									className: "font-label-medium color-text-lighter",
									children: ["Avaria ", e.mishapThreshold]
								})] })
							]
						}),
						e.abilities && /* @__PURE__ */ u("div", {
							className: "abilities-container",
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ d("div", {
								className: "abilities-container-inner",
								children: [/* @__PURE__ */ u("div", {
									className: "ac-container flexcol",
									children: /* @__PURE__ */ d("div", {
										className: "shield",
										children: [/* @__PURE__ */ u("span", {
											className: "ac-value color-text-default",
											children: e.ac
										}), /* @__PURE__ */ u("span", {
											className: "ac-label font-label-medium color-text-gold",
											children: "CA"
										})]
									})
								}), Pr.map((t) => {
									let n = e.abilities?.[t] ?? 10, r = bi(Math.floor((n - 10) / 2));
									return /* @__PURE__ */ d("div", {
										className: `ability ${t}`,
										children: [/* @__PURE__ */ d("div", {
											className: "ability-bonus-container",
											children: [/* @__PURE__ */ u("span", {
												className: "ability-abbr color-text-gold",
												children: X[t].short
											}), /* @__PURE__ */ d("span", {
												className: "ability-label-container",
												children: [/* @__PURE__ */ u("span", {
													className: "modifier font-label-xlarge color-text-lightest",
													children: r.sign
												}), /* @__PURE__ */ u("span", {
													className: "value bonus font-data-xlarge color-text-default",
													children: r.value
												})]
											})]
										}), /* @__PURE__ */ u("div", {
											className: "ability-score-container",
											children: /* @__PURE__ */ u("span", {
												className: "ability-score font-title-small color-text-default",
												children: n
											})
										})]
									}, t);
								})]
							})
						})
					]
				}), /* @__PURE__ */ d("div", {
					className: "actor-vitals-container",
					children: [/* @__PURE__ */ u("div", {
						className: "actor-image round",
						children: e.image ? /* @__PURE__ */ u("img", {
							src: e.image,
							alt: e.name
						}) : /* @__PURE__ */ u("div", {
							className: "portrait-placeholder",
							children: /* @__PURE__ */ u("i", { className: "fas fa-ship" })
						})
					}), /* @__PURE__ */ u("div", {
						className: "actor-vitals theme-dark",
						children: /* @__PURE__ */ u("div", {
							className: "meter progress hit-points",
							style: { "--bar-percentage": `${h}%` },
							children: /* @__PURE__ */ d("span", {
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
			}), /* @__PURE__ */ u("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ d("nav", {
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
					].map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							c(e.id);
						},
						children: [/* @__PURE__ */ u("i", { className: e.icon }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.label
						})]
					}, e.id)), b.map((e) => /* @__PURE__ */ d("button", {
						type: "button",
						role: "tab",
						"aria-selected": o === e.id,
						className: `item${o === e.id ? " active" : ""}`,
						onClick: () => {
							c(e.id);
						},
						children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
							className: "tab-title",
							children: e.title
						})]
					}, e.id))]
				})
			})]
		}), /* @__PURE__ */ u("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ u("div", {
				className: "main-content",
				children: /* @__PURE__ */ d("div", {
					className: "tidy-tab-contents",
					children: [
						o === "statblock" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "statblock",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("div", {
									className: "tidy-table-container",
									children: [e.traits && e.traits.length > 0 && /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ u("h3", { children: "Traços do Veículo" })
											})
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: e.traits.map((e) => /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexcol",
												style: { padding: "0.45rem 0.65rem" },
												children: [/* @__PURE__ */ u("strong", {
													className: "font-label-medium",
													children: e.name
												}), e.description && /* @__PURE__ */ u("p", {
													className: "font-default-small color-text-lighter",
													style: { margin: "0.2rem 0 0" },
													children: e.description
												})]
											}, e.id))
										})]
									}), /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ d("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ u("h3", { children: "Estações & Ações" }), /* @__PURE__ */ u("span", {
													className: "table-header-count",
													children: e.actions?.length ?? 0
												})]
											})
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: !e.actions || e.actions.length === 0 ? /* @__PURE__ */ u("div", {
												className: "empty-state-container",
												style: { padding: "1rem" },
												children: /* @__PURE__ */ u("span", {
													className: "color-text-lighter",
													children: "Nenhuma estação ou ação configurada."
												})
											}) : e.actions.map((e) => /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexcol",
												style: { padding: "0.45rem 0.65rem" },
												children: [/* @__PURE__ */ d("div", {
													className: "flexrow",
													style: { gap: "0.5rem" },
													children: [
														/* @__PURE__ */ u("strong", {
															className: "font-label-medium flex1",
															children: e.name
														}),
														e.crewRequired !== void 0 && /* @__PURE__ */ d("span", {
															className: "pill pill-small",
															children: ["Tripulação: ", e.crewRequired]
														}),
														e.activation && /* @__PURE__ */ u("span", {
															className: "pill pill-small",
															children: e.activation
														})
													]
												}), e.description && /* @__PURE__ */ u("p", {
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
						o === "crew" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "crew",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("div", {
									className: "tidy-table-container",
									children: [/* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ d("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ u(Xa, {
													theme: f,
													content: /* @__PURE__ */ u(Ja, {
														title: "Tripulação",
														occupants: g.map((e) => ({
															id: e.id,
															name: e.name,
															role: e.station
														})),
														capacity: e.crewCapacity
													}),
													children: /* @__PURE__ */ u("h3", { children: "Tripulação" })
												}), /* @__PURE__ */ d("span", {
													className: "table-header-count",
													children: [g.length, e.crewCapacity === void 0 ? "" : `/${e.crewCapacity}`]
												})]
											})
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: g.length === 0 ? /* @__PURE__ */ u("div", {
												className: "empty-state-container",
												style: { padding: "0.75rem" },
												children: /* @__PURE__ */ u("span", {
													className: "color-text-lighter",
													children: "Nenhum tripulante designado."
												})
											}) : g.map((e) => /* @__PURE__ */ d("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												onContextMenu: (i) => {
													m(i, hi({
														canEdit: t,
														role: "crew",
														onSwitchRole: n ? () => n(e.id) : void 0,
														onRemove: r ? () => r(e.id) : void 0
													}), f);
												},
												children: [/* @__PURE__ */ u("span", {
													className: "font-label-medium flex1",
													children: e.name
												}), e.station && /* @__PURE__ */ u("span", {
													className: "pill pill-small",
													children: e.station
												})]
											}, e.id))
										})]
									}), /* @__PURE__ */ d("section", {
										className: "tidy-table",
										children: [/* @__PURE__ */ u("header", {
											className: "tidy-table-header-row theme-dark",
											children: /* @__PURE__ */ d("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: [/* @__PURE__ */ u("h3", { children: "Passageiros" }), /* @__PURE__ */ d("span", {
													className: "table-header-count",
													children: [_.length, e.passengerCapacity === void 0 ? "" : `/${e.passengerCapacity}`]
												})]
											})
										}), /* @__PURE__ */ u("div", {
											className: "item-table-body",
											children: _.length === 0 ? /* @__PURE__ */ u("div", {
												className: "empty-state-container",
												style: { padding: "0.75rem" },
												children: /* @__PURE__ */ u("span", {
													className: "color-text-lighter",
													children: "Nenhum passageiro a bordo."
												})
											}) : _.map((e) => /* @__PURE__ */ u("div", {
												className: "tidy-table-row flexrow",
												style: { padding: "0.4rem 0.65rem" },
												children: /* @__PURE__ */ u("span", {
													className: "font-label-medium flex1",
													children: e.name
												})
											}, e.id))
										})]
									})]
								})
							})
						}),
						o === "cargo" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "cargo",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ d("header", {
										className: "tidy-table-header-row theme-dark",
										children: [/* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell header-label-cell primary",
											children: [/* @__PURE__ */ u("h3", { children: "Carga" }), /* @__PURE__ */ u("span", {
												className: "table-header-count",
												children: e.cargo?.length ?? 0
											})]
										}), e.cargoCapacity && /* @__PURE__ */ d("div", {
											className: "tidy-table-header-cell",
											children: [
												e.cargoCapacity.value,
												"/",
												e.cargoCapacity.max,
												" ",
												e.cargoCapacity.units ?? "ton"
											]
										})]
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: !e.cargo || e.cargo.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter",
												children: "Porão vazio."
											})
										}) : e.cargo.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											children: [/* @__PURE__ */ u("span", {
												className: "font-label-medium flex1",
												children: e.name
											}), /* @__PURE__ */ d("span", {
												className: "font-data-medium color-text-lighter",
												children: ["×", e.quantity]
											})]
										}, e.id))
									})]
								})
							})
						}),
						o === "effects" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "effects",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: !e.conditions || e.conditions.length === 0 ? /* @__PURE__ */ u("p", {
									className: "color-text-lighter font-default-medium",
									children: "Nenhuma condição ativa neste veículo."
								}) : /* @__PURE__ */ u("ul", {
									className: "pills",
									children: e.conditions.map((e) => /* @__PURE__ */ u("li", {
										className: "pill pill-medium",
										children: qr(e)
									}, e))
								})
							})
						}),
						o === "description" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ u("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição do veículo."
								})
							})
						}),
						x && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": x.id,
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: x.render?.(v) ?? null
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyFactionSheet.tsx
function ro({ faction: e, isGm: t = !1, onOpenMember: n, onRemoveMember: r, onClose: i, api: a = Nr }) {
	let [o, c] = s("members"), [l, f] = s(a.config.defaultTheme), { openMenu: p } = $();
	jr({
		id: e.id,
		documentName: "Actor",
		type: "faction"
	});
	let m = {
		sheetKind: "faction",
		faction: e,
		isGm: t
	}, h = a.getRegisteredHeaderControls().filter((e) => !e.visible || e.visible(m)), g = a.getRegisteredFactionTabs().filter((e) => !e.enabled || e.enabled(m)), _ = g.find((e) => e.id === o);
	return /* @__PURE__ */ d(Ca, {
		sheetClass: "actor group faction",
		sheetId: e.id,
		title: e.name,
		subtitle: "Facção",
		iconClass: "fas fa-flag",
		theme: l,
		onToggleTheme: () => {
			f((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		headerControls: h,
		controlContext: m,
		onClose: i,
		children: [/* @__PURE__ */ d("header", {
			className: "sheet-header flexcol theme-dark",
			children: [/* @__PURE__ */ u("div", {
				className: "sheet-header-content flexrow",
				style: {
					padding: "0.5rem 1rem",
					gap: "0.75rem"
				},
				children: /* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					children: [/* @__PURE__ */ u("h1", {
						className: "actor-name",
						style: { margin: 0 },
						children: /* @__PURE__ */ u("span", { children: e.name })
					}), e.motto && /* @__PURE__ */ d("span", {
						className: "font-default-small color-text-gold",
						style: { fontStyle: "italic" },
						children: [
							"“",
							e.motto,
							"”"
						]
					})]
				})
			}), /* @__PURE__ */ u("div", {
				className: "tabs-row",
				children: /* @__PURE__ */ d("nav", {
					className: "tidy-tabs actor-tabs",
					role: "tablist",
					"aria-label": "Seções da facção",
					children: [
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "members",
							className: `item${o === "members" ? " active" : ""}`,
							onClick: () => {
								c("members");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-users" }), /* @__PURE__ */ d("span", {
								className: "tab-title",
								children: [
									"Membros (",
									e.members.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === "description",
							className: `item${o === "description" ? " active" : ""}`,
							onClick: () => {
								c("description");
							},
							children: [/* @__PURE__ */ u("i", { className: "fas fa-book-open" }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: "Descrição"
							})]
						}),
						g.map((e) => /* @__PURE__ */ d("button", {
							type: "button",
							role: "tab",
							"aria-selected": o === e.id,
							className: `item${o === e.id ? " active" : ""}`,
							onClick: () => {
								c(e.id);
							},
							children: [e.iconClass && /* @__PURE__ */ u("i", { className: e.iconClass }), /* @__PURE__ */ u("span", {
								className: "tab-title",
								children: e.title
							})]
						}, e.id))
					]
				})
			})]
		}), /* @__PURE__ */ u("div", {
			className: "sheet-body",
			children: /* @__PURE__ */ u("div", {
				className: "main-content",
				children: /* @__PURE__ */ d("div", {
					className: "tidy-tab-contents",
					children: [
						o === "members" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "members",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ d("section", {
									className: "tidy-table",
									children: [/* @__PURE__ */ d("header", {
										className: "tidy-table-header-row theme-dark",
										children: [
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell header-label-cell primary",
												children: /* @__PURE__ */ u("h3", { children: "Membros" })
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "8rem",
													justifyContent: "center"
												},
												children: "Patente"
											}),
											/* @__PURE__ */ u("div", {
												className: "tidy-table-header-cell",
												style: {
													width: "5rem",
													justifyContent: "flex-end"
												},
												children: "Renome"
											})
										]
									}), /* @__PURE__ */ u("div", {
										className: "item-table-body",
										children: e.members.length === 0 ? /* @__PURE__ */ u("div", {
											className: "empty-state-container",
											style: { padding: "1rem" },
											children: /* @__PURE__ */ u("span", {
												className: "color-text-lighter",
												children: "Nenhum membro listado."
											})
										}) : e.members.map((e) => /* @__PURE__ */ d("div", {
											className: "tidy-table-row flexrow",
											style: { padding: "0.4rem 0.65rem" },
											onContextMenu: (i) => {
												p(i, pi({
													canEdit: t,
													onOpenSheet: n ? () => n(e.id) : void 0,
													onRemoveMember: r ? () => r(e.id) : void 0
												}), l);
											},
											children: [
												/* @__PURE__ */ u("div", {
													className: "flex1",
													children: n ? /* @__PURE__ */ u("button", {
														type: "button",
														className: "unbutton font-label-medium color-text-default",
														onClick: () => {
															n(e.id);
														},
														children: e.name
													}) : /* @__PURE__ */ u("span", {
														className: "font-label-medium",
														children: e.name
													})
												}),
												/* @__PURE__ */ u("span", {
													className: "font-default-small color-text-lighter",
													style: {
														width: "8rem",
														textAlign: "center"
													},
													children: e.rank ?? "—"
												}),
												/* @__PURE__ */ u("span", {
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
						o === "description" && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": "description",
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: /* @__PURE__ */ u("p", {
									className: "font-default-longform color-text-default",
									style: { whiteSpace: "pre-wrap" },
									children: e.description && e.description.trim() !== "" ? e.description : "Sem descrição da facção."
								})
							})
						}),
						_ && /* @__PURE__ */ u("div", {
							className: "tidy-tab active",
							"data-tab": _.id,
							children: /* @__PURE__ */ u("div", {
								className: "tab-content",
								children: _.render?.(m) ?? null
							})
						})
					]
				})
			})
		})]
	});
}
// src/projeto-rpg/sheets/TidyActorLimitedSheet.tsx
function io({ actor: e, onClose: t, api: n = Nr }) {
	let [r, i] = s(n.config.defaultTheme);
	return /* @__PURE__ */ u(Ca, {
		sheetClass: "actor limited",
		title: e.name,
		subtitle: e.subtitle ?? "Visualização Limitada",
		iconClass: "fas fa-user",
		theme: r,
		onToggleTheme: () => {
			i((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: t,
		children: /* @__PURE__ */ u("div", {
			className: "sheet-body",
			style: {
				padding: "1rem",
				overflowY: "auto"
			},
			children: /* @__PURE__ */ d("div", {
				className: "flexrow",
				style: {
					gap: "1.25rem",
					alignItems: "flex-start"
				},
				children: [/* @__PURE__ */ u("div", {
					className: "actor-image round",
					style: {
						width: "9rem",
						height: "9rem",
						flexShrink: 0,
						overflow: "hidden",
						borderRadius: "8px"
					},
					children: e.image ? /* @__PURE__ */ u("img", {
						src: e.image,
						alt: e.name,
						style: {
							width: "100%",
							height: "100%",
							objectFit: "cover"
						}
					}) : /* @__PURE__ */ u("div", {
						className: "portrait-placeholder",
						children: /* @__PURE__ */ u("i", { className: "fas fa-user" })
					})
				}), /* @__PURE__ */ d("div", {
					className: "flexcol flex1",
					style: { gap: "0.75rem" },
					children: [
						/* @__PURE__ */ d("div", { children: [/* @__PURE__ */ u("h1", {
							className: "actor-name",
							style: { margin: 0 },
							children: e.name
						}), e.subtitle && /* @__PURE__ */ u("p", {
							className: "font-label-medium color-text-gold",
							style: { margin: "0.25rem 0 0" },
							children: e.subtitle
						})] }),
						e.appearance && /* @__PURE__ */ d("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ u("h4", {
								className: "font-title-small color-text-gold",
								children: "Aparência"
							}), /* @__PURE__ */ u("p", {
								className: "font-default-longform color-text-default",
								style: {
									margin: 0,
									whiteSpace: "pre-wrap"
								},
								children: e.appearance
							})]
						}),
						/* @__PURE__ */ d("div", {
							className: "tidy5e-embedded-panel",
							children: [/* @__PURE__ */ u("h4", {
								className: "font-title-small color-text-gold",
								children: "Biografia"
							}), /* @__PURE__ */ u("p", {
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
function ao({ title: e, subtitle: t, iconClass: n = "fas fa-window-maximize", confirmLabel: r, cancelLabel: i = "Fechar", onConfirm: a, onClose: o, api: c = Nr, children: l }) {
	let [f, p] = s(c.config.defaultTheme);
	return /* @__PURE__ */ d(Ca, {
		sheetClass: "dialog",
		title: e,
		subtitle: t,
		iconClass: n,
		theme: f,
		onToggleTheme: () => {
			p((e) => e === "theme-dark" ? "theme-light" : "theme-dark");
		},
		onClose: o,
		children: [/* @__PURE__ */ u("div", {
			className: "sheet-body",
			style: {
				padding: "1rem",
				overflowY: "auto",
				flex: "1 1 0%"
			},
			children: l
		}), /* @__PURE__ */ d("footer", {
			className: "sheet-footer flexrow",
			style: {
				padding: "0.6rem 1rem",
				justifyContent: "flex-end",
				gap: "0.5rem",
				borderTop: "1px solid rgba(159, 146, 117, 0.25)"
			},
			children: [/* @__PURE__ */ u("button", {
				type: "button",
				className: "button button-secondary button-small",
				onClick: o,
				children: i
			}), a && r && /* @__PURE__ */ u("button", {
				type: "button",
				className: "button button-primary button-small",
				onClick: a,
				children: r
			})]
		})]
	});
}
function oo({ entry: e, canEdit: t = !0, onSave: n, onDelete: r, onClose: i }) {
	let [a, o] = s(e.title), [c, l] = s(e.content);
	return /* @__PURE__ */ u(ao, {
		title: a || "Anotação",
		subtitle: "Diário",
		iconClass: "fas fa-book-open",
		confirmLabel: t ? "Salvar" : void 0,
		onConfirm: t ? () => {
			n({
				...e,
				title: a.trim() || "Sem título",
				content: c,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}), i();
		} : void 0,
		onClose: i,
		children: /* @__PURE__ */ d("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [
				/* @__PURE__ */ d("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ u("span", {
						className: "font-label-medium color-text-gold",
						children: "Título"
					}), /* @__PURE__ */ u("input", {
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
				/* @__PURE__ */ d("label", {
					className: "flexcol",
					style: { gap: "0.25rem" },
					children: [/* @__PURE__ */ u("span", {
						className: "font-label-medium color-text-gold",
						children: "Conteúdo"
					}), /* @__PURE__ */ u("textarea", {
						rows: 14,
						disabled: !t,
						value: c,
						onChange: (e) => {
							l(e.target.value);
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
				t && r && /* @__PURE__ */ u("div", { children: /* @__PURE__ */ d("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						r(), i();
					},
					children: [/* @__PURE__ */ u("i", { className: "fas fa-trash" }), " Excluir Anotação"]
				}) })
			]
		})
	});
}
function so({ itemName: e, currentSection: t, availableSections: n, onSelectSection: r, onClose: i }) {
	let [a, o] = s(t ?? "");
	return /* @__PURE__ */ u(ao, {
		title: "Escolher Seção",
		subtitle: e,
		iconClass: "fas fa-folder-open",
		confirmLabel: "Aplicar",
		onConfirm: () => {
			r(a.trim() === "" ? null : a.trim()), i();
		},
		onClose: i,
		children: /* @__PURE__ */ d("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [/* @__PURE__ */ d("label", {
				className: "flexcol",
				style: { gap: "0.25rem" },
				children: [/* @__PURE__ */ u("span", {
					className: "font-label-medium color-text-gold",
					children: "Seção personalizada (vazio = padrão)"
				}), /* @__PURE__ */ u("input", {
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
			}), n.length > 0 && /* @__PURE__ */ d("div", {
				className: "flexcol",
				style: { gap: "0.35rem" },
				children: [/* @__PURE__ */ u("span", {
					className: "font-label-small color-text-lighter",
					children: "Seções existentes"
				}), /* @__PURE__ */ d("div", {
					className: "flexrow",
					style: {
						gap: "0.35rem",
						flexWrap: "wrap"
					},
					children: [n.map((e) => /* @__PURE__ */ u("button", {
						type: "button",
						className: `button button-small ${a === e ? "button-primary" : "button-secondary"}`,
						onClick: () => {
							o(e);
						},
						children: e
					}, e)), /* @__PURE__ */ u("button", {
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
function co({ className: e, currentFormula: t, derivedValue: n, onSave: r, onClose: i }) {
	let [a, o] = s(t);
	return /* @__PURE__ */ u(ao, {
		title: "Máximo de Magias Preparadas",
		subtitle: e,
		iconClass: "fas fa-wand-sparkles",
		confirmLabel: "Salvar",
		onConfirm: () => {
			r(a.trim()), i();
		},
		onClose: i,
		children: /* @__PURE__ */ d("div", {
			className: "flexcol",
			style: { gap: "0.75rem" },
			children: [/* @__PURE__ */ d("p", {
				className: "font-default-small color-text-lighter",
				style: { margin: 0 },
				children: [
					"Valor calculado pelas regras: ",
					/* @__PURE__ */ u("strong", { children: n }),
					". Informe uma fórmula ou número personalizado (deixe em branco para usar o valor padrão)."
				]
			}), /* @__PURE__ */ u("input", {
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
function lo() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID().replaceAll("-", "").slice(0, 16) : Math.random().toString(36).slice(2, 18);
}
var uo = class e {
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
		let n = {
			documentNames: void 0,
			filter: void 0,
			filterMode: "basic",
			id: lo(),
			name: t,
			isWorldDefault: !1,
			settings: {},
			sort: 0,
			types: void 0
		};
		if (e.version === 1 && "variables" in e && e.variables) {
			let t = e.variables["--t5e-primary-accent-color"] ?? "";
			return {
				...n,
				settings: { ...t ? { accentColor: t } : {} }
			};
		}
		if (e.version === 2) {
			let { version: t, ...r } = e;
			return {
				...n,
				settings: { ...r }
			};
		}
		if (e.version === 3) {
			let { version: t, ...r } = e;
			return {
				...n,
				...r,
				id: r.id || n.id,
				settings: { ...r.settings ?? {} }
			};
		}
	}
	static serializeTheme(t) {
		let n = "settings" in t ? t : {
			filterMode: "basic",
			id: lo(),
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
		fo(`${n}${m.THEME_EXTENSION_WITH_DOT}`, r);
	}
	static downloadBundle(t, n = "themes") {
		let r = e.serializeBundle(t);
		fo(`${n}${m.THEME_BUNDLE_EXTENSION_WITH_DOT}`, r);
	}
};
function fo(e, t) {
	if (typeof document > "u") return;
	let n = new Blob([t], { type: "application/json;charset=utf-8" }), r = URL.createObjectURL(n), i = document.createElement("a");
	i.href = r, i.download = e, document.body.appendChild(i), i.click(), document.body.removeChild(i), URL.revokeObjectURL(r);
}
// src/projeto-rpg/applications/SettingsDialogs.tsx
function po({ doc: e, sheetTitle: t, onClose: n }) {
	let r = Y.getSheetThemeSettings({ doc: e }), [i, a] = s(r), o = vr(i.accentColor), c = (e, t) => {
		a((n) => ({
			...n,
			[e]: t
		}));
	};
	return /* @__PURE__ */ u(ao, {
		title: "Configurações da Ficha",
		subtitle: t,
		iconClass: "fas fa-palette",
		confirmLabel: "Salvar Tema",
		onConfirm: () => {
			Y.saveSheetThemeSettings(e, i), n();
		},
		onClose: n,
		children: /* @__PURE__ */ d("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ d("div", {
					className: "tidy5e-embedded-panel flexcol",
					style: { gap: "0.6rem" },
					children: [/* @__PURE__ */ u("h4", {
						className: "font-title-small color-text-gold",
						children: "Cor de Destaque (Theme 3.0)"
					}), /* @__PURE__ */ d("div", {
						className: "flexrow",
						style: { gap: "0.6rem" },
						children: [
							/* @__PURE__ */ u("input", {
								type: "color",
								"aria-label": "Seletor de cor de destaque",
								value: i.accentColor.startsWith("#") ? i.accentColor : "#741b2b",
								onChange: (e) => {
									c("accentColor", e.target.value);
								},
								style: {
									width: "3rem",
									height: "2rem",
									padding: 0,
									cursor: "pointer"
								}
							}),
							/* @__PURE__ */ u("input", {
								type: "text",
								className: "flex1",
								value: i.accentColor,
								onChange: (e) => {
									c("accentColor", e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.35rem 0.5rem"
								}
							}),
							/* @__PURE__ */ d("span", {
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
				/* @__PURE__ */ d("div", {
					className: "tidy5e-embedded-panel flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ u("h4", {
							className: "font-title-small color-text-gold",
							children: "Cabeçalho & Retrato"
						}),
						/* @__PURE__ */ u(Li, {
							checked: i.useHeaderBackground,
							label: "Usar imagem de fundo no cabeçalho",
							onChange: (e) => {
								c("useHeaderBackground", e);
							}
						}),
						/* @__PURE__ */ d("label", {
							className: "flexcol",
							style: { gap: "0.25rem" },
							children: [/* @__PURE__ */ u("span", {
								className: "font-label-small color-text-lighter",
								children: "URL da imagem de cabeçalho"
							}), /* @__PURE__ */ u("input", {
								type: "text",
								placeholder: "vtt-asset://... ou caminho relativo",
								value: i.actorHeaderBackground,
								onChange: (e) => {
									c("actorHeaderBackground", e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.35rem 0.5rem"
								}
							})]
						}),
						/* @__PURE__ */ d("label", {
							className: "flexrow",
							style: {
								justifyContent: "space-between",
								gap: "0.5rem"
							},
							children: [/* @__PURE__ */ u("span", {
								className: "font-label-medium",
								children: "Formato do Retrato"
							}), /* @__PURE__ */ u("select", {
								value: i.portraitShape ?? "round",
								onChange: (e) => {
									c("portraitShape", e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.3rem 0.5rem"
								},
								children: kr.getActorPortraitShapes().map((e) => /* @__PURE__ */ u("option", {
									value: e,
									children: e
								}, e))
							})]
						})
					]
				}),
				/* @__PURE__ */ u("div", { children: /* @__PURE__ */ d("button", {
					type: "button",
					className: "button button-secondary button-small",
					onClick: () => {
						Y.clearSheetThemeSettings(e), a(Y.getWorldTheme(e));
					},
					children: [/* @__PURE__ */ u("i", { className: "fas fa-rotate-left" }), " Restaurar Padrão da Mesa"]
				}) })
			]
		})
	});
}
function mo({ onClose: e }) {
	let t = T(), [n, r] = s("general"), [i, a] = s(() => Object.values(Y.getWorldThemes()).sort((e, t) => e.sort - t.sort)), [o, c] = s(""), [l, f] = s("#741b2b"), { openMenu: p } = $(), m = () => {
		a(Object.values(Y.getWorldThemes()).sort((e, t) => e.sort - t.sort));
	};
	return /* @__PURE__ */ u(ao, {
		title: "Configurações Globais Tidy 5e",
		subtitle: "Mesa & Preferências",
		iconClass: "fas fa-gears",
		onClose: e,
		children: /* @__PURE__ */ d("div", {
			className: "flexcol",
			style: { gap: "0.85rem" },
			children: [
				/* @__PURE__ */ d("div", {
					className: "flexrow",
					style: { gap: "0.4rem" },
					children: [/* @__PURE__ */ d("button", {
						type: "button",
						className: `button button-small ${n === "general" ? "button-primary" : "button-secondary"}`,
						onClick: () => {
							r("general");
						},
						children: [/* @__PURE__ */ u("i", { className: "fas fa-sliders" }), " Geral"]
					}), /* @__PURE__ */ d("button", {
						type: "button",
						className: `button button-small ${n === "themes" ? "button-primary" : "button-secondary"}`,
						onClick: () => {
							r("themes");
						},
						children: [
							/* @__PURE__ */ u("i", { className: "fas fa-palette" }),
							" Temas da Mesa (",
							i.length,
							")"
						]
					})]
				}),
				n === "general" && /* @__PURE__ */ d("div", {
					className: "tidy5e-embedded-panel flexcol",
					style: { gap: "0.6rem" },
					children: [
						/* @__PURE__ */ u(Li, {
							checked: t.useContextMenu,
							label: "Ativar menus de contexto com botão direito",
							onChange: (e) => {
								w.set("useContextMenu", e);
							}
						}),
						/* @__PURE__ */ u(Li, {
							checked: t.swapAbilityScoreAndBonus,
							label: "Inverter posição de Valor e Modificador nos atributos",
							onChange: (e) => {
								w.set("swapAbilityScoreAndBonus", e);
							}
						}),
						/* @__PURE__ */ u(Li, {
							checked: t.applyThemeToEmbeddedDocuments,
							label: "Herdar tema da ficha para documentos embutidos (itens/magias)",
							onChange: (e) => {
								w.set("applyThemeToEmbeddedDocuments", e);
							}
						}),
						/* @__PURE__ */ u(Li, {
							checked: t.referenceTooltipCondition,
							label: "Exibir tooltips de referência em condições",
							onChange: (e) => {
								w.set("referenceTooltipCondition", e);
							}
						}),
						/* @__PURE__ */ u(Li, {
							checked: t.actionListIncludeConsumables,
							label: "Incluir consumíveis na aba de Ações",
							onChange: (e) => {
								w.set("actionListIncludeConsumables", e);
							}
						}),
						/* @__PURE__ */ u("div", {
							style: { marginTop: "0.5rem" },
							children: /* @__PURE__ */ d("button", {
								type: "button",
								className: "button button-secondary button-small",
								onClick: () => {
									w.reset();
								},
								children: [/* @__PURE__ */ u("i", { className: "fas fa-rotate-left" }), " Restaurar Padrões"]
							})
						})
					]
				}),
				n === "themes" && /* @__PURE__ */ d("div", {
					className: "flexcol",
					style: { gap: "0.75rem" },
					children: [/* @__PURE__ */ d("div", {
						className: "tidy5e-embedded-panel flexrow",
						style: {
							gap: "0.5rem",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ u("input", {
								type: "color",
								value: l,
								onChange: (e) => {
									f(e.target.value);
								},
								style: {
									width: "2.5rem",
									height: "1.85rem",
									padding: 0
								}
							}),
							/* @__PURE__ */ u("input", {
								type: "text",
								className: "flex1",
								placeholder: "Nome do novo tema da mesa…",
								value: o,
								onChange: (e) => {
									c(e.target.value);
								},
								style: {
									background: "rgba(0,0,0,0.22)",
									border: "1px solid rgba(159, 146, 117, 0.35)",
									borderRadius: "4px",
									padding: "0.3rem 0.5rem"
								}
							}),
							/* @__PURE__ */ d("button", {
								type: "button",
								className: "button button-primary button-small",
								onClick: () => {
									let e = o.trim() || `Tema ${i.length + 1}`, t = {
										id: `theme-${Date.now()}`,
										name: e,
										isWorldDefault: i.length === 0,
										sort: i.length,
										filterMode: "basic",
										settings: { accentColor: l }
									};
									Y.upsertWorldTheme(t), c(""), m();
								},
								children: [/* @__PURE__ */ u("i", { className: "fas fa-plus" }), " Criar Tema"]
							}),
							/* @__PURE__ */ d("label", {
								className: "button button-secondary button-small",
								style: { cursor: "pointer" },
								children: [
									/* @__PURE__ */ u("i", { className: "fas fa-file-import" }),
									" Importar",
									/* @__PURE__ */ u("input", {
										type: "file",
										accept: ".tidy5e-theme,.tidy5e-themes,.json",
										style: { display: "none" },
										onChange: (e) => {
											let t = e.target.files?.[0];
											t && uo.importFromFile(t).then((e) => {
												e && (Y.upsertWorldTheme(e), m());
											});
										}
									})
								]
							})
						]
					}), /* @__PURE__ */ d("section", {
						className: "tidy-table",
						children: [/* @__PURE__ */ u("header", {
							className: "tidy-table-header-row theme-dark",
							children: /* @__PURE__ */ u("div", {
								className: "tidy-table-header-cell header-label-cell primary",
								children: /* @__PURE__ */ u("h3", { children: "Temas Configurados" })
							})
						}), /* @__PURE__ */ u("div", {
							className: "item-table-body",
							children: i.length === 0 ? /* @__PURE__ */ u("div", {
								className: "empty-state-container",
								style: { padding: "0.75rem" },
								children: /* @__PURE__ */ u("span", {
									className: "color-text-lighter font-default-small",
									children: "Nenhum tema personalizado cadastrado."
								})
							}) : i.map((e) => /* @__PURE__ */ d("div", {
								className: "tidy-table-row flexrow",
								style: {
									padding: "0.4rem 0.65rem",
									gap: "0.5rem"
								},
								onContextMenu: (n) => {
									p(n, gi({
										isWorldDefault: e.isWorldDefault,
										onEdit: () => {},
										onExport: () => {
											uo.downloadTheme(e, e.name || "theme");
										},
										onSetDefault: () => {
											let t = Y.getWorldThemes();
											for (let n of Object.values(t)) n.isWorldDefault = n.id === e.id;
											Y.saveWorldThemes(t), m();
										},
										onDelete: () => {
											Y.removeWorldTheme(e.id), m();
										}
									}), t.colorScheme);
								},
								children: [
									/* @__PURE__ */ u("span", { style: {
										width: "1rem",
										height: "1rem",
										borderRadius: "50%",
										background: e.settings.accentColor ?? "#741b2b",
										border: "1px solid rgba(255,255,255,0.35)"
									} }),
									/* @__PURE__ */ u("span", {
										className: "font-label-medium flex1",
										children: e.name
									}),
									e.isWorldDefault && /* @__PURE__ */ u("span", {
										className: "pill pill-small color-text-gold",
										children: "Padrão"
									}),
									/* @__PURE__ */ u("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Exportar tema",
										onClick: () => {
											uo.downloadTheme(e, e.name || "theme");
										},
										children: /* @__PURE__ */ u("i", { className: "fas fa-file-export color-text-lighter" })
									}),
									/* @__PURE__ */ u("button", {
										type: "button",
										className: "button button-borderless button-icon-only",
										title: "Excluir tema",
										onClick: () => {
											Y.removeWorldTheme(e.id), m();
										},
										children: /* @__PURE__ */ u("i", { className: "fas fa-trash color-text-lighter" })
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
function ho(e) {
	return e === null || e !== !0 && null;
}
function go(e) {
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
function _o(e) {
	let [n, r] = s(""), [i, o] = s({}), [c, l] = s(e.initialSort ?? "manual");
	return {
		search: n,
		setSearch: r,
		filterStates: i,
		toggleFilter: t((e) => {
			o((t) => ({
				...t,
				[e]: ho(t[e] ?? null)
			}));
		}, []),
		clearFilters: t(() => {
			r(""), o({});
		}, []),
		activeFilterCount: a(() => Object.values(i).filter((e) => e !== null).length, [i]),
		sortMode: c,
		setSortMode: l,
		visibleItems: a(() => go({
			items: e.items,
			search: n,
			getSearchText: e.getSearchText,
			filters: e.filters,
			filterStates: i,
			sortMode: c,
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
			n,
			i,
			c
		])
	};
}
export { Pr as ABILITIES, X as ABILITY_LABEL, Pi as ActionsTab, ea as AttributesTab, Ba as AttunementSummaryTooltip, sr as BASE_CARD_COLOR, or as BASE_THEME_FOREGROUNDS, ia as BastionTab, ca as BiographyTab, Br as CONDITION_LABEL, Ri as CollapsibleSection, Va as ContainerCapacityTooltip, zr as DAMAGE_LABEL, S as DEFAULT_TIDY_SETTINGS, ao as DocumentSheetDialog, xi as EMPTY_BIO_STUB, la as EffectsTab, ua as FeaturesTab, Hi as FiligreeDivider, y as FoundryBridgeAdapter, Ha as GroupAbilityTooltip, Ua as GroupMemberHpTooltip, Wa as GroupSkillTooltip, Ga as GroupToolTooltip, Ka as GroupTraitTooltip, Aa as ITEM_SUBTYPE_FIELDS, zi as InlineDrawer, ma as InventoryTab, ja as ItemSubtypeDetails, oo as JournalEntryDialog, ga as JournalTab, qa as ListItemsTooltip, Lr as MAX_EXHAUSTION_LEVEL, co as MaxPreparedSpellsDialog, Fi as MeterBar, Ja as OccupantSummaryTooltip, Bi as PillList, Vi as PinCard, Ii as PipTracker, Mr as ProjetoRpgTidyApi, Vr as SENSE_LABEL, Hr as SIZE_LABEL, Fr as SKILLS, Rr as SKILL_LABEL, Ui as SearchActionBar, so as SectionSelectorDialog, Ca as SheetWindow, _a as SpellbookTab, Ir as TABLE_CONDITIONS, rr as TEXT_COLOR_DARK, nr as TEXT_COLOR_LIGHT, ar as THEME_CLASS_DARK, ir as THEME_CLASS_LIGHT, Pa as TIDY_DRAG_MIME, uo as ThemeImportService, wr as ThemeStylesProvider, io as TidyActorLimitedSheet, Sa as TidyCharacterSheet, Qa as TidyContainerSheet, ii as TidyContextMenuProvider, to as TidyEncounterSheet, ro as TidyFactionSheet, $a as TidyGroupSheet, ni as TidyHeader, Na as TidyItemSheet, ka as TidyNpcSheet, C as TidySettingsStore, po as TidySheetSettingsDialog, yi as TidySidebar, kr as TidyThemeEngine, Li as TidyToggle, Xa as TidyTooltip, no as TidyVehicleSheet, mo as TidyWorldSettingsDialog, Ya as WeightDistributionTooltip, go as applyTableFiltersAndSort, Zr as availableHitDice, Ci as buildAbilities, si as buildActivityContextMenu, oi as buildEffectContextMenu, mi as buildEncounterMemberContextMenu, fi as buildFacilityContextMenu, li as buildFavoriteContextMenu, pi as buildGroupMemberContextMenu, ai as buildItemContextMenu, di as buildJournalContextMenu, ui as buildSectionContextMenu, Ei as buildSenses, ci as buildSkillRollContextMenu, wi as buildSkills, Ti as buildSpeeds, Di as buildSubtitleClasses, hi as buildVehicleMemberContextMenu, gi as buildWorldThemeContextMenu, br as checkContrastBoth, $r as combatantOptions, Oi as computeHitDiceSummary, ki as computeHpSummary, qr as conditionLabel, ji as createDefaultRoller, La as createDragHandlers, Ra as createDropZoneHandlers, Ni as createTidyActions, _ as createWindowVttBridge, Xr as currentHitPoints, ho as cycleTriState, Kr as damageLabel, cr as deriveDarkerAccent, Qr as formatVisionSummary, vr as getColorWithContrast, yr as getForegroundAtContrast, Z as humanizeId, Wr as isTableCondition, qi as loadCustomSections, Zi as loadSheetPins, Q as nameOf, Ia as parseDragPayload, za as reorderArray, Si as resolveCharacterPortrait, Ai as resolveHeaderMetadata, Gi as resolveVisibleColumns, Ji as saveCustomSections, Jr as senseLabel, Fa as serializeDragPayload, Gr as signed, Yr as sizeLabel, bi as splitModifier, Nr as tidy5eProjetoRpgApi, w as tidySettingsStore, Y as tidyThemeEngine, Yi as useCustomSections, $i as useExpansionTracker, Wi as useResizeWidth, Qi as useSheetPins, _o as useTableFilterSort, $ as useTidyContextMenu, ee as useTidySetting, T as useTidySettings, jr as useTidyTheme };

//# sourceMappingURL=tidy-5e-projeto-rpg.js.map