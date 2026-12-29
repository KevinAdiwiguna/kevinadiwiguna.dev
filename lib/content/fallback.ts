export type ProjectEntry = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  content: string;
  tech: string[];
  tone: "light" | "dark" | "blue";
  githubUrl?: string;
  liveUrl?: string;
};

export type ArticleEntry = {
  slug: string;
  index: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
  content: string;
};

/**
 * Curated showcase content used when the database has no published
 * records (or is unreachable). Mirrors the work highlighted on the homepage.
 */
export const fallbackProjects: ProjectEntry[] = [
  {
    slug: "face-attend",
    index: "01",
    title: "FaceAttend — Real-time Facial Recognition",
    category: "Full-Stack / AI System",
    year: "2026",
    description:
      "High-performance facial recognition attendance platform built with Next.js, FastAPI, InsightFace, pgvector, and WebSockets.",
    content:
      "FaceAttend is a real-time attendance platform that pairs a Next.js dashboard with a FastAPI inference service. Face embeddings are generated with InsightFace, stored and queried through pgvector, and streamed to the client over WebSockets so attendance is recorded the moment a face is recognised.\n\nThe project brings together product design and systems engineering: a responsive operator interface, a typed API layer, Prisma-managed PostgreSQL data, and a vector search pipeline tuned for fast lookups under load.",
    tech: ["Next.js", "TypeScript", "Prisma", "FastAPI", "Python"],
    tone: "light",
  },
  {
    slug: "bpu-sport-center",
    index: "02",
    title: "BPU UNRAM Sport Center Portal",
    category: "Enterprise Web App",
    year: "2025",
    description:
      "Redesigned multi-tenant sports facility management platform featuring student quotas, instant Telegram notifications, and automated booking.",
    content:
      "The BPU UNRAM Sport Center Portal is a facility management platform for campus sports venues. It handles multi-tenant scheduling, student quota rules, automated booking flows, and instant Telegram notifications for confirmations and reminders.\n\nBuilt with Next.js, PostgreSQL, Better Auth, and Tailwind CSS, the portal replaces manual booking workflows with a clear, reliable experience for staff and students alike.",
    tech: ["Next.js", "PostgreSQL", "Better Auth", "Tailwind CSS"],
    tone: "dark",
  },
  {
    slug: "inclusivr",
    index: "03",
    title: "InclusiVR — Cultural Heritage & Accessibility",
    category: "Web-based VR / PKM-KC",
    year: "2025",
    description:
      "Web-based Virtual Reality tour application for Desa Sade acting as a digital archive and accessibility tool for visitors with physical limitations.",
    content:
      "InclusiVR is a browser-based virtual reality tour of Desa Sade, Lombok. Using WebGL and Three.js, it turns cultural heritage documentation into an accessible, navigable experience for visitors who cannot visit in person.\n\nThe application serves both as a digital archive and as an accessibility tool, running directly in the browser without additional software.",
    tech: ["Three.js", "React", "Tailwind CSS", "WebGL"],
    tone: "blue",
  },
  {
    slug: "kitacode",
    index: "04",
    title: "KitaCode Agency Platform",
    category: "Digital Software Solutions",
    year: "2025",
    description:
      "Official client portal and service delivery platform for custom web applications and business software built for local enterprises.",
    content:
      "KitaCode is the agency platform for a digital software studio. It brings together the public service catalogue, a client portal, and an internal delivery workspace for custom web applications and business software.\n\nThe stack centres on Next.js, PostgreSQL, and Cloudflare R2, with an emphasis on a clean client experience and straightforward content management.",
    tech: ["Next.js", "PostgreSQL", "Cloudflare R2"],
    tone: "light",
  },
];

export const fallbackArticles: ArticleEntry[] = [
  {
    slug: "securing-nextjs-app-router-better-auth-rbac",
    index: "01",
    title:
      "Securing Next.js App Router Applications with Better Auth & Custom RBAC",
    excerpt:
      "A deep dive into session management, middleware security hardening, and database adapter optimizations.",
    category: "Security & Auth",
    date: "2026",
    readingTime: 6,
    content:
      "Authentication in the App Router is not a single middleware check. A dependable setup verifies sessions on the server for every protected read and write, and treats client-side state purely as a hint about what to render.\n\nThis piece walks through wiring Better Auth to a Prisma adapter, shaping a small role-based access layer on top of the session, and keeping authorization checks close to the data mutations themselves.\n\nThe result is a simple rule: middleware can improve the user experience, but every privileged operation re-checks the session and the role on the server before it touches the database.",
  },
  {
    slug: "multi-tenant-architecture-patterns-flutter-nextjs",
    index: "02",
    title:
      "Multi-Tenant Architecture Patterns for Enterprise POS Systems in Flutter & Next.js",
    excerpt:
      "Lessons learned from engineering isolated merchant schemas and offline-first synchronization workflows.",
    category: "Architecture",
    date: "2026",
    readingTime: 8,
    content:
      "Multi-tenant systems live or die on clear boundaries. The most maintainable approach we found was to make the tenant identifier explicit at every layer: in request context, in query filters, and in sync payloads.\n\nOffline-first clients add a second dimension. Each device keeps its own queue of pending mutations, and the server reconciles conflicts with deterministic rules rather than ad-hoc patches.\n\nThese notes cover the schema choices, the shared middleware, and the trade-offs involved in building a system that remains understandable as the number of merchants grows.",
  },
  {
    slug: "optimizing-vector-search-pgvector-prisma",
    index: "03",
    title: "Optimizing Vector Search Performance with pgvector and Prisma ORM",
    excerpt:
      "Benchmarks and index tuning strategies for high-speed facial recognition and semantic querying.",
    category: "Database",
    date: "2025",
    readingTime: 5,
    content:
      "Vector search is easy to add and surprisingly tricky to make fast. The difference usually comes down to index type, dimensionality, and how the query is shaped before it reaches the database.\n\nThis article shares practical tuning steps for pgvector used alongside Prisma: choosing between approximate indexes, keeping embedding dimensions realistic, and measuring latency with production-like data.\n\nIt closes with a short checklist for teams who want reliable semantic queries without adding a separate vector database to their stack.",
  },
];
