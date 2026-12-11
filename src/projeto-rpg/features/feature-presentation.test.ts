import { describe, expect, it } from 'vitest';
import { featureCategory, featureActivityRows, activitiesForFeature, mayOpenFeatureActivity, progressionForFeatureSection } from './feature-presentation';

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

it('uses exact feature origin and excludes attack triggers and unavailable rest actions', () => {
  const source = { id: 'circle_of_the_land', name: 'Circle of the Land', kind: 'subclass' };
  const rows = featureActivityRows([
    { id: 'aid', name: 'Aid', source, originFeatureId: 'lands_aid' },
    { id: 'reaction', name: 'Aid', source, originFeatureId: 'lands_aid', onHit: {} },
    { id: 'rest', name: 'Aid', source, originFeatureId: 'lands_aid', during: 'short_rest' },
    { id: 'unowned', name: 'Aid', source },
    { id: 'wrong_source', name: 'Aid', source: { ...source, kind: 'feat' }, originFeatureId: 'lands_aid' },
  ], [], {});
  const scoped = activitiesForFeature(rows, source, 'lands_aid');
  expect(scoped.filter(row => mayOpenFeatureActivity(row, false)).map(row => row.id)).toEqual(['aid']);
  expect(scoped.filter(row => mayOpenFeatureActivity(row, true)).map(row => row.id)).toEqual(['aid','rest']);
});
