import { type BastionRecord, type BastionReward, type BastionTemplate, type ProjetoRpgIntent } from '../host-api';
type CatalogIntent = Extract<ProjetoRpgIntent, {
    kind: 'bastion.template.create' | 'bastion.template.update' | 'bastion.template.remove' | 'bastion.build.template';
}>;
export declare function describeReward(reward: BastionReward): string;
export declare function BastionCatalogPanel({ catalog, bastion, busy, combat, level, run }: {
    catalog: Readonly<Record<string, BastionTemplate>>;
    bastion: BastionRecord;
    busy: boolean;
    combat: boolean;
    level: number;
    run: (intent: CatalogIntent) => Promise<boolean>;
}): import("react").JSX.Element;
export {};
