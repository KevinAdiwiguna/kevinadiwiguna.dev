import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/dashboard/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Admin access to the kevinadiwiguna.dev CMS.",
  robots: { index: false, follow: false },
};

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-16">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-8 flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase transition-colors hover:text-accent"
        >
          <span className="flex size-7 items-center justify-center border border-accent/50 text-accent">
            KA
          </span>
          kevin@dev:~$ /login
        </Link>

        <div className="rounded-sm border border-line-strong bg-surface/80 p-6 backdrop-blur-xl md:p-8">
          <div className="mb-7 flex items-center justify-between font-mono text-[0.55rem] tracking-[0.14em] text-muted uppercase">
            <span>auth.required</span>
            <span className="flex items-center gap-2 text-accent">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
              secure
            </span>
          </div>
          <h1 className="font-display text-4xl tracking-tight uppercase md:text-5xl">
            Admin
            <br />
            access.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Sign in to manage projects, articles, experience, and inbox
            messages.
          </p>
          <Suspense fallback={<LoginForm redirectTo="/dashboard" />}>
            <LoginGate searchParams={searchParams} />
          </Suspense>
        </div>

        <p className="mt-6 text-center font-mono text-[0.55rem] tracking-[0.08em] text-muted/60">
          protected by better-auth · session cookie + database validation
        </p>
      </div>
    </main>
  );
}

async function LoginGate({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const redirectTo = next?.startsWith("/dashboard") ? next : "/dashboard";
  return <LoginForm redirectTo={redirectTo} />;
}
