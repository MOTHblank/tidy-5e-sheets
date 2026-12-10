import { describe, expect, it } from 'vitest';
import { featureCategory, featureActivityRows, progressionForFeatureSection } from './feature-presentation';

describe('native feature presentation', () => {
  const sheet = { classes: [{ classId: 'fighter', subclassId: 'champion', level: 3 }], speciesId: 'human', backgroundId: 'guard' };
  it('uses explicit source categories or unique progression identity', () => {
    expect(featureCategory({ id: 'fighter', name: 'Fighter' }, sheet)).toBe('class');
    expect(featureCategory({ id: 'champion', name: 'Champion' }, sheet)).toBe('subclass');
    expect(featureCategory({ id: 'fighter', name: 'Other', kind: 'feat' }, sheet)).toBe('feat');
    expect(featureCategory({ id: 'human', name: 'Other', kind: 'item' }, sheet)).toBe('other');
    expect(featureCategory({ id: 'human', name: 'Human' }, {...sheet, backgroundId: 'human'})).toBe('other');
  });
  it('routes only unambiguous native progression sections', () => {
    const source = { id: 'fighter', name: 'Fighter', kind: 'class' };
    const section = { key: 'feature:fighter', rows: [{ source }] };
    const progression = { ...source, kind: 'class' as const, level: 3, advancements: [] };
    expect(progressionForFeatureSection(section, [progression])).toEqual({ kind: 'class', id: 'fighter' });
    expect(progressionForFeatureSection({...section, key: 'custom:feature:other'}, [progression])).toBeUndefined();
    expect(progressionForFeatureSection(section, [progression, progression])).toBeUndefined();
    expect(progressionForFeatureSection(section, [])).toBeUndefined();
  });
  it('shows explicit resource balances and costs without assigning them by feature name', () => {
    const source = { id: 'fighter', name: 'Fighter', kind: 'class' };
    const use = { id: 'surge', name: 'Action Surge', source, action: 'Ação', cost: { resourceId: 'surges', amount: 1 } };
    const resources = [{ id: 'surges', name: 'Surges', max: 2 }];
    expect(featureActivityRows([use], resources, { surges: 2 })).toMatchObject([{ id: 'surge', activation: 'Ação', balance: '0/2', costLabel: '1 · Surges' }]);
    expect(featureActivityRows([use], resources, { surges: 3 })[0]?.balance).toBe('0/2');
    expect(featureActivityRows([use], [...resources, ...resources], {})[0]?.balance).toBeUndefined();
    expect(featureActivityRows([use, use], resources, {})).toEqual([]);
    expect(featureActivityRows([{ ...use, cost: undefined }], resources, {})[0]?.balance).toBeUndefined();
    expect(featureActivityRows(undefined, resources, {})).toEqual([]);
  });
});
