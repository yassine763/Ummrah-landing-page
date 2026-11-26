export interface UmrahPackage {
  id: string;
  title: string;
  location: string;
  shortDescription: string;
  overview: string;
  audience: string;
  tierLabel: string;
  citiesLabel: string;
  supportLabel: string;
  priceLabel: string;
  priceHeadline: string;
  image: string;
  imageAlt: string;
}

export interface AgencyBenefit {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'building' | 'support' | 'compass';
}

export const ABOUT_IMAGE = '/src/assets/images/about_madinah_courtyard_1795708335429.jpg';
export const CTA_IMAGE = '/src/assets/images/cta_kaaba_sunset_1795708337689.jpg';

export const UMRAH_PACKAGES: UmrahPackage[] = [
  {
    id: 'economy',
    title: 'Economy Umrah',
    location: 'Makkah & Madinah, Saudi Arabia',
    shortDescription:
      'Affordable packages with essential services and comfortable accommodation.',
    overview:
      'Designed for UK pilgrims seeking a straightforward, well-organised Umrah with essential travel arrangements, reliable guidance, and comfortable stays in Makkah and Madinah.',
    audience: 'Individuals, couples, and budget-conscious travellers from the UK',
    tierLabel: 'Essential',
    citiesLabel: '2 Cities',
    supportLabel: 'UK Team',
    priceLabel: 'Starting Price',
    priceHeadline: '£895',
    image: '/src/assets/images/package_economy_umrah_1795708334975.jpg',
    imageAlt: 'Sunlit marble arches and minarets of Masjid al-Haram in Makkah',
  },
  {
    id: 'premium',
    title: 'Premium Umrah',
    location: 'Makkah & Madinah, Saudi Arabia',
    shortDescription:
      'Enhanced comfort, quality hotels, and convenient arrangements.',
    overview:
      'Crafted for pilgrims who prioritise effortless convenience, elevated hospitality, and close proximity to the Haram so you can focus wholeheartedly on worship and reflection.',
    audience: 'Pilgrims seeking enhanced comfort and seamless logistics',
    tierLabel: 'Enhanced',
    citiesLabel: '2 Cities',
    supportLabel: 'UK Team',
    priceLabel: 'Starting Price',
    priceHeadline: '£1,650',
    image: '/src/assets/images/package_premium_umrah_1795708337257.jpg',
    imageAlt: 'Elevated evening terrace overlooking the illuminated Masjid al-Haram and the Kaaba',
  },
  {
    id: 'family',
    title: 'Family Umrah',
    location: 'Makkah & Madinah, Saudi Arabia',
    shortDescription:
      'Carefully arranged journeys designed around families and loved ones.',
    overview:
      'Thoughtfully paced itineraries with family-friendly accommodation options and attentive UK-based support so parents, children, and elders travel together with ease.',
    audience: 'Families, multi-generational households, and loved ones travelling together',
    tierLabel: 'Family',
    citiesLabel: '2 Cities',
    supportLabel: 'UK Team',
    priceLabel: 'Starting Price',
    priceHeadline: '£1,195',
    image: '/src/assets/images/package_family_umrah_1795708336942.jpg',
    imageAlt: 'Families walking peacefully together across the sunlit marble plaza of Madinah',
  },
  {
    id: 'ramadan',
    title: 'Ramadan Umrah',
    location: 'Makkah & Madinah, Saudi Arabia',
    shortDescription:
      'Experience the blessed month of Ramadan in the holy cities of Makkah and Madinah.',
    overview:
      'Structured arrangements tailored around the spiritual rhythm of Ramadan, supporting your journey across Makkah and Madinah with dependable coordination from the UK.',
    audience: 'Pilgrims wishing to spend the blessed month in Makkah and Madinah',
    tierLabel: 'Ramadan',
    citiesLabel: '2 Cities',
    supportLabel: 'UK Team',
    priceLabel: 'Starting Price',
    priceHeadline: '£1,490',
    image: '/src/assets/images/package_ramadan_umrah_1795708337114.jpg',
    imageAlt: 'Masjid al-Haram in Makkah illuminated during a serene Ramadan evening',
  },
];

export const AGENCY_BENEFITS: AgencyBenefit[] = [
  {
    id: 'trusted-uk',
    title: 'Trusted UK-Based Agency',
    description: 'Professional service and dedicated assistance.',
    iconName: 'shield',
  },
  {
    id: 'selected-hotels',
    title: 'Carefully Selected Hotels',
    description: 'Accommodation options chosen for comfort and convenience.',
    iconName: 'building',
  },
  {
    id: 'dedicated-support',
    title: 'Dedicated Support',
    description: 'Friendly assistance before, during, and after your journey.',
    iconName: 'support',
  },
  {
    id: 'personalised-experience',
    title: 'Personalised Experience',
    description: 'Packages and arrangements tailored to your travel needs.',
    iconName: 'compass',
  },
];
