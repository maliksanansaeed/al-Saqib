export interface HomepageSection {
  id: string;
  type: string;
  visible: boolean;
  locked?: boolean;
  name?: string;
  content: any;
  styles?: {
    fontFamily?: 'sans' | 'serif' | 'space' | 'mono';
    fontSizeTitle?: number;
    fontWeightTitle?: 'normal' | 'medium' | 'bold' | 'black';
    colorTitle?: string;
    letterSpacing?: number;
    shadowTitle?: string;
    alignTitle?: 'left' | 'center' | 'right';
    paddingTop?: number;
    paddingBottom?: number;
    bgType?: 'color' | 'image';
    bgColor?: string;
    bgOpacity?: number;
    filterGrayscale?: boolean;
    filterBlur?: number;
    borderWidth?: number;
    borderColor?: string;
    borderStyle?: 'solid' | 'dashed' | 'dotted';
    borderRadius?: number;
    shadowType?: 'none' | 'soft' | 'medium' | 'glow';
    animationType?: 'fade' | 'slide' | 'scale' | 'none';
    customClass?: string;
    customCss?: string;
  };
}

export const PRESET_ASSETS = [
  { category: 'Mecca & Spiritual', url: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=600&auto=format&fit=crop', name: 'Kaaba Mecca' },
  { category: 'Mecca & Spiritual', url: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?q=80&w=600&auto=format&fit=crop', name: 'Al Haram Mosque' },
  { category: 'Yachts & Ocean', url: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=600&auto=format&fit=crop', name: 'Luxury Yacht' },
  { category: 'Yachts & Ocean', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop', name: 'Sunny Beach' },
  { category: 'Private Aviation', url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=600&auto=format&fit=crop', name: 'Private Charter' },
  { category: 'Private Aviation', url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=600&auto=format&fit=crop', name: 'Premium First Class' },
  { category: 'Luxury Resorts', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop', name: '5-Star Resort' },
  { category: 'Luxury Resorts', url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=600&auto=format&fit=crop', name: 'Elite Hotel Suite' }
];

export const PRESETS_PAGES_DEFAULT: Record<string, HomepageSection[]> = {
  homepage: [
    {
      id: 'hero_1',
      type: 'hero',
      visible: true,
      name: 'Hero Welcome Banner',
      content: {
        title: 'Masterpieces of Travel',
        subtitle: 'BEYOND BOUNDARIES',
        tagline: 'Of Spiritual and Elite Voyages.',
        desc: 'Elevating your journey with world-class aviation, exclusive retreats, and deeply spiritual Umrah experiences.',
        bgImage: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Start Your Journey'
      },
      styles: { fontFamily: 'serif', alignTitle: 'center', paddingTop: 16, paddingBottom: 16 }
    },
    {
      id: 'expertise_1',
      type: 'expertise',
      visible: true,
      name: 'Curated Expertise Grid',
      content: {
        title: 'Curated Experiences',
        subtitle: 'OUR HALLMARK',
        items: [
          { id: '01', title: 'Premium Umrah', subtitle: 'Spiritual Journeys', desc: 'Embark with 5-star Haram-view hotels and VIP transfers.', img: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=600&auto=format&fit=crop' },
          { id: '02', title: 'Luxury Tours', subtitle: 'Bespoke Escapes', desc: 'Private villas, exclusive resorts, and tailored itineraries.', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop' }
        ]
      },
      styles: { fontFamily: 'sans', paddingTop: 12, paddingBottom: 12 }
    },
    {
      id: 'cta_1',
      type: 'cta',
      visible: true,
      name: 'Conversion Banner',
      content: {
        title: 'Your Next Chapter Awaits',
        subtitle: 'INQUIRE TODAY',
        buttonText: 'Contact Our Advisors',
        bgImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop'
      },
      styles: { fontFamily: 'space', alignTitle: 'center', paddingTop: 14, paddingBottom: 14 }
    }
  ],
  packages: [
    {
      id: 'packages_hero',
      type: 'hero',
      visible: true,
      name: 'Packages Intro Header',
      content: {
        title: 'Discover Our Curated Portfolios',
        subtitle: 'EXCLUSIVE ARCHITECTURES',
        tagline: 'Tailored Luxury and Holy Pilgrimages.',
        desc: 'Browse our highly coveted selection of elite custom tours, seasonal Umrah retreats, and fast concierge accommodations.',
        bgImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'View Pricing'
      }
    },
    {
      id: 'packages_grid',
      type: 'destinations',
      visible: true,
      name: 'Featured Travel Packages',
      content: {
        title: 'Featured Journeys Collection',
        subtitle: 'PREMIUM TOURS',
        items: [
          { name: 'VIP Mecca & Medina', type: 'Umrah Premium', rating: '5.0', price: '$1,899', img: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=600&auto=format&fit=crop' },
          { name: 'Ultra Dubai Escape', type: 'Luxury Vacation', rating: '4.9', price: '$2,499', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop' }
        ]
      }
    }
  ],
  destinations: [
    {
      id: 'dest_hero',
      type: 'hero',
      visible: true,
      name: 'Destinations Header',
      content: {
        title: 'Explore Global Landmarks',
        subtitle: 'TRENDING GETAWAYS',
        tagline: 'Sought After Locations.',
        desc: 'Uncompromising access to the most beautiful, spiritually significant, and luxurious cities on the globe.',
        bgImage: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Check Locations'
      }
    }
  ],
  visa: [
    {
      id: 'visa_hero',
      type: 'hero',
      visible: true,
      name: 'Visa Welcome Header',
      content: {
        title: 'Seamless Global Visas',
        subtitle: 'CONCIERGE PROCESSING',
        tagline: 'Skip The Bureaucracy.',
        desc: 'Bespoke support for visit, study, business, and golden visas with elite priority handling and fast success rates.',
        bgImage: 'https://images.unsplash.com/photo-1554224155-6726b3e48079?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Apply For Visa'
      }
    }
  ],
  services: [
    {
      id: 'services_hero',
      type: 'hero',
      visible: true,
      name: 'Services Premium Intro',
      content: {
        title: 'Private Aviation & Concierges',
        subtitle: 'ELITE UTILITIES',
        tagline: 'Nothing Less Than Perfect.',
        desc: 'From custom aircraft scheduling to luxury personal assistants and security details, we fulfill every travel requirement.',
        bgImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Contact Advisor'
      }
    }
  ],
  about: [
    {
      id: 'about_hero',
      type: 'hero',
      visible: true,
      name: 'About Heritage Banner',
      content: {
        title: 'Over 15 Years of Golden Trust',
        subtitle: 'OUR LEGACY',
        tagline: 'Driven by Perfection.',
        desc: 'Al-Saqib Travels is the premier name in spiritual tours and elite custom travel services across the region, catering to VIP clientele.',
        bgImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Read Our Story'
      }
    }
  ],
  blog: [
    {
      id: 'blog_hero',
      type: 'hero',
      visible: true,
      name: 'Blog Portal Banner',
      content: {
        title: 'The Travel Ledger',
        subtitle: 'LUXURY CHRONICLES',
        tagline: 'Expert Travel Perspectives.',
        desc: 'Read exclusive diaries on pilgrimage guides, private aviation trends, and high-end luxury resort checklists from our staff.',
        bgImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Read Latest'
      }
    }
  ],
  contact: [
    {
      id: 'contact_hero',
      type: 'hero',
      visible: true,
      name: 'Contact Portal Header',
      content: {
        title: 'Inquire with Private Advisors',
        subtitle: 'CONNECT TODAY',
        tagline: 'Your Journey Starts Here.',
        desc: 'Reach out for customizable itineraries, private flight options, premium spiritual group tours, and expedited visa requests.',
        bgImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop',
        buttonText: 'Email Us Directly'
      }
    }
  ]
};

export const PRESET_TEMPLATES = [
  {
    type: 'hero',
    label: 'Hero Banner',
    desc: 'Bespoke fullscreen title with a responsive high-res background image.',
    content: {
      title: 'Luxury Awaits Your Request',
      subtitle: 'FIRST CLASS LOGISTICS',
      tagline: 'No Boundaries.',
      desc: 'Embark on our bespoke yachts, spiritual group pilgrimages, and elite priority concierges.',
      bgImage: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop',
      buttonText: 'Discover Elite Packages'
    }
  },
  {
    type: 'expertise',
    label: 'Our Services Grid',
    desc: 'Multi-column list of high-end custom offerings with inline cards.',
    content: {
      title: 'Curated Experiences',
      subtitle: 'WHAT WE OFFER',
      items: [
        { id: '01', title: 'Vanguard Aviation', subtitle: 'Air Travel', desc: 'Seamless luxury on standard commercial or bespoke charters.', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=600&auto=format&fit=crop' },
        { id: '02', title: '5-Star Accommodations', subtitle: 'Fine Hotels', desc: 'Exclusive partnerships with premier luxury hospitality groups worldwide.', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop' }
      ]
    }
  },
  {
    type: 'destinations',
    label: 'Trending Grid',
    desc: 'Card carousel highlight of beautiful custom tours and pricing cards.',
    content: {
      title: 'Trending Destinations',
      subtitle: 'THE TRAVEL PORTFOLIO',
      items: [
        { name: 'Mecca Pilgrim Retreat', type: 'Umrah Package', rating: '5.0', price: '$1,399', img: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=600&auto=format&fit=crop' },
        { name: 'Bespoke Dubai Marina', type: 'Luxury Tour', rating: '4.8', price: '$949', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop' }
      ]
    }
  },
  {
    type: 'difference',
    label: 'Heritage Core Values',
    desc: 'A split layout showing counters, core mission features, and lists.',
    content: {
      title: 'An Uncompromising Habit of Excellence',
      subtitle: 'THE GOLD STANDARD',
      desc: 'Serving discerning luxury and spiritual pilgrims with deep reverence, maximum privacy, and absolute comfort.',
      yearsText: '15+',
      yearsLabel: 'Years of Experience',
      bgImage: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=1200&auto=format&fit=crop',
      features: [
        { title: 'Global Concierge', desc: 'Active 24/7 client relations across time zones.' },
        { title: 'Discretion Guaranteed', desc: 'Fully secure data and VIP routing.' }
      ]
    }
  },
  {
    type: 'testimonials',
    label: 'Client Reviews',
    desc: 'Premium text block featuring beautiful customer ratings & review quotes.',
    content: {
      title: 'Our Customer Diaries',
      subtitle: 'VERIFIED REVIEWS',
      items: [
        { name: 'Sajid Mahmood', role: 'Business Elite', quote: 'The charter was flawless. The service exceeded standard first class.', rating: '5', avatar: 'S' },
        { name: 'Dr. Ayesha', role: 'Spiritual Pilgrim', quote: 'Our private Umrah guide was incredibly wise and helpful. Wonderful 5-star view.', rating: '5', avatar: 'A' }
      ]
    }
  },
  {
    type: 'faq',
    label: 'FAQ Accordion',
    desc: 'Help center answers for popular travel visa or Umrah procedures.',
    content: {
      title: 'Common Inquiries',
      subtitle: 'HELP DESK',
      items: [
        { question: 'Do you process expedited golden visas?', answer: 'Yes, our visa concierge has an elite priority relationship with immigration authorities.' },
        { question: 'What is included in the premium Umrah VIP package?', answer: 'Includes Haram-view 5-star hotel, 24/7 private transport chauffeur, and private spiritual scholar escort.' }
      ]
    }
  },
  {
    type: 'highlights',
    label: 'Highlights Checklist',
    desc: 'Responsive three-column box checklist of credentials & core services.',
    content: {
      title: 'Our Signature Values',
      subtitle: 'WHY WE STAND APART',
      items: [
        { title: 'Fully Bonded ERP', desc: 'Secure booking systems for zero friction.' },
        { title: 'Tailor-Made Escapes', desc: 'Custom designed itineraries.' },
        { title: 'Haram-View Lodging', desc: 'Guaranteed proximate stays in holy lands.' }
      ]
    }
  },
  {
    type: 'cta',
    label: 'Call to Action',
    desc: 'Stunning full-bleed dark banner encouraging direct customer bookings.',
    content: {
      title: 'Design Your Signature Holiday',
      subtitle: 'INQUIRE TODAY',
      buttonText: 'Speak with a Specialist',
      bgImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
    }
  }
];
