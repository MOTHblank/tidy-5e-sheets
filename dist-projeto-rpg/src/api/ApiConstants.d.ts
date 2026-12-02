/** @category Constants */
declare const ApiConstants: {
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
    /** The attribute which indicates a particular part of a sheet. */
    SHEET_PART_ATTRIBUTE: "data-tidy-sheet-part";
    /**
     * Values used in conjunction with the attribute `api.constants.SHEET_PART_ATTRIBUTE` to identify a part of a Tidy 5e sheet.
     *
     * @example an element which is tagged with a sheet part value
     * ```html
     * <div class="actor-name" data-tidy-sheet-part="name-container">...</div>
     * ```
     *
     * @remarks
     * Tidy 5e Sheets are tagged with `data-tidy-sheet-part` attributes
     * so that most parts of the sheet can be generally identified.
     * This module uses specific attributes rather than classes because of
     * HTML classes' multiple purposes, including use for CSS styling.
     * Using sheet part attributes allows for identifying the same general thing
     * even when considering a potentially alternate Tidy sheet layout.
     */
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
export default ApiConstants;
