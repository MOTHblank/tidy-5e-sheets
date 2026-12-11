import type { TidyGroupSheetData } from '../host-api';
import { type GroupRollRequest, type GroupRollTarget } from './group-rolls';
export declare function GroupRollDialog({ group, target, onRoll, onClose }: {
    group: TidyGroupSheetData;
    target: GroupRollTarget;
    onRoll: (request: GroupRollRequest) => Promise<string | null>;
    onClose: () => void;
}): import("react").ReactPortal | null;
