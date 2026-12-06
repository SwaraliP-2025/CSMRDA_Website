import type { NavLink } from './types';

/** Top-level nav — child lists kept complete for mega-menu / mobile drawer */
export const primaryNav: NavLink[] = [
  {
    id: 'about',
    label: { mr: 'प्राधिकरण', en: 'About CSMRDA' },
    href: '/about',
    children: [
      { id: 'about-overview', label: { mr: 'परिचय', en: 'Overview' }, href: '/about' },
      { id: 'about-vision', label: { mr: 'दृष्टी व उद्दिष्टे', en: 'Vision & mission' }, href: '/about/vision' },
      { id: 'about-jurisdiction', label: { mr: 'आठ तहसील — कार्यक्षेत्र', en: 'Eight tehsils — jurisdiction' }, href: '/about/jurisdiction' },
      { id: 'about-authority', label: { mr: 'प्राधिकरण व समिती', en: 'Authority & committee' }, href: '/about/authority' },
      { id: 'about-leadership', label: { mr: 'नेतृत्व', en: 'Leadership' }, href: '/about/leadership' },
      { id: 'about-organogram', label: { mr: 'संघटना रचना', en: 'Organogram' }, href: '/about/organogram' },
      { id: 'about-officers', label: { mr: 'अधिकारी निर्देशिका', en: 'Officers directory' }, href: '/about/officers' },
      { id: 'about-tourism', label: { mr: 'पर्यटन व वारसा', en: 'Tourism & heritage' }, href: '/tourism' },
    ],
  },
  {
    id: 'services',
    label: { mr: 'सेवा', en: 'Services' },
    href: '/services',
    children: [
      { id: 'svc-gunthewari', label: { mr: '★ गुंठेवारी नियमितीकरण', en: '★ Gunthewari regularisation' }, href: '/services/gunthewari' },
      { id: 'svc-bp', label: { mr: 'इमारत/विकास परवानगी (बीपीएमएस)', en: 'Building/development permission (BPMS)' }, href: '/services/building-permission' },
      { id: 'svc-layout', label: { mr: 'लेआउट मंजुरी', en: 'Layout approval' }, href: '/services/layout-approval' },
      { id: 'svc-zone', label: { mr: 'झोन प्रमाणपत्र', en: 'Zone certificate' }, href: '/services/zone-certificate' },
      { id: 'svc-part', label: { mr: 'पार्ट प्लान प्रमाणपत्र', en: 'Part plan certificate' }, href: '/services/part-plan-certificate' },
      { id: 'svc-track', label: { mr: 'अर्ज ट्रॅकिंग', en: 'Track application' }, href: '/services/track-application' },
      { id: 'svc-vendor', label: { mr: 'ठेकेदार/विक्रेता नोंदणी', en: 'Contractor/vendor registration' }, href: '/services/vendor-registration' },
      { id: 'svc-fplan', label: { mr: 'भविष्य नकाशा मार्गदर्शन', en: 'Future Plan guidance' }, href: '/future-plan' },
      { id: 'svc-docs', label: { mr: 'दस्तऐवज केंद्र', en: 'Document centre' }, href: '/documents' },
      { id: 'svc-online', label: { mr: 'ऑनलाईन सेवा पोर्टल', en: 'Online services portal' }, href: '/online-services' },
    ],
  },
  {
    id: 'departments',
    label: { mr: 'विभाग', en: 'Departments' },
    href: '/departments',
    children: [
      { id: 'dept-admin', label: { mr: 'प्रशासन', en: 'Administration' }, href: '/departments/administration' },
      { id: 'dept-accounts', label: { mr: 'लेखा व वित्त', en: 'Accounts & Finance' }, href: '/departments/accounts-finance' },
      { id: 'dept-planning', label: { mr: 'नियोजन', en: 'Planning' }, href: '/departments/planning' },
      { id: 'dept-bp', label: { mr: 'इमारत परवानगी/लेआउट', en: 'Building permission/layouts' }, href: '/departments/building-permission-layouts' },
      { id: 'dept-land', label: { mr: 'जमीन व एस्टेट', en: 'Land & Estate' }, href: '/departments/land-estate' },
      { id: 'dept-encroach', label: { mr: '★ अनधिकृत बांधकाम व अतिक्रमण', en: '★ Illegal construction & encroachment' }, href: '/departments/illegal-construction-encroachment' },
      { id: 'dept-encroach-info', label: { mr: 'अनधिकृत बांधकाम — माहिती', en: 'Illegal construction — public info' }, href: '/initiatives/illegal-construction' },
      { id: 'dept-eng', label: { mr: 'अभियांत्रिकी', en: 'Engineering' }, href: '/departments/engineering' },
      { id: 'dept-fire', label: { mr: 'अग्निशमन', en: 'Fire' }, href: '/departments/fire' },
    ],
  },
  {
    id: 'development-plan',
    label: { mr: 'विकास आराखडा', en: 'Development Plan' },
    href: '/development-plan',
    children: [
      { id: 'dp-docs', label: { mr: 'आराखडा दस्तऐवज', en: 'DP documents' }, href: '/development-plan#documents' },
      { id: 'dp-villages', label: { mr: 'गावनिहाय माहिती (३११ गावे)', en: 'Village-wise info (311 villages)' }, href: '/development-plan/villages' },
      { id: 'dp-tisgaon', label: { mr: 'तिसगाव — डिजिटल प्रोफाइल', en: 'Tisgaon — digital profile' }, href: '/villages/tisgaon' },
      { id: 'dp-gis', label: { mr: 'GIS पोर्टल', en: 'GIS portal' }, href: '/development-plan#gis' },
      { id: 'dp-fplan', label: { mr: 'भविष्य नकाशा', en: 'Future Plan' }, href: '/future-plan' },
      { id: 'dp-projects', label: { mr: 'प्रकल्प व उपक्रम', en: 'Projects & activities' }, href: '/projects' },
    ],
  },
  {
    id: 'publications',
    label: { mr: 'प्रकाशने', en: 'Publications' },
    href: '/publications',
    children: [
      { id: 'pub-tenders', label: { mr: 'निविदा', en: 'Tenders' }, href: '/publications?type=tender' },
      { id: 'pub-notices', label: { mr: 'सूचना', en: 'Notices' }, href: '/publications?type=notice' },
      { id: 'pub-gr', label: { mr: 'शासन निर्णय', en: 'GRs' }, href: '/publications?type=gr' },
      { id: 'pub-circular', label: { mr: 'परिपत्रके', en: 'Circulars' }, href: '/publications?type=circular' },
      { id: 'pub-recruit', label: { mr: 'भरती', en: 'Recruitment' }, href: '/publications?type=recruitment' },
      { id: 'pub-budget', label: { mr: 'अंदाजपत्रक', en: 'Budgets' }, href: '/publications?type=budget' },
      { id: 'pub-audit', label: { mr: 'लेखापरीक्षित लेखा', en: 'Audited accounts' }, href: '/publications?type=audited-accounts' },
      { id: 'pub-meetings', label: { mr: 'सभा अजेंडा/इतिवृत्त', en: 'Meeting agenda/minutes' }, href: '/publications?type=meeting' },
      { id: 'pub-news', label: { mr: 'बातम्या व अपडेट्स', en: 'News & updates' }, href: '/news' },
      { id: 'pub-gallery', label: { mr: 'गॅलरी', en: 'Gallery' }, href: '/gallery' },
    ],
  },
  {
    id: 'citizen',
    label: { mr: 'नागरिक', en: 'Citizens' },
    href: '/contact',
    children: [
      { id: 'cit-contact', label: { mr: 'संपर्क', en: 'Contact' }, href: '/contact' },
      { id: 'cit-faq', label: { mr: 'वारंवार विचारले जाणारे प्रश्न', en: 'FAQ' }, href: '/contact#faq' },
      { id: 'cit-feedback', label: { mr: 'अभिप्राय', en: 'Feedback' }, href: '/contact#feedback' },
      { id: 'cit-grievance', label: { mr: 'तक्रार निवारण', en: 'Grievance' }, href: '/contact#grievance' },
      { id: 'cit-rti', label: { mr: 'माहितीचा अधिकार (RTI)', en: 'Right to Information (RTI)' }, href: '/rti' },
      { id: 'cit-charter', label: { mr: 'सेवा हक्क / नागरिक चार्टर', en: 'Citizen charter' }, href: '/citizen-charter' },
      { id: 'cit-sitemap', label: { mr: 'साइटमॅप', en: 'Sitemap' }, href: '/sitemap' },
    ],
  },
];

export const footerPolicyLinks: NavLink[] = [
  { id: 'accessibility', label: { mr: 'सुलभता विधान', en: 'Accessibility statement' }, href: '/accessibility' },
  { id: 'privacy', label: { mr: 'गोपनीयता', en: 'Privacy policy' }, href: '/privacy' },
  { id: 'disclaimer', label: { mr: 'अस्वीकरण', en: 'Disclaimer' }, href: '/disclaimer' },
  { id: 'terms', label: { mr: 'अटी', en: 'Terms of use' }, href: '/terms' },
  { id: 'copyright', label: { mr: 'कॉपीराइट', en: 'Copyright' }, href: '/copyright' },
  { id: 'hyperlinking', label: { mr: 'हायपरलिंक धोरण', en: 'Hyperlinking policy' }, href: '/hyperlinking' },
];

export const secondaryNav: NavLink[] = [
  { id: 'tourism', label: { mr: 'पर्यटन', en: 'Tourism' }, href: '/tourism' },
  { id: 'gunthewari', label: { mr: 'गुंठेवारी', en: 'Gunthewari' }, href: '/services/gunthewari' },
  { id: 'illegal', label: { mr: 'अनधिकृत बांधकाम', en: 'Illegal construction' }, href: '/initiatives/illegal-construction' },
  { id: 'news', label: { mr: 'बातम्या', en: 'News' }, href: '/news' },
  { id: 'documents', label: { mr: 'दस्तऐवज केंद्र', en: 'Document centre' }, href: '/documents' },
];

export function getNavTopLabel(itemId: string, locale: 'mr' | 'en'): string {
  const item = primaryNav.find((n) => n.id === itemId);
  return item ? item.label[locale] : itemId;
}
