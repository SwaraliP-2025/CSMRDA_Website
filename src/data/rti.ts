import type { LocalizedText } from './types';

export const rtiContent = {
  title: { mr: 'माहितीचा अधिकार (RTI)', en: 'Right to Information (RTI)' },
  intro: {
    mr: 'माहितीचा अधिकार अधिनियम, २००५ अंतर्गत माहिती मिळविण्यासाठी अर्ज प्रक्रिया.',
    en: 'Process to obtain information under the Right to Information Act, 2005.',
  } satisfies LocalizedText,
  onlineUrl: 'https://rtionline.maharashtra.gov.in',
  rtsNote: {
    mr: 'सेवा हक्क अधिनियम (RTS) अंतर्गत वेळमर्यादा व अर्ज प्रक्रिया — सेवा हक्क पृष्ठ पहा.',
    en: 'Timelines and procedures under RTS — see Citizen Charter page.',
  } satisfies LocalizedText,
};

export const citizenCharter = {
  title: { mr: 'सेवा हक्क / नागरिक चार्टर', en: 'Citizen Charter / Service rights' },
  intro: {
    mr: 'प्राधिकरणाच्या सेवांसाठी अपेक्षित कालावधी, जबाबदाऱ्या व तक्रार निवारण.',
    en: 'Expected timelines, responsibilities, and grievance redressal for authority services.',
  } satisfies LocalizedText,
  services: [
    {
      name: { mr: 'झोन प्रमाणपत्र', en: 'Zone certificate' },
      timeline: { mr: '— दिवस (सत्यापित करा)', en: '— days (verify)' },
    },
    {
      name: { mr: 'इमारत परवानगी', en: 'Building permission' },
      timeline: { mr: 'RTS अनुसूचीनुसार', en: 'Per RTS schedule' },
    },
  ],
};