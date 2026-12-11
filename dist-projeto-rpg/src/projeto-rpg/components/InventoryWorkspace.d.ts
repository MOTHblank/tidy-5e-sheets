import { type ReactNode } from 'react';
import type { InventoryLoad } from '../host-api';
export declare function CompactInventoryLoad({ load, strength, size }: {
    load: InventoryLoad;
    strength?: number;
    size?: string | null;
}): import("react").JSX.Element;
/** Local disclosure only: detailed load and Host operations stay available
 * without pushing the item tables down on every visit. */
export declare function InventoryWorkspace({ load, strength, size, pinControl, management, suppressManagement }: {
    load?: InventoryLoad;
    strength?: number;
    size?: string | null;
    pinControl?: ReactNode;
    management?: () => ReactNode;
    suppressManagement?: boolean;
}): import("react").JSX.Element;
