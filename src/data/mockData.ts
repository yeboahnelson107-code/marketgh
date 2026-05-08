export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Freelancer {
  id: string;
  name: string;
  avatar: string;
  title: string;
  category: 'Graphic Design' | 'Tutoring' | 'Editing' | 'Coding' | 'Voiceover';
  location: string;
  country: string;
  coordinates: { lat: number; lng: number }; // For location proximity discovery
  hourlyRate: number;
  rating: number;
  reviewsCount: number;
  completedJobs: number;
  skills: string[];
  bio: string;
  portfolio: { title: string; image: string }[];
  verified: boolean;
  reviews: Review[];
}

export interface EscrowOrder {
  id: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar: string;
  serviceTitle: string;
  buyerName: string;
  amount: number;
  currency: string;
  status: 'Awaiting Deposit' | 'Funds Secured in Escrow' | 'Completed & Released' | 'Disputed';
  dateCreated: string;
  milestones: string[];
  paymentMethod: 'M-Pesa' | 'MTN MoMo' | 'Flutterwave' | 'Paystack' | 'Orange Money';
}

export const CATEGORIES = [
  'All Categories',
  'Graphic Design',
  'Tutoring',
  'Editing',
  'Coding',
  'Voiceover'
] as const;

export const LOCATIONS = [
  { city: 'All Locations', country: 'Anywhere', lat: 0, lng: 0 },
  { city: 'Lagos', country: 'Nigeria', lat: 6.5244, lng: 3.3792 },
  { city: 'Nairobi', country: 'Kenya', lat: -1.2921, lng: 36.8219 },
  { city: 'Johannesburg', country: 'South Africa', lat: -26.2041, lng: 28.0473 },
  { city: 'Accra', country: 'Ghana', lat: 5.6037, lng: -0.1870 },
  { city: 'Kigali', country: 'Rwanda', lat: -1.9441, lng: 30.0619 },
  { city: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357 },
  { city: 'Dakar', country: 'Senegal', lat: 14.7167, lng: -17.4677 }
];

export const INITIAL_FREELANCERS: Freelancer[] = [
  {
    id: 'f1',
    name: 'Chinedu Okafor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    title: 'Senior Frontend Engineer & React Expert',
    category: 'Coding',
    location: 'Lagos',
    country: 'Nigeria',
    coordinates: { lat: 6.5244, lng: 3.3792 },
    hourlyRate: 35,
    rating: 4.9,
    reviewsCount: 42,
    completedJobs: 58,
    skills: ['React', 'Tailwind CSS', 'TypeScript', 'Next.js', 'Paystack API'],
    bio: 'Ex-Andela engineer crafting highly scalable web apps and smooth mobile integrations. Dedicated to prompt delivery with clean escrow protection.',
    verified: true,
    portfolio: [
      { title: 'Fintech Dashboard UI', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop&q=80' },
      { title: 'E-commerce Storefront', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop&q=80' }
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Amina Yusuf (CEO, TechNaija)',
        rating: 5,
        comment: 'Chinedu delivered the exact dashboard specs ahead of schedule. The escrow release was instant once we reviewed the staging app. Highly trusted!',
        date: '2026-02-14'
      },
      {
        id: 'r2',
        author: 'Tunde B.',
        rating: 5,
        comment: 'Top-tier code quality. Communicates extremely well.',
        date: '2026-01-20'
      }
    ]
  },
  {
    id: 'f2',
    name: 'Njeri Mwangi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    title: 'Brand Identity & Afrofuturist Illustrator',
    category: 'Graphic Design',
    location: 'Nairobi',
    country: 'Kenya',
    coordinates: { lat: -1.2921, lng: 36.8219 },
    hourlyRate: 25,
    rating: 4.8,
    reviewsCount: 31,
    completedJobs: 40,
    skills: ['Figma', 'Adobe Illustrator', 'Brand Kits', 'Packaging', 'UI Design'],
    bio: 'I blend modern sleek designs with rich African patterns and vibrant storytelling. Let us bring your startup brand to life with striking visual assets.',
    verified: true,
    portfolio: [
      { title: 'Coffee Packaging Redesign', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop&q=80' },
      { title: 'Afrofuturist Festival Poster', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&auto=format&fit=crop&q=80' }
    ],
    reviews: [
      {
        id: 'r3',
        author: 'David Osei',
        rating: 5,
        comment: 'Brilliant artwork! The colors popped perfectly. Secured payment through escrow made the whole deal smooth.',
        date: '2026-02-01'
      }
    ]
  },
  {
    id: 'f3',
    name: 'Kwame Mensah',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    title: 'Professional Voiceover & Audio Editor',
    category: 'Voiceover',
    location: 'Accra',
    country: 'Ghana',
    coordinates: { lat: 5.6037, lng: -0.1870 },
    hourlyRate: 40,
    rating: 5.0,
    reviewsCount: 19,
    completedJobs: 25,
    skills: ['Deep Baritone', 'Audio Mixing', 'Radio Spots', 'Narration', 'ProTools'],
    bio: 'Rich, commanding baritone voice suitable for pan-African commercials, documentary narration, and corporate elearning modules. Fast studio turnaround.',
    verified: true,
    portfolio: [
      { title: 'Radio Ad Sample Waveform', image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&auto=format&fit=crop&q=80' }
    ],
    reviews: [
      {
        id: 'r4',
        author: 'MTN Media Partner',
        rating: 5,
        comment: 'Absolute perfection. Sounded crisp and majestic.',
        date: '2026-02-18'
      }
    ]
  },
  {
    id: 'f4',
    name: 'Zola Ndlovu',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    title: 'Advanced Mathematics & Physics Tutor',
    category: 'Tutoring',
    location: 'Johannesburg',
    country: 'South Africa',
    coordinates: { lat: -26.2041, lng: 28.0473 },
    hourlyRate: 20,
    rating: 4.7,
    reviewsCount: 14,
    completedJobs: 22,
    skills: ['Calculus', 'Python for Kids', 'University Physics', 'Exam Prep'],
    bio: 'Passionate STEM mentor helping high schoolers and undergrads conquer challenging subjects with customized interactive step-by-step sessions.',
    verified: false,
    portfolio: [
      { title: 'Interactive Formulas Session', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&auto=format&fit=crop&q=80' }
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Sipho Khumalo',
        rating: 4,
        comment: 'My daughter boosted her grades significantly within 3 weeks. Very polite and patient tutor.',
        date: '2026-01-10'
      }
    ]
  },
  {
    id: 'f5',
    name: 'Fatou Diop',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    title: 'Bilingual Copy Editor & French/English Translator',
    category: 'Editing',
    location: 'Dakar',
    country: 'Senegal',
    coordinates: { lat: 14.7167, lng: -17.4677 },
    hourlyRate: 22,
    rating: 4.9,
    reviewsCount: 28,
    completedJobs: 34,
    skills: ['Proofreading', 'Technical Writing', 'Localization', 'SEO Articles'],
    bio: 'Impeccable eye for grammar, flow, and persuasive tone across West African and international dialects. Ensuring your pitch decks and reports shine.',
    verified: true,
    portfolio: [
      { title: 'Tech Startup Pitch Deck Review', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&auto=format&fit=crop&q=80' }
    ],
    reviews: [
      {
        id: 'r6',
        author: 'Lamine Sarr',
        rating: 5,
        comment: 'Fatou spotted tricky structural errors we completely missed. Excellent value.',
        date: '2026-02-12'
      }
    ]
  },
  {
    id: 'f6',
    name: 'Jean-Claude Habimana',
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80',
    title: 'Fullstack Mobile Developer (Flutter/Node.js)',
    category: 'Coding',
    location: 'Kigali',
    country: 'Rwanda',
    coordinates: { lat: -1.9441, lng: 30.0619 },
    hourlyRate: 30,
    rating: 4.6,
    reviewsCount: 11,
    completedJobs: 15,
    skills: ['Flutter', 'Dart', 'Firebase', 'Mobile Money APIs', 'Node.js'],
    bio: 'Building blazing-fast cross-platform Android and iOS applications with local USSD and mobile wallet checkout triggers. Let us innovate together.',
    verified: false,
    portfolio: [
      { title: 'AgriTech Wallet App', image: 'https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?w=400&auto=format&fit=crop&q=80' }
    ],
    reviews: [
      {
        id: 'r7',
        author: 'Kigali Fresh Co',
        rating: 5,
        comment: 'Built a reliable offline-first checkout. Highly knowledgeable.',
        date: '2026-02-05'
      }
    ]
  }
];

export const INITIAL_ORDERS: EscrowOrder[] = [
  {
    id: 'escrow-101',
    freelancerId: 'f1',
    freelancerName: 'Chinedu Okafor',
    freelancerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    serviceTitle: 'Senior Frontend Engineer & React Expert',
    buyerName: 'You (Demo Client)',
    amount: 350,
    currency: 'USD',
    status: 'Funds Secured in Escrow',
    dateCreated: '2026-02-20',
    milestones: ['Initial components layout', 'Integration with backend API'],
    paymentMethod: 'Paystack'
  },
  {
    id: 'escrow-102',
    freelancerId: 'f2',
    freelancerName: 'Njeri Mwangi',
    freelancerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    serviceTitle: 'Brand Identity & Afrofuturist Illustrator',
    buyerName: 'You (Demo Client)',
    amount: 150,
    currency: 'USD',
    status: 'Completed & Released',
    dateCreated: '2026-02-15',
    milestones: ['Logo concepts', 'Final high-res vector delivery'],
    paymentMethod: 'M-Pesa'
  }
];

// AI matching preset inquiries for clients
export const AI_PRESET_QUERIES = [
  {
    label: '🚀 Fintech Dashboard Build',
    text: 'I need a robust frontend developer skilled in React, Tailwind, and Paystack integration for a high-traffic fintech platform based in Nigeria.'
  },
  {
    label: '🎨 Vibrant African Festival Branding',
    text: 'Looking for a talented illustrator to create custom Afrofuturist posters, packaging, and digital assets for an upcoming music and arts festival.'
  },
  {
    label: '🎙️ Majestic Corporate Commercial voice',
    text: 'Require a professional deep baritone narrator for a pan-African telecommunications radio ad and TV spot to be recorded immediately.'
  },
  {
    label: '📚 Urgent University Calculus support',
    text: 'Seeking an experienced online math tutor who can patiently teach university physics and calculus for exam preparation.'
  },
  {
    label: '✍️ Bilingual French/English pitch deck editor',
    text: 'Need an expert copy editor to proofread and localize a technical whitepaper and investor presentation targeting West African markets.'
  }
];
