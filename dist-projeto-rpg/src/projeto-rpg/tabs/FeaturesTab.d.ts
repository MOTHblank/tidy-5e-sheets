import { type FeatureCategory } from '../features/feature-presentation';
import { type ItemTableControls } from '../components/TidyItemTable';
import type { TidyCharacterContext } from '../types';
export declare function featureSections(ctx: TidyCharacterContext, controls: ItemTableControls, category?: FeatureCategory | 'all'): {
    rows: {
        source: {
            id: string;
            name: string;
            kind?: string;
        };
        feature: {
            id: string;
            name: string;
            description: string;
        };
    }[];
    key: string;
    title: string;
}[];
export declare function FeatureTables({ ctx, controls, sections }: {
    ctx: TidyCharacterContext;
    controls: ItemTableControls;
    sections: ReturnType<typeof featureSections>;
}): import("react").JSX.Element;
export declare function FeaturesTab({ ctx }: {
    ctx: TidyCharacterContext;
}): import("react").JSX.Element;
