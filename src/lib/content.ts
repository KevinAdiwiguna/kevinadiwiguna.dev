export const siteConfig = {
  name: "Ida Bagus Kevin Adiwiguna",
  shortName: "Kevin Adiwiguna",
  url: "https://kevinadiwiguna.dev",
  email: "adiwigunakevin@gmail.com",
  role: "Full-Stack Software Engineer & Web Developer",
  status:
    "AVAILABLE FOR REMOTE WORK — Open to freelance contracts & open-source / community contributions",
  bio: "Building high-performance, futuristic web applications with Next.js, TypeScript, and clean architecture. Focused on scalable solutions and immersive user experiences.",
  location: "Mataram, West Nusa Tenggara, Indonesia",
  socials: [
    { label: "GitHub", href: "https://github.com/kevinadiwiguna" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kevinadiwiguna" },
    { label: "KitaCode", href: "https://kitacode.dev" },
  ],
} as const;

export type NavItem = {
  index: string;
  label: string;
  href: string;
  command: string;
};

export const navItems: NavItem[] = [
  { index: "01", label: "home", href: "/", command: "whoami" },
  {
    index: "02",
    label: "graph",
    href: "/#graph",
    command: "git log --activity",
  },
  { index: "03", label: "tech", href: "/#tech", command: "cat ~/.skills" },
  {
    index: "04",
    label: "projects",
    href: "/projects",
    command: "ls ./projects",
  },
  { index: "05", label: "blogs", href: "/blogs", command: "cat ./writing" },
  {
    index: "06",
    label: "experience",
    href: "/experience",
    command: "cat ./history",
  },
  {
    index: "07",
    label: "contact",
    href: "/#contact",
    command: "ssh adiwigunakevin@gmail.com",
  },
  {
    index: "08",
    label: "dashboard",
    href: "/dashboard",
    command: "sudo ./admin",
  },
];

export type TechGroup = {
  id: string;
  label: string;
  technicalLabel: string;
  items: string[];
};

export const techGroups: TechGroup[] = [
  {
    id: "languages",
    label: "Languages",
    technicalLabel: "lang",
    items: ["TypeScript", "JavaScript", "Python", "Go", "PHP", "Dart"],
  },
  {
    id: "frontend",
    label: "Frontend",
    technicalLabel: "ui",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Qwik",
      "Astro",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "TanStack Query",
      "shadcn/ui",
      "Radix UI",
    ],
  },
  {
    id: "backend",
    label: "Backend & DB",
    technicalLabel: "data",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "Django",
      "FastAPI",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Prisma",
      "Drizzle ORM",
      "Supabase",
      "NeonDB",
    ],
  },
  {
    id: "devops",
    label: "Tools & DevOps",
    technicalLabel: "ops",
    items: [
      "Git",
      "Docker",
      "AWS",
      "Google Cloud",
      "Cloudflare",
      "Vercel",
      "Linux",
      "Nginx",
      "GitHub Actions",
      "Jest",
    ],
  },
];

export const allTech = techGroups.flatMap((group) => group.items);

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

/** Deterministic pseudo-random activity so the graph is stable per render. */
export function buildContributionGraph(weeks = 52): ContributionDay[] {
  const today = new Date();
  today.setHours(12, 0, 0, 0);

  const start = new Date(today);
  start.setDate(start.getDate() - weeks * 7 - today.getDay());

  const result: ContributionDay[] = [];
  const cursor = new Date(start);
  let index = 0;

  while (cursor <= today) {
    const day = cursor.getDay();
    const n = index + 1337;
    const base = Math.sin(n * 12.9898) * 43758.5453;
    const fraction = base - Math.floor(base);
    const weekendPenalty = day === 0 || day === 6 ? 0.45 : 1;
    const restless = index % 29 < 6 ? 1.6 : 1;
    const count = Math.floor(fraction * 9 * weekendPenalty * restless);
    const level: ContributionDay["level"] =
      count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 9 ? 3 : 4;

    result.push({
      date: cursor.toISOString().slice(0, 10),
      count,
      level,
    });

    cursor.setDate(cursor.getDate() + 1);
    index += 1;
  }

  return result;
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function formatMonth(date: Date | string): string {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
