import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'pr-1',
    title: { mr: 'प्राथमिक रस्ता जाळे — विभाग १', en: 'Primary road network — phase 1' },
    summary: { mr: 'महानगर प्रदेशात प्राथमिक रस्ते व द्रुतगती मार्ग.', en: 'Primary roads and corridors in the metropolitan region.' },
    status: 'ongoing',
    category: { mr: 'रस्ते', en: 'Roads' },
  },
  {
    id: 'pr-2',
    title: { mr: 'सार्वजनिक वाहतूक योजना', en: 'Public transport plan' },
    summary: { mr: 'मेट्रो/बस राफ्टार योजनांचा अभ्यास.', en: 'Study of metro/bus rapid transit plans.' },
    status: 'planned',
    category: { mr: 'वाहतूक', en: 'Transport' },
  },
  {
    id: 'pr-3',
    title: { mr: 'वाढ केंद्र — उदाहरण', en: 'Growth centre — sample' },
    summary: { mr: 'नियोजित वाढ केंद्र वाढीव पायाभूत सुविधा.', en: 'Planned growth centre with incremental infrastructure.' },
    status: 'ongoing',
    category: { mr: 'वाढ केंद्र', en: 'Growth centre' },
  },
];