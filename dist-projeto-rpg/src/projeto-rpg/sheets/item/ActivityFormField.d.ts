import { type ReactElement, type ReactNode } from 'react';
/** Standalone equivalent of Quadrone FormGroup for one native control. */
export declare function ActivityFormField({ label, children, top }: {
    label: string;
    children: ReactElement<{
        id?: string;
    }>;
    top?: boolean;
}): import("react").JSX.Element;
export declare function ActivitySplitGroup({ label, children }: {
    label: string;
    children: ReactNode;
}): import("react").JSX.Element;
