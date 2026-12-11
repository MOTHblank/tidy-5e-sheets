import type { TidyItemActivity } from '../../host-api';
/** Never infer or edit a resource pool in the table. */
export declare function activityUsesLabel(uses: TidyItemActivity['uses']): {
    text: string;
    title: string;
} | undefined;
