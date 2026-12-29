"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/sign-in/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        setError("Invalid credentials. Please try again.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-[11px] font-medium text-background">
              KA
            </span>
            <span className="text-[15px] font-medium tracking-tight">
              Kevin Adiwiguna
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-[28px] border border-border bg-card md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-secondary p-8 md:flex">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-primary/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-primary/15"
            />
            <p className="relative font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Admin studio
            </p>
            <div className="relative">
              <p className="font-serif-italic text-[3.4rem] leading-none text-primary">
                KA
              </p>
              <h1 className="mt-4 text-2xl font-medium leading-snug tracking-tight">
                Manage the work &amp; writing.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A private space to publish projects, articles, and site content.
              </p>
            </div>
            <p className="relative font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              kevinadiwiguna.dev
            </p>
          </div>

          <div className="p-7 sm:p-10">
            <p className="eyebrow">
              <span className="eyebrow-index">01</span>
              <span aria-hidden="true">/</span>
              <span>Sign in</span>
            </p>
            <h2 className="display mt-4 text-3xl">Welcome back.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in with your administrator account to continue.
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-xs font-medium text-ink-soft">
                  Email
                </label>
                <input
                  id="admin-email"
                  className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-xs font-medium text-ink-soft">
                  Password
                </label>
                <input
                  id="admin-password"
                  className="h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                  placeholder="••••••••"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && (
                <p role="alert" className="rounded-xl border border-destructive/20 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {loading ? "Signing in…" : "Sign in"}
                {!loading && <ArrowUpRight className="h-4 w-4" />}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
