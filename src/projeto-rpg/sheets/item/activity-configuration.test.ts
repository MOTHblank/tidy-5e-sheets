import { describe, expect, it } from 'vitest';
import type { TidyActivityConfiguration } from '../../host-api';
import { validActivityConfiguration, activityConfigurationLabels } from './activity-configuration';
const config: TidyActivityConfiguration = {
  activation: { type: 'minute', value: 2, condition: 'Em combate' },
  range: { units: 'ft', value: '30' },
  target: { affects: { type: 'creature', count: '@abilities.wis.mod' }, template: { type: 'line', units: 'ft', size: '60', width: '5' }, prompt: true },
  consumption: [{ type: 'itemUses', value: '1' }, { type: 'spellSlots', target: 'spell3', value: '1' }],
};
describe('structured activity configuration', () => {
  it('retains formulas and multiple resource declarations without calculating them', () => {
    expect(validActivityConfiguration(config, 'cast')).toBe(true);
    expect(activityConfigurationLabels(config)).toContain('Alvos: @abilities.wis.mod · Criatura');
    expect(activityConfigurationLabels(config)).toContain('Consumo: Espaços de magia · 1 · spell3');
    expect(activityConfigurationLabels(config)).toContain('Área: Linha · 60 × 5 ft');
  });
  it('rejects invalid activation and distance combinations', () => {
    expect(validActivityConfiguration({ activation: { type: 'minute', value: 1.5 } }, 'utility')).toBe(false);
    expect(validActivityConfiguration({ activation: { type: 'action', value: 1 } }, 'utility')).toBe(false);
    expect(validActivityConfiguration({ range: { units: 'ft' } }, 'attack')).toBe(false);
    expect(validActivityConfiguration({ range: { units: 'touch', value: '5' } }, 'attack')).toBe(false);
    expect(validActivityConfiguration({ range: { units: 'touch' } }, 'attack')).toBe(true);
  });
  it('requires applicable area dimensions and refuses target overrides on forwards', () => {
    expect(validActivityConfiguration({ target: { template: { type: 'line', units: 'ft', size: '60' } } }, 'save')).toBe(false);
    expect(validActivityConfiguration({ target: { affects: { type: 'self', count: '2' } } }, 'heal')).toBe(false);
    expect(validActivityConfiguration(config, 'forward')).toBe(false);
    expect(validActivityConfiguration({ consumption: config.consumption ?? [] }, 'forward')).toBe(true);
  });
  it('rejects unknown or blank costs without treating missing metadata as zero', () => {
    expect(validActivityConfiguration({ consumption: [{ type: 'custom', value: '1' }] }, 'utility')).toBe(false);
    expect(validActivityConfiguration({ consumption: [{ type: 'itemUses', value: ' ' }] }, 'utility')).toBe(false);
    expect(validActivityConfiguration(undefined, 'utility')).toBe(true);
    expect(activityConfigurationLabels(undefined)).toEqual([]);
  });
});
