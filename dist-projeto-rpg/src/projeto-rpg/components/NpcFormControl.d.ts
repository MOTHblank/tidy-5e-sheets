import { type ReactNode } from 'react';
export interface NpcFormControlRequest {
    pending: boolean;
    execute: (action: () => Promise<string | null>) => void;
}
export interface NpcFormControls {
    render: (request: NpcFormControlRequest) => ReactNode;
}
/** Host-owned form selection in the existing sheet configuration dialog
 * styling. The window action remains reachable even without a resolved block. */
export declare function NpcFormControl({ controls, pending, execute, error }: {
    controls: NpcFormControls;
    pending: boolean;
    error?: string | null;
    execute: NpcFormControlRequest['execute'];
}): import("react").JSX.Element;
