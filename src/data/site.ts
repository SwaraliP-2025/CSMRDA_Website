import type { LocalizedText, Person } from './types';

export const siteMeta = {
  lastUpdated: '2025-12-01',
  visitorCountPlaceholder: '—', // TODO: verify with CSMRDA
};

export const keyNumbers = {
  areaSqKm: null as number | null, // TODO: verify with CSMRDA
  tehsils: 8, // TODO: verify with CSMRDA
  villages: 311, // TODO: verify exact count with CSMRDA
};

export const contactInfo = {
  address: {
    mr: 'छत्रपती संभाजीनगर महानगर प्रदेश विकास प्राधिकरण, छत्रपती संभाजीनगर — पत्ता अद्यतन करणे आवश्यक', // TODO: verify with CSMRDA
    en: 'CSMRDA, Chhatrapati Sambhajinagar — address to be confirmed', // TODO: verify with CSMRDA
  },
  helpline: '—', // TODO: verify with CSMRDA
  emergency: '—', // TODO: verify with CSMRDA
  email: 'contact@csmrda.in', // TODO: verify with CSMRDA
};

export const flashUpdates: LocalizedText[] = [
  {
    mr: 'बीपीएमएस ऑनलाईन प्रणालीद्वारे इमारत/विकास परवानगी अर्ज सादर करता येतात.',
    en: 'Building/development permission applications can be submitted via the BPMS online system.',
  },
  {
    mr: 'मसुदा प्रादेशिक विकास आराखडा सार्वजनिक सूचनेसाठी उपलब्ध.',
    en: 'Draft Regional Development Plan available for public notice.',
  },
  {
    mr: 'निविदा माहितीसाठी mahatenders.gov.in पहा.',
    en: 'For tender information, visit mahatenders.gov.in.',
  },
];

export const dignitaries: (Person & { role: LocalizedText })[] = [
  {
    role: { mr: 'माननीय मुख्यमंत्री, महाराष्ट्र', en: 'Hon. Chief Minister, Maharashtra' },
    name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
    designation: { mr: 'मुख्यमंत्री', en: 'Chief Minister' },
    imageAlt: { mr: 'मुख्यमंत्री — छायाचित्र स्थान', en: 'Chief Minister — photo placeholder' },
  },
  {
    role: { mr: 'उपमुख्यमंत्री', en: 'Deputy Chief Minister' },
    name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
    designation: { mr: 'उपमुख्यमंत्री', en: 'Deputy Chief Minister' },
    imageAlt: { mr: 'उपमुख्यमंत्री — छायाचित्र स्थान', en: 'Deputy CM — photo placeholder' },
  },
  {
    role: { mr: 'नगरविकास मंत्री', en: 'Minister, Urban Development' },
    name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
    designation: { mr: 'मंत्री, नगरविकास विभाग', en: 'Minister, Urban Development Department' },
    imageAlt: { mr: 'नगरविकास मंत्री — छायाचित्र स्थान', en: 'Urban Development Minister — placeholder' },
  },
  {
    role: { mr: 'अध्यक्ष, CSMRDA', en: 'Chairman, CSMRDA' },
    name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
    designation: { mr: 'अध्यक्ष', en: 'Chairman' },
    imageAlt: { mr: 'अध्यक्ष — छायाचित्र स्थान', en: 'Chairman — photo placeholder' },
  },
  {
    role: { mr: 'महानगर आयुक्त', en: 'Metropolitan Commissioner' },
    name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
    designation: { mr: 'महानगर आयुक्त, CSMRDA', en: 'Metropolitan Commissioner, CSMRDA' },
    phone: '—', // TODO: verify with CSMRDA
    email: '—', // TODO: verify with CSMRDA
    imageAlt: { mr: 'महानगर आयुक्त — छायाचित्र स्थान', en: 'Metropolitan Commissioner — placeholder' },
  },
];

export const importantLinks = [
  { label: { mr: 'भारत सरकार', en: 'Government of India' }, href: 'https://www.india.gov.in' },
  { label: { mr: 'महाराष्ट्र शासन', en: 'Government of Maharashtra' }, href: 'https://www.maharashtra.gov.in' },
  { label: { mr: 'आपले सरकार', en: 'Aaple Sarkar' }, href: 'https://aaplesarkar.mahaonline.gov.in' },
  { label: { mr: 'महा ई-निविदा', en: 'Maha e-Tender' }, href: 'https://mahatenders.gov.in' },
  { label: { mr: 'RTS / सेवा हक्क', en: 'RTS / Citizen services' }, href: 'https://rts.maharashtra.gov.in' },
];

export const socialLinks = [
  { label: 'Facebook', href: '#' }, // TODO: verify with CSMRDA
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
];