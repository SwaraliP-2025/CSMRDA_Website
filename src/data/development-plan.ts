import type { FileAsset, LocalizedText } from './types';

export const dpIntro: LocalizedText = {
  mr: 'प्रादेशिक व विकास आराखडा दस्तऐवज, गावनिहाय माहिती व GIS पोर्टल प्रवेश.',
  en: 'Regional and development plan documents, village-wise information, and GIS portal access.',
};

export const dpDocuments: FileAsset[] = [
  {
    title: { mr: 'मसुदा प्रादेशिक विकास आराखडा', en: 'Draft Regional Development Plan' },
    href: '#',
    fileType: 'PDF',
    fileSize: '—', // TODO: verify with CSMRDA
    date: '2025-06-01',
  },
  {
    title: { mr: 'मंजूर विकास आराखडा (भाग)', en: 'Approved development plan (part)' },
    href: '#',
    fileType: 'PDF',
    fileSize: '—',
    date: '2020-01-01',
  },
];

export const gisPortal = {
  title: { mr: 'GIS / नकाशा पोर्टल', en: 'GIS / Map portal' },
  description: {
    mr: 'प्रादेशिक नकाशा, झोनिंग व थेट Connectivity — बाह्य GIS प्रणालीकडे दुवा.',
    en: 'Regional maps, zoning, and layers — link to external GIS system.',
  },
  href: '#', // TODO: verify with CSMRDA
};