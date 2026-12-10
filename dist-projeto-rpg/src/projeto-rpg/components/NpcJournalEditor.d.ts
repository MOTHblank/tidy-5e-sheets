interface Journal {
    text: string;
    revision: number;
}
export declare function NpcJournalEditor({ tokenId, journal, canEdit, legacy, storageKey, save }: {
    tokenId: string;
    journal: Journal;
    canEdit: boolean;
    legacy: string;
    storageKey: string;
    save: (revision: number, text: string) => Promise<string | null>;
}): import("react").JSX.Element;
export {};
