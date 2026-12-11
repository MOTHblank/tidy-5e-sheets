export declare const SECTION_ASSIGNMENT_MIME = "application/x-tidy5e-section-assignment";
export type SectionAssignmentDomain = 'inventory' | 'attack' | 'spell' | 'feature';
export declare function assignmentDomain(id: string): SectionAssignmentDomain | undefined;
export interface SectionAssignmentDrag {
    scopeKey: string;
    id: string;
    previous: string | undefined;
    source: HTMLElement;
}
export declare function sectionAssignmentTarget(id: string, targetKey: string | null): {
    name: string | null;
} | undefined;
export declare function sectionAssignmentChange(assignments: Readonly<Record<string, string>>, id: string, previous: string | undefined, targetKey: string | null): {
    name: string | null;
} | undefined;
export declare function liveSectionDrag(drag: SectionAssignmentDrag | null, scopeKey: string, assignments: Readonly<Record<string, string>>, targetKey: string | null): drag is SectionAssignmentDrag;
