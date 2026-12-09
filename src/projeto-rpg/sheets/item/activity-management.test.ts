import { describe, expect, it } from 'vitest';
import { changeActivity } from './activity-management';
import { buildActivityContextMenu } from '../../context-menu/builders';
import type { TidyItemActivity } from '../../host-api';

const first: TidyItemActivity = { id: 'a', name: 'Attack', type: 'attack', damage: '1d6', activation: 'action' };
const second: TidyItemActivity = { id: 'b', name: 'Heal', type: 'heal' };

describe('activity definition actions', () => {
  it('duplicates full data without changing existing entries', () => {
    const result = changeActivity([first, second], first, 'duplicate', true, 'c');
    expect(result).toEqual([first, second, { ...first, id: 'c', name: 'Attack (cópia)' }]);
    expect(result?.[2]).not.toBe(first);
    expect(changeActivity([first, second], first, 'duplicate', true, 'b')).toBeUndefined();
  });
  it('only deletes the selected current entry and rejects read-only or stale changes', () => {
    expect(changeActivity([first, second], first, 'delete', true)).toEqual([second]);
    expect(changeActivity([first, second], first, 'delete', false)).toBeUndefined();
    expect(changeActivity([first, second], first, 'duplicate', false, 'c')).toBeUndefined();
    expect(changeActivity([{ ...first, damage: '2d6' }, second], first, 'delete', true)).toBeUndefined();
    expect(changeActivity([second], first, 'duplicate', true, 'c')).toBeUndefined();
  });
  it('does not mutate system-managed facility order activities', () => {
    const order = { id: 'order', name: 'Facility order', type: 'order' };
    expect(changeActivity([order], order, 'delete', true)).toBeUndefined();
    expect(changeActivity([order], order, 'duplicate', true, 'new')).toBeUndefined();
  });
  it('keeps definition actions separate from host use permissions', () => {
    const noop = () => {};
    expect(buildActivityContextMenu({ canEdit: true, onUse: noop, onEdit: noop, onDuplicate: noop, onDelete: noop }).map(x => x.id)).toEqual(['use', 'edit', 'duplicate', 'delete']);
    expect(buildActivityContextMenu({ canEdit: false, onUse: noop, onEdit: noop, onDuplicate: noop, onDelete: noop }).map(x => x.id)).toEqual(['use']);
    expect(buildActivityContextMenu({ canEdit: false }).length).toBe(0);
  });
});
