import type { SessionToken } from '../host-api';
export declare function resolveNpcHitPoints(hp: SessionToken['hp'], average: number): {
    max: number;
    current: number;
    temp: number;
};
export declare function parseNpcHpAmount(raw: string, kind: 'max' | 'temp'): number | null;
