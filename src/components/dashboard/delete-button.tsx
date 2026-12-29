"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteBlog } from "@/actions/blogs";
import { deleteMessage } from "@/actions/contact";
import { deleteExperience } from "@/actions/experience";
import { deleteProject } from "@/actions/projects";
import type { ActionResult } from "@/lib/action-result";

const actions = {
  project: deleteProject,
  blog: deleteBlog,
  experience: deleteExperience,
  message: deleteMessage,
} as const;

export function DeleteButton({
  type,
  id,
  label = "item",
}: {
  type: keyof typeof actions;
  id: string;
  label?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const onDelete = () => {
    if (!window.confirm(`Delete this ${label}? This cannot be undone.`)) return;
    setError(null);
    startTransition(async () => {
      const result: ActionResult<null> = await actions[type](id);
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
        onClick={onDelete}
        disabled={pending}
        title={error ?? `Delete ${label}`}
        aria-label={`Delete ${label}`}
        className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-danger hover:text-danger disabled:opacity-50"
      >
        {pending ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <Trash2 className="size-3.5" />
        )}
      </button>
      {error ? (
        <span className="font-mono text-[0.5rem] text-danger">{error}</span>
      ) : null}
    </span>
  );
}
