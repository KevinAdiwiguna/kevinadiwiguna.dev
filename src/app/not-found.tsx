import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="relative">
        <p className="font-mono text-[0.6rem] tracking-[0.18em] text-accent uppercase">
          $ cd ./lost
        </p>
        <h1 className="mt-4 font-display text-[clamp(6rem,20vw,16rem)] leading-[0.8]">
          404
        </h1>
        <p className="mt-5 font-mono text-xs tracking-[0.08em] text-muted uppercase">
          zsh: no such file or directory
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center bg-accent px-6 font-mono text-[0.6rem] tracking-[0.14em] text-accent-foreground uppercase transition-colors hover:bg-foreground"
        >
          cd /
        </Link>
      </div>
    </main>
  );
}
