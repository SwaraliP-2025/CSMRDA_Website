import type { FileAsset, LocalizedText } from './types';

export const officeHours: LocalizedText = {
  mr: 'सोमवार ते शुक्रवार: सकाळी १०:०० ते सायं. ६:०० (सुट्टीचे दिवस — शासकीय दिनदर्शिका)। वेळ CSMRDA कडून सत्यापित करा.',
  en: 'Monday to Friday: 10:00 AM to 6:00 PM (holidays per government calendar). Hours to be verified with CSMRDA.',
};

export const futurePlanIntro: LocalizedText = {
  mr: 'इमारतीच्या भविष्य नकाशा (F-plan) सादर करताना लागू नियम, प्रमाण व दस्तऐवज यादी — बीपीएमएस प्रणालीद्वारे अर्ज.',
  en: 'Rules, standards, and document lists for submitting building future plans (F-plans) — apply via the BPMS system.',
};

export const futurePlanPoints: LocalizedText[] = [
  {
    mr: 'मंजूर जमीन वापर व आराखडा नियमांचे पालन अनिवार्य.',
    en: 'Compliance with sanctioned land use and development regulations is mandatory.',
  },
  {
    mr: 'डिजिटल स्वाक्षरीत नकाशे आणि मध्यम विभागीय मंजुरी जेथे लागू.',
    en: 'Digitally signed drawings and departmental NOCs where applicable.',
  },
  {
    mr: 'अपूर्ण दस्तऐवजासाठी सुधारणा सूचना जारी होऊ शकते.',
    en: 'Revision notices may be issued for incomplete submissions.',
  },
];

export const onlineServicesLinks: { label: LocalizedText; href: string; description: LocalizedText }[] = [
  {
    label: { mr: 'बीपीएमएस — इमारत परवानगी', en: 'BPMS — building permission' },
    description: {
      mr: 'ऑनलाईन अर्ज, शुल्क, स्थिती',
      en: 'Online application, fees, status',
    },
    href: 'https://example-bpms.placeholder.gov.in',
  },
  {
    label: { mr: 'महा ई-निविदा', en: 'Maha e-Tender' },
    description: { mr: 'निविदा सूचना', en: 'Tender notices' },
    href: 'https://mahatenders.gov.in',
  },
  {
    label: { mr: 'ऑनलाईन RTI', en: 'Online RTI' },
    description: { mr: 'माहितीचा अधिकार अर्ज', en: 'RTI applications' },
    href: 'https://rtionline.maharashtra.gov.in',
  },
  {
    label: { mr: 'आपले सरकार', en: 'Aaple Sarkar' },
    description: { mr: 'तक्रार व सेवा', en: 'Grievance and services' },
    href: 'https://aaplesarkar.mahaonline.gov.in',
  },
];

export const documentCentreItems: { title: LocalizedText; description: LocalizedText; href: string; file?: FileAsset }[] = [
  {
    title: { mr: 'इमारत परवानगी दस्तऐवज यादी', en: 'Building permission checklist' },
    description: { mr: 'सेवा पृष्ठावर संपूर्ण यादी', en: 'Full checklist on the service page' },
    href: '/services/building-permission',
    file: {
      title: { mr: 'यादी PDF', en: 'Checklist PDF' },
      href: '#',
      fileType: 'PDF',
      fileSize: '—',
      date: '2025-01-15',
    },
  },
  {
    title: { mr: 'लेआउट परवानगी दस्तऐवज यादी', en: 'Layout permission checklist' },
    description: { mr: 'लेआउट मंजुरीसाठी', en: 'For layout approval' },
    href: '/services/layout-approval',
    file: {
      title: { mr: 'यादी PDF', en: 'Checklist PDF' },
      href: '#',
      fileType: 'PDF',
      fileSize: '—',
      date: '2025-01-15',
    },
  },
  {
    title: { mr: 'मसुदा / मंजूर विकास आराखडा', en: 'Draft / approved development plan' },
    description: { mr: 'प्रकाशने व आराखडा विभाग', en: 'Publications and plan section' },
    href: '/development-plan',
  },
  {
    title: { mr: 'शासन निर्णय व परिपत्रके', en: 'GRs and circulars' },
    description: { mr: 'गाळण्यायोग्य प्रकाशने', en: 'Filterable publications' },
    href: '/publications',
  },
];