/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TidyTabs } from './components/TidyTabs';
import { tabPanelAttributes } from './components/TidyPersistentTab';

const source = (path: string): string =>
  readFileSync(new URL(path, import.meta.url), 'utf8');

describe('Quadrone visual compatibility', () => {
  it.each([
    ['TidyNpcSheet', 'actor-tabs'],
    ['TidyGroupSheet', 'actor-tabs'],
    ['TidyEncounterSheet', 'actor-tabs'],
    ['TidyFactionSheet', 'actor-tabs'],
    ['TidyVehicleSheet', 'actor-tabs'],
    ['TidyItemSheet', 'item-tabs'],
    ['TidyContainerSheet', 'item-tabs'],
  ])('%s uses upstream %s selectors for all tabs, including extensions', (name, kind) => {
    const sheet = source('./sheets/' + name + '.tsx');
    const tabs = sheet.match(/<TidyTabs\b[\s\S]*?\/>/)?.[0];
    expect(tabs).toBeDefined();
    expect(tabs).toContain('cssClass="' + kind + '"');
    if (kind === 'actor-tabs') {
      expect(tabs).toContain('tabs={tabSelection.tabs}');
      expect(sheet).toMatch(/useActorTabs\(\[[\s\S]*?\],\s*customTabs,/);
      expect(source('./components/useActorTabs.ts')).toContain('...extensions.filter(');
    } else {
      expect(tabs).toContain('tabs={tabs}');
      expect(sheet).toMatch(/const tabs = \[\.\.\.builtInTabs, \.\.\.(?:customTabs|availableCustomTabs)/);
    }
  });

  it.each(['actor-tabs', 'item-tabs'])('renders native %s selectors for built-in and extension tabs', (kind) => {
    const markup = renderToStaticMarkup(createElement(TidyTabs, {
      tabs: [{ id: 'details', title: 'Details' }, { id: 'extension', title: 'Extension' }],
      selectedTabId: 'details',
      onTabSelected: () => {},
      cssClass: kind,
      label: 'Sheet tabs',
    }));
    expect(markup).toContain('class="tidy-tabs ' + kind + '"');
    expect(markup).toContain('role="tablist"');
    const buttons = markup.match(/<button\b[^>]*>/g) ?? [];
    expect(buttons).toHaveLength(2);
    for (const button of buttons) {
      expect(button).toContain('class="tab-option item');
      expect(button).toContain('role="tab"');
    }
    expect(buttons[0]).toContain('aria-selected="true"');
    expect(buttons[1]).toContain('aria-selected="false"');
    expect(buttons[1]).toContain('data-tab="extension"');
  });

  it('preserves native panel selectors and hides inactive retained panels', () => {
    for (const id of ['actions', 'biography', 'effects', 'inventory', 'spellbook', 'members']) {
      expect(tabPanelAttributes(id, true)).toEqual({
        className: 'tidy-tab ' + id + ' active',
        'data-tab': id,
        'data-tab-contents-for': id,
        'data-tidy-sheet-part': 'tab-content',
        role: 'tabpanel',
        hidden: false,
        inert: false,
      });
      expect(tabPanelAttributes(id, false)).toMatchObject({
        className: 'tidy-tab ' + id,
        hidden: true,
        inert: true,
      });
    }
    expect(tabPanelAttributes('crew', true, 'tidy-tab crew-and-passengers').className)
      .toBe('tidy-tab crew-and-passengers active');
  });

  it('supplies Foundry font sizes referenced by the standalone Quadrone styles', () => {
    const css = source('../css/foundry-bridge.css');
    for (const size of [10, 12, 15, 16, 20, 24, 32]) {
      expect(css).toContain('--font-size-' + size + ':');
    }
  });
});
