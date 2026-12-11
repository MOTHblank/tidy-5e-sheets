import type { CharacterSheetView, Stat } from '../host-api';
import type { TidySkillEntry } from '../types';
export declare function statReference(stat: Stat): string;
/** The host projects derived checks, not Foundry's skill reference document. */
export declare function skillReference(skill: TidySkillEntry, passive?: Stat): string;
/** Only use matching, authorized definitions already present in the inventory projection.
 * Proficiency alone does not imply the item definition is available or owned.
 */
export declare function toolReference(tool: {
    id: string;
    level: 'proficient' | 'expertise';
}, inventory: CharacterSheetView['inventoryDetails']): string;
