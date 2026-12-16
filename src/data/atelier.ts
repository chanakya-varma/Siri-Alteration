export type ServiceCategoryId = 'all' | 'traditional' | 'alterations' | 'custom';

export type MediaKey =
  | 'hero'
  | 'southAsian'
  | 'fitting'
  | 'sareeBlouse'
  | 'salwarSuit'
  | 'denimHem'
  | 'consultation';

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageKey: MediaKey;
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageKey: MediaKey;
  serviceTarget: string;
}

export interface VideoReel {
  id: string;
  title: string;
  category: string;
  duration: string;
  caption: string;
  posterKey: MediaKey;
  // Drop local MP4 clips into public/videos/ (e.g. "./videos/saree-fall.mp4") to play inline.
  videoSrc?: string;
  serviceTarget: string;
}

export interface GoogleReview {
  id: string;
  reviewer: string;
  suburb: string;
  service: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Siri+Alterations+Tarneit+11+Devotion+Way+Tarneit+VIC',
  servedSuburbs: [
    'Tarneit',
    'Truganina',
    'Hoppers Crossing',
    'Werribee',
    'Point Cook',
    'Wyndham Vale',
  ],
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
    description: 'Clean hand-finished falls and edging for silk, organza, and everyday sarees.',
    highlights: ['Colour-matched threads', 'Silk & delicate fabrics', 'Neat pleat drape'],
    imageKey: 'southAsian',
    featured: true,
  },
  {
    id: 'blouse-stitching',
    category: 'traditional',
    title: 'Blouse Stitching & Adjustments',
    subtitle: 'Custom Fit',
    description: 'Bespoke saree blouses and ready-made refits with balanced seams and lining.',
    highlights: ['Custom necklines & sleeves', 'Ready-made resizing', 'Padded or lined finish'],
    imageKey: 'sareeBlouse',
    featured: true,
  },
  {
    id: 'salwar-chudidhar',
    category: 'traditional',
    title: 'Salwar Suits, Chudidhars & Pakistani Attire',
    subtitle: 'Indian · Punjabi · Pakistani',
    description: 'Tailored stitching and shaping for kameez, Chudidhars, and multi-piece suits.',
    highlights: ['Side & waist shaping', 'Churidar & pant taper', 'Dupatta finishing'],
    imageKey: 'salwarSuit',
    featured: true,
  },
  {
    id: 'occasion-bridal',
    category: 'traditional',
    title: 'Lehenga & Festive Alterations',
    subtitle: 'Special Occasions',
    description: 'Embroidery-safe length hemming and choli resizing for festive wear.',
    highlights: ['Zari-safe hemming', 'Choli & waist fitting', 'Multi-layer lining care'],
    imageKey: 'consultation',
  },
  {
    id: 'pants-hemming',
    category: 'alterations',
    title: 'Trouser, Jeans & Pant Hemming',
    subtitle: 'Everyday Wear',
    description: 'Original-hem denim shortening, blind-stitched trousers, and clean tapering.',
    highlights: ['Original denim hem', 'Formal blind stitch', 'Clean leg taper'],
    imageKey: 'denimHem',
  },
  {
    id: 'sleeves-waists',
    category: 'alterations',
    title: 'Sleeves, Shoulders & Waist Fitting',
    subtitle: 'Precision Resizing',
    description: 'Take-in or let-out waistbands, jacket sleeves, and crisp bodice shaping.',
    highlights: ['Jacket & shirt sleeves', 'Waistband tailoring', 'Dart & bodice fit'],
    imageKey: 'fitting',
  },
  {
    id: 'repairs-zips',
    category: 'alterations',
    title: 'Zip Replacements & Garment Care',
    subtitle: 'Restoration',
    description: 'Invisible zips, seam mending, and lining care for favourite garments.',
    highlights: ['Invisible & heavy zips', 'Seam reinforcement', 'Button & hook fixes'],
    imageKey: 'hero',
  },
  {
    id: 'custom-suits',
    category: 'custom',
    title: 'Custom Suits & Formal Tailoring',
    subtitle: 'Bespoke Tailoring',
    description: 'Made-to-measure suits and formal adjustments tailored for clean posture.',
    highlights: ['Personalised measurements', 'Structured lapel & drape', 'Event-ready fitting'],
    imageKey: 'fitting',
  },
  {
    id: 'custom-dressmaking',
    category: 'custom',
    title: 'Custom Dressmaking',
    subtitle: 'Made to Measure',
    description: 'Custom dresses crafted from your fabric for weddings and family occasions.',
    highlights: ['Fabric & style consultation', 'Custom pattern fit', 'Refined finishing'],
    imageKey: 'consultation',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-saree',
    title: 'Silk Saree Falls & Zari Work',
    category: 'Indian Wear',
    imageKey: 'sareeBlouse',
    serviceTarget: 'Saree Falls, Pico & Edging',
  },
  {
    id: 'gal-salwar',
    title: 'Punjabi & Pakistani Suits',
    category: 'Ethnic Tailoring',
    imageKey: 'salwarSuit',
    serviceTarget: 'Salwar Suits, Chudidhars & Pakistani Attire',
  },
  {
    id: 'gal-denim',
    title: 'Original Denim & Trouser Hems',
    category: 'Everyday Fixes',
    imageKey: 'denimHem',
    serviceTarget: 'Trouser, Jeans & Pant Hemming',
  },
  {
    id: 'gal-fitting',
    title: 'Structured Jackets & Formal Wear',
    category: 'Suits & Blazers',
    imageKey: 'fitting',
    serviceTarget: 'Sleeves, Shoulders & Waist Fitting',
  },
  {
    id: 'gal-bridal',
    title: 'Occasion Dress Pinning',
    category: 'Custom Fitting',
    imageKey: 'consultation',
    serviceTarget: 'Custom Dressmaking',
  },
  {
    id: 'gal-craft',
    title: 'Hand-Finished Blouse Detail',
    category: 'Bespoke Finish',
    imageKey: 'southAsian',
    serviceTarget: 'Blouse Stitching & Adjustments',
  },
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'reel-saree-blouse',
    title: 'Saree Fall & Blouse Fit Walkthrough',
    category: 'Traditional Craft',
    duration: '0:24',
    caption: 'Clean fall tension and tailored blouse darts for an effortless drape.',
    posterKey: 'sareeBlouse',
    serviceTarget: 'Blouse Stitching & Adjustments',
  },
  {
    id: 'reel-denim-hem',
    title: 'Original-Finish Denim & Pant Hem',
    category: 'Everyday Alterations',
    duration: '0:18',
    caption: 'Factory edge and thread match kept intact on jeans and trousers.',
    posterKey: 'denimHem',
    serviceTarget: 'Trouser, Jeans & Pant Hemming',
  },
  {
    id: 'reel-pinning-session',
    title: 'Inside a 1-on-1 Studio Fitting',
    category: 'Studio Process',
    duration: '0:30',
    caption: 'Quick look at pinning hems, sleeves, and waists in Tarneit.',
    posterKey: 'consultation',
    serviceTarget: 'Custom Dressmaking',
  },
];

// Sample review slots for client demo; replace with verified Google Business Profile reviews.
export const SAMPLE_GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    reviewer: 'Harpreet K.',
    suburb: 'Tarneit',
    service: 'Salwar Suit & Blouse Fitting',
    rating: 5,
    quote:
      'Had two festive Punjabi suits and a silk saree blouse altered before a family wedding. Every seam sat cleanly and the fit was spot on.',
    dateLabel: 'Google Review · Tarneit',
  },
  {
    id: 'rev-2',
    reviewer: 'Meera S.',
    suburb: 'Truganina',
    service: 'Saree Falls & Pico',
    rating: 5,
    quote:
      'Patient consultation and neat stitching on delicate silk borders. Easy to message on WhatsApp and convenient right in Tarneit.',
    dateLabel: 'Google Review · Truganina',
  },
  {
    id: 'rev-3',
    reviewer: 'Daniel R.',
    suburb: 'Hoppers Crossing',
    service: 'Suit Sleeves & Trouser Hem',
    rating: 5,
    quote:
      'Brought in work trousers and a blazer bought online that ran too long. Clear quote and crisp finishing—looks completely original.',
    dateLabel: 'Google Review · Hoppers Crossing',
  },
];

export const CARE_PROMISES = [
  {
    title: 'Upfront Quote First',
    detail: 'Clear pricing confirmed in person after inspecting your garment.',
  },
  {
    title: '1-on-1 Pinning & Fit Check',
    detail: 'Measured to your posture and checked together at collection.',
  },
  {
    title: 'Silk, Zari & Delicate Safe',
    detail: 'Careful handling around embroidery, sequins, and fine linings.',
  },
  {
    title: 'Online Purchase Refits',
    detail: "Don't return clothes you love—let us tailor the hem or waist.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Book & Bring Your Garment',
    description: 'Reserve a 1-on-1 fitting slot Mon–Sat, 9 AM – 6 PM.',
  },
  {
    step: '02',
    title: 'Pinning & Upfront Quote',
    description: 'We pin your fit in person and confirm pricing before stitching.',
  },
  {
    step: '03',
    title: 'Craft & Pick-Up Fit Check',
    description: 'Finished with 15+ years of experience and verified at collection.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-appointment',
    question: 'Do I need to book an appointment before visiting?',
    answer:
      'Booking ahead via WhatsApp or the form below is recommended so we can set aside dedicated one-on-one pinning time for you during studio hours (Mon–Sat, 9 AM – 6 PM).',
  },
  {
    id: 'faq-bring',
    question: 'What should I bring with me to my fitting?',
    answer:
      'For dresses, lehengas, sarees, or trousers, bring the exact shoes (heel height) and undergarments you plan to wear, plus any matching blouse fabric or dupatta so lengths and drapes are pinned accurately.',
  },
  {
    id: 'faq-pinning',
    question: 'Do I need to pin the garments myself beforehand?',
    answer:
      'Not at all. Simply bring your garments as they are—we take care of all measuring, chalk marking, and pinning during your consultation.',
  },
  {
    id: 'faq-pricing',
    question: 'How are tailoring quotes calculated?',
    answer:
      'Because fabrics, linings, embroidery, and garment construction vary widely, we inspect each piece in person and give you a clear, obligation-free quote before any stitching starts. You can also attach a quick photo on WhatsApp for guidance.',
  },
  {
    id: 'faq-online',
    question: 'Can you alter online clothing orders or delicate Indian/Pakistani outfits?',
    answer:
      'Yes. We handle everything from everyday online-purchase pants, sleeves, and dresses to intricate saree falls, padded blouses, Chudidhars, salwar suits, and festive lehengas.',
  },
];

export const MARQUEE_ITEMS = [
  '15+ Years Tailoring Craft',
  'Indian · Punjabi · Pakistani Attire',
  'Saree Falls & Custom Blouses',
  'Chudidhars & Salwar Suits',
  'Online Purchase Refits',
  'Tarneit, Victoria',
];
