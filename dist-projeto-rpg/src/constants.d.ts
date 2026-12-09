export declare const CONSTANTS: {
    readonly MODULE_ID: "tidy5e-sheet";
    readonly DND5E_SYSTEM_ID: "dnd5e";
    readonly SYSTEM_FLAG_ADVANCEMENT_ORIGIN: "advancementOrigin";
    readonly SYSTEM_FLAG_PATH_ADVANCEMENT_ORIGIN: "flags.dnd5e.advancementOrigin";
    readonly SYSTEM_FLAG_SHOW_TOKEN_PORTRAIT: "showTokenPortrait";
    readonly SYSTEM_SETTING_BASTION_CONFIGURATION: "bastionConfiguration";
    readonly SYSTEM_SETTING_CURRENCY_WEIGHT: "currencyWeight";
    readonly SYSTEM_SETTING_LEVELING_MODE: "levelingMode";
    readonly SYSTEM_SETTING_LEVELING_MODE_NO_XP: "noxp";
    readonly SYSTEM_SETTING_LEVELING_MODE_XP: "xp";
    readonly SYSTEM_SETTING_LEVELING_MODE_XP_BOONS: "xpBoons";
    readonly SYSTEM_SETTING_DEFAULT_SKILLS: "defaultSkills";
    readonly COLUMN_KEY_ROW_ACTIONS: "actions";
    readonly COLUMN_SPEC_SECTION_KEY_DEFAULT: "tidy5eDefault";
    readonly COLUMN_SPEC_TAB_KEY_DEFAULT: "tidy5eDefault";
    readonly COLUMN_SPEC_TYPE_KEY_DEFAULT: "tidy5eDefault";
    readonly SECTION_KEY_ASSIGNED: "assigned";
    readonly SECTION_KEY_UNASSIGNED: "unassigned";
    readonly SECTION_KEY_PASSENGERS: "passengers";
    readonly DOCUMENT_NAME_ACTOR: "Actor";
    readonly DOCUMENT_NAME_ACTIVE_EFFECT: "ActiveEffect";
    readonly DOCUMENT_NAME_ACTIVITY: "Activity";
    readonly DOCUMENT_NAME_ADVANCEMENT: "Advancement";
    readonly DOCUMENT_NAME_FOLDER: "Folder";
    readonly DOCUMENT_NAME_ITEM: "Item";
    readonly VISIBILITY_LEVEL_GM: number;
    readonly ACTIVITY_TYPE_CAST: "cast";
    readonly ACTIVITY_TYPE_SAVE: "save";
    readonly ADVANCEMENT_CLASS_RESTRICTION_PRIMARY: "primary";
    readonly ADVANCEMENT_CLASS_RESTRICTION_SECONDARY: "secondary";
    readonly ADVANCEMENT_CONFIGURATION_FULL: "full";
    readonly ADVANCEMENT_CONFIGURATION_PARTIAL: "partial";
    readonly ADVANCEMENT_LEVEL_UNCONFIGURED: "unconfigured";
    readonly ADVANCEMENT_LEVEL_ZERO: "0";
    readonly ATTUNEMENT_OPTIONAL: "optional";
    readonly ATTUNEMENT_REQUIRED: "required";
    readonly COLUMN_PRIMARY_MIN_WIDTH_REMS: 12.5;
    readonly SECTION_TYPE_ACTIVITY: "activity";
    readonly SECTION_TYPE_CARGO: "cargo";
    readonly SECTION_TYPE_CUSTOM: "custom";
    readonly SECTION_TYPE_EFFECT: "effect";
    readonly SECTION_TYPE_FACILITY: "facility";
    readonly SECTION_TYPE_FEATURE: "feature";
    readonly SECTION_TYPE_INVENTORY: "inventory";
    readonly SECTION_TYPE_CREW: "crew";
    readonly SECTION_TYPE_PASSENGERS: "passengers";
    readonly SECTION_TYPE_DRAFT_ANIMALS: "draft";
    readonly SECTION_TYPE_SPELLBOOK: "spellbook";
    readonly FILTER_ACTIVATION_COST_ACTION: "activationCostAction";
    readonly FILTER_ACTIVATION_COST_BONUS: "activationCostBonus";
    readonly FILTER_ACTIVATION_COST_REACTION: "activationCostReaction";
    readonly FILTER_ACTIVATION_COST_LEGENDARY: "activationCostLegendary";
    readonly FILTER_ACTIVATION_COST_MYTHIC: "activationCostMythic";
    readonly FILTER_ACTIVATION_COST_LAIR: "activationCostLair";
    readonly FILTER_ACTIVATION_COST_CREW: "activationCostCrew";
    readonly FILTER_ACTIVATION_COST_SPECIAL: "activationCostSpecial";
    readonly FILTER_ACTIVATION_COST_OTHER: "activationCostOther";
    readonly FILTER_MAGICAL: "magical";
    readonly FILTER_RITUAL: "ritual";
    readonly FILTER_CONCENTRATION: "concentration";
    readonly FILTER_VERBAL: "verbal";
    readonly FILTER_SOMATIC: "somatic";
    readonly FILTER_MATERIAL: "material";
    readonly FILTER_PREPARED: "prepared";
    readonly FILTER_CAN_CAST_SPELL: "canCastSpell";
    readonly FILTER_CAN_USE: "canUse";
    readonly FILTER_EQUIPPED: "equipped";
    readonly FLAG_TYPE_TIDY_JOURNAL: "Tidy5eJournal";
    readonly HABITAT_TYPE_ANY: "any";
    readonly EFFECT_TYPE_BASE: "base";
    readonly EFFECT_TYPE_ENCHANTMENT: "enchantment";
    readonly ITEM_CAPACITY_TYPE_ITEMS: "items";
    readonly ITEM_CAPACITY_TYPE_WEIGHT: "weight";
    readonly ITEM_SORT_GROUP_KEY_ALPHABETICAL: "a";
    readonly ITEM_SORT_GROUP_KEY_MANUAL: "m";
    readonly ITEM_SORT_GROUP_KEY_PRIORITY: "priority";
    readonly ITEM_SORT_GROUP_KEY_EQUIPPED: "equipped";
    readonly ITEM_SORT_GROUP_KEY_PREPARED: "prepared";
    readonly ITEM_SORT_METHOD_KEY_ALPHABETICAL_ASCENDING: "a";
    readonly ITEM_SORT_METHOD_KEY_ALPHABETICAL_DESCENDING: "d";
    readonly ITEM_SORT_METHOD_KEY_EQUIPPED: "equipped";
    readonly ITEM_SORT_METHOD_KEY_MANUAL: "m";
    readonly ITEM_SORT_METHOD_KEY_PREPARED: "prepared";
    readonly ITEM_SORT_METHOD_KEY_PRIORITY: "priority";
    readonly ITEM_TYPE_BACKGROUND: "background";
    readonly ITEM_TYPE_CLASS: "class";
    readonly ITEM_TYPE_CONSUMABLE: "consumable";
    readonly ITEM_TYPE_CONTAINER: "container";
    readonly ITEM_TYPE_EQUIPMENT: "equipment";
    readonly ITEM_TYPE_FACILITY: "facility";
    readonly ITEM_TYPE_FEAT: "feat";
    readonly ITEM_TYPE_LOOT: "loot";
    readonly ITEM_TYPE_RACE: "race";
    readonly ITEM_TYPE_RENOWN: "renown";
    readonly ITEM_TYPE_SPELL: "spell";
    readonly ITEM_TYPE_SUBCLASS: "subclass";
    readonly ITEM_TYPE_TOOL: "tool";
    readonly ITEM_TYPE_WEAPON: "weapon";
    readonly ITEM_SUBTYPE_SIEGE_WEAPON: "siege";
    readonly ITEM_SUBTYPE_VEHICLE_EQUIPMENT: "vehicle";
    readonly ITEM_SYSTEM_TYPE_AMMO: "ammo";
    /** Hide container contents from players if container is unidentified. */
    readonly ITEM_PROPERTY_UNIDENTIFIED_CONTENTS: "unidentifiedContents";
    readonly MESSAGE_BUS_COLLAPSE_ALL: "collapse-all";
    readonly MESSAGE_BUS_EXPAND_ALL: "expand-all";
    /**
     * Main button pressed, usually the left button or the un-initialized state
     */
    readonly MOUSE_BUTTON_MAIN: 0;
    /**
     * Auxiliary button pressed, usually the wheel button or the middle button (if present)
     */
    readonly MOUSE_BUTTON_AUXILIARY: 1;
    /**
     * Secondary button pressed, usually the right button
     */
    readonly MOUSE_BUTTON_SECONDARY: 2;
    readonly CONTEXT_MENU_TYPE_ACTIVITIES: "activities";
    readonly CONTEXT_MENU_TYPE_ACTOR_JOURNAL: "actor-journal";
    readonly CONTEXT_MENU_TYPE_DESCRIPTIONS: "descriptions";
    readonly CONTEXT_MENU_TYPE_EFFECTS: "effects";
    readonly CONTEXT_MENU_TYPE_ENCOUNTER_MEMBER: "encounter-member";
    readonly CONTEXT_MENU_TYPE_ENCOUNTER_PLACEHOLDER: "encounter-placeholder";
    readonly CONTEXT_MENU_TYPE_FACILITY_OCCUPANTS: "facility-occupants";
    readonly CONTEXT_MENU_TYPE_GROUP_BASTION_FACILITY: "group-bastion-facility";
    readonly CONTEXT_MENU_TYPE_GROUP_BASTION_MEMBER: "group-bastion-member";
    readonly CONTEXT_MENU_TYPE_GROUP_MEMBER: "group-member";
    readonly CONTEXT_MENU_TYPE_GROUP_SKILL_ROLL: "group-skill-roll";
    readonly CONTEXT_MENU_TYPE_VEHICLE_MEMBER: "vehicle-member";
    readonly CONTEXT_MENU_TYPE_KEYED_FAVORITE: "keyed-favorite";
    readonly CONTEXT_MENU_TYPE_ITEMS: "items";
    readonly CONTEXT_MENU_TYPE_ITEM_ADVANCEMENT: "item-advancement";
    readonly CONTEXT_MENU_TYPE_SECTION: "section";
    readonly CONTEXT_MENU_TYPE_SKILL_ROLL: "skill-roll";
    readonly CONTEXT_MENU_TYPE_WORLD_THEME: "world-theme-setting";
    readonly CHARACTER_FEAT_SECTION_BACKGROUND: "background";
    readonly CHARACTER_FEAT_SECTION_CLASSES: "classes";
    readonly CHARACTER_FEAT_SECTION_ACTIVE: "active";
    readonly CHARACTER_FEAT_SECTION_PASSIVE: "passive";
    readonly CHARACTER_FEAT_SECTION_RACE: "race";
    readonly FACILITY_TYPE_BASIC: "basic";
    readonly FACILITY_TYPE_SPECIAL: "special";
    readonly FEAT_TYPE_VEHICLE: "vehicle";
    readonly GROUP_TYPE_GROUP: "";
    readonly GROUP_TYPE_ENCOUNTER: "encounter";
    readonly GROUP_TYPE_PARTY: "party";
    readonly MOVEMENT_FLY: "fly";
    readonly MOVEMENT_WALK: "walk";
    readonly NPC_ABILITY_SECTION_WEAPONS: "weapons";
    readonly NPC_ABILITY_SECTION_ACTIONS: "actions";
    readonly NPC_ABILITY_SECTION_PASSIVE: "passive";
    readonly NPC_ABILITY_SECTION_EQUIPMENT: "equipment";
    readonly NPC_ABILITY_SECTION_CLASSES: "classes";
    readonly PERMISSION_LIMITED: "LIMITED";
    readonly PERMISSION_OBSERVER: "OBSERVER";
    readonly PROFICIENCY_NOT_PROFICIENT: 0;
    readonly PROFICIENCY_HALF_PROFICIENT: 0.5;
    readonly PROFICIENCY_PROFICIENT: 1;
    readonly PROFICIENCY_EXPERTISE: 2;
    readonly RENDER_CONTEXT_UPDATE_USER: "updateUser";
    readonly ROLL_REQUEST_ABILITY_KEY: "tidy5e-sheet.ability";
    readonly ROLL_REQUEST_SAVE_KEY: "tidy5e-sheet.save";
    readonly SECTION_ORGANIZATION_ACTION: "action";
    readonly SECTION_ORGANIZATION_ORIGIN: "origin";
    readonly TAB_OPTION_CLASS: "tab-option";
    readonly TAB_ACTOR_ACTIONS: "actions";
    readonly TAB_ACTOR_BIOGRAPHY: "biography";
    readonly TAB_ACTOR_COMBAT: "combat";
    readonly TAB_ACTOR_INVENTORY: "inventory";
    readonly TAB_ACTOR_SPECIAL_TRAITS: "special-traits";
    readonly TAB_ACTOR_SPELLBOOK: "spellbook";
    readonly TAB_CHARACTER_ATTRIBUTES: "attributes";
    readonly TAB_CHARACTER_BASTION: "bastion";
    readonly TAB_CHARACTER_FAVORITES: "favorites";
    readonly TAB_CHARACTER_FEATURES: "features";
    readonly TAB_CHARACTER_JOURNAL: "journal";
    readonly TAB_CHARACTER_SIDEBAR_SKILLS: "sidebar-skills";
    readonly TAB_CHARACTER_SIDEBAR_FAVORITES: "sidebar-favorites";
    readonly TAB_CONTAINER_CONTENTS: "contents";
    readonly TAB_CONTAINER_SECTION_CONTENTS: "contents";
    readonly TAB_DESCRIPTION: "description";
    readonly TAB_GROUP_BASTIONS: "bastions";
    readonly TAB_FAVORITES: "favorites";
    readonly TAB_MEMBERS: "members";
    readonly TAB_EFFECTS: "effects";
    readonly TAB_ITEM_ACTIVITIES: "activities";
    readonly TAB_ITEM_ADVANCEMENT: "advancement";
    readonly TAB_ITEM_DETAILS: "details";
    readonly TAB_NPC_ABILITIES: "attributes";
    readonly TAB_NPC_JOURNAL: "journal";
    readonly TAB_SIDEBAR_SKILLS_AND_TRAITS: "sidebar-skills-and-traits";
    readonly TAB_STATBLOCK: "statblock";
    readonly TAB_SIDEBAR_TRAITS: "sidebar-traits";
    readonly TAB_USER_SETTINGS_ACTIONS_LIST: "user-settings-actions-list";
    readonly TAB_USER_SETTINGS_ACTIVITIES: "user-settings-activities";
    readonly TAB_USER_SETTINGS_NPCS: "user-settings-npcs";
    readonly TAB_USER_SETTINGS_PLAYERS: "user-settings-players";
    readonly TAB_USER_SETTINGS_VEHICLES: "user-settings-vehicles";
    readonly TAB_VEHICLE_ATTRIBUTES: "attributes";
    readonly TAB_VEHICLE_CARGO_LEGACY: "cargo";
    readonly TAB_VEHICLE_DESCRIPTION_LEGACY: "biography";
    readonly TAB_VEHICLE_CREW_AND_PASSENGERS: "crew-and-passengers";
    readonly TAB_WORLD_SETTINGS_CHARACTER: "world-settings-character";
    readonly TAB_WORLD_SETTINGS_CUSTOM_SECTIONS: "world-settings-custom-sections";
    readonly TAB_WORLD_SETTINGS_EXHAUSTION: "world-settings-exhaustion";
    readonly TAB_WORLD_SETTINGS_ICONS: "world-settings-icons";
    readonly TAB_WORLD_SETTINGS_ITEM: "world-settings-item";
    readonly TAB_WORLD_SETTINGS_MISC: "world-settings-misc";
    readonly TAB_WORLD_SETTINGS_NPC: "world-settings-npc";
    readonly TAB_WORLD_SETTINGS_SHEETLOCK: "world-settings-sheet-lock";
    readonly TAB_WORLD_SETTINGS_VEHICLE: "world-settings-vehicle";
    readonly WORLD_TAB_CONFIG_KEY_CHARACTER_SIDEBAR: "character-sidebar";
    readonly THEME_BUNDLE_EXTENSION_WITH_DOT: ".tidy5e-theme-bundle";
    readonly THEME_EXTENSION_WITH_DOT: ".tidy5e-theme";
    readonly THEME_ID_DEFAULT_LIGHT: "light";
    readonly THEME_ID_DEFAULT_DARK: "dark";
    readonly THEME_ID_DEFAULT: "default";
    readonly VIEW_MODE_DEFAULT: "default";
    readonly VIEW_MODE_INVERSE: "inverse";
    readonly SHEET_MODE_PLAY: 1;
    readonly SHEET_MODE_EDIT: 2;
    readonly SHEET_TYPE_CHARACTER: "character";
    readonly SHEET_TYPE_NPC: "npc";
    readonly SHEET_TYPE_VEHICLE: "vehicle";
    readonly SHEET_TYPE_CONTAINER: "container";
    readonly SHEET_TYPE_ITEM: "item";
    readonly SHEET_TYPE_ENCOUNTER: "encounter";
    readonly SHEET_TYPE_FACTION: "faction";
    readonly SHEET_TYPE_GROUP: "group";
    readonly SHEET_LAYOUT_ALL: "all";
    readonly SHEET_LAYOUT_QUADRONE: "quadrone";
    readonly CIRCULAR_PORTRAIT_OPTION_ALL: "all";
    readonly CIRCULAR_PORTRAIT_OPTION_CHARACTER: "pc";
    readonly CIRCULAR_PORTRAIT_OPTION_NPCVEHICLE: "npc-vehicle";
    readonly CIRCULAR_PORTRAIT_OPTION_NONE: "none";
    readonly PARTITION_MODULE_DEFAULT: "tidy5eDefault";
    readonly SPELLCASTING_PROGRESSION_NONE: "none";
    readonly SPELL_CAST_ACTIVITY_GROUPING_PREFERENCE: "castActivitySpellGrouping";
    readonly SPELL_CAST_ACTIVITY_GROUPING_ADDITIONAL: "additional-spells";
    readonly SPELL_CAST_ACTIVITY_GROUPING_PER_ITEM: "section-per-item";
    readonly SPELL_PROPERTY_RITUAL: "ritual";
    readonly SPELL_PREPARATION_METHOD_ATWILL: "atwill";
    readonly SPELL_PREPARATION_METHOD_INNATE: "innate";
    readonly SPELL_PREPARATION_METHOD_PACT: "pact";
    readonly SPELL_PREPARATION_METHOD_RITUAL: "ritual";
    readonly SPELL_PREPARATION_METHOD_SPELL: "spell";
    readonly SPELL_SLOT_TRACKER_MODE_PREFERENCE: "spellSlotTrackerMode";
    readonly SPELL_SLOT_TRACKER_MODE_PIPS: "pips";
    readonly SPELL_SLOT_TRACKER_MODE_VALUE_MAX: "value-max";
    readonly SHOW_LEGENDARIES_ON_NPC_STATBLOCK_PREFERENCE: "showLegendariesOnNpcStatblock";
    readonly INCLUDE_SPELLBOOK_IN_NPC_STATBLOCK_PREFERENCE: "includeSpellbookInNpcStatblockTab";
    readonly CLASS_ACTOR_SHEET_5E: "ActorSheet5e";
    readonly HTML_DYNAMIC_RENDERING_ATTRIBUTE: "data-tidy-render-scheme=\"handlebars\"";
    readonly HTML_DYNAMIC_RENDERING_ATTRIBUTE_SELECTOR: "[data-tidy-render-scheme=\"handlebars\"]";
    /** The attribute which indicates a particular part of a sheet. */
    readonly SHEET_PART_ATTRIBUTE: "data-tidy-sheet-part";
    readonly SHEET_PARTS: {
        /** The container for one ability's information and potentially interactive elements. */
        readonly ABILITY_CONTAINER: "abilities-container";
        /** A repeating list of ability information and potentially interactive elements. */
        readonly ABILITIES_LIST: "abilities-list";
        /** An interactable control that can open configuration settings for a target ability. */
        readonly ABILITY_CONFIGURATION_CONTROL: "ability-configuration-control";
        /** A rollable/interactable element which rolls an ability save or test. */
        readonly ABILITY_ROLLER: "ability-roller";
        /** An interactable toggle for ability saving throw proficiency. */
        readonly ABILITY_SAVE_PROFICIENCY_TOGGLE: "ability-save-proficiency-toggle";
        /** An ability score (e.g., "str", "dex", "wis", etc.), whether readonly or editable. */
        readonly ABILITY_SCORE: "ability-score";
        /** A rollable/interactable element which rolls an ability save. */
        readonly ABILITY_SAVE_ROLLER: "ability-save-roller";
        /** A container for a given ability score (e.g., "str", "dex", "wis", etc.). */
        readonly ABILITY_SCORE_CONTAINER: "ability-score-container";
        /** A rollable/interactable element which rolls an ability test. */
        readonly ABILITY_TEST_ROLLER: "ability-test-roller";
        /** A toolbar with available actions for affeting the contents of a tab, usually item table contents (e.g., filter, sort, config). */
        readonly ACTION_BAR: "action-bar";
        /** A row in an activity table. */
        readonly ACTIVITY_TABLE_ROW: "activity-table-row";
        /** A container which houses an actor portrait and other parts related to actor portrait features. */
        readonly ACTOR_PORTRAIT_CONTAINER: "actor-portrait-container";
        /** An overlay element for an actor portrait which provides a visual representation of remaining health. */
        readonly ACTOR_PORTRAIT_HEALTH_OVERLAY: "actor-portrait-health-overlay";
        /** An actor portrait image element. */
        readonly ACTOR_PORTRAIT_IMAGE: "actor-portrait-image";
        /** An actor trait container, such as Senses, Languages, or Tools. */
        readonly ACTOR_TRAIT: "actor-trait";
        /** The specific details of an actor trait container, such as Senses, Languages, or Tools. */
        readonly ACTOR_TRAIT_DETAILS: "actor-trait-details";
        /** A row in an advancement table. */
        readonly ADVANCEMENT_TABLE_ROW: "advancement-table-row";
        /** A control for toggling a condition */
        readonly CONDITION_TOGGLE: "condition-toggle";
        /** A container for all form fields related to a given damage part. */
        readonly DAMAGE_PART_CONTAINER: "damage-part-container";
        /** An interactable control which the user can execute to delete a damage part to an item. */
        readonly DAMAGE_PART_DELETE_COMMAND: "damage-part-delete-command";
        /** An input element which contains a damage part formula, usually for an item. */
        readonly DAMAGE_PART_FORMULA: "damage-part-formula";
        /** An input element which represents the damage type of a damage part, usually for an item. */
        readonly DAMAGE_PART_TYPE: "damage-part-type";
        /** An input for the number of failed death saves an actor has. */
        readonly DEATH_SAVE_FAILURES: "death-save-failures";
        /** A rollable/interactable element which rolls a death saving throw. */
        readonly DEATH_SAVE_ROLLER: "death-save-roller";
        /** An input for the number of successful death saves an actor has. */
        readonly DEATH_SAVE_SUCCESSES: "death-save-successes";
        /** A row in an effect table. */
        readonly EFFECT_TABLE_ROW: "effect-table-row";
        /** An interactable element which toggles a view */
        readonly EXPANSION_TOGGLE: "table-expansion-toggle";
        /** An image representing a member of a group sheet. */
        readonly GROUP_MEMBER_PORTRAIT: "group-member-portrait";
        /** An interactable element which toggles an inline container's contents view */
        readonly INLINE_CONTAINER_TOGGLE: "inline-container-toggle";
        /** An interactable control which the user can execute to create an item (e.g., consumable, feature, loot, spell, weapon, etc.). */
        readonly ITEM_CREATE_COMMAND: "item-create-command";
        /** An image element for an item. */
        readonly ITEM_IMAGE: "item-image";
        /** The container element for an item image. */
        readonly ITEM_IMAGE_CONTAINER: "item-image-container";
        /** An element which contains the name of an item. */
        readonly ITEM_NAME: "item-name";
        /** A list-based tabular representation of items (e.g., equipment, loot, spells, etc.). */
        readonly ITEM_TABLE: "item-table";
        /** The header row of an item table. */
        readonly ITEM_TABLE_HEADER_ROW: "item-table-header-row";
        /** A row in an item table. */
        readonly ITEM_TABLE_ROW: "item-table-row";
        /** An interactable control which the user can execute to use an item (e.g., consumable, feature, loot, spell, weapon, etc.). */
        readonly ITEM_USE_COMMAND: "item-use-command";
        /** A series of properties related to an item, to be found on item summaries, item cards, and other locations where read-only item information is given. */
        readonly ITEM_PROPERTY_LIST: "item-property-list";
        /** A series of properties related to an item, viewed from that item's sheet. These include read-only properties, currency value, and other situational input. */
        readonly ITEM_SHEET_PROPERTIES: "item-sheet-properties";
        /** A summary of an item, usually taken from the item's chat data. */
        readonly ITEM_SUMMARY: "item-summary";
        /** A containing element for a series of item lists or grids. */
        readonly ITEMS_CONTAINER: "items-container";
        /** The element which contains the modifier text for melee spell attacks. */
        readonly MELEE_SPELL_ATTACK_MOD: "melee-spell-attack-mod";
        /**
         * A container for a sheet name. The sheet name is usually in input, and its container has some additional styles associated with it.
         * The container typically sits in a sheet header row with other header-related elements.
         */
        readonly NAME_CONTAINER: "name-container";
        /** The sheet header row where the sheet name appears. */
        readonly NAME_HEADER_ROW: "name-header-row";
        /** A containing element for a series of item lists related to the NPC Abilities tab. */
        readonly NPC_ABILITIES_CONTAINER: "npc-abilities-list";
        /** The element which contains the modifier text for ranged spell attacks. */
        readonly RANGED_SPELL_ATTACK_MOD: "ranged-spell-attack-mod";
        /** A container for a single resource (first, second, third, etc.). */
        readonly RESOURCE: "resource";
        /** An interactable element that can clear the search input it is associated with. */
        readonly SEARCH_CLEAR: "search-clear";
        /** A container for a search input and its search clearing interactable element. */
        readonly SEARCH_CONTAINER: "search-container";
        /** A user input for performing searches. */
        readonly SEARCH_INPUT: "search-input";
        /** A button for toggling whether the sheet is locked or unlocked. */
        readonly SHEET_LOCK_TOGGLE: "sheet-lock-toggle";
        /** An interactable control that can open configuration settings for a target skill. */
        readonly SKILL_CONFIGURATION_CONTROL: "skill-configuration-control";
        /** A container for a single skill, including its roller, proficiency toggle, and any other elements related to the skill. */
        readonly SKILL_CONTAINER: "skill-container";
        /** An interactable toggle for skill proficiency. */
        readonly SKILL_PROFICIENCY_TOGGLE: "skill-proficiency-toggle";
        /** A rollable/interactable element which rolls a skill check. */
        readonly SKILL_ROLLER: "skill-roller";
        /** A list of skills for the target actor. */
        readonly SKILLS_LIST: "skills-list";
        /** An interactable toggle for showing/hiding unproficienct skills. */
        readonly SKILLS_SHOW_PROFICIENT_TOGGLE: "skills-show-proficiency-toggle";
        /** The element which contains the modifier text for spell attacks in general. This field is shown when melee and ranged spell attack mods are the same. */
        readonly SPELL_ATTACK_MOD: "spell-attack-mod";
        /** The element which contains spell DC. */
        readonly SPELL_DC: "spell-dc";
        /** A cell in a table row. */
        readonly TABLE_CELL: "table-cell";
        /** A cell in a table's header row. */
        readonly TABLE_HEADER_CELL: "table-header-cell";
        /** The header row in a table. */
        readonly TABLE_HEADER_ROW: "table-header-row";
        /** A row in a table. */
        readonly TABLE_ROW: "table-row";
        /** An interactable control that can open configuration settings for a target tool. */
        readonly TOOL_CONFIGURATION_CONTROL: "tool-configuration-control";
        /** A container for a single tool, including its roller, proficiency toggle, and any other elements related to the tool. */
        readonly TOOL_CONTAINER: "tool-container";
        /** An interactable toggle for tool proficiency. */
        readonly TOOL_PROFICIENCY_TOGGLE: "tool-proficiency-toggle";
        /** A rollable/interactable element which rolls a tool check. */
        readonly TOOL_ROLLER: "tool-roller";
        /** A list of tools for the target actor. */
        readonly TOOLS_LIST: "tools-list";
        /** A toolbar that usually sits at the top of a section of content, providing features like search, filtering, etc. */
        readonly UTILITY_TOOLBAR: "utility-toolbar";
        /** A toolbar command, usually a button */
        readonly UTILITY_TOOLBAR_COMMAND: "utility-toolbar-command";
    };
    readonly ACTIVATION_COST_ACTION: "action";
    readonly ACTIVATION_COST_BONUS: "bonus";
    readonly ACTIVATION_COST_CREW: "crew";
    readonly ACTIVATION_COST_LAIR: "lair";
    readonly ACTIVATION_COST_LEGENDARY: "legendary";
    readonly ACTIVATION_COST_MYTHIC: "mythic";
    readonly ACTIVATION_COST_NONE: "none";
    readonly ACTIVATION_COST_REACTION: "reaction";
    readonly ACTIVATION_COST_SPECIAL: "special";
    readonly INLINE_ACTIVITIES_POSITION_TOP: "top";
    readonly INLINE_ACTIVITIES_POSITION_BOTTOM: "bottom";
    readonly LIMITED_USES_PER_CHARGES: "charges";
    readonly LIMITED_USES_PER_DAWN: "dawn";
    readonly LIMITED_USES_PER_DAY: "day";
    readonly LIMITED_USES_PER_DUSK: "dusk";
    readonly LIMITED_USES_PER_LONG_REST: "lr";
    readonly LIMITED_USES_PER_SHORT_REST: "sr";
    readonly LOCATION_SECTION: "tidy-table-section";
    readonly SHEET_SETTINGS_OPTION_NONE: "none";
    readonly SHEET_SETTINGS_OPTION_GM_ONLY: "gm-only";
    readonly SHEET_SETTINGS_OPTION_GM_AND_OWNERS: "gm-and-owners";
    readonly TEXT_EDITOR_ACTIVATION_ELEMENT_SELECTOR: ".editor-content[data-field]";
    readonly SKILL_KEY_PERCEPTION: "prc";
    readonly STATUS_ANTIMAGIC: "antimagic";
    readonly TREASURE_ANY: "any";
    readonly SVELTE_CONTEXT: {
        readonly ACCORDION_CONTEXT: "accordionContext";
        readonly APP_ID: "appId";
        readonly APPLY: "apply";
        readonly BUTTON_MENU_CONTEXT: "buttonMenuContext";
        readonly CONFIRM: "confirm";
        readonly CONTEXT: "context";
        readonly EMPHASIZED_MEMBER_REF: "emphasizedMember";
        readonly EXPANDED_ITEM_DATA: "expandedItemData";
        readonly EXPANDED_ITEMS: "expandedItems";
        readonly FUNCTIONS: "functions";
        readonly HOVERED_FACILITY_OCCUPANT: "hoveredFacilityOccupant";
        readonly HP_TOOLTIP: "hpTooltip";
        readonly INLINE_EFFECTS_READONLY: "inlineEffectsReadonly";
        readonly INLINE_TOGGLE_SERVICE: "inlineToggleService";
        readonly ITEM_FILTER_SERVICE: "itemFilterService";
        readonly ITEM_TABLE_TOGGLES: "itemTableToggles";
        readonly LOCATION: "location";
        readonly MEMBER_IDS_TO_SHOW: "memberIdsToShow";
        readonly MESSAGE_BUS: "messageBus";
        readonly OCCUPANT_SUMMARY_TOOLTIP: "occupantSummaryTooltip";
        readonly ON_FILTER_CLEAR_ALL: "onFilterClearAll";
        readonly ON_FILTER: "onFilter";
        readonly ON_ITEM_TABLE_TOGGLE: "onItemTableToggle";
        readonly ON_ITEM_TOGGLED: "onItemToggled";
        readonly ON_SEARCH: "onSearch";
        readonly ON_TAB_SELECTED: "onTabSelected";
        readonly POSITION_REF: "positionRef";
        readonly SEARCH_FILTERS: "searchFilters";
        readonly SEARCH_RESULTS_STATE: "searchResultsState";
        readonly SECTION_EXPANSION_TRACKER: "sectionExpansionTracker";
        readonly SECTION_EXPANSION_TOGGLE_PROVIDER: "expansionTrackerSectionToggleProvider";
        readonly STATS: "stats";
        readonly TAB_CONTENT_ELEMENT_REF: "tabContentElementRef";
        readonly TAB_ID: "tabId";
        readonly TIDY_TABLE_TOGGLE_SUMMARY: "tidyTableToggleSummary";
        readonly USE_DEFAULT: "useDefault";
        readonly VALIDATE: "validate";
    };
    readonly WIKI_LINK: "https://github.com/kgar/foundry-vtt-tidy-5e-sheets/wiki";
    readonly WIKI_LINK_CHANGE_ALL_SHEETS_GUIDE: "https://github.com/kgar/foundry-vtt-tidy-5e-sheets/wiki/01.-Getting-Started#set-the-default-for-all-sheets";
    readonly WIKI_LINK_CHANGE_SHEET_GUIDE: "https://github.com/kgar/foundry-vtt-tidy-5e-sheets/wiki/01.-Getting-Started#change-an-existing-sheet-to-tidy";
};
