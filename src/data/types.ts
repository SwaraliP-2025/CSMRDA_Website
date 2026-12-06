import type { AppLocale } from '@/i18n/routing';

export type Locale = AppLocale;

export type LocalizedText = { mr: string; en: string };

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export type FileAsset = {
  title: LocalizedText;
  href: string;
  fileType: 'PDF' | 'XLSX' | 'DOC' | 'ZIP';
  fileSize: string; // e.g. "2.4 MB"
  date: string; // ISO date
};

export type NavLink = {
  id: string;
  label: LocalizedText;
  href: string;
  children?: NavLink[];
};

export type Person = {
  name: LocalizedText;
  designation: LocalizedText;
  phone?: string; // TODO: verify with CSMRDA
  email?: string; // TODO: verify with CSMRDA
  officeNo?: string; // TODO: verify with CSMRDA
  imageAlt: LocalizedText;
};

export type ServiceStep = {
  title: LocalizedText;
  description: LocalizedText;
};

export type ChecklistItem = {
  id: string;
  label: LocalizedText;
  required: boolean;
};

export type Service = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  purpose: LocalizedText;
  whoCanApply: LocalizedText;
  steps: ServiceStep[];
  checklist: ChecklistItem[];
  feesNote: LocalizedText; // TODO: verify with CSMRDA
  timelineNote: LocalizedText; // TODO: verify with CSMRDA
  forms: FileAsset[];
  faq: { question: LocalizedText; answer: LocalizedText }[];
  applyUrl: string;
  trackUrl: string;
  relatedSlugs: string[];
  audiences: ('citizens' | 'builders' | 'business')[];
  category: LocalizedText;
};

export type Department = {
  slug: string;
  title: LocalizedText;
  overview: LocalizedText;
  functions: LocalizedText[];
  hod: Person;
  servicesHandled: string[]; // service slugs
  updates: PublicationItem[];
  documents: FileAsset[];
};

export type PublicationType =
  | 'tender'
  | 'notice'
  | 'gr'
  | 'circular'
  | 'recruitment'
  | 'budget'
  | 'audited-accounts'
  | 'meeting';

export type PublicationItem = {
  id: string;
  type: PublicationType;
  title: LocalizedText;
  date: string;
  source: LocalizedText;
  file?: FileAsset;
  externalUrl?: string;
};

export type Project = {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  status: 'planned' | 'ongoing' | 'completed';
  category: LocalizedText;
};

export type NewsItem = {
  id: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  date: string;
  category: LocalizedText;
};

export type GalleryItem = {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  transcript: LocalizedText;
};

export type SearchRecord = {
  id: string;
  type: 'service' | 'notice' | 'document' | 'tender' | 'page';
  title: LocalizedText;
  excerpt: LocalizedText;
  href: string;
  date?: string;
};

export type Tehsil = {
  id: string;
  name: LocalizedText;
  villages: { id: string; name: LocalizedText }[];
};

export type FaqItem = {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  tags: string[];
};