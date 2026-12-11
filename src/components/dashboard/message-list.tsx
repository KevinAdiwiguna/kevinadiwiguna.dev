"use client";

import { ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { ToggleReadButton } from "@/components/dashboard/toggle-read-button";
import type { Message } from "@/generated/prisma/client";
import { formatDate } from "@/lib/content";
import { cn } from "@/lib/utils";

export function MessageList({ messages }: { messages: Message[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (messages.length === 0) {
    return (
      <div className="rounded-sm border border-line bg-surface/40 px-6 py-16 text-center font-mono text-xs text-muted">
        inbox is empty. messages from the contact terminal will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {messages.map((message) => {
        const open = openId === message.id;

        return (
          <article
            key={message.id}
            className={cn(
              "rounded-sm border bg-surface/40 transition-colors",
              open ? "border-accent/30" : "border-line",
              !message.read && "bg-surface/70",
            )}
          >
            <div className="flex flex-wrap items-center gap-3 px-4 py-3">
              <span
                className={cn(
                  "size-1.5 shrink-0 rounded-full",
                  message.read ? "bg-line-strong" : "bg-accent",
                )}
                aria-hidden
              />
              <span className="sr-only">
                {message.read ? "Read" : "Unread"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {message.name}
                  <a
                    href={`mailto:${message.email}`}
                    className="ml-2 font-mono text-[0.58rem] font-normal text-muted hover:text-accent"
                  >
                    {message.email}
                  </a>
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                  {message.message}
                </p>
              </div>
              <span className="font-mono text-[0.5rem] tracking-[0.08em] text-muted uppercase">
                {formatDate(message.createdAt)}
              </span>
              <div className="flex items-center gap-1.5">
                <ToggleReadButton id={message.id} read={message.read} />
                <DeleteButton type="message" id={message.id} label="message" />
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : message.id)}
                  aria-expanded={open}
                  aria-label={open ? "Collapse message" : "Expand message"}
                  className="flex size-8 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              </div>
            </div>

            {open ? (
              <div className="border-t border-line px-4 py-4">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted">
                  {message.message}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href={`mailto:${message.email}?subject=Re: your message`}
                    className="inline-flex h-9 items-center gap-2 bg-accent px-4 font-mono text-[0.55rem] tracking-[0.12em] text-accent-foreground uppercase transition-colors hover:bg-foreground"
                  >
                    reply
                    <ExternalLink className="size-3" />
                  </a>
                  <Link
                    href="/dashboard/messages"
                    className="font-mono text-[0.52rem] tracking-[0.08em] text-muted uppercase"
                  >
                    id: {message.id.slice(0, 8)}
                  </Link>
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
