import type { LocalizedText } from './types';

/** UI chrome and page labels — bilingual; CMS can replace this module. */
export const labels = {
  home: { mr: 'मुख्यपृष्ठ', en: 'Home' } satisfies LocalizedText,
  about: { mr: 'प्राधिकरण', en: 'About' } satisfies LocalizedText,
  listen: { mr: 'ऐका', en: 'Listen' } satisfies LocalizedText,
  vision: { mr: 'दृष्टी', en: 'Vision' } satisfies LocalizedText,
  mission: { mr: 'उद्दिष्ट', en: 'Mission' } satisfies LocalizedText,
  phone: { mr: 'दूरध्वनी', en: 'Phone' } satisfies LocalizedText,
  email: { mr: 'ई-मेल', en: 'Email' } satisfies LocalizedText,
  officeNo: { mr: 'कार्यालय क्र.', en: 'Office no.' } satisfies LocalizedText,
  villageListTodo: {
    mr: 'गाव यादी — CSMRDA कडून सत्यापित करा',
    en: 'Village list — to be verified with CSMRDA',
  } satisfies LocalizedText,
  searchOfficers: { mr: 'अधिकारी शोधा', en: 'Search officers' } satisfies LocalizedText,
  searchOfficersPlaceholder: {
    mr: 'नाव किंवा पदनाम…',
    en: 'Name or designation…',
  } satisfies LocalizedText,
  mainMenu: { mr: 'मुख्य मेनू', en: 'Main menu' } satisfies LocalizedText,
  organogramCaption: {
    mr: 'प्राधिकरण संघटना चार्ट — स्क्रीन रीडरसाठी खालील यादी',
    en: 'Authority organisation chart — list below for screen readers',
  } satisfies LocalizedText,
  downloadChart: { mr: 'चार्ट प्रिंट करा', en: 'Print chart' } satisfies LocalizedText,
  alsoAvailableIn: { mr: 'हे पृष्ठ उपलब्ध', en: 'This page is also available in' } satisfies LocalizedText,
  marathi: { mr: 'मराठी', en: 'Marathi' } satisfies LocalizedText,
  english: { mr: 'इंग्रजी', en: 'English' } satisfies LocalizedText,
  noOfficerMatches: { mr: 'निकाल सापडले नाहीत', en: 'No officers match your search' } satisfies LocalizedText,
  externalLink: { mr: 'बाह्य दुवा', en: 'External link' } satisfies LocalizedText,
  departments: { mr: 'विभाग', en: 'Departments' } satisfies LocalizedText,
  deptFunctions: { mr: 'कार्ये', en: 'Functions' } satisfies LocalizedText,
  deptHod: { mr: 'विभाग प्रमुख', en: 'Head of department' } satisfies LocalizedText,
  deptServices: { mr: 'सेवा', en: 'Services handled' } satisfies LocalizedText,
  deptUpdates: { mr: 'अलीकडील अद्यतने', en: 'Latest updates' } satisfies LocalizedText,
  deptDocuments: { mr: 'दस्तऐवज', en: 'Documents' } satisfies LocalizedText,
  deptOrganogramNote: {
    mr: 'संपूर्ण प्राधिकरण चार्ट पाहण्यासाठी संघटना रचना पृष्ठ उघडा.',
    en: 'Open the organogram page for the full authority chart.',
  } satisfies LocalizedText,
  contact: { mr: 'संपर्क', en: 'Contact' } satisfies LocalizedText,
  address: { mr: 'पत्ता', en: 'Address' } satisfies LocalizedText,
  helpline: { mr: 'हेल्पलाइन', en: 'Helpline' } satisfies LocalizedText,
  emergency: { mr: 'आणीबाणी', en: 'Emergency' } satisfies LocalizedText,
  mapPlaceholder: { mr: 'नकाशा स्थान', en: 'Map placeholder' } satisfies LocalizedText,
  grievance: { mr: 'तक्रार निवारण', en: 'Grievance' } satisfies LocalizedText,
  feedbackTitle: { mr: 'अभिप्राय', en: 'Feedback' } satisfies LocalizedText,
  faqSearch: { mr: 'वारंवार विचारले जाणारे प्रश्न शोधा', en: 'Search FAQ' } satisfies LocalizedText,
  chatbotSoon: { mr: 'चॅटबॉट (लवकरच)', en: 'Chatbot (coming soon)' } satisfies LocalizedText,
  helpBtn: { mr: 'मदत', en: 'Help' } satisfies LocalizedText,
} as const;

export const pageTitles = {
  futurePlan: {
    mr: 'भविष्य नकाशा / Future Plan',
    en: 'Future Plan (F-plan guidance)',
  } satisfies LocalizedText,
  documents: {
    mr: 'दस्तऐवज केंद्र',
    en: 'Document centre',
  } satisfies LocalizedText,
  onlineServices: {
    mr: 'ऑनलाईन सेवा',
    en: 'Online services',
  } satisfies LocalizedText,
  officeHours: {
    mr: 'कार्यालयीन वेळ',
    en: 'Office hours',
  } satisfies LocalizedText,
  viewFullOrganogram: {
    mr: 'संपूर्ण संघटना रचना पहा',
    en: 'View full organogram',
  } satisfies LocalizedText,
  openPortal: { mr: 'पोर्टल उघडा', en: 'Open portal' } satisfies LocalizedText,
  allPortals: { mr: 'सर्व पोर्टल', en: 'All portals' } satisfies LocalizedText,
  buildingPermissionService: {
    mr: 'इमारत परवानगी सेवा',
    en: 'Building permission service',
  } satisfies LocalizedText,
} as const;