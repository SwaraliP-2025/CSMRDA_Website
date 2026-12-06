import type { LocalizedText } from './types';

export const tourismIntro: LocalizedText = {
  mr: 'छत्रपती संभाजीनगर महानगर प्रदेशात अजिंठा-वेरुळ, पैठण, खुलदाबाद, गंगापूरसह पर्यटन, वारसा व नियोजित विकास एकत्र येतो. प्राधिकरणाच्या कार्यक्षेत्रातील तहसील व गावांमध्ये पर्यटन सर्किट व पायाभूत सुविधा नियोजनाबद्दल माहिती.',
  en: 'The CSMRDA region combines tourism and heritage—from Ajanta-Ellora, Paithan, Khuldabad, and Gangapur—with planned development. Information on tourism circuits and infrastructure across tehsils in the authority’s jurisdiction.',
};

export const tourismHighlights: { title: LocalizedText; description: LocalizedText }[] = [
  {
    title: { mr: 'वारसा व पर्यटन स्थळे', en: 'Heritage & tourist destinations' },
    description: {
      mr: 'ऐतिहासिक स्थळे, धार्मिक परंपरा व सांस्कृतिक वारसा — स्थानिक मार्गदर्शक तपशील सत्यापित करा.',
      en: 'Historic sites, religious traditions, and cultural heritage — verify local details with official sources.',
    },
  },
  {
    title: { mr: 'पर्यटन सर्किट', en: 'Tourism circuits' },
    description: {
      mr: 'महानगर प्रदेशातील नियोजित भ्रमण मार्ग व सुविधा — नियोजन विभागाशी समन्वय.',
      en: 'Planned routes and amenities in the metropolitan region — coordinated with the planning department.',
    },
  },
  {
    title: { mr: 'पायाभूत सुविधा', en: 'Infrastructure' },
    description: {
      mr: 'रस्ते, विर매ळी, पार्किंग, सार्वजनिक सुविधा — विकास आराखड्यानुसार.',
      en: 'Roads, signage, parking, and public amenities — as per the development plan.',
    },
  },
];