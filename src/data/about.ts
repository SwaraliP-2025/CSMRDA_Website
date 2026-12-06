import type { LocalizedText, Person, Tehsil } from './types';

export const aboutOverview: LocalizedText = {
  mr: 'छत्रपती संभाजीनगर महानगर प्रदेश विकास प्राधिकरण (CSMRDA) हे महाराष्ट्र शासन, नगरविकास विभागाच्या प्रशासकीय नियंत्रणाखालील प्रादेशिक नियोजन प्राधिकरण आहे. प्राधिकरणाच्या कार्यक्षेत्रात छत्रपती संभाजीनगर जिल्ह्यातील निश्चित तहसील व गावे तसेच अंधारक्षेत्र समाविष्ट आहे.',
  en: 'Chhatrapati Sambhajinagar Metropolitan Region Development Authority (CSMRDA) is a regional planning authority under the Urban Development Department, Government of Maharashtra. Its jurisdiction covers specified tehsils and villages in Chhatrapati Sambhajinagar district, including fringe areas.',
};

export const visionMission = {
  vision: {
    mr: 'शाश्वत, समावेशक व योजनाबद्ध महानगर प्रदेश विकास.',
    en: 'Sustainable, inclusive, and planned metropolitan region development.',
  },
  mission: {
    mr: 'प्रादेशिक विकास आराखडा अंमलबजावणी, परवानगी सेवा, पायाभूत सुविधा व नागरिक-केंद्रित प्रशासन.',
    en: 'Implement regional development plans, permission services, infrastructure, and citizen-centric administration.',
  },
};

export const tehsils: Tehsil[] = [
  {
    id: 'csn',
    name: { mr: 'छत्रपती संभाजीनगर', en: 'Chhatrapati Sambhajinagar' },
    villages: [{ id: 'tisgaon', name: { mr: 'तिसगाव', en: 'Tisgaon' } }],
  },
  {
    id: 'gangapur',
    name: { mr: 'गंगापूर', en: 'Gangapur' },
    villages: [{ id: 'v3', name: { mr: 'गाव — उदाहरण', en: 'Village — sample' } }],
  },
  {
    id: 'khuldabad',
    name: { mr: 'खुलदाबाद', en: 'Khuldabad' },
    villages: [],
  },
  {
    id: 'paithan',
    name: { mr: 'पैठण', en: 'Paithan' },
    villages: [],
  },
  {
    id: 'phulambri',
    name: { mr: 'फुलंब्री', en: 'Phulambri' },
    villages: [],
  },
  {
    id: 'vaijapur',
    name: { mr: 'वैजापूर', en: 'Vaijapur' }, // TODO: verify with CSMRDA — jurisdiction list
    villages: [],
  },
  {
    id: 'sillod',
    name: { mr: 'सिल्लोड', en: 'Sillod' }, // TODO: verify with CSMRDA
    villages: [],
  },
  {
    id: 'kannad',
    name: { mr: 'कन्नड', en: 'Kannad' }, // TODO: verify with CSMRDA
    villages: [],
  },
];

export const leadership: Person[] = [
  {
    name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
    designation: { mr: 'अध्यक्ष', en: 'Chairman' },
    phone: '—',
    email: '—',
    officeNo: '—',
    imageAlt: { mr: 'अध्यक्ष', en: 'Chairman' },
  },
  {
    name: { mr: '—', en: '—' },
    designation: { mr: 'महानगर आयुक्त', en: 'Metropolitan Commissioner' },
    phone: '—',
    email: '—',
    officeNo: '—',
    imageAlt: { mr: 'महानगर आयुक्त', en: 'Metropolitan Commissioner' },
  },
];

export const officersDirectory: Person[] = [
  {
    name: { mr: '—', en: '—' },
    designation: { mr: 'नियोजन अधिकारी', en: 'Planning Officer' },
    phone: '—',
    email: '—',
    officeNo: '—',
    imageAlt: { mr: 'अधिकारी', en: 'Officer' },
  },
  {
    name: { mr: '—', en: '—' },
    designation: { mr: 'इमारत परवानगी अधिकारी', en: 'Building Permission Officer' },
    phone: '—',
    email: '—',
    officeNo: '—',
    imageAlt: { mr: 'अधिकारी', en: 'Officer' },
  },
  {
    name: { mr: '—', en: '—' },
    designation: { mr: 'लेखा अधिकारी', en: 'Accounts Officer' },
    phone: '—',
    email: '—',
    officeNo: '—',
    imageAlt: { mr: 'अधिकारी', en: 'Officer' },
  },
  {
    name: { mr: '—', en: '—' },
    designation: { mr: 'अग्निसुरक्षा अधिकारी', en: 'Fire Safety Officer' },
    phone: '—',
    email: '—',
    officeNo: '—',
    imageAlt: { mr: 'अधिकारी', en: 'Officer' },
  },
];

export const authorityText: LocalizedText = {
  mr: 'प्राधिकरण व समितीची रचना, सदस्यत्व व अधिकार — अधिकृत शासन निर्णयानुसार. तपशील सत्यापित करणे आवश्यक.',
  en: 'Composition, membership, and powers of the authority and committees — as per official government resolutions. Details to be verified.',
};