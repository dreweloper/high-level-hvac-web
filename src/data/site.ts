/** Business details, internal URLs and navigation links. */

export const business = {
  name: 'High Level HVAC',
  description:
    'HVAC repair, installation and maintenance in Simpsonville, SC and the Greater Greenville area.',
  phone: { label: '(864) 665-3409', href: 'tel:+18646653409' },
  address: { locality: 'Simpsonville', region: 'SC', country: 'US' },
  hours: [
    { days: 'Mon–Fri', time: '8:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 2:00 PM' },
    { days: 'Sunday', time: 'Closed' }
  ]
} as const;

export const routes = {
  home: '/',
  services: '/services/',
  category: (slug: string) => `/services/${slug}/`,
  areas: '/areas/',
  city: (slug: string) => `/areas/${slug}/`,
  financing: '/financing/',
  about: '/about/',
  contact: '/contact/',
  privacy: '/privacy/',
  security: '/security/'
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: 'Services', href: routes.services },
  { label: 'Service Area', href: routes.areas },
  { label: 'Financing', href: routes.financing },
  { label: 'About', href: routes.about }
];

export const mobileNav: NavLink[] = [...mainNav, { label: 'Contact', href: routes.contact }];

export const companyLinks: NavLink[] = [
  { label: 'About', href: routes.about },
  { label: 'Financing', href: routes.financing },
  { label: 'Contact', href: routes.contact }
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: routes.privacy },
  { label: 'Security Notice', href: routes.security }
];

export const socialLinks = [
  {
    network: 'Facebook',
    icon: 'facebook',
    label: 'High Level HVAC',
    href: 'https://www.facebook.com/profile.php?id=61558814192754'
  },
  {
    network: 'Instagram',
    icon: 'instagram',
    label: '@highlevelhvac1',
    href: 'https://www.instagram.com/highlevelhvac1/'
  }
] as const;

// Temporary: both lists move to content collections in #13.
export const categoryLinks: NavLink[] = [
  { label: 'Repair', href: routes.category('repair') },
  { label: 'Installation', href: routes.category('installation') },
  { label: 'Maintenance', href: routes.category('maintenance') },
  { label: 'Indoor Air Quality', href: routes.category('indoor-air-quality') }
];

export const cityLinks: NavLink[] = [
  { label: 'Simpsonville', href: routes.city('simpsonville-sc') },
  { label: 'Greenville', href: routes.city('greenville-sc') },
  { label: 'Mauldin', href: routes.city('mauldin-sc') },
  { label: 'Five Forks', href: routes.city('five-forks-sc') },
  { label: 'Fountain Inn', href: routes.city('fountain-inn-sc') },
  { label: 'Greer', href: routes.city('greer-sc') },
  { label: 'Taylors', href: routes.city('taylors-sc') },
  { label: 'Piedmont', href: routes.city('piedmont-sc') }
];
