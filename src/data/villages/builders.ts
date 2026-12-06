import type { LocalizedText } from '../types';
import type { VillageField, VillageSection } from './types';

export const L = (mr: string, en: string): LocalizedText => ({ mr, en });

export function v(label: LocalizedText, value: string | LocalizedText): VillageField {
  const val = typeof value === 'string' ? { mr: value, en: value } : value;
  return { label, status: 'set', value: val };
}

export function ip(label: LocalizedText): VillageField {
  return { label, status: 'in_progress' };
}

export function no(label: LocalizedText): VillageField {
  return { label, status: 'no' };
}

export function dist(label: LocalizedText, text: LocalizedText): VillageField {
  return { label, status: 'distance', value: text };
}

export function section(id: string, title: LocalizedText, fields: VillageField[]): VillageSection {
  return { id, title, fields };
}