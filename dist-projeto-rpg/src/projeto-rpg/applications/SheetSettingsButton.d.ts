import type { TidySheetSettingsDialogProps } from './SettingsDialogs';
export declare function SheetSettingsButton({ onOpenChange, requestedPane, ...props }: Omit<TidySheetSettingsDialogProps, 'onClose'> & {
    onOpenChange?: (open: boolean) => void;
    requestedPane?: 'traits' | null;
}): import("react").JSX.Element;
