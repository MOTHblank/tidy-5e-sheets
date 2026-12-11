import type { TidyTheme } from '../types';
import type { ItemTableControls } from './TidyItemTable';
/** Shared modal for the inline drag/assign button and the spell row menu. */
export declare function SectionAssignmentPicker({ controls, id, name, initialTheme, onClose, isAvailable }: {
    controls: ItemTableControls;
    id: string;
    name: string;
    initialTheme: TidyTheme | undefined;
    onClose: () => void;
    isAvailable?: () => boolean;
}): import("react").ReactPortal | null;
export declare function SectionAssignmentAction({ controls, id, name }: {
    controls: ItemTableControls;
    id: string;
    name: string;
}): import("react").JSX.Element;
