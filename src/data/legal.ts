import type { LocalizedText } from './types';

export type LegalPage = {
  slug: string;
  title: LocalizedText;
  sections: { heading: LocalizedText; body: LocalizedText }[];
};

export const legalPages: LegalPage[] = [
  {
    slug: 'accessibility',
    title: { mr: 'सुलभता विधान', en: 'Accessibility Statement' },
    sections: [
      {
        heading: { mr: 'प्रतिबद्धता', en: 'Commitment' },
        body: {
          mr: 'हे संकेतस्थळ WCAG 2.2 AA व GIGW 3.0 मार्गदर्शक तत्त्वांनुसार सुलभ ठेवण्याचे लक्ष्य ठेवते.',
          en: 'This website aims to conform to WCAG 2.2 AA and GIGW 3.0 guidelines.',
        },
      },
    ],
  },
  {
    slug: 'privacy',
    title: { mr: 'गोपनीयता धोरण', en: 'Privacy Policy' },
    sections: [
      {
        heading: { mr: 'वैयक्तिक माहिती', en: 'Personal information' },
        body: {
          mr: 'फॉर्मद्वारे संकलित माहिती केवळ सेवा व अभिप्राय उद्देशांसाठी वापरली जाईल.',
          en: 'Information collected via forms will be used only for service and feedback purposes.',
        },
      },
    ],
  },
  {
    slug: 'disclaimer',
    title: { mr: 'अस्वीकरण', en: 'Disclaimer' },
    sections: [
      {
        heading: { mr: 'अचूकता', en: 'Accuracy' },
        body: {
          mr: 'माहिती माहितीच्या हेतूने आहे; अधिकृत दस्तऐवजांशी तफावत असल्यास अधिकृत प्रती ग्राह्य धरण्यात येईल.',
          en: 'Information is indicative; official documents prevail in case of discrepancy.',
        },
      },
    ],
  },
  {
    slug: 'terms',
    title: { mr: 'वापर अटी', en: 'Terms of Use' },
    sections: [
      {
        heading: { mr: 'वापर', en: 'Use' },
        body: {
          mr: 'संकेतस्थळाचा वापर कायद्याच्या अटींनुसार करावा.',
          en: 'Use of this website is subject to applicable law.',
        },
      },
    ],
  },
  {
    slug: 'copyright',
    title: { mr: 'कॉपीराइट', en: 'Copyright' },
    sections: [
      {
        heading: { mr: 'मालकी', en: 'Ownership' },
        body: {
          mr: 'संकेतस्थळ सामग्री CSMRDA / महाराष्ट्र शासनाची मालकी — अनुमतीशिवाय पुनरुत्पादन निषिद्ध.',
          en: 'Content is owned by CSMRDA / Government of Maharashtra — reproduction without permission is prohibited.',
        },
      },
    ],
  },
  {
    slug: 'hyperlinking',
    title: { mr: 'हायपरलिंक धोरण', en: 'Hyperlinking Policy' },
    sections: [
      {
        heading: { mr: 'बाह्य दुवे', en: 'External links' },
        body: {
          mr: 'बाह्य संकेतस्थळांच्या सामग्रीसाठी CSMRDA जबाबदार नाही.',
          en: 'CSMRDA is not responsible for external site content.',
        },
      },
    ],
  },
];

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}