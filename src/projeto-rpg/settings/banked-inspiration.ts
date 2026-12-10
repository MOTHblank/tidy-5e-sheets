import type { BankedInspiration, SessionCharacter } from '../host-api';

export interface BankedResource {
  id: string;
  name: string;
  max: number;
}

/** Legacy bridges expose resources as unknown. Do not synthesize missing maxima. */
export function bankedResources(resources: readonly unknown[] | undefined): BankedResource[] {
  const found = new Map<string,BankedResource>();
  for (const resource of resources ?? []) {
    if (typeof resource !== 'object' || resource === null) continue;
    if (!('id' in resource) || typeof resource.id !== 'string' ||
        !('name' in resource) || typeof resource.name !== 'string' ||
        !('max' in resource) || typeof resource.max !== 'number' ||
        !Number.isSafeInteger(resource.max) || resource.max <= 0) continue;
    found.set(resource.id, { id:resource.id, name:resource.name, max:resource.max });
  }
  return [...found.values()];
}

export function bankedSource(config: BankedInspiration | undefined, character: Pick<SessionCharacter,'id'|'resourcesSpent'>, resources: readonly unknown[] | undefined) {
  if (!config?.enabled) return undefined;
  const resource = bankedResources(resources).find(r=>r.id===config.sources[character.id]);
  if (!resource) return undefined;
  return {...resource, available:Math.max(0,resource.max-Math.max(0,character.resourcesSpent[resource.id]??0))};
}

export function canManageBanked(config: BankedInspiration | undefined, canEdit: boolean, isGm: boolean): boolean {
  return config?.enabled === true && canEdit && (!config.gmOnly || isGm);
}
