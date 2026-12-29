"use client";

import { Mail, MailOpen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toggleMessageRead } from "@/actions/contact";

export function ToggleReadButton({ id, read }: { id: string; read: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const toggle = () => {
    startTransition(async () => {
      const result = await toggleMessageRead(id, !read);
      if (!result.success) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        title={read ? "Mark as unread" : "Mark as read"}
        aria-label={read ? "Mark as unread" : "Mark as read"}
        className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
      >
        {read ? (
          <Mail className="size-3.5" />
        ) : (
          <MailOpen className="size-3.5" />
        )}
      </button>
      {error ? (
        <span className="font-mono text-[0.5rem] text-danger">{error}</span>
      ) : null}
    </span>
  );
}
