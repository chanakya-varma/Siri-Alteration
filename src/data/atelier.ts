export type ServiceCategoryId = 'all' | 'traditional' | 'alterations' | 'custom';

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const STUDIO = {
  brand: 'Siri Alterations',
  fullTitle: 'Siri Alterations Tarneit',
  tagline: 'Precision Tailoring & Traditional Craft',
  experienceYears: '15+ Years',
  addressLine: '11 Devotion Way',
  suburbState: 'Tarneit, Victoria',
  country: 'Australia',
  phoneDisplay: '+61 415 120 175',
  phoneHref: 'tel:+61415120175',
  whatsappDigits: '61415120175',
  email: 'siri.alterations@gmail.com',
  emailHref: 'mailto:siri.alterations@gmail.com',
  hours: 'Mon – Sat: 9:00 AM – 6:00 PM',
  closedDay: 'Sunday: Closed',
  mapsUrl: 'https://maps.google.com/?q=11+Devotion+Way,+Tarneit+VIC,+Australia',
} as const;

export const SERVICE_CATEGORIES: { id: ServiceCategoryId; label: string; caption: string }[] = [
  { id: 'all', label: 'All Services', caption: 'Full studio menu' },
  { id: 'traditional', label: 'Indian & Ethnic Wear', caption: 'Saree, Punjabi & Pakistani' },
  { id: 'alterations', label: 'Everyday Alterations', caption: 'Pants, sleeves & waists' },
  { id: 'custom', label: 'Custom Suits & Dresses', caption: 'Made to measure' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'saree-falls',
    category: 'traditional',
    title: 'Saree Falls, Pico & Edging',
    subtitle: 'Traditional Finish',
    description:
      'Neat, tension-balanced saree falls and edging tailored for silk, organza, georgette, and everyday sarees so every drape sits cleanly.',
    highlights: ['Colour-matched threads', 'Silk & delicate fabrics', 'Clean pleat fall'],
    featured: true,
  },
  {
    id: 'blouse-stitching',
    category: 'traditional',
    title: 'Blouse Stitching & Adjustments',
    subtitle: 'Custom Fit',
    description:
      'Bespoke saree blouse stitching and ready-made blouse refitting with balanced shoulder lines, darts, lining, and sleeve shaping.',
    highlights: ['Custom neck & back styles', 'Ready-made blouse resizing', 'Padded or lined finish'],
    featured: true,
  },
  {
    id: 'salwar-chudidhar',
    category: 'traditional',
    title: 'Salwar Suits, Chudidhars & Pakistani Attire',
    subtitle: 'Indian · Punjabi · Pakistani',
    description:
      'Skilled stitching and precision alterations for salwar kameez, Chudidhars, anarkalis, and multi-piece festive suits.',
    highlights: ['Side seam & waist shaping', 'Churidar & trouser taper', 'Dupatta finishing'],
    featured: true,
  },
  {
    id: 'occasion-bridal',
    category: 'traditional',
    title: 'Lehenga & Festive Alterations',
    subtitle: 'Special Occasions',
    description:
      'Careful resizing, waist adjustments, and hem finishing around embroidery, zari borders, and layered linings.',
    highlights: ['Embroidery-safe hemming', 'Choli & waist fitting', 'Multi-layer lining care'],
  },
  {
    id: 'pants-hemming',
    category: 'alterations',
    title: 'Trouser, Jeans & Pant Hemming',
    subtitle: 'Everyday Wear',
    description:
      'Clean trouser shortening, blind-stitched formal hems, and original-hem denim adjustments for an effortless daily fit.',
    highlights: ['Original denim hem option', 'Formal blind stitch', 'Leg tapering'],
  },
  {
    id: 'sleeves-waists',
    category: 'alterations',
    title: 'Sleeves, Shoulders & Waist Fitting',
    subtitle: 'Precision Resizing',
    description:
      'Tailored waist intake or let-out, sleeve shortening on shirts and jackets, and bodice shaping for crisp proportions.',
    highlights: ['Jacket & shirt sleeves', 'Waistband tailoring', 'Bodice & dart shaping'],
  },
  {
    id: 'repairs-zips',
    category: 'alterations',
    title: 'Zip Replacements & Garment Care',
    subtitle: 'Restoration',
    description:
      'Concealed zip replacements, seam reinforcement, lining repairs, and finishing touches that extend the life of favourite pieces.',
    highlights: ['Invisible & heavy zips', 'Seam & tear mending', 'Button & hook fixes'],
  },
  {
    id: 'custom-suits',
    category: 'custom',
    title: 'Custom Suits & Formal Tailoring',
    subtitle: 'Bespoke Menswear & Womenswear',
    description:
      'Made-to-measure suits and formal garment adjustments crafted around your posture, fabric choice, and occasion.',
    highlights: ['Personalised measurements', 'Structured lapel & drape', 'Event-ready fitting'],
  },
  {
    id: 'custom-dressmaking',
    category: 'custom',
    title: 'Custom Dressmaking',
    subtitle: 'Made to Measure',
    description:
      'One-of-a-kind dresses stitched from your chosen fabric and silhouette for weddings, celebrations, and family milestones.',
    highlights: ['Fabric & style consultation', 'Custom pattern fit', 'Refined finishing'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Book & Bring Your Garment',
    description:
      'Send a quick appointment request or call ahead, then visit our Tarneit studio Monday to Saturday between 9 AM and 6 PM.',
  },
  {
    step: '02',
    title: 'Personal Pinning & Consultation',
    description:
      'We assess your fabric, neckline, or drape in person and pin every adjustment to suit your comfort and occasion.',
  },
  {
    step: '03',
    title: 'Precision Craft & Final Fit',
    description:
      'With over 15 years of tailoring experience, your piece is stitched cleanly and checked at pick-up so it fits right the first time.',
  },
];

export const MARQUEE_ITEMS = [
  '15+ Years Tailoring Craft',
  'Indian · Punjabi · Pakistani Attire',
  'Saree Falls & Custom Blouses',
  'Chudidhars & Salwar Suits',
  'Everyday Garment Alterations',
  'Tarneit, Victoria',
];

export const TRUST_PILLARS = [
  {
    title: '15+ Years of Hands-On Craft',
    detail:
      'Over a decade and a half shaping delicate silks, embroidered festive attire, and everyday tailored garments with consistent care.',
  },
  {
    title: 'Cultural & Everyday Fluency',
    detail:
      'One local Tarneit studio comfortable with both traditional saree falls, blouses, and salwar suits as well as modern suits and denim.',
  },
  {
    title: 'Personalised One-on-One Fittings',
    detail:
      'Every alteration begins with an unhurried fitting consultation so sleeve lengths, necklines, and hems reflect how you wear them.',
  },
];
