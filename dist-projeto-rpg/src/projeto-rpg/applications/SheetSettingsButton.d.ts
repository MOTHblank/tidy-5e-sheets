import type { TidySheetSettingsDialogProps } from './SettingsDialogs';
export declare function SheetSettingsButton({ onOpenChange, ...props }: Omit<TidySheetSettingsDialogProps, 'onClose'> & {
    onOpenChange?: (open: boolean) => void;
}): import("react").JSX.Element;
