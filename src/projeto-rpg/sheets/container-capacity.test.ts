import { describe, expect, it } from 'vitest';
import { capacityPresentation } from './container-capacity';

describe('native container capacity', () => {
  const display = (value: number, max: number, unknownItems = 0) => capacityPresentation({type: 'weight', value, max, unknownItems});
  it('uses native severity thresholds and clamps the displayed meter', () => {
    expect(display(0, 30)).toMatchObject({percent: 0, severity: 'low', empty: true});
    expect(display(15, 30)).toMatchObject({percent: 50, severity: 'medium'});
    expect(display(27, 30)).toMatchObject({percent: 90, severity: 'high'});
    expect(display(40, 30)).toMatchObject({percent: 100, severity: 'exceeded'});
    expect(display(1, 0)).toMatchObject({percent: 100, severity: 'exceeded'});
  });
  it('does not represent unknown weight as an exact or empty total', () => {
    expect(display(0, 30, 2)).toMatchObject({current: '0+', partial: true, empty: false});
    expect(display(12, Infinity)).toMatchObject({percent: undefined, maximum: '∞', severity: 'low'});
    expect(display(NaN, 30)).toBeUndefined();
    expect(display(10, -1)).toBeUndefined();
  });
});
