import type { LocalizedText } from './types';

export type OrganogramNode = {
  id: string;
  title: LocalizedText;
  reportsTo?: string;
};

/** Structure for CMS replacement — names/designations TODO: verify with CSMRDA */
export const organogramNodes: OrganogramNode[] = [
  {
    id: 'chairman',
    title: { mr: 'अध्यक्ष, CSMRDA', en: 'Chairman, CSMRDA' },
  },
  {
    id: 'commissioner',
    title: { mr: 'महानगर आयुक्त', en: 'Metropolitan Commissioner' },
    reportsTo: 'chairman',
  },
  {
    id: 'admin',
    title: { mr: 'प्रशासन विभाग', en: 'Administration' },
    reportsTo: 'commissioner',
  },
  {
    id: 'finance',
    title: { mr: 'लेखा व वित्त', en: 'Accounts & Finance' },
    reportsTo: 'commissioner',
  },
  {
    id: 'planning',
    title: { mr: 'नियोजन', en: 'Planning' },
    reportsTo: 'commissioner',
  },
  {
    id: 'bp',
    title: { mr: 'इमारत परवानगी / लेआउट', en: 'Building permission / Layouts' },
    reportsTo: 'commissioner',
  },
  {
    id: 'land',
    title: { mr: 'जमीन व एस्टेट', en: 'Land & Estate' },
    reportsTo: 'commissioner',
  },
  {
    id: 'encroach',
    title: { mr: 'अवैध बांधकाम व अतिक्रमण', en: 'Illegal construction & encroachment' },
    reportsTo: 'commissioner',
  },
  {
    id: 'engineering',
    title: { mr: 'अभियांत्रिकी', en: 'Engineering' },
    reportsTo: 'commissioner',
  },
  {
    id: 'fire',
    title: { mr: 'अग्निशमन', en: 'Fire' },
    reportsTo: 'commissioner',
  },
];

export const organogramIntro: LocalizedText = {
  mr: 'प्राधिकरणाची विभागीय रचना — अधिकृत नियुक्त्या व नावे CSMRDA कडून सत्यापित करणे आवश्यक.',
  en: 'Departmental structure of the authority — appointments and names to be verified with CSMRDA.',
};