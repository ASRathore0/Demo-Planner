import type {
  InstagramPost,
  PortfolioItem,
  ProcessStep,
  ServiceItem,
  TestimonialItem,
} from '../types/wedding';

export const BRAND_INFO = {
  name: 'Lucknow Wedding Planner',
  shortMark: 'WP',
  tagline: 'Creating Entrances. Crafting Memories.',
  alternativeHeadline: 'Your Wedding Deserves a Grand Entrance.',
  heroHeading: 'Every Celebration Deserves a Grand Entrance.',
  heroSupporting:
    'From extraordinary wedding entries to unforgettable celebrations, we transform your special moments into lifelong memories.',
  location: 'Lucknow, Uttar Pradesh, India',
  phoneDisplay: '+91 7007814495',
  whatsappRaw: '+917007814495',
  instagramHandle: '@lucknow_weddingplanner',
  instagramUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
  instagramFollowers: '20.7K+',
  instagramPostsCount: '960+',
  emailDisplay: 'hello@lucknowweddingplanner.in',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'grand-entry',
    slug: 'grand-bride-groom-entry',
    number: '01',
    title: 'Grand Bride & Groom Entry',
    subtitle: 'Royal Processions & Signature Arrivals',
    shortDescription:
      'Choreographed royal entries with phoolon ki chadar, cold pyro walkways, low-lying dry ice clouds, and custom sound cues designed around your story.',
    fullDescription:
      'Your wedding entry sets the emotional tone for the entire evening. We conceptualise, rehearse, and direct bespoke bride and groom arrivals across Lucknow’s premier lawns, heritage courtyards, and banquet halls—uniting custom music edits, floral canopies, architectural lighting, and precision special effects.',
    highlights: [
      'Royal entry concepts tailored to your venue architecture',
      'Special entry choreography & timed musical cues',
      'Creative arrival experiences with cold pyros & fog effects',
      'Dedicated entry coordinators on-site for seamless timing',
    ],
    image: '/images/service-bride-groom-entry.webp',
    imageAlt:
      'Indian bride walking under a floral phoolon ki chadar flanked by golden cold sparklers in Lucknow',
    whatsappPrefill:
      'Namaste Lucknow Wedding Planner! I would like to enquire about Grand Bride & Groom Entry concepts for an upcoming wedding.',
    idealFor: ['Bridal Varmala Entry', 'Groom Baraat Arrival', 'Couple Reception Entrance'],
  },
  {
    id: 'palki-entry',
    slug: 'premium-palki-entry',
    number: '02',
    title: 'Premium Mandap Design',
    subtitle: 'Sculpted Lotus, Traditional & Floral Palanquins',
    shortDescription:
      'Handcrafted floral palkis, sculpted lotus palanquins, and South Indian-inspired grand entries carried through swirling mist and fresh petals.',
    fullDescription:
      'Blending timeless Indian ceremonial grace with contemporary theatrical craft, our Premium Palki Entry experiences feature custom-dressed palanquin bearers, lush fresh jasmine and rose styling, and atmospheric dry-ice clouds that turn every bridal aisle into cinema.',
    highlights: [
      'Traditional royal doli and modern sculpted lotus palki designs',
      'Fresh floral palki styling matched to bridal attire',
      'South Indian-inspired grand cinematic bridal entries',
      'Coordinated bearers in tailored ceremonial attire',
    ],
    image: '/images/mandap-design.jpg',
    imageAlt:
      'Bride entering in a sculpted ivory and gold lotus palki adorned with fresh flowers amidst low-lying fog',
    whatsappPrefill:
      'Namaste Lucknow Wedding Planner! I would like details and availability for your Premium Palki Entry experiences.',
    idealFor: ['Daytime Garden Weddings', 'South Indian-Inspired Entrances', 'Royal Heritage Venues'],
  },
  {
    id: 'fireworks-sfx',
    slug: 'wedding-fireworks-special-effects',
    number: '03',
    title: 'Wedding Fireworks & Special Effects',
    subtitle: 'Aerial Displays, Cold Pyros & Atmospheric SFX',
    shortDescription:
      'Synchronised aerial fireworks, smokeless cold pyro fountains, CO2 jets, and confetti bursts engineered for dramatic varmala and sangeet reveals.',
    fullDescription:
      'Elevate milestone wedding moments—from the varmala exchange to the grand cake-cutting and baraat welcome—with venue-safe special effects and celebratory night-sky fireworks orchestrated by experienced pyrotechnic technicians.',
    highlights: [
      'Smokeless indoor & outdoor cold pyro fountain sequences',
      'Curated night-sky wedding fireworks displays',
      'Low-lying dry ice fog, CO2 jets & golden shimmer blasters',
      'Strict venue-safety spacing and cue synchronisation',
    ],
    image: '/images/service-fireworks.webp',
    imageAlt:
      'Golden wedding fireworks and cold pyro fountains illuminating an Indian heritage wedding venue at night',
    whatsappPrefill:
      'Namaste Lucknow Wedding Planner! I am interested in Wedding Fireworks & Special Effects packages for our celebration.',
    idealFor: ['Varmala Exchange Finale', 'Baraat Welcome', 'Open-Air Reception Sky Show'],
  },
  {
    id: 'home-decor',
    slug: 'wedding-home-decoration',
    number: '04',
    title: 'Wedding Home Decoration',
    subtitle: 'Architectural Draping, Florals & Warm Lighting',
    shortDescription:
      'Transform the family residence in Lucknow with cascading silk drapes, fragrant marigold and rose torans, and warm celebratory facade illumination.',
    fullDescription:
      'Indian weddings begin at home—where haldi, mehendi, and morning rituals bring generations together. We dress multi-storey residences, courtyards, and entrance gates with rich fabric canopies, fresh floral framing, and warm amber lighting.',
    highlights: [
      'Grand main-gate & entrance archway floral installations',
      'Multi-storey facade draping in heritage silk & organza tones',
      'Intimate haldi, mehendi & courtyard seating vignettes',
      'Warm string lighting, brass diyas, and lantern accents',
    ],
    image: '/images/service-home-decor.webp',
    imageAlt:
      'Lucknow residence facade decorated with cascading magenta and marigold wedding drapes, fresh flowers, and warm lights',
    whatsappPrefill:
      'Namaste Lucknow Wedding Planner! We would like to book Wedding Home Decoration in Lucknow.',
    idealFor: ['Bride & Groom Residence Facade', 'Haldi & Mehendi Courtyard', 'Sangeet Home Gatherings'],
  },
  {
    id: 'dj-entertainment',
    slug: 'dj-live-entertainment',
    number: '05',
    title: 'DJ & Live Entertainment',
    subtitle: 'Sound Production, Performers & Show Direction',
    shortDescription:
      'High-energy wedding DJs, choreographed dance troupes, folk & contemporary performers, and concert-grade audio-visual staging for unforgettable nights.',
    fullDescription:
      'From soulful Sufi evenings and vibrant dhol welcomes to high-energy sangeet after-parties, our entertainment curation balances refined sound design with captivating live performers who keep every generation on the dance floor.',
    highlights: [
      'Curated wedding DJs with custom sangeet & entry mixes',
      'Live dance troupes, traditional artists & speciality performers',
      'Concert-grade truss lighting, LED visuals & sound systems',
      'Seamless emcee and performance cue management',
    ],
    image: '/images/service-dj-entertainment.webp',
    imageAlt:
      'Luxury Indian sangeet stage with DJ console, warm golden beam lights, and live performers entertaining guests',
    whatsappPrefill:
      'Namaste Lucknow Wedding Planner! I would like to discuss DJ & Live Entertainment arrangements for our wedding functions.',
    idealFor: ['Sangeet Night', 'Cocktail & After-Party', 'Baraat & Reception Entertainment'],
  },
  {
    id: 'stage-styling',
    slug: 'wedding-stage-venue-styling',
    number: '06',
    title: 'Wedding Stage & Venue Styling',
    subtitle: 'Varmala Stages, Mandaps & Floral Architecture',
    shortDescription:
      'Architectural varmala stages, ivory and champagne draped mandaps, crystal chandeliers, and lush floral compositions built for timeless photographs.',
    fullDescription:
      'Every stage and venue installation is designed as a sculptural focal point—combining layered textures, custom-built backdrops, abundant fresh blooms, and warm ambient lighting so the setting feels effortlessly regal in person and on camera.',
    highlights: [
      'Bespoke varmala, mandap & reception stage concepts',
      'Abundant fresh floral framing & hanging chandelier installations',
      'Warm ambient uplighting, pin-spotting & candlelight',
      'Cohesive tablescapes, walkways & guest welcome zones',
    ],
    image: '/images/service-stage-styling.webp',
    imageAlt:
      'Luxury Indian wedding varmala stage with ivory and champagne drapes, crystal chandeliers, and cascading white orchids',
    whatsappPrefill:
      'Namaste Lucknow Wedding Planner! Please share concepts and pricing for Wedding Stage & Venue Styling.',
    idealFor: ['Varmala & Jaimala Stage', 'Grand Reception Backdrop', 'Complete Venue Transformation'],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-1',
    title: 'Royal Courtyard Cold Pyro Aisle',
    category: 'Bride & Groom Entry',
    location: 'Gomti Nagar, Lucknow',
    caption:
      'Synchronised cold sparkler walkway and low-lying mist framing a twilight couple entrance in Lucknow.',
    mediaType: 'image',
    src: '/images/hero-entrance.webp',
    alt: 'Couple walking down a flower-lined aisle flanked by cold pyro sparklers and low-lying mist',
    aspect: 'wide',
  },
  {
    id: 'pf-2',
    title: 'South Indian-Inspired Lotus Palki',
    category: 'Palki Entry',
    location: 'Shaheed Path Lawn, Lucknow',
    caption:
      'Sculpted ivory and gold lotus palanquin carried through thick white dry-ice clouds with fresh rose garlands.',
    mediaType: 'image',
    src: '/images/service-palki-entry.webp',
    alt: 'Bride seated inside a sculpted lotus palki carried by traditional bearers through white fog',
    aspect: 'square',
  },
  {
    id: 'pf-3',
    title: 'Varmala Pyro & Cloud Finale',
    category: 'Fireworks & SFX',
    location: 'Heritage Lawn, Lucknow',
    caption:
      'Elevated circular varmala stage surrounded by golden cold pyro fountains and ambient spotlights.',
    mediaType: 'image',
    src: '/images/portfolio-varmala-sfx.webp',
    alt: 'Indian couple exchanging varmala garlands amidst golden sparklers and dry-ice clouds',
    aspect: 'tall',
  },
  {
    id: 'pf-4',
    title: 'Heritage Residence Wedding Draping',
    category: 'Home Decoration',
    location: 'Indira Nagar, Lucknow',
    caption:
      'Multi-storey home facade dressed in magenta and saffron silk drapes with a lush floral entrance gate.',
    mediaType: 'image',
    src: '/images/service-home-decor.webp',
    alt: 'Multi-story Indian house facade decorated with cascading pink and yellow wedding drapes and flowers',
    aspect: 'square',
  },
  {
    id: 'pf-5',
    title: 'Twilight Baraat & Vintage Arrival',
    category: 'Bride & Groom Entry',
    location: 'Cantt Road, Lucknow',
    caption:
      'Classic open-top groom arrival illuminated by warm brass accents and handheld celebratory sparklers.',
    mediaType: 'image',
    src: '/images/portfolio-groom-baraat.webp',
    alt: 'Indian groom arriving in a classic open-top vintage car during twilight baraat celebration',
    aspect: 'tall',
  },
  {
    id: 'pf-6',
    title: 'Night Sky Wedding Fireworks',
    category: 'Fireworks & SFX',
    location: 'Sultanpur Road, Lucknow',
    caption:
      'Choreographed aerial golden fireworks crowning an open-air heritage palace wedding reception.',
    mediaType: 'image',
    src: '/images/service-fireworks.webp',
    alt: 'Golden aerial fireworks lighting the night sky above a Lucknow wedding venue',
    aspect: 'wide',
  },
  {
    id: 'pf-7',
    title: 'Champagne & Ivory Varmala Stage',
    category: 'Stage & Venue',
    location: 'Alambagh, Lucknow',
    caption:
      'Layered ivory pleats, crystal chandeliers, and cascading white orchids set against warm candlelight.',
    mediaType: 'image',
    src: '/images/service-stage-styling.webp',
    alt: 'Luxury wedding stage styled with champagne drapes, chandeliers, and white floral arches',
    aspect: 'square',
  },
  {
    id: 'pf-8',
    title: 'Mogra & Fairy Light Welcome Tunnel',
    category: 'Stage & Venue',
    location: 'Hazratganj, Lucknow',
    caption:
      'An immersive walkway of suspended jasmine garlands, warm fairy lights, and antique brass chandeliers.',
    mediaType: 'image',
    src: '/images/portfolio-floral-tunnel.webp',
    alt: 'Wedding entrance walkway tunnel covered in warm fairy lights and hanging white jasmine garlands',
    aspect: 'wide',
  },
  {
    id: 'pf-9',
    title: 'Sangeet Live Performance & DJ Show',
    category: 'DJ & Entertainment',
    location: 'Vikas Nagar, Lucknow',
    caption:
      'Custom sangeet production combining live dancers, warm amber beam lighting, and high-energy DJ sets.',
    mediaType: 'image',
    src: '/images/service-dj-entertainment.webp',
    alt: 'Sangeet stage with live dancers and golden spotlights in Lucknow',
    aspect: 'square',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover Your Vision',
    description:
      'We begin by listening to your family traditions, preferred venues, guest count, and the signature moments you dream of.',
  },
  {
    number: '02',
    title: 'Design Your Experience',
    description:
      'Our creative team curates entry concepts, palki or floral palettes, special effects sequences, and stage moods tailored to you.',
  },
  {
    number: '03',
    title: 'Plan Every Detail',
    description:
      'From venue walkthroughs and technical cue sheets to music edits and artist timings, every element is scheduled with precision.',
  },
  {
    number: '04',
    title: 'Make Your Celebration Unforgettable',
    description:
      'On the celebration day, our on-ground production crew directs every arrival, pyro cue, and stage transition seamlessly.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Creative Wedding Concepts',
    description:
      'Original bride and groom entry ideas—from South Indian-inspired lotus palkis to custom theatrical reveals—crafted beyond cookie-cutter templates.',
  },
  {
    title: 'Personalised Experiences',
    description:
      'Every celebration is shaped around your rituals, venue character, and family aesthetic so no two events ever feel the same.',
  },
  {
    title: 'Attention to Detail',
    description:
      'From floral freshness and fabric drape tension to lighting colour temperature and cue timing, small details define luxury.',
  },
  {
    title: 'Professional Event Coordination',
    description:
      'Dedicated floor coordinators manage vendors, DJ cues, special effects technicians, and family timelines calmly behind the scenes.',
  },
  {
    title: 'Multiple Entertainment Options',
    description:
      'Seamless access to wedding DJs, live folk and contemporary performers, dhol ensembles, and high-impact special effects.',
  },
  {
    title: 'Memorable Wedding Entries',
    description:
      'Specialised expertise in dramatic bridal, groom, and varmala entrances designed to captivate guests and look extraordinary on film.',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    title: 'South Cinema Lotus Palki Entry',
    category: 'Palki Entry',
    image: '/images/service-palki-entry.webp',
    alt: 'South Indian-inspired floral lotus palki bridal entry with low-lying fog',
    postUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
    caption: 'When the bride goes full South cinema — sculpted lotus palki & mist entry.',
  },
  {
    id: 'ig-2',
    title: 'Grand Wedding Fireworks & SFX',
    category: 'Fireworks',
    image: '/images/service-fireworks.webp',
    alt: 'Night sky wedding fireworks display in Lucknow',
    postUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
    caption: 'Indian & imported wedding fireworks lighting up Lucknow celebration nights.',
  },
  {
    id: 'ig-3',
    title: 'Lucknow Home Wedding Decor',
    category: 'Home Decor',
    image: '/images/service-home-decor.webp',
    alt: 'Wedding home exterior decoration in Lucknow with pink and yellow drapes',
    postUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
    caption: 'Vibrant silk facade draping & floral entrance gates across Lucknow homes.',
  },
  {
    id: 'ig-4',
    title: 'Varmala Cold Pyro & Clouds',
    category: 'Varmala SFX',
    image: '/images/portfolio-varmala-sfx.webp',
    alt: 'Couple varmala exchange surrounded by cold sparkler fountains',
    postUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
    caption: 'Signature varmala theme with synchronised cold pyros and dry-ice clouds.',
  },
  {
    id: 'ig-5',
    title: 'Sangeet Stage & Live Performers',
    category: 'Entertainment',
    image: '/images/service-dj-entertainment.webp',
    alt: 'Wedding Sangeet DJ and dance performance in Lucknow',
    postUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
    caption: 'Live performers, DJ sets & concert lighting tailored for sangeet nights.',
  },
  {
    id: 'ig-6',
    title: 'Phoolon Ki Chadar & Sparklers',
    category: 'Bridal Entry',
    image: '/images/service-bride-groom-entry.webp',
    alt: 'Bridal phoolon ki chadar entry with golden sparklers',
    postUrl: 'https://www.instagram.com/lucknow_weddingplanner/',
    caption: 'Graceful phoolon ki chadar bridal entry framed in warm golden sparks.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    coupleName: 'Aarav & Ananya (Sample Placeholder)',
    eventType: 'Royal Varmala Entry & Fireworks',
    location: 'Lucknow',
    quote:
      'Illustrative placeholder review: Our bridal lotus palki and cold-pyro varmala entry became the moment every guest talked about long after the wedding.',
    isPlaceholder: true,
  },
  {
    id: 'test-2',
    coupleName: 'Rohan & Meera (Sample Placeholder)',
    eventType: 'Home Decor & Sangeet Entertainment',
    location: 'Gomti Nagar, Lucknow',
    quote:
      'Illustrative placeholder review: Transforming our family home facade and coordinating our sangeet performers made every function feel effortless and memorable.',
    isPlaceholder: true,
  },
  {
    id: 'test-3',
    coupleName: 'Siddharth & Kavya (Sample Placeholder)',
    eventType: 'Full Reception Stage & SFX',
    location: 'Lucknow',
    quote:
      'Illustrative placeholder review: Calm coordination behind the scenes and stunning floral stage styling allowed our families to stay completely present in the celebration.',
    isPlaceholder: true,
  },
];

export const EVENT_TYPES = [
  'Full Wedding Celebration',
  'Bride & Groom Entry / Varmala',
  'Palki Entry Experience',
  'Sangeet & Cocktail Night',
  'Haldi & Mehendi Home Decor',
  'Reception & Stage Styling',
  'Fireworks & Special Effects',
];

export const BUDGET_RANGES = [
  'Under ₹1,00,000 (Single Entry / SFX)',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹7,00,000',
  '₹7,00,000 – ₹15,00,000',
  '₹15,00,000+ (Bespoke Full Production)',
  'Prefer to Discuss on Call',
];
