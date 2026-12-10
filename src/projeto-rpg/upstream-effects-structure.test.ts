/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
describe('Upstream Effects structure', () => {
  it('uses native condition switches and the inline exhaustion tracker with host actions', () => {
    const effects = source('./tabs/EffectsTab.tsx');
    expect(effects).toContain("const panel = useTabPanelAttributes('effects')");
    expect(effects).toContain('<div {...panel}>');
    expect(effects).toContain('condition-toggle-label effect-toggle');
    expect(effects).toContain('<FieldToggle checked={isActive}');
    expect(effects).toContain('actions.toggleCondition(condition, isActive)');
    expect(effects).toContain('tidy-inline-quantity-tracker');
    expect(effects).toContain('actions.setExhaustion(ctx.exhaustion + 1)');
    expect(source('./components/FieldToggle.tsx').match(/<svg\b/g)).toHaveLength(3);
  });
});
