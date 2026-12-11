"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const signOut = async () => {
    setPending(true);
    await authClient.signOut();
    router.replace("/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-sm border border-line px-2.5 py-2 font-mono text-[0.55rem] tracking-[0.1em] text-muted uppercase transition-colors hover:border-danger hover:text-danger disabled:opacity-50"
    >
      <LogOut className="size-3.5" />
      <span className="hidden sm:inline">
        {pending ? "leaving…" : "sign out"}
      </span>
    </button>
  );
}
