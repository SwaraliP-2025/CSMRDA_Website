import type { LocalizedText } from '../types';

export type VillageFieldStatus = 'set' | 'in_progress' | 'no' | 'distance';

export type VillageField = {
  label: LocalizedText;
  status: VillageFieldStatus;
  /** Display when status is set or distance */
  value?: LocalizedText;
};

export type VillageSection = {
  id: string;
  title: LocalizedText;
  fields: VillageField[];
};

export type VillageAdminContact = {
  role: LocalizedText;
  name?: LocalizedText;
  note?: LocalizedText;
};

export type VillageProfile = {
  slug: string;
  /** Example public URL pattern for this village microsite */
  publicSiteHint: LocalizedText;
  name: LocalizedText;
  district: LocalizedText;
  taluka: LocalizedText;
  state: LocalizedText;
  pinCode: string;
  lgdCode: string;
  censusVillageCode: string;
  gramPanchayat: LocalizedText;
  boundary: {
    areaKm2: number;
    perimeterKm: number;
  };
  mapLayers: { label: LocalizedText; summary: LocalizedText }[];
  planningKpis: {
    layouts: number;
    openPlots: number;
    unauthorized: number;
    gunthewari: { done: number; inProcess: number; applied: number };
  };
  governance: {
    sarpanch: LocalizedText;
    secretary: LocalizedText;
  };
  adminContacts: VillageAdminContact[];
  citizenLinks: { label: LocalizedText; href: string }[];
  sections: VillageSection[];
};