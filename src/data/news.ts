import type { NewsItem } from './types';

export const newsItems: NewsItem[] = [
  {
    id: 'n-1',
    title: { mr: 'बीपीएमएस अद्यतन — नवीन मॉड्यूल', en: 'BPMS update — new module' },
    excerpt: { mr: 'ऑनलाईन अर्ज सादरीकरणात सुधारणा.', en: 'Improvements in online application submission.' },
    date: '2025-11-25',
    category: { mr: 'सेवा', en: 'Services' },
  },
  {
    id: 'n-2',
    title: { mr: 'प्राधिकरण सभा इतिवृत्त', en: 'Authority meeting minutes' },
    excerpt: { mr: 'नोव्हेंबर २०२५ सभेचे इतिवृत्त प्रकाशित.', en: 'Minutes of November 2025 meeting published.' },
    date: '2025-11-22',
    category: { mr: 'प्रशासन', en: 'Administration' },
  },
];