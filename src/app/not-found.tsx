import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="relative">
        <p className="eyebrow justify-center">
          <span className="eyebrow-dot" />
          Page not found
        </p>
        <h1 className="mt-4 font-serif-italic text-[clamp(7rem,22vw,16rem)] leading-[0.8] text-accent">
          404
        </h1>
        <p className="mt-6 max-w-sm text-base text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
