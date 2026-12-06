import type { Department } from './types';

const hodPlaceholder = (mr: string, en: string) => ({
  name: { mr: '—', en: '—' }, // TODO: verify with CSMRDA
  designation: { mr, en },
  phone: '—', // TODO: verify with CSMRDA
  email: '—', // TODO: verify with CSMRDA
  officeNo: '—', // TODO: verify with CSMRDA
  imageAlt: { mr: `${mr} — छायाचित्र स्थान`, en: `${en} — photo placeholder` },
});

export const departments: Department[] = [
  {
    slug: 'administration',
    title: { mr: 'प्रशासन विभाग', en: 'Administration Department' },
    overview: {
      mr: 'प्राधिकरणाच्या दैनंदिन प्रशासन, कायदेशीर व समन्वय कार्य.',
      en: 'Day-to-day administration, legal, and coordination functions of the authority.',
    },
    functions: [
      { mr: 'सामान्य प्रशासन व लोकसंपर्क', en: 'General administration and public relations' },
      { mr: 'सभा व निर्णय अंमलबजावणी', en: 'Meetings and decision implementation' },
    ],
    hod: hodPlaceholder('विभाग प्रमुख, प्रशासन', 'HOD, Administration'),
    servicesHandled: [],
    updates: [],
    documents: [],
  },
  {
    slug: 'accounts-finance',
    title: { mr: 'लेखा व वित्त विभाग', en: 'Accounts & Finance Department' },
    overview: {
      mr: 'अंदाजपत्रक, लेखा, ऑडिट व वित्तीय नियंत्रण.',
      en: 'Budget, accounts, audit, and financial control.',
    },
    functions: [
      { mr: 'अंदाजपत्रक तयारी', en: 'Budget preparation' },
      { mr: 'देयके व वसुली', en: 'Payments and collections' },
    ],
    hod: hodPlaceholder('विभाग प्रमुख, लेखा व वित्त', 'HOD, Accounts & Finance'),
    servicesHandled: [],
    updates: [],
    documents: [],
  },
  {
    slug: 'planning',
    title: { mr: 'नियोजन विभाग', en: 'Planning Department' },
    overview: {
      mr: 'प्रादेशिक/विकास आराखडा, भू-वापर नियोजन, GIS.',
      en: 'Regional/development plan, land-use planning, GIS.',
    },
    functions: [
      { mr: 'विकास आराखडा तयारी व सुधारणा', en: 'DP preparation and revision' },
      { mr: 'झोन व नकाशा सेवा', en: 'Zoning and mapping services' },
    ],
    hod: hodPlaceholder('विभाग प्रमुख, नियोजन', 'HOD, Planning'),
    servicesHandled: ['zone-certificate', 'part-plan-certificate'],
    updates: [],
    documents: [
      {
        title: { mr: 'मसुदा प्रादेशिक विकास आराखडा', en: 'Draft Regional Development Plan' },
        href: '#',
        fileType: 'PDF',
        fileSize: '—',
        date: '2025-06-01',
      },
    ],
  },
  {
    slug: 'building-permission-layouts',
    title: { mr: 'इमारत परवानगी व लेआउट विभाग', en: 'Building Permission & Layouts Department' },
    overview: {
      mr: 'इमारत परवानगी, लेआउट मंजुरी, बीपीएमएस समन्वय.',
      en: 'Building permission, layout approval, BPMS coordination.',
    },
    functions: [
      { mr: 'बीपीएमएस ऑनलाईन प्रणाली', en: 'BPMS online system' },
      { mr: 'परवानगी पडताळणी', en: 'Permission scrutiny' },
    ],
    hod: hodPlaceholder('विभाग प्रमुख, इमारत परवानगी', 'HOD, Building Permission'),
    servicesHandled: ['building-permission', 'layout-approval'],
    updates: [],
    documents: [],
  },
  {
    slug: 'land-estate',
    title: { mr: 'जमीन व एस्टेट विभाग', en: 'Land & Estate Department' },
    overview: { mr: 'जमीन विक्री/भाडे, एस्टेट व्यवस्थापन.', en: 'Land disposal/lease, estate management.' },
    functions: [{ mr: 'प्राधिकरणाची मालमत्ता व्यवस्थापन', en: 'Authority property management' }],
    hod: hodPlaceholder('विभाग प्रमुख, जमीन व एस्टेट', 'HOD, Land & Estate'),
    servicesHandled: [],
    updates: [],
    documents: [],
  },
  {
    slug: 'illegal-construction-encroachment',
    title: { mr: 'अवैध बांधकाम व अतिक्रमण विभाग', en: 'Illegal Construction & Encroachment Removal' },
    overview: { mr: 'अवैध बांधकाम कारवाई व अतिक्रमण हटवणूक.', en: 'Action on illegal construction and encroachment removal.' },
    functions: [{ mr: 'पथक तपासणी व नोटीस', en: 'Field inspection and notices' }],
    hod: hodPlaceholder('विभाग प्रमुख, अतिक्रमण', 'HOD, Encroachment'),
    servicesHandled: [],
    updates: [],
    documents: [],
  },
  {
    slug: 'engineering',
    title: { mr: 'अभियांत्रिकी विभाग', en: 'Engineering Department' },
    overview: { mr: 'पायाभूत सुविधा, रस्ते, प्रकल्प अंमलबजावणी.', en: 'Infrastructure, roads, project execution.' },
    functions: [{ mr: 'अभियांत्रिकी प्रकल्प व्यवस्थापन', en: 'Engineering project management' }],
    hod: hodPlaceholder('विभाग प्रमुख, अभियांत्रिकी', 'HOD, Engineering'),
    servicesHandled: [],
    updates: [],
    documents: [],
  },
  {
    slug: 'fire',
    title: { mr: 'अग्निशमन विभाग', en: 'Fire Department' },
    overview: { mr: 'अग्निसुरक्षा तपासणी व ना-हरकत.', en: 'Fire safety inspection and NOC.' },
    functions: [{ mr: 'अग्निसुरक्षा अनुपालन', en: 'Fire safety compliance' }],
    hod: hodPlaceholder('विभाग प्रमुख, अग्निशमन', 'HOD, Fire'),
    servicesHandled: [],
    updates: [],
    documents: [],
  },
];

export function getDepartmentBySlug(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug);
}