export type TiptapMark = {
  type: string;
  attrs?: Record<string, unknown>;
};

export type TiptapNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  text?: string;
  marks?: TiptapMark[];
};

export type TiptapDoc = {
  type: "doc";
  content: TiptapNode[];
};

export function p(text: string): TiptapNode {
  return { type: "paragraph", content: [{ type: "text", text }] };
}

export function h2(text: string): TiptapNode {
  return {
    type: "heading",
    attrs: { level: 2 },
    content: [{ type: "text", text }],
  };
}

export function h3(text: string): TiptapNode {
  return {
    type: "heading",
    attrs: { level: 3 },
    content: [{ type: "text", text }],
  };
}

export function bulletList(items: string[]): TiptapNode {
  return {
    type: "bulletList",
    content: items.map((text) => ({
      type: "listItem",
      content: [p(text)],
    })),
  };
}

export function codeBlock(code: string, language = "ts"): TiptapNode {
  return {
    type: "codeBlock",
    attrs: { language },
    content: [{ type: "text", text: code }],
  };
}

export function doc(...content: TiptapNode[]): TiptapDoc {
  return { type: "doc", content };
}

export const seedProjects = [
  {
    slug: "bpu-unram-portal",
    title: "BPU UNRAM Portal",
    summary:
      "Institutional portal for Universitas Mataram's business unit — SSO, document workflows, and a PostgreSQL-backed content platform.",
    description: doc(
      p(
        "BPU UNRAM Portal is the digital front door for Badan Pengelola Usaha Universitas Mataram. I led a small team through discovery, architecture, delivery, and handover.",
      ),
      h2("The challenge"),
      p(
        "Legacy content lived across spreadsheets and disconnected WordPress sites. Staff needed a single source of truth without learning another complicated CMS.",
      ),
      h2("What we built"),
      bulletList([
        "Next.js App Router frontend with a typed content layer",
        "UNRAM SSO integration with role-aware route protection",
        "PostgreSQL + Prisma data model for units, services, and publications",
        "SeaweedFS object storage for large institutional documents",
        "Dockerized deployment with GitHub Actions pipelines",
      ]),
      h2("Outcome"),
      p(
        "The portal now serves as the public face of BPU while giving staff a maintainable publishing workflow. Deployment time dropped from a manual afternoon to a few minutes.",
      ),
      codeBlock(
        `// Typed access control at the edge of every mutation
const session = await requireSession();
if (session.user.role !== "admin") {
  return fail("Unauthorized");
}`,
      ),
    ),
    role: "Lead Full-Stack Developer & Project Manager",
    year: 2025,
    status: "PUBLISHED" as const,
    featured: true,
    order: 1,
    liveUrl: "https://bpu.unram.ac.id",
    repoUrl: null,
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "SeaweedFS",
      "UNRAM SSO",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    slug: "unram-sport-center",
    title: "UNRAM Sport Center",
    summary:
      "Online reservation and facility management platform for campus sports facilities, built on Next.js, Better Auth, Prisma, and Cloudflare R2.",
    description: doc(
      p(
        "UNRAM Sport Center turns walk-in facility bookings into a predictable digital workflow for students, staff, and facility operators.",
      ),
      h2("Core flows"),
      bulletList([
        "Facility and timeslot discovery with real-time availability",
        "Authenticated reservations with conflict detection",
        "Operator dashboard for approvals, check-ins, and reporting",
        "Cloudflare R2 for facility imagery and payment proofs",
      ]),
      h2("Engineering notes"),
      p(
        "Reservation conflicts are prevented at the database level with a serializable transaction and a unique schedule constraint. Server Actions validate every payload with Zod before touching Prisma.",
      ),
      h2("Stack"),
      p(
        "Next.js App Router, Better Auth, Prisma, PostgreSQL, Cloudflare R2, Tailwind CSS.",
      ),
    ),
    role: "Full-Stack Developer",
    year: 2025,
    status: "PUBLISHED" as const,
    featured: true,
    order: 2,
    liveUrl: "https://bpu.unram.ac.id/sportcenter",
    repoUrl: null,
    tech: [
      "Next.js",
      "Better Auth",
      "Prisma",
      "PostgreSQL",
      "Cloudflare R2",
      "Tailwind CSS",
    ],
  },
  {
    slug: "faceattend",
    title: "FaceAttend",
    summary:
      "Multi-face classroom attendance system using InsightFace embeddings and PostgreSQL pgvector for fast, privacy-conscious matching.",
    description: doc(
      p(
        "FaceAttend started as a question: can a classroom attendance session take seconds instead of minutes, without sacrificing privacy?",
      ),
      h2("How it works"),
      bulletList([
        "A Python worker detects and aligns every face in a classroom frame",
        "InsightFace produces 512-dimensional embeddings",
        "Embeddings are stored in PostgreSQL with pgvector",
        "A Next.js dashboard resolves matches and lets lecturers review edge cases",
      ]),
      h2("Why pgvector"),
      p(
        "Keeping vectors next to relational attendance data removed an entire service from the deployment. Cosine-distance queries over a class-sized candidate set stay in the low milliseconds.",
      ),
      h2("Privacy"),
      p(
        "Only embeddings and attendance records are retained. Source frames are processed in memory and never persisted by default.",
      ),
    ),
    role: "Full-Stack Developer",
    year: 2026,
    status: "PUBLISHED" as const,
    featured: true,
    order: 3,
    liveUrl: "https://befaceid.kevinadiwiguna.dev",
    repoUrl: null,
    tech: [
      "InsightFace",
      "Python",
      "Next.js",
      "PostgreSQL",
      "pgvector",
      "Cloudflare R2",
    ],
  },
  {
    slug: "kitacode",
    title: "KitaCode",
    summary:
      "Co-founded a software house delivering custom web and mobile products for local businesses and public institutions.",
    description: doc(
      p(
        "KitaCode is a software studio I co-founded with a simple thesis: regional organisations deserve the same engineering quality as companies in Jakarta or Singapore.",
      ),
      h2("Responsibilities"),
      bulletList([
        "Technical discovery and scoping with non-technical stakeholders",
        "Architecture for web, mobile, and integration projects",
        "Mentoring junior engineers and establishing code review rituals",
        "Delivery pipelines, infrastructure, and long-term maintenance",
      ]),
      h2("Selected work"),
      p(
        "Institutional portals, reservation platforms, company profiles, and internal operational tools — mostly Next.js, TypeScript, PostgreSQL, and Flutter.",
      ),
    ),
    role: "Co-Founder & Software Engineer",
    year: 2024,
    status: "PUBLISHED" as const,
    featured: true,
    order: 4,
    liveUrl: "https://kitacode.dev",
    repoUrl: null,
    tech: [
      "Next.js",
      "TypeScript",
      "Flutter",
      "PostgreSQL",
      "Docker",
      "Cloudflare",
    ],
  },
];

export const seedBlogs = [
  {
    slug: "building-faceattend-pgvector",
    title: "Building FaceAttend: multi-face attendance with pgvector",
    excerpt:
      "How InsightFace embeddings, PostgreSQL pgvector, and a Next.js review dashboard came together into a classroom attendance system.",
    content: doc(
      p(
        "Attendance is a deceptively hard workflow. A lecturer points a phone at a room; thirty faces appear; the system has to decide who is present without creating a privacy incident.",
      ),
      h2("Pipeline overview"),
      bulletList([
        "Capture a frame in the browser and upload it to a signed endpoint",
        "Run SCRFD detection + ArcFace embeddings in a Python worker",
        "Store one embedding per detected face",
        "Match against enrolled students with a cosine-distance threshold",
      ]),
      h2("Storing vectors next to relational data"),
      p(
        "pgvector lets us keep attendance, classes, and embeddings in one PostgreSQL instance. A match query looks like this:",
      ),
      codeBlock(
        `SELECT student_id, 1 - (embedding <=> $1) AS similarity
FROM face_embeddings
ORDER BY embedding <=> $1
LIMIT 5;`,
        "sql",
      ),
      h2("Review before trust"),
      p(
        "Automatic matches above 0.82 similarity are accepted. Anything between 0.65 and 0.82 goes to a review queue where the lecturer confirms or rejects the match. The system is a tool, not an authority.",
      ),
      h2("Lessons"),
      p(
        "Batching detection is mandatory. A naive per-face loop added seconds to every frame. One forward pass over the full frame, then per-face embedding, keeps the session interactive.",
      ),
    ),
    tags: ["Computer Vision", "PostgreSQL", "Next.js", "Python"],
    published: true,
    readingTime: 7,
    publishedAt: new Date("2026-07-18"),
  },
  {
    slug: "presigned-r2-uploads-nextjs",
    title: "Presigned R2 uploads with Next.js Server Actions",
    excerpt:
      "A three-step upload flow that keeps Cloudflare R2 credentials on the server and files out of your request body.",
    content: doc(
      p(
        "Uploading through a Next.js Server Action is convenient until the file is 8 MB and your function payload limit disagrees. Presigned PUT URLs fix the shape of the problem.",
      ),
      h2("The three steps"),
      bulletList([
        "Ask a Server Action for a presigned URL, validated with Zod",
        "PUT the file directly from the browser to Cloudflare R2",
        "Persist the returned key and public URL through a second Server Action",
      ]),
      h2("Generate the URL"),
      codeBlock(
        `const command = new PutObjectCommand({
  Bucket: env.R2_BUCKET_NAME,
  Key: key,
  ContentType: contentType,
});

const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300 });`,
      ),
      h2("Guard the key"),
      p(
        "Never let the client choose an arbitrary object key. A server-generated prefix with a random id prevents overwrites and path traversal.",
      ),
      h2("Verify before persisting"),
      p(
        "The second action re-validates the key prefix, file extension, and content type before writing to Prisma. A presigned URL is authorisation to upload, not proof that a valid image arrived.",
      ),
    ),
    tags: ["Cloudflare R2", "Next.js", "Server Actions"],
    published: true,
    readingTime: 5,
    publishedAt: new Date("2026-05-02"),
  },
  {
    slug: "scrollytelling-lenis-gsap",
    title: "Scrollytelling without jank: Lenis + GSAP ScrollTrigger",
    excerpt:
      "Synchronising inertial scrolling with GSAP's ticker, pinning sections responsibly, and cleaning up contexts on route changes.",
    content: doc(
      p(
        "Smooth scrolling libraries and ScrollTrigger can fight each other. The fix is to give one of them ownership of time.",
      ),
      h2("One ticker to rule them all"),
      codeBlock(
        `const lenis = new Lenis({ lerp: 0.1 });
lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);`,
      ),
      h2("Pin with intent"),
      p(
        "Pinned sections are expensive. Pin one storytelling moment, give it an explicit end, and avoid pinning inside transformed containers.",
      ),
      h2("Respect reduced motion"),
      p(
        "If prefers-reduced-motion is set, skip Lenis entirely and let native scrolling take over. Animations should become instant state changes, not slower animations.",
      ),
      h2("Cleanup"),
      p(
        "In React, useGSAP() with a scope gives you automatic context cleanup. Calling ScrollTrigger.killAll() on unmount is a last resort that breaks sibling sections.",
      ),
    ),
    tags: ["GSAP", "Motion", "React", "Performance"],
    published: true,
    readingTime: 6,
    publishedAt: new Date("2026-02-14"),
  },
  {
    slug: "better-auth-prisma-nextjs",
    title: "Better Auth + Prisma in a Next.js App Router project",
    excerpt:
      "Session cookies, protected layouts, and the small details that make Better Auth feel native in Next.js 16.",
    content: doc(
      p(
        "Better Auth gives you a typed auth server and client without hiding the database. Here is the shape that worked for this site.",
      ),
      h2("Server configuration"),
      codeBlock(
        `export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  plugins: [nextCookies()],
});`,
      ),
      h2("Protect at two layers"),
      p(
        "An optimistic cookie check in proxy.ts redirects unauthenticated visitors early. The dashboard layout then validates the real session before rendering, and every Server Action re-checks it. Never trust the proxy alone.",
      ),
      h2("Client session"),
      p(
        "The React client exposes useSession() and signIn/signOut helpers. Keep the client bundle small by importing from better-auth/react, not the full server package.",
      ),
    ),
    tags: ["Better Auth", "Prisma", "Next.js", "Security"],
    published: true,
    readingTime: 4,
    publishedAt: new Date("2025-11-09"),
  },
];

export const seedExperiences = [
  {
    company: "BPU Universitas Mataram",
    role: "Lead Full-Stack Developer & Project Manager",
    location: "Mataram, Indonesia",
    startDate: new Date("2024-09-01"),
    endDate: null,
    current: true,
    description:
      "Leading the digital transformation of the university's business unit: institutional portals, reservation systems, and internal tooling.",
    highlights: [
      "Led BPU UNRAM Portal delivery end-to-end as PM and lead engineer",
      "Designed the PostgreSQL + SeaweedFS architecture for institutional documents",
      "Integrated UNRAM SSO across public and internal applications",
      "Established Docker + GitHub Actions release pipelines",
    ],
    url: "https://bpu.unram.ac.id",
    order: 1,
  },
  {
    company: "KitaCode",
    role: "Co-Founder & Software Engineer",
    location: "Mataram, Indonesia",
    startDate: new Date("2023-06-01"),
    endDate: null,
    current: true,
    description:
      "Co-founded a software studio building custom web and mobile products for regional businesses and public institutions.",
    highlights: [
      "Shipped 10+ client projects across web, mobile, and integration work",
      "Owned architecture, delivery, and long-term maintenance",
      "Mentored junior engineers and introduced structured code review",
    ],
    url: "https://kitacode.dev",
    order: 2,
  },
  {
    company: "Nusantaradata.com",
    role: "Full-Stack Developer",
    location: "Remote",
    startDate: new Date("2023-01-01"),
    endDate: new Date("2023-12-01"),
    current: false,
    description:
      "Built data-driven web products and internal dashboards for a regional data and media company.",
    highlights: [
      "Developed analytics dashboards with Next.js and PostgreSQL",
      "Automated editorial data ingestion with Python workers",
    ],
    url: "https://nusantaradata.com",
    order: 3,
  },
  {
    company: "Unboxlabs.id",
    role: "Frontend Engineer",
    location: "Remote",
    startDate: new Date("2022-06-01"),
    endDate: new Date("2023-05-01"),
    current: false,
    description:
      "Delivered conversion-focused marketing sites and web apps for agency clients.",
    highlights: [
      "Built reusable component systems with React and Tailwind CSS",
      "Improved Lighthouse performance scores across client sites",
    ],
    url: null,
    order: 4,
  },
  {
    company: "Cloud Gakkai / Sebarin.id",
    role: "Full-Stack Developer",
    location: "Remote",
    startDate: new Date("2022-01-01"),
    endDate: new Date("2022-09-01"),
    current: false,
    description:
      "Worked on cloud-native community tooling and the Sebarin.id platform.",
    highlights: [
      "Implemented REST APIs with Node.js and PostgreSQL",
      "Containerised services and set up staging deployments",
    ],
    url: null,
    order: 5,
  },
  {
    company: "Full Stack Lombok",
    role: "Community Contributor & Mentor",
    location: "Mataram, Indonesia",
    startDate: new Date("2021-01-01"),
    endDate: null,
    current: true,
    description:
      "Active in the local developer community: workshops, code reviews, and open-source contributions.",
    highlights: [
      "Ran workshops on React, TypeScript, and Git fundamentals",
      "Mentored students entering their first engineering roles",
    ],
    url: null,
    order: 6,
  },
];
