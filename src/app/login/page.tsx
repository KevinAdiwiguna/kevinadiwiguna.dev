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
          className="mb-8 flex items-center gap-3 text-sm text-muted transition-colors hover:text-foreground"
        >
          <span className="grid size-8 place-items-center rounded-full bg-foreground text-[11px] font-medium text-background">
            KA
          </span>
          <span className="font-medium text-foreground">Kevin Adiwiguna</span>
          <span className="text-line-strong">/</span>
          Admin
        </Link>

        <div className="rounded-[28px] border border-line bg-surface/70 p-7 backdrop-blur-xl md:p-9">
          <div className="mb-4 flex items-center justify-between">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Admin studio
            </p>
            <span className="font-mono text-[0.58rem] tracking-[0.12em] text-muted uppercase">
              Sign in
            </span>
          </div>
          <h1 className="display-xl text-4xl md:text-[2.75rem]">
            Welcome <span className="font-serif-italic text-accent">back.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Sign in to manage projects, articles, experience, and inbox
            messages.
          </p>
          <Suspense fallback={<LoginForm redirectTo="/dashboard" />}>
            <LoginGate searchParams={searchParams} />
          </Suspense>
        </div>

        <p className="mt-6 text-center text-xs text-muted/70">
          Protected with Better Auth session cookies.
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
