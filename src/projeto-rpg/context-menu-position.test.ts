import { describe, expect, it } from 'vitest';
import { getContextMenuPosition, getContextMenuAnchor } from './context-menu/FloatingContextMenu';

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

describe('context menu invocation anchor', () => {
  const rect={left:40,bottom:120};
  it('anchors keyboard activation to the invoking control',()=>{
    expect(getContextMenuAnchor({clientX:0,clientY:0,detail:0},rect)).toEqual({x:40,y:120});
  });
  it('preserves genuine pointer coordinates, even at the viewport origin',()=>{
    expect(getContextMenuAnchor({clientX:0,clientY:0,detail:1},rect)).toEqual({x:0,y:0});
    expect(getContextMenuAnchor({clientX:3,clientY:6},rect)).toEqual({x:3,y:6});
    expect(getContextMenuAnchor({clientX:0,clientY:0})).toEqual({x:0,y:0});
  });
});
