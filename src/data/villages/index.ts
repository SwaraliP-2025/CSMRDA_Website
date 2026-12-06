import type { VillageProfile } from './types';
import { tisgaonProfile } from './tisgaon';

const profiles: VillageProfile[] = [tisgaonProfile];

export function getVillageBySlug(slug: string): VillageProfile | undefined {
  return profiles.find((p) => p.slug === slug);
}

export function listVillageProfiles(): VillageProfile[] {
  return profiles;
}

export const villageSlugs = profiles.map((p) => p.slug);