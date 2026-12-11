import type { TidyActivityRollConfiguration as Roll } from '../../host-api';
export declare function ActivityRollFields({ type, value, onChange }: {
    type: string;
    value: Roll | undefined;
    onChange: (value: Roll | undefined) => void;
}): import("react").JSX.Element | null;
