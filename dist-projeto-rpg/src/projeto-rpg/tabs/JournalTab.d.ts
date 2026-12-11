import type { TidyCharacterContext } from '../types';
export interface JournalEntry {
    id: string;
    title: string;
    content: string;
    updatedAt: string;
}
/**
 * 1-to-1 React port of `ActorJournalTab.svelte` — multi-entry character journal
 * with search, inline reader/editor, and context menu actions.
 */
export declare function JournalTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
