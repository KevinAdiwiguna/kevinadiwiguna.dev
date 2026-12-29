"use client";

import { ArrowRight, Loader2, LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setPending(true);

    const { error: authError } = await authClient.signIn.email({
      email,
      password,
    });

    if (authError) {
      setError(authError.message ?? "Invalid credentials.");
      setPending(false);
      return;
    }

    router.replace(redirectTo);
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="mt-7 space-y-4">
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase"
        >
          email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          placeholder="admin@kevinadiwiguna.dev"
          className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors placeholder:text-muted/40 focus:border-accent"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase"
        >
          password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
          placeholder="••••••••••••"
          className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors placeholder:text-muted/40 focus:border-accent"
        />
      </div>

      {error ? (
        <p className="rounded-sm border border-danger/30 bg-danger/10 px-3 py-2 font-mono text-[0.62rem] text-danger">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex h-11 w-full items-center justify-center gap-2 bg-accent px-5 font-mono text-[0.62rem] tracking-[0.16em] text-accent-foreground uppercase transition-colors hover:bg-foreground disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <LockKeyhole className="size-3.5" />
        )}
        {pending ? "authenticating…" : "authenticate"}
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
