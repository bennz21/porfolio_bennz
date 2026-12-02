export interface TechItem {
  name: string;
  icon: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
}

export interface ProjectItem {
  title: string;
  slug: string;
  year: number;
  techStack: string[];
  thumbnail: string;
  thumbnailFit?: 'cover' | 'contain';
  images: string[];
  liveUrl?: string;
  sourceCode?: string;
  description: string;
  role?: string;
}

export const GENERAL_INFO = {
  email: 'benzprem165@gmail.com',
  emailSubject: "Let's collaborate on a project",
  emailBody: 'Hi Bennz, I would like to discuss a project with you.',
  upworkProfile: 'https://www.upwork.com/freelancers/tajmirul',
  githubRepo: 'https://github.com/Tajmirul/portfolio-2.0',
  stars: 231,
  forks: 56,
};

export const SOCIAL_LINKS = [
  { name: 'github', url: 'https://github.com/Tajmirul' },
  { name: 'linkedin', url: 'https://www.linkedin.com/in/tajmirul' },
  { name: 'facebook', url: 'https://www.facebook.com/tajmirul.2000' },
  { name: 'Old Version', url: 'https://www.legacy.me.toinfinite.dev' },
];

export const MY_STACK: Record<string, TechItem[]> = {
  frontend: [
    { name: 'JavaScript', icon: '/logo/js.png' },
    { name: 'TypeScript', icon: '/logo/ts.png' },
    { name: 'React', icon: '/logo/react.png' },
    { name: 'Next.js', icon: '/logo/next.png' },
    { name: 'Redux', icon: '/logo/redux.png' },
    { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    { name: 'GSAP', icon: '/logo/gsap.png' },
    { name: 'Framer Motion', icon: '/logo/framer-motion.png' },
    { name: 'Sass', icon: '/logo/sass.png' },
    { name: 'Bootstrap', icon: '/logo/bootstrap.svg' },
  ],
  backend: [
    { name: 'Node.js', icon: '/logo/node.png' },
    { name: 'NestJS', icon: '/logo/nest.svg' },
    { name: 'Express.js', icon: '/logo/express.png' },
  ],
  database: [
    { name: 'MySQL', icon: '/logo/mysql.svg' },
    { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
    { name: 'MongoDB', icon: '/logo/mongodb.svg' },
    { name: 'Prisma', icon: '/logo/prisma.png' },
  ],
  tools: [
    { name: 'Git', icon: '/logo/git.png' },
    { name: 'Docker', icon: '/logo/docker.svg' },
    { name: 'AWS', icon: '/logo/aws.png' },
  ],
};

export const MY_EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Software Engineer (Frontend)',
    company: 'Strativ AB',
    duration: 'Dec 2024 - Present',
  },
  {
    title: 'Frontend Developer',
    company: 'Epikcoders',
    duration: 'Oct 2023 - Nov 2024',
  },
  {
    title: 'Frontend Engineer',
    company: 'Anchorblock Technology',
    duration: 'Oct 2022 - Sep 2023',
  },
  {
    title: 'Frontend Developer (Part-time)',
    company: 'Branex IT',
    duration: 'Jan 2022 - Oct 2022',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Event Driven Seat Reservation',
    slug: 'event-driven-seat-reservation',
    liveUrl: 'https://event-driven-ticket-reservation1.vercel.app/',
    year: 2026,
    description: `
      <p>SeatStream — a transactional event &amp; ticket booking platform connecting Event Organizers, Administrators, and attendees on a single architecture spanning a React 18 frontend, FastAPI routers/services, MySQL/TiDB Cloud, Pinecone, Google Gemini, and Razorpay.</p>

      <h3>System Architecture</h3>
      <p>React 18 + Vite 6 client (with Web Speech API voice assistant) communicates with FastAPI routers and service layers, backed by MySQL/TiDB Cloud for ACID transactions, Pinecone + Google Gemini for semantic RAG search, and Razorpay for verified payments.</p>

      <h3>Tech Stack Breakdown</h3>
      <ul>
        <li><strong>Backend:</strong> Python 3.11+, FastAPI, Uvicorn, Pydantic v2, HTTPX</li>
        <li><strong>Frontend:</strong> React 18, Vite 6, Tailwind CSS 3, Lucide React, Web Speech API (<code>useVoice.js</code>)</li>
        <li><strong>Databases &amp; Migrations:</strong> MySQL (InnoDB, utf8mb4) / TiDB Cloud via SQLAlchemy 2.0 + PyMySQL, Alembic migrations, and Pinecone Vector DB (2026-10 REST API)</li>
        <li><strong>Auth &amp; Payments:</strong> Custom HS256 JWT, <code>passlib[bcrypt]</code>, Google OAuth 2.0 (RS256 JWKS verification via <code>cryptography</code>), Razorpay Orders &amp; Checkout API (HMAC-SHA256 signature verification)</li>
      </ul>

      <h3>Engineering Methods</h3>
      <ul>
        <li>Pessimistic row-level concurrency control (<code>SELECT ... FOR UPDATE</code> via <code>.with_for_update()</code>) across booking, payment, and cancellation transactions</li>
        <li>Dual seating models supporting both seated grids and open ticket inventory</li>
        <li>Role-Based Access Control (Admin, Event Organizer, General Public)</li>
        <li>Cost-optimized Pinecone + Gemini RAG pipeline with incremental SHA-256 <code>embedding_hash</code>, <code>batchEmbedContents</code>, 8-minute <code>_TTLCache</code>, exponential backoff, MySQL fallback, and background cleanup loop</li>
      </ul>

      <h3>Database Schema &amp; Structure</h3>
      <p>Normalized relational schema across <code>users</code>, <code>events</code>, <code>seats</code>, <code>bookings</code>, <code>payments</code>, and <code>tickets</code> tables with Alembic-managed migrations.</p>
    `,
    role: `
      Full-Stack Developer — architected and implemented the end-to-end platform:
      <ul>
        <li>✅ Backend &amp; Concurrency: Built FastAPI services with SQLAlchemy 2.0 <code>.with_for_update()</code> row-locking across booking, payment, and cancellation flows</li>
        <li>🔐 Auth &amp; Payments: Implemented HS256 JWT, Google OAuth 2.0 RS256 JWKS verification, and Razorpay HMAC-SHA256 payment verification</li>
        <li>🤖 AI &amp; Vector Search: Engineered the Pinecone + Gemini RAG pipeline with SHA-256 incremental hashing, <code>_TTLCache</code>, and MySQL fallback</li>
        <li>🎨 Frontend: Built role-based dashboards, interactive seat maps, and voice-assisted search with React 18, Tailwind CSS 3, and <code>useVoice.js</code></li>
      </ul>
    `,
    techStack: [
      'React 18',
      'FastAPI',
      'MySQL / TiDB Cloud',
      'Python 3.11+',
      'SQLAlchemy 2.0',
      'Alembic',
      'Pinecone',
      'Google Gemini',
      'Razorpay',
      'Tailwind CSS 3',
      'Vite 6',
      'Web Speech API',
    ],
    thumbnail: '/projects/thumbnail/event-driven-ticket-reservation.png',
    images: [
      '/projects/images/event-driven-seat-reservation-1.jpg',
    ],
  },
  {
    title: 'Basha Bazar',
    slug: 'basha-bazar',
    liveUrl: 'https://www.bashabazar.com/',
    year: 2026,
    description: `<p>Most to-lets in Bangladesh are a paper sign on a gate, never a listing. You find them by walking. Basha Bazar records that walk, pins every to-let you pass, and turns those pins into a map the city builds together.</p>

<p>Solo build. App, backend, landing site, release pipeline.</p>

<h3>Features</h3>
<ul>
  <li>Records your walking trail in the background, screen off.</li>
  <li>Pin a to-let with photos, rent, rooms, washrooms, floor, contact and notes.</li>
  <li>AI reads the phone number off a photo of the sign.</li>
  <li>Tap the number to call the landlord.</li>
  <li>One place, many contributors. Everyone adds their own block.</li>
  <li>Browse nearby to-lets in a photo grid, filtered by rent and rooms.</li>
  <li>Works offline. Pins sync when the network returns.</li>
  <li>Report bad listings. Two reports hide a place.</li>
</ul>

<h3>Technical</h3>
<ul>
  <li>React Native and Expo 57, dev build, TypeScript.</li>
  <li>Background GPS via expo-location and an Android foreground service.</li>
  <li>Supabase with Postgres, PostGIS viewport queries and row level security.</li>
  <li>Google sign-in behind a login wall, native ID token into a Supabase session.</li>
  <li>Gemini vision in an Edge Function, so no API key ships in the binary.</li>
  <li>Offline outbox in SQLite with idempotent upserts, so retries never duplicate.</li>
  <li>PostHog analytics and session replay, masked so no rent, contact or location leaks.</li>
  <li>Tag-driven CI builds a signed AAB straight to the Play internal track.</li>
  <li>Landing site in Next.js 16 and Tailwind v4, Bangla-first with English at /en.</li>
</ul>`,
    role: 'Solo developer — product, design, mobile app, backend, landing site, release pipeline and growth',
    techStack: [
      'React Native',
      'Expo 57',
      'TypeScript',
      'react-native-maps',
      'expo-location',
      'Supabase',
      'PostgreSQL',
      'PostGIS',
      'Row Level Security',
      'Supabase Edge Functions',
      'Gemini Vision',
      'Google Sign-In',
      'SQLite',
      'Next.js 16',
      'Tailwind CSS v4',
      'PostHog',
      'GitHub Actions',
    ],
    thumbnail: '/projects/thumbnail/basha-bazar.webp',
    images: [
      '/projects/images/basha-bazar-1.webp',
      '/projects/images/basha-bazar-2.webp',
      '/projects/images/basha-bazar-3.webp',
      '/projects/images/basha-bazar-4.webp',
      '/projects/images/basha-bazar-5.webp',
      '/projects/images/basha-bazar-6.webp',
    ],
  },
  {
    title: 'Bango Shop',
    slug: 'bango-shop',
    liveUrl: 'https://bangoshop.com/',
    year: 2023,
    description:
      'Bango Shop is a feature-rich, scalable e-commerce platform tailored for large businesses. It features dynamic product filtering, multi-language support with RTL, advanced inventory management, order tracking, and refund systems, offering a comprehensive solution for multi-vendor operations.',
    role: `As the frontend developer in a team of five, I: <br/>
        - Built the frontend from scratch using React, Redux, RTK Query, and Tailwind CSS.<br/>
        - Developed dynamic filtering logic for the product search page with admin-configurable parameters.<br/>
        - Integrated multi-language support with React i18n, including RTL handling.<br/>
        - Delivered a responsive, user-friendly interface in collaboration with the UI/UX designer.`,
    techStack: [
      'React',
      'Redux',
      'React i18n',
      'Tailwind CSS',
      'Framer Motion',
      'debouncing',
      'Api Integration',
    ],
    thumbnail: '/projects/thumbnail/epikcart.jpg',
    images: [
      '/projects/images/epikcart-1.png',
      '/projects/images/epikcart-2.png',
      '/projects/images/epikcart-3.png',
      '/projects/images/epikcart-4.png',
      '/projects/images/epikcart-5.png',
    ],
  },
  {
    title: 'Resume Roaster',
    slug: 'resume-roaster',
    liveUrl: 'https://resume-roaster.vercel.app/',
    year: 2023,
    description:
      'Resume Roaster is a web application designed to provide tailored resume feedback and professional writing services. Built with Next.js, PostgreSQL, Prisma, and Tailwind CSS, it integrates GPT-4 for AI-powered recommendations. The platform also includes peer-to-peer reviews with a points-based system, fostering a collaborative and engaging experience. Targeting freshers, experienced professionals, and programmers, it helps optimize resumes for job-specific success.',
    role: `As the sole developer and business owner, I:<br/>
        - Designed and developed the platform end-to-end using Next.js, PostgreSQL, Prisma, and Tailwind CSS.<br/>
        - Integrated GPT-4 for AI-driven feedback and insights.<br/>
        - Implemented complex SQL queries, including one to identify the top two resumes based on user points.`,
    techStack: ['GPT-4', 'Next.js', 'Postgressql', 'Prisma', 'Tailwind CSS'],
    thumbnail: '/projects/thumbnail/resume-roaster.jpg',
    images: [
      '/projects/images/resume-roaster-1.png',
      '/projects/images/resume-roaster-2.png',
      '/projects/images/resume-roaster-3.png',
    ],
  },
  {
    title: 'Real Estate',
    slug: 'property-pro',
    liveUrl: 'https://demo.propertypro.siphertech.com/',
    year: 2023,
    description:
      'PropertyPro is a real estate management platform offering users a seamless experience to explore, manage, and view property listings. The application emphasizes accessibility and responsive design, ensuring a smooth interface across devices.',
    role: `As the frontend developer, I:<br/>
        - Built the frontend using React, Redux, RTK Query, Framer Motion, and Tailwind CSS.<br/>
        - Integrated dynamic state management for efficient handling of property data.<br/>
        - Implemented multi-language support with React i18n to cater to diverse audiences.<br/>
        - Enhanced user interaction with animations and transitions using Framer Motion.`,
    techStack: [
      'React.js',
      'Redux',
      'Tailwind CSS',
      'React i18n',
      'Framer Motion',
    ],
    thumbnail: '/projects/thumbnail/property-pro.jpg',
    images: [
      '/projects/images/property-pro-1.png',
      '/projects/images/property-pro-2.png',
      '/projects/images/property-pro-3.png',
    ],
  },
  {
    title: 'Consulting Finance',
    slug: 'crenotive',
    sourceCode: 'https://github.com/Tajmirul/crenotive',
    liveUrl: 'https://crenotive.netlify.app/',
    year: 2023,
    description:
      'I developed Crenotive, a portfolio website using Html, SASS, and jQuery to showcase services and expertise. The design focuses on responsive user experience and effective presentation of professional achievements.',
    techStack: ['HTML', 'CSS & SCSS', 'Javascript', 'Bootstrap'],
    thumbnail: '/projects/thumbnail/consulting-finance.jpg',
    images: [
      '/projects/images/consulting-finance-1.png',
      '/projects/images/consulting-finance-2.png',
      '/projects/images/consulting-finance-3.png',
    ],
  },
  {
    title: 'devLinks',
    slug: 'devLinks',
    sourceCode: 'https://github.com/Tajmirul/devsLink',
    liveUrl: 'https://devlinks-demo.vercel.app/auth/signin',
    year: 2023,
    description: `One of the most challenging projects in Frontend Mentor.<br/><br/>
            I developed a LinkSharing App as part of the Frontend Mentor challenge, utilizing React, Redux, and Tailwind CSS to create a responsive and feature-rich platform. The app allows users to share, save, and explore links, with a focus on intuitive design and smooth navigation. Advanced state management ensures efficient data handling for user interactions.`,
    techStack: ['Next.js', 'Formik', 'Drag & Drop', 'Tailwind CSS'],
    thumbnail: '/projects/thumbnail/devLinks.jpg',
    images: [
      '/projects/images/devLinks-1.png',
      '/projects/images/devLinks-2.png',
      '/projects/images/devLinks-3.png',
    ],
  },
];
