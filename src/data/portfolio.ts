export interface TechItem {
  name: string;
  icon: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  ownership: string[];
}

export interface FreelanceItem {
  title: string;
  slug?: string;
  client: string;
  duration: string;
  description: string;
  techStack: string[];
  thumbnail?: string;
}

export interface ProjectItem {
  title: string;
  slug: string;
  year: number;
  category?: 'Personal' | 'Company';
  techStack: string[];
  thumbnail?: string;
  thumbnailFit?: 'cover' | 'contain';
  images: string[];
  liveUrl?: string;
  sourceCode?: string;
  description: string;
  role?: string;
}

export const GENERAL_INFO = {
  email: 'benzprem165@gmail.com',
  emailSubject: "Full-Time Software Developer Opportunity",
  emailBody: 'Hi Bennz, I would like to discuss a software developer role with you.',
  githubRepo: 'https://github.com/bennz21/porfolio_bennz',
};

export const SOCIAL_LINKS = [
  { name: 'github', url: 'https://github.com/bennz21' },
  { name: 'linkedin', url: 'https://www.linkedin.com/in/bennz-prem-kumar-5a982324b' },
  { name: 'email', url: 'mailto:benzprem165@gmail.com' },
];

export const MY_STACK: Record<string, TechItem[]> = {
  languages: [
    { name: 'JavaScript', icon: '/logo/js.png' },
    { name: 'TypeScript', icon: '/logo/ts.png' },
    { name: 'Python', icon: '/logo/python.svg' },
    { name: 'Java', icon: '/logo/java.svg' },
    { name: 'C++', icon: '/logo/cpp.svg' },
    { name: 'C#', icon: '/logo/csharp.svg' },
    { name: 'PHP', icon: '/logo/php.svg' },
    { name: 'HTML5', icon: '/logo/html5.svg' },
    { name: 'CSS3', icon: '/logo/css3.svg' },
  ],
  frontend: [
    { name: 'React', icon: '/logo/react.png' },
    { name: 'Next.js', icon: '/logo/next.png' },
    { name: 'Vite', icon: '/logo/vite.svg' },
    { name: 'React Router', icon: '/logo/react-router.svg' },
    { name: 'Flutter', icon: '/logo/flutter.svg' },
    { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    { name: 'Framer Motion', icon: '/logo/framer-motion.png' },
    { name: 'GSAP', icon: '/logo/gsap.png' },
    { name: 'Redux', icon: '/logo/redux.png' },
  ],
  backend: [
    { name: 'Node.js', icon: '/logo/node.png' },
    { name: 'Express.js', icon: '/logo/express.png' },
    { name: 'FastAPI', icon: '/logo/fastapi.svg' },
    { name: 'Flask', icon: '/logo/flask.svg' },
    { name: '.NET', icon: '/logo/dotnet.svg' },
    { name: 'Socket.io', icon: '/logo/socketio.svg' },
  ],
  database: [
    { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
    { name: 'MySQL', icon: '/logo/mysql.svg' },
    { name: 'MongoDB', icon: '/logo/mongodb.svg' },
    { name: 'Supabase', icon: '/logo/supabase.svg' },
    { name: 'Firebase', icon: '/logo/firebase.svg' },
    { name: 'Pinecone', icon: '/logo/pinecone.svg' },
  ],
  tools: [
    { name: 'Git', icon: '/logo/git.png' },
    { name: 'GitHub', icon: '/logo/github.svg' },
    { name: 'Postman', icon: '/logo/postman.svg' },
  ],
};

export const MY_EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Software Developer',
    company: 'Sixs Sports And Business Solutions Inc',
    duration: 'Mar 2026 - Present',
    ownership: [
      'Architected and shipped full-stack web applications using React, Next.js, TypeScript, Node.js/Express, and PostgreSQL/MySQL, owning database schemas, REST APIs, and UI delivery.',
      'Designed PostgreSQL migrations, triggers, constraints, and multi-role access control (RBAC) with JWT and Supabase authentication, including server-side route protection.',
      'Built real-time notification pipelines, specialist scheduling and billing modules, and vendor/admin dashboards from stakeholder requirements to production.',
      'Resolved live production incidents independently under time pressure—recovering a git-history issue from backup and diagnosing a multi-layered cPanel database-connectivity outage.',
    ],
  },
  {
    title: 'Software Developer Intern',
    company: 'Sixs Sports And Business Solutions Inc',
    duration: 'Dec 2025 - Feb 2026',
    ownership: [
      'Gathered requirements directly from stakeholders and built scheduling, billing, and operations workflows using Next.js and Firebase.',
      'Developed dual-user application flows and integrated transactional email notifications via Zoho Mail.',
      'Configured Firestore security rules and role-based authentication to protect sensitive user records.',
    ],
  },
];

export const FREELANCE_WORK: FreelanceItem[] = [
  {
    title: 'Nutritionist Practice & Consultation Website',
    slug: 'nutritionist-practice-website',
    client: 'Sports Nutritionist & Clinical Dietitian',
    duration: '2026',
    description:
      'A modern, interactive web application and practitioner portal featuring consultation booking, sports genomics (DNA kit) enquiries, athlete case studies, interactive nutrition tools, and a real-time Supabase-backed admin dashboard.',
    techStack: ['React 19', 'Vite 8', 'Supabase', 'HTML5 Canvas', 'Three.js'],
    thumbnail: '/projects/thumbnail/nutritionist-practice-website.jpg',
  },
  {
    title: 'AquaResourceWorld',
    slug: 'aquaresourceworld',
    client: 'International B2B Marketplace',
    duration: '2026',
    description:
      'International B2B marketplace platform built for an overseas client, featuring a manufacturer/vendor ecosystem, authentication, and administrative controls backed by MySQL.',
    techStack: [
      'React.js',
      'TypeScript',
      'MySQL',
      'Authentication',
      'Admin Dashboard',
    ],
  },
];

export const FREELANCE_PROJECTS: ProjectItem[] = [
  {
    title: 'Nutritionist Practice & Consultation Website',
    slug: 'nutritionist-practice-website',
    year: 2026,
    description: `
      <p>Sports Nutritionist &amp; Clinical Dietitian Website — an interactive web application and practitioner portal featuring consultation booking, sports genomics (DNA kit) enquiries, athlete case studies, nutrition tools, and a real-time admin dashboard.</p>

      <h3>Public Website Features</h3>
      <ul>
        <li>Scroll-driven hero showcase introducing the clinical &amp; sports nutrition philosophy</li>
        <li>Step-by-step clinical coaching framework &amp; interactive practitioner profile with photo carousel</li>
        <li>Filterable athlete case studies &amp; transformation stories with multi-image galleries</li>
        <li>Dynamic coaching programs &amp; packages (<em>Elite Athlete: Performance &amp; Recovery</em>, <em>Young Athlete Program</em>, <em>Weight Management &amp; Body Composition</em>)</li>
        <li>Dedicated DNA Kit &amp; Sports Genomics portal with an interactive 3D rotating DNA double-helix visualization and enquiry flow</li>
        <li>60-second interactive Nutrition Diagnostic Quiz recommending personalized fueling strategies</li>
        <li>Program-aware consultation booking form, client testimonials, FAQ section, and floating WhatsApp support</li>
      </ul>

      <h3>Practitioner Admin Dashboard</h3>
      <ul>
        <li>Restricted single-practitioner login portal</li>
        <li>Real-time appointments &amp; enquiries management with status tracking (pending, contacted, confirmed, completed, cancelled)</li>
        <li>Create, edit, publish, and toggle pricing for coaching programs &amp; packages</li>
        <li>Create &amp; edit athlete stories with direct image uploads</li>
        <li>Desktop notifications for new consultation bookings and enquiries</li>
      </ul>
    `,
    role: `
      Full-Stack Freelance Developer — designed and built the complete public website, interactive nutrition &amp; DNA portal tools, consultation booking flow, and real-time practitioner admin dashboard.
    `,
    techStack: [
      'React',
      'Vite',
      'Supabase',
      'PostgreSQL',
      'HTML5 Canvas',
      'Three.js',
      'Vercel',
    ],
    thumbnail: '/projects/thumbnail/nutritionist-practice-website.jpg',
    images: [
      '/projects/images/nutritionist-practice-website-1.jpg',
    ],
  },
  {
    title: 'AquaResourceWorld',
    slug: 'aquaresourceworld',
    category: 'Company',
    year: 2026,
    description: `
      <p>International B2B marketplace platform built for an overseas client, featuring a manufacturer/vendor ecosystem, authentication, and administrative controls backed by MySQL.</p>

      <h3>Key Engineering Highlights</h3>
      <ul>
        <li>Worked independently as sole developer to deliver the homepage, authentication flows, and admin panel.</li>
        <li>Built a manufacturer ecosystem enabling vendors to register and upload product listings.</li>
        <li>Owned ongoing MySQL backup management and frontend maintenance to safeguard production data.</li>
      </ul>
    `,
    role: `
      Sole Developer (Sixs Sports And Business Solutions Inc) — delivered end-to-end frontend, backend integration, vendor workflows, and MySQL backup operations.
    `,
    techStack: [
      'React.js',
      'TypeScript',
      'MySQL',
      'Authentication',
      'Admin Dashboard',
    ],
    images: [],
  },
];

export const PERSONAL_PROJECTS: ProjectItem[] = [
  {
    title: 'Event Driven Seat Reservation',
    slug: 'event-driven-seat-reservation',
    category: 'Personal',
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
        <li>Backend &amp; Concurrency: Built FastAPI services with SQLAlchemy 2.0 <code>.with_for_update()</code> row-locking across booking, payment, and cancellation flows</li>
        <li>Auth &amp; Payments: Implemented HS256 JWT, Google OAuth 2.0 RS256 JWKS verification, and Razorpay HMAC-SHA256 payment verification</li>
        <li>AI &amp; Vector Search: Engineered the Pinecone + Gemini RAG pipeline with SHA-256 incremental hashing, <code>_TTLCache</code>, and MySQL fallback</li>
        <li>Frontend: Built role-based dashboards, interactive seat maps, and voice-assisted search with React 18, Tailwind CSS 3, and <code>useVoice.js</code></li>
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
    title: 'Byte Eat – AI Restaurant App',
    slug: 'byte-eat-restaurant-app',
    category: 'Personal',
    year: 2026,
    description: `
      <p>Cross-platform restaurant ordering application featuring an AI voice assistant for natural-language menu discovery, personalized recommendations, secure payments, and live delivery tracking.</p>

      <h3>Key Features &amp; Architecture</h3>
      <ul>
        <li>Built a cross-platform mobile experience in Flutter backed by Flask APIs and Supabase.</li>
        <li>Implemented an AI voice assistant using the Groq API and Pinecone vector search for natural-language menu recommendations and ordering interaction.</li>
        <li>Integrated Razorpay for digital checkout and the Google Maps API for real-time delivery tracking.</li>
      </ul>
    `,
    role: `
      Solo Full-Stack &amp; Mobile Developer — built the Flutter client, Flask backend, Groq + Pinecone AI pipeline, Razorpay checkout, and Maps tracking.
    `,
    techStack: [
      'Flutter',
      'Flask',
      'Supabase',
      'Groq API',
      'Pinecone',
      'Razorpay',
      'Google Maps API',
    ],
    images: [],
  },
  {
    title: 'Developer Portfolio',
    slug: 'developer-portfolio',
    category: 'Personal',
    sourceCode: 'https://github.com/bennz21/porfolio_bennz',
    year: 2026,
    description: `
      <p>Personal software developer portfolio built to showcase production company systems, full-stack architecture, and AI/RAG projects for full-time engineering roles.</p>

      <h3>Key Engineering Highlights</h3>
      <ul>
        <li>Built with React, TypeScript, Vite, Tailwind CSS, and React Router for fast client-side navigation and dedicated project case-study pages.</li>
        <li>Implemented smooth scroll-linked animations and transitions using GSAP ScrollTrigger, custom cursor interactions, and a lightweight particle background.</li>
      </ul>
    `,
    role: `
      Full-Stack Developer — customized architecture, content, animations, and responsive UI.
    `,
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'React Router',
    ],
    images: [],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Talent Identification with RAG & LLM',
    slug: 'talent-identification-rag-llm',
    category: 'Company',
    year: 2026,
    description: `
      <p>An AI-assisted talent identification and candidate evaluation system built with Retrieval-Augmented Generation (RAG) and Large Language Models to surface, match, and rank talent profiles against domain-specific criteria.</p>

      <h3>Key Capabilities</h3>
      <ul>
        <li>Semantic indexing and retrieval over candidate profiles and skill records using vector embeddings</li>
        <li>LLM-powered evaluation and structured matching to assist decision-makers in identifying top talent</li>
        <li>Designed for accuracy, explainable criteria matching, and fast query turnaround</li>
      </ul>
    `,
    role: `
      Software Developer — contributed to the RAG retrieval pipeline, LLM prompt/evaluation workflow, and application integration.
    `,
    techStack: [
      'Python',
      'RAG',
      'LLM',
      'Vector Search',
      'REST APIs',
      'TypeScript',
    ],
    images: [],
  },
  {
    title: 'SmartBelaku – Civic Street Light Platform',
    slug: 'smartbelaku-street-light-management',
    category: 'Company',
    year: 2026,
    description: `
      <p>Full-stack civic-operations platform for Mangaluru City Corporation to manage street light complaints, municipal workflows, and real-time status tracking across citizen and official portals.</p>

      <h3>Key Engineering Highlights</h3>
      <ul>
        <li>Built end-to-end architecture: PostgreSQL schema on Supabase, Express REST APIs, and unified JWT authentication for Admin and municipal-level (MSLVL) roles, plus public citizen-facing pages.</li>
        <li>Designed a custom complaint-numbering scheme using a PostgreSQL counter table and trigger, paired with real-time complaint and status notifications via Supabase Realtime.</li>
        <li>Followed a structured SDLC workflow (database → backend → Postman API testing → frontend → verification → commit) on a feature-based codebase.</li>
        <li>Diagnosed and resolved a live git-history incident under time pressure, restoring the codebase from backup and establishing a corrected git workflow.</li>
      </ul>
    `,
    role: `
      Full-Stack Software Developer (Sixs Sports And Business Solutions Inc) — owned database schema, REST APIs, real-time notifications, JWT auth, and production incident recovery.
    `,
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express.js',
      'PostgreSQL (Supabase)',
      'Supabase Realtime',
      'JWT',
    ],
    images: [],
  },
  {
    title: 'Hostel Management System',
    slug: 'hostel-management-system',
    category: 'Company',
    year: 2026,
    description: `
      <p>Multi-role institutional hostel operations platform built with Next.js 16 and Supabase, enforcing strict role-based access control and automated user provisioning at the database layer.</p>

      <h3>Key Engineering Highlights</h3>
      <ul>
        <li>Designed PostgreSQL migrations for the <code>app_users</code> table with role constraints, indexes, timestamp triggers, and automatic user-row creation on signup.</li>
        <li>Built dedicated RBAC dashboards for six roles (IT Team, IT Admin, Assistant Director, Commissioner, Vendor, Coach) with automatic redirection from Supabase metadata.</li>
        <li>Implemented client-side email/password validation and protected server-side routes using session checks and Next.js redirects.</li>
      </ul>
    `,
    role: `
      Software Developer (Sixs Sports And Business Solutions Inc) — engineered PostgreSQL migrations, 6-role RBAC architecture, and server-side route protection.
    `,
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'RBAC',
    ],
    images: [],
  },
  {
    title: 'Sports Science & Clinical Management',
    slug: 'sports-science-clinical-system',
    category: 'Company',
    year: 2026,
    description: `
      <p>Production healthcare and sports-science operations suite comprising the Sports Science Engine and Clinical Management System for athlete/patient scheduling, inventory, and billing.</p>

      <h3>Key Engineering Highlights</h3>
      <ul>
        <li>Redesigned the admin dashboard UI and built an inventory management dashboard on top of a MySQL relational schema.</li>
        <li>Developed a scheduler module assigning patients and athletes to specialists based on availability and treatment plans, plus a billing module for invoicing and financial reporting.</li>
        <li>Built a dual-app Next.js + Firebase ecosystem for physiotherapists and patients with Firestore security rules, RBAC, and Zoho Mail transactional notifications.</li>
      </ul>
    `,
    role: `
      Software Developer &amp; Intern (Sixs Sports And Business Solutions Inc) — gathered requirements from clinical stakeholders and delivered scheduling, billing, inventory, and security rules.
    `,
    techStack: [
      'Next.js',
      'TypeScript',
      'MySQL',
      'Firebase',
      'Firestore Security Rules',
      'Zoho Mail',
    ],
    images: [],
  },
  {
    title: 'Centre for Sports Science – Website',
    slug: 'centre-for-sports-science-website',
    category: 'Company',
    year: 2026,
    description: `
      <p>Responsive multi-page web presence (Home, Services, Pricing, About, Contact) with animated UI components and a secure PHP/MySQL enquiry pipeline.</p>

      <h3>Key Engineering Highlights</h3>
      <ul>
        <li>Developed reusable, responsive UI components across desktop and mobile using React, Vite, React Router, and Framer Motion.</li>
        <li>Built a validated contact and enquiry form integrated with a PHP/MySQL backend using PDO prepared statements.</li>
        <li>Diagnosed and resolved a production database-connectivity incident on cPanel by isolating five layered root causes (missing env config, DB host, API paths, DB permissions, and SPA rewrite rules masking 404s).</li>
      </ul>
    `,
    role: `
      Full-Stack Developer (Sixs Sports And Business Solutions Inc) — built the multi-page React frontend, PHP/MySQL PDO backend, and resolved production cPanel deployment issues.
    `,
    techStack: [
      'React',
      'Vite',
      'React Router',
      'Framer Motion',
      'PHP',
      'MySQL',
      'cPanel',
    ],
    images: [],
  },
];
