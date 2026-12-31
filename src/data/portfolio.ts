export const profile = {
  name: 'Nguyễn Viết Hòa',
  shortName: 'Viết Hòa',
  alias: 'Noah',
  role: 'Full-Stack Developer',
  location: 'Ho Chi Minh City',
  email: 'nvhoa29702@gmail.com',
  github: 'https://github.com/ngvihoa',
  linkedin: 'https://www.linkedin.com/in/nvhoa29b02/',
} as const

const houseReels =
  'Co-built and launched HouseReels (**21K+** videos, **450K+** views) and the agent dashboard.'
const videoUpload =
  'Optimized the end-to-end video upload and processing pipeline with streaming webhook status updates, transcoding thumbnails, zero-downtime replacement, and YouTube publishing via Google OAuth.'
const homepageRendering =
  'Optimized homepage rendering, with production before/after measurements showing **~25% fewer initial DOM elements** and **~40% smaller HTML documents**.'

const housenowProject = {
  slug: 'housenow',
  title: 'HouseNow',
  subtitle: 'Real estate marketplace',
  period: 'August 2024 - November 2026',
  context: 'Product company · Proptech · Full-time role',
  team: 'Cross-functional product team',
  role: 'Full-Stack Developer',
  summary:
    'A proptech marketplace for buying and exploring homes in Vietnam, with 25,000+ listings, short-video property browsing, home-loan services, and tools for real estate agents across web and mobile.',
  contributions: [
    'Migrated the broker-facing and consumer web applications, mobile WebViews (property search, video, payments, news, zoning map), and core APIs from Next.js and tRPC to TanStack Start and oRPC, implementing backward-compatible API proxying and session integration while continuing feature delivery and optimizing Next.js build output on the legacy web app.',
    'Scoped and executed the incremental migration with AI agents guided by product specs, reference routes, and behavior rules—tracing UI-to-API dependencies by page group, preserving legacy routes for QA, and using CI alerts plus a scheduled sync agent to flag diffs for review.',
    'Coordinated the mobile cutover using version-based WebView routing in React Native and an OTA update after the migrated web app and supporting APIs were live in production.',
    houseReels + ' ' + videoUpload,
    homepageRendering +
      ' Addressed layout shifts, main-thread blocking, redundant RPC calls, and oRPC batching.',
    'Contributed to backend APIs using oRPC, Prisma, and Kysely, reducing average serialized payload sizes by **up to ~40%** on optimized endpoints, and built data-heavy interfaces with React Query.',
    'Implemented technical SEO and GEO (Generative Engine Optimization) across metadata, canonical URLs, dynamic search landing pages, template-based JSON-LD, video SEO, sitemaps, robots.txt, and llms.txt.',
    'Contributed to broker monetization flows across frontend and backend—including wallet payments, paid packages, boost credit subscriptions, and mobile in-app purchases generating around **10%** of company revenue—along with broker ad-management workflows.',
    'Built partner-facing portals and responsive internal admin workflows across web and mobile: agency and property-developer analytics dashboards (charts, performance tables, leaderboards), home-loan landing pages and a mobile Partner Loan Portal, listing and lead management tools, and an admin upgrade from Next.js 15 to 16.',
  ],
  stack: [
    'Next.js',
    'TanStack Start',
    'TanStack Router',
    'React Query',
    'React Native (Expo)',
    'Tailwind CSS',
    'oRPC',
    'Prisma',
    'Kysely',
    'MySQL',
    'PostgreSQL',
  ],
  source: 'https://www.housenow.com.vn',
  sourceKind: 'live',
  sourceLabel: 'View live product',
  sourceLongLabel: 'Explore the live product',
  heroVisual: {
    src: '/housenow/home.png',
    alt: 'HouseNow web home with apartment search across 25,000+ listings',
    width: 1440,
    height: 900,
    caption:
      'The HouseNow web home supports search across 25,000+ apartment listings.',
  },
  mobileVisual: {
    src: '/housenow/mobile-home.png',
    alt: 'HouseNow mobile home showing property listings and video previews',
    width: 379,
    height: 877,
  },
  gallery: [
    {
      variant: 'wide',
      src: '/housenow/agent-wallet.png',
      alt: 'HouseNow Agent portal with wallet payments for membership packages and listing boosts',
      width: 1440,
      height: 900,
      caption:
        'The agent portal pairs wallet payments with membership packages and listing boosts.',
    },
    {
      variant: 'wide',
      src: '/housenow/loan.png',
      alt: 'HouseNow home-loan page with installment calculator and partner banks',
      width: 1440,
      height: 900,
      caption:
        'The home-loan page pairs an installment calculator with partner-bank offers.',
    },
  ],
} as const

const carNowProject = {
  slug: 'carnow',
  title: 'CarNow',
  subtitle: 'Car marketplace',
  period: 'August 2024 - May 2026',
  context: 'Full-time role · Automotive marketplace',
  role: 'Frontend Developer',
  summary:
    'A marketplace for new and used cars in Vietnam, with dealer profiles, car valuation, short videos, and a companion mobile app for car brokers and dealers.',
  contributions: [
    'Rebuilt the CarNow website, including the homepage, new and used car search with advanced filters, listing details, dealer profiles, and the video page.',
    'Built the car valuation flow and results page, an on-road price calculator for new cars with trims, options, and registration fees, and a voucher page.',
    'Implemented technical SEO for search, listing, and dealer profile pages, including internal link titles, sitemaps, and robots.txt.',
    'Contributed to the companion mobile app for car brokers and dealers. Built tools for car listings with photo and video uploads, dealer inventory, lead details, and video boosting.',
    'Added video-feed onboarding questions about make, body type, and color, and used the answers to help match leads with dealer inventory.',
  ],
  stack: [
    'Next.js',
    'TanStack Router',
    'React Query',
    'React Native (Expo)',
    'Tailwind CSS',
    'tRPC',
    'oRPC',
    'Prisma',
    'MySQL',
  ],
  heroVisual: {
    src: '/carnow/home.png',
    alt: 'CarNow desktop homepage with search filters for new and used cars',
    width: 1440,
    height: 788,
  },
  mobileVisual: {
    src: '/carnow/mobile-search.png',
    alt: 'CarNow mobile search results showing dealer suggestions and car listings',
    width: 346,
    height: 747,
  },
} as const

const pakislotProject = {
  slug: 'paki-slot',
  title: 'PakiSlot',
  subtitle: 'Parking lot management system',
  period: 'October 2023 - May 2024',
  context: 'Computer Science capstone project',
  team: '3-person team',
  role: 'Frontend Web Developer',
  summary:
    'A management dashboard for parking operators to configure parking areas, manage day-to-day operations, and handle customer services.',
  contributions: [
    'Analysed system requirements and mapped workflows for the main use cases.',
    'Designed the web and mobile interfaces in Figma.',
    'Built the manager and employee dashboard with the Next.js App Router.',
    'Created a hardware simulator for the automatic number plate recognition flow.',
  ],
  features: [
    'Employee accounts, vehicle types, services, and customer feedback management.',
    'Customisable parking maps and customer service bookings.',
    'Vehicle check-in and check-out operations.',
  ],
  stack: [
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Redux Toolkit',
    'Firebase Realtime Database',
    'Figma',
  ],
  source: 'https://github.com/capstone-k20-219',
  sourceKind: 'github',
  sourceLabel: 'View source',
  sourceLongLabel: 'Explore the repository',
  heroVisual: {
    src: '/paki-slot/m-home.png',
    alt: 'PakiSlot web dashboard with revenue, service, vehicle, and traffic charts',
    width: 1367,
    height: 941,
    caption:
      'The manager dashboard brings daily parking operations and business signals into one view.',
  },
  mobileVisual: {
    src: '/paki-slot/login_screen.png',
    alt: 'PakiSlot mobile login screen',
    width: 849,
    height: 1863,
  },
  gallery: [
    {
      variant: 'wide',
      src: '/paki-slot/e-map.png',
      alt: 'Interactive PakiSlot parking map with occupied and empty slots',
      width: 1117,
      height: 942,
      caption: 'A live parking map makes slot status scannable at a glance.',
    },
    {
      variant: 'phone',
      src: '/paki-slot/login_screen.png',
      alt: 'PakiSlot mobile authentication screen',
      width: 849,
      height: 1863,
      caption: 'Mobile authentication experience.',
    },
    {
      variant: 'phone',
      src: '/paki-slot/splash-screen.png',
      alt: 'PakiSlot mobile splash screen',
      width: 781,
      height: 1689,
      caption: 'A focused brand moment on launch.',
    },
  ],
} as const

export const projects = [
  housenowProject,
  carNowProject,
  pakislotProject,
] as const

interface Experience {
  label: string
  company: string
  companyUrl?: string
  role: string
  period: string
  type: string
  highlights: string[]
  source: string
  sourceLabel: string
}

export const experiences: Experience[] = [
  {
    label: 'Experience',
    company: 'HouseNow JSC',
    companyUrl: 'https://www.housenow.com.vn',
    role: 'Full-Stack Developer',
    period: 'August 2024 - November 2026',
    type: 'Full-time',
    highlights: [
      'Product company building a multi-app real estate marketplace (**25,000+** listings) across web, mobile WebViews, and partner portals.',
      'Migrated the consumer and broker web applications, mobile WebViews, and core APIs from Next.js and tRPC to TanStack Start and oRPC, including backward-compatible API proxying and cross-app session handling; optimized Next.js build output on the legacy web app.',
      houseReels +
        ' Built analytics dashboards for property developers and agency partners.',
      videoUpload,
      'Contributed to broker monetization flows (wallet payments, paid packages, credit subscriptions, and mobile in-app purchases), generating around **10%** of company revenue, and built self-serve ad-management workflows.',
      'Contributed to backend APIs using oRPC, Prisma, and Kysely; optimized API responses, reducing average serialized payload sizes by **up to ~40%**.',
      homepageRendering,
      'Implemented technical SEO and GEO (Generative Engine Optimization), including dynamic search landing pages, structured JSON-LD, video SEO, sitemaps, and llms.txt.',
      'Built home-loan landing pages, partner loan workflows, and a mobile Partner Loan Portal with appointment tracking, status filtering, and search.',
    ],
    source: 'https://www.housenow.com.vn',
    sourceLabel: 'Visit the live product',
  },
  {
    label: 'Experience',
    company: 'CarNow',
    role: carNowProject.role,
    period: carNowProject.period,
    type: 'Full-time',
    highlights: [
      "Rebuilt CarNow's Next.js marketplace across search, advanced filtering, listing details, dealer profiles, and short video. Implemented dynamic XML sitemaps and crawl rules.",
      'Improved used-car valuation and built a new-car on-road price calculator for trims, options, and location-specific registration fees.',
      'Built dealer inventory analytics and lead-matching tools in the companion dealer mobile app, contributing to the frontend, tRPC APIs, and MySQL data layer.',
    ],
    source: `/projects#${carNowProject.slug}`,
    sourceLabel: 'View project',
  },
  {
    label: 'Earlier experience',
    company: 'Truong Minh Thinh Technology JSC',
    role: 'Frontend Intern',
    period: 'June 2023 - August 2023',
    type: 'Full-time internship',
    highlights: [
      'Set up Webpack projects with SCSS, Tailwind CSS, and custom fonts.',
      'Implemented responsive interfaces from Figma designs across two projects.',
      'Converted a fitness website from a Webpack setup to Angular 15.',
      'Worked with Webpack, Angular, SlickJS, Tailwind CSS, and a professional team workflow.',
    ],
    source:
      'https://github.com/orgs/tmt-technology-jsc-frontend-internship/repositories',
    sourceLabel: 'View internship repositories',
  },
]

export const education = [
  {
    school: 'University of Science, VNU-HCM (HCMUS)',
    degree: 'Master’s in Data Science',
    status: 'In progress',
  },
  {
    school: 'University of Technology, VNU-HCM (HCMUT)',
    degree: 'Bachelor of Computer Science',
    period: 'September 2020 - November 2024',
    gpa: '8.34 / 10',
  },
]

export const academicAchievements = [
  { title: 'OISP Scholarship', detail: 'Awarded for four semesters' },
  {
    title: 'Academic Incentive Scholarship',
    detail: 'Awarded for two semesters',
  },
] as const

export const professionalReferences = [
  {
    name: 'Tran Phuoc Bao',
    role: 'Chief Technology Officer at HouseNow',
    contact: {
      href: 'https://www.linkedin.com/in/baotran-91/',
      label: 'LinkedIn',
    },
  },
  {
    name: 'Sang Le',
    role: 'Product Design & Delivery Manager at HouseNow',
    contact: {
      href: 'https://www.linkedin.com/in/sangle1507/',
      label: 'LinkedIn',
    },
  },
] as const

export const skills = {
  frontend: [
    'HTML',
    'CSS / SCSS',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'TanStack Start',
    'React Native (Expo)',
    'React Query',
    'TanStack Table',
    'React Hook Form',
    'Zod',
    'Tailwind CSS',
    'shadcn/ui',
    'Technical SEO / GEO',
  ],
  backend: [
    'Node.js',
    'Express',
    'oRPC',
    'Prisma',
    'Kysely',
    'SQL / MySQL',
    'PostgreSQL',
  ],
  tools: [
    'Git',
    'GitHub',
    'Figma',
    'Linear',
    'Visual Studio Code',
    'Vercel',
    'AWS',
    'Bunny Stream',
    'Google Cloud / YouTube Data API',
  ],
  'AI coding tools': [
    'Claude Code',
    'Codex',
    'Gemini',
    'Amp',
    'T3 Code',
    'OpenCode',
  ],
} as const

export const interests = [
  'Music',
  'Strength training',
  'Photography',
  'Coding',
  'Coffee',
  'Novels',
] as const

export type SideProjectStatus = 'live' | 'wip' | 'archived'
export type SideProjectCategory = 'web' | 'ai' | 'tool' | 'mobile'
export type SideProjectAccent = 'violet' | 'teal' | 'coral' | 'sky' | 'gold'

export interface SideProject {
  slug: string
  title: string
  /** One sentence on why you built it or what you learned. */
  hook: string
  year: number
  status: SideProjectStatus
  category: SideProjectCategory
  accent: SideProjectAccent
  stack: string[]
  demo?: string
  source?: string
  /** Optional screenshot or brand artwork in /public. Falls back to an icon tile. */
  thumbnail?: { src: string; alt: string; fit?: 'cover' | 'contain' }
  /** Pinned projects render as a wide card at the start of the grid. */
  pinned?: boolean
}

export const sideProjects: SideProject[] = [
  {
    slug: 'react-strudel-kit',
    title: 'React Strudel Kit',
    hook: 'A TypeScript library for composing Strudel live-coding music patterns and connecting playback directly to React controls.',
    year: 2026,
    status: 'live',
    category: 'tool',
    accent: 'violet',
    stack: ['React', 'TypeScript', 'Strudel', 'Web Audio'],
    demo: 'https://react-strudel-kit.vercel.app',
    source: 'https://github.com/ngvihoa/react-strudel-kit',
    thumbnail: {
      src: '/side-projects/react-strudel-kit.png',
      alt: 'React Strudel Kit logo',
    },
    pinned: true,
  },
  {
    slug: 'moonveil',
    title: 'Moonveil',
    hook: 'A mobile-first Werewolf game for online self-play and hosted in-person sessions, with secret roles, night actions, and real-time voting.',
    year: 2026,
    status: 'live',
    category: 'mobile',
    accent: 'coral',
    stack: ['TanStack Start', 'Supabase Realtime', 'Drizzle ORM', 'oRPC'],
    demo: 'https://werewolf-moderator-phi.vercel.app',
    source: 'https://github.com/ngvihoa/werewolf',
    thumbnail: {
      src: '/side-projects/moonveil-lockup.webp',
      alt: 'Moonveil logo lockup with wolf banner and wordmark',
      fit: 'contain',
    },
  },
  {
    slug: 'chibi-bluff',
    title: 'Chibi Bluff',
    hook: 'A mobile-first multiplayer bluffing card game with bot simulation and real-time online rooms backed by Cloudflare Durable Objects.',
    year: 2026,
    status: 'live',
    category: 'mobile',
    accent: 'gold',
    stack: ['Next.js', 'Cloudflare Workers', 'Durable Objects', 'TypeScript'],
    demo: 'https://chibi-bluff.vercel.app',
    source: 'https://github.com/ngvihoa/chibi-bluff',
    thumbnail: {
      src: '/side-projects/chibi-bluff.png',
      alt: 'Chibi Bluff mascot logo, Giang Hồ Nhí Nhố',
    },
  },
  {
    slug: 'flowtone',
    title: 'Flowtone',
    hook: 'A generative ambient soundscape mixer with multi-tab Web Locks coordination and transactional IndexedDB playlists.',
    year: 2026,
    status: 'wip',
    category: 'web',
    accent: 'teal',
    stack: ['Next.js', 'React Strudel Kit', 'IndexedDB', 'Web Locks API'],
    thumbnail: {
      src: '/side-projects/flowtone.png',
      alt: 'Flowtone editorial listening page with ambient sound presets',
    },
  },
  {
    slug: 'office-takeover',
    title: 'Office Takeover',
    hook: 'A 2D pixel-art tactical tower conquest game set in an office, complete with AI bots, custom sprite atlas packing, and procedural SFX.',
    year: 2026,
    status: 'wip',
    category: 'web',
    accent: 'sky',
    stack: ['TypeScript', 'HTML5 Canvas', 'Web Audio', 'Playwright'],
    source: 'https://github.com/ngvihoa/office-takeover',
    thumbnail: {
      src: '/side-projects/office-takeover.png',
      alt: 'Office Takeover pixel-art cabinet mascot logo lockup',
    },
  },
  {
    slug: 'latex-author',
    title: 'LaTeX Author Skill',
    hook: 'An agent skill for writing, compiling, and reviewing evidence-aware academic LaTeX documents in English and Vietnamese.',
    year: 2026,
    status: 'live',
    category: 'ai',
    accent: 'violet',
    stack: ['AI Agent Skill', 'LaTeX', 'Python'],
    source: 'https://github.com/ngvihoa/latex-author',
    thumbnail: {
      src: '/side-projects/latex-author.png',
      alt: 'Compiled academic LaTeX report generated by LaTeX Author Skill',
    },
  },
]
