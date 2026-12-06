import type { FaqItem } from './types';

export const faqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: { mr: 'इमारत परवानगी कोठे अर्ज करावा?', en: 'Where do I apply for building permission?' },
    answer: {
      mr: 'बीपीएमएस ऑनलाईन प्रणालीद्वारे. सेवा पृष्ठावरील “अर्ज करा” दुवा वापरा.',
      en: 'Via the BPMS online system. Use the Apply link on the service page.',
    },
    tags: ['building', 'bpms'],
  },
  {
    id: 'faq-2',
    question: { mr: 'झोन प्रमाणपत्रासाठी किती दिवस लागतात?', en: 'How long does a zone certificate take?' },
    answer: {
      mr: 'कालावधी RTS अनुसूचीनुसार — CSMRDA कडून सत्यापित करा.',
      en: 'Timeline per RTS schedule — verify with CSMRDA.',
    },
    tags: ['zone', 'timeline'],
  },
  {
    id: 'faq-3',
    question: { mr: 'तक्रार कुठे नोंदवावी?', en: 'Where can I register a grievance?' },
    answer: {
      mr: 'आपले सरकार / PG पोर्टल दुवे संपर्क पृष्ठावर उपलब्ध.',
      en: 'Aaple Sarkar / PG portal links on the contact page.',
    },
    tags: ['grievance'],
  },
];