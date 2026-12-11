import type { ProjetoRpgTidyApi } from '../ProjetoRpgTidyApi';
export declare const SectionCommandScope: import("react").Context<{
    api: ProjetoRpgTidyApi;
    documentId: string;
    canEdit: boolean;
    onError?: (message: string) => void;
} | null>;
