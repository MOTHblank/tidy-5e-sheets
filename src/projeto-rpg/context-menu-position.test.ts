import { describe, expect, it } from 'vitest';
import { getContextMenuPosition } from './context-menu/FloatingContextMenu';

describe('Quadrone context menu positioning', () => {
  it('clamps menus to every viewport edge', () => {
    expect(getContextMenuPosition(-5, -10, 100, 150, 300, 300)).toEqual({ left: 8, top: 8 });
    expect(getContextMenuPosition(290, 290, 100, 150, 300, 300)).toEqual({ left: 192, top: 142 });
  });
  it('keeps a fitting menu at its anchor and handles oversized content', () => {
    expect(getContextMenuPosition(20, 25, 100, 150, 300, 300)).toEqual({ left: 20, top: 25 });
    expect(getContextMenuPosition(20, 25, 500, 500, 300, 300)).toEqual({ left: 8, top: 8 });
  });
});
