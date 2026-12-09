import { describe, expect, it } from 'vitest';
import { resolveContainerCurrencyEdit } from './sheets/container-currency';

describe('container currency edits', () => {
  const currency = { pp: 1, gp: 5, ep: 0, sp: 9, cp: 0 };

  it('merges only the edited denomination into current host values', () => {
    expect(resolveContainerCurrencyEdit(currency, { key: 'gp', text: '12', original: 5 }))
      .toEqual({ ...currency, gp: 12 });
  });

  it('does not overwrite a newer value for the same denomination', () => {
    expect(resolveContainerCurrencyEdit(currency, { key: 'gp', text: '12', original: 4 })).toBeNull();
  });

  it('rejects malformed, unsafe and unchanged values', () => {
    for (const value of ['-1', '1.5', '1e4', 'abc', '9007199254740992', '5']) {
      expect(resolveContainerCurrencyEdit(currency, { key: 'gp', text: value, original: 5 })).toBeNull();
    }
  });

  it('allows clearing an existing denomination to zero', () => {
    expect(resolveContainerCurrencyEdit(currency, { key: 'gp', text: '', original: 5 }))
      .toEqual({ ...currency, gp: 0 });
  });
});
