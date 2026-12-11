import type { TidySpecialActivityConfiguration as Special } from '../../host-api';
export declare function ActivitySpecialFields({ type, value, onChange }: {
    type: string;
    value: Special | undefined;
    onChange: (value: Special | undefined) => void;
}): import("react").JSX.Element | null;
