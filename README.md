# kevinadiwiguna.dev

Portfolio + CMS pribadi **Ida Bagus Kevin Adiwiguna** — full-stack engineer & web developer asal Mataram, Lombok.

Dibangun dengan Next.js App Router (Turbopack), TypeScript strict, Tailwind CSS v4, GSAP + Lenis, canvas ASCII portrait, PostgreSQL + Prisma 7, Better Auth, Tiptap, dan Cloudflare R2.

## Stack

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, Turbopack |
| Styling | Tailwind CSS v4, primitive shadcn-style (CVA + Radix UI) |
| Motion | GSAP + `@gsap/react` (ScrollTrigger, Flip), Lenis disinkronkan ke `gsap.ticker` |
| Hero visual | Canvas 2D ASCII portrait (foto GitHub → luminance → glyph grid) |
| Database | PostgreSQL + Prisma 7 (`prisma-client`, driver adapter `PrismaPg`) |
| Auth | Better Auth (`prismaAdapter` + `nextCookies`) |
| Editor | Tiptap (JSON disimpan di kolom `Json`) |
| Upload | Cloudflare R2 — presigned PUT 3 langkah |

## Struktur

```
prisma/
  schema.prisma        # auth + CMS models
  seed.ts              # seed admin, projects, blogs, experience, messages
src/
  actions/             # Server Actions (Zod + ActionResult)
  app/
    (site)/            # halaman publik + scrollytelling
    dashboard/         # CMS: projects, blogs, experience, inbox
    login/             # Better Auth sign-in
    api/auth/[...all]/ # Better Auth handler
  components/
    motion/            # Lenis/GSAP provider, cursor, route transitions
    visuals/           # hero ASCII portrait (canvas, scanline, glitch)
public/
  portrait.jpg         # foto hero (ganti file ini untuk memperbarui ASCII)
    editor/            # Tiptap editor + upload R2
    sections/          # hero, graph, tech, projects, blogs, experience, contact
    dashboard/         # form, tabel, tombol aksi
    ui/                # primitive UI
  lib/
    prisma.ts          # singleton Prisma 7
    auth.ts            # konfigurasi Better Auth server
    auth-client.ts     # client Better Auth
    session.ts         # requireSession untuk proteksi
    r2.ts              # presigned URL + public URL
    validations/       # skema Zod
    data/              # query publik & admin
```

## Setup lokal

```bash
bun install
cp .env.example .env   # isi nilai sebenarnya
bunx prisma migrate dev
bunx prisma db seed
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000), login CMS di [/login](http://localhost:3000/login)
dengan kredensial `SEED_ADMIN_*` dari `.env`.

### Environment

```ini
# Runtime app. Untuk Supabase gunakan transaction pooler (port 6543).
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kevinadiwiguna?schema=public
# Opsional, khusus Prisma CLI (migrate/push/seed). Koneksi langsung, bukan pooler.
DIRECT_URL=
BETTER_AUTH_SECRET=...
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

# Cloudflare R2 (opsional sampai fitur upload dipakai)
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=

SEED_ADMIN_EMAIL=admin@kevinadiwiguna.dev
SEED_ADMIN_PASSWORD=change-me-in-production
SEED_ADMIN_NAME="Kevin Adiwiguna"
```

> Upload gambar di dashboard memerlukan kelima variabel `R2_*`. Tanpa itu, editor tetap
> berfungsi tetapi tombol upload akan mengembalikan error konfigurasi.

## Scripts

```bash
bun run dev      # dev server (Turbopack)
bun run build    # production build + type check
bun run start    # jalankan hasil build
bun run lint     # Biome check
bun run format   # Biome format --write
```

## Catatan teknis

- **Cache Components** aktif (`cacheComponents`, `partialPrefetching`). Data dinamis diakses
  lewat `connection()` dan dibungkus `<Suspense>`; promise `params` diteruskan ke child async.
- **Reduced motion**: animasi GSAP dilewati saat `prefers-reduced-motion: reduce`.
- **Server Actions** selalu mengembalikan `{ success, data, error, fieldErrors }` — tidak
  pernah melempar error ke client.
- **Prisma** di-generate ke `src/generated/prisma` (di-ignore dari Biome).
- **R2**: alur upload = minta presigned URL → `PUT` langsung ke R2 → simpan key/URL ke DB.
