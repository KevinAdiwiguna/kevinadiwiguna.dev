"use client";

import { Check, Copy, Send, Terminal } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitContact } from "@/actions/contact";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import type { ActionResult } from "@/lib/action-result";
import { siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

type State = ActionResult<null> | null;

export function ContactTerminal() {
  const [state, action, pending] = useActionState<State, FormData>(
    submitContact,
    null,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  useEffect(() => {
    if (!state?.success || !successRef.current || prefersReducedMotion())
      return;
    gsap.fromTo(
      successRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" },
    );
  }, [state]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.fromTo(
        ".contact-terminal",
        { y: 46, opacity: 0, clipPath: "inset(0 0 100% 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.95,
        },
      )
        .from(
          ".contact-card",
          { y: 30, opacity: 0, duration: 0.75, stagger: 0.1 },
          "-=0.65",
        )
        .fromTo(
          ".contact-prompt-text",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.95 },
          "-=0.45",
        )
        .from(
          ".contact-form-field",
          { opacity: 0, y: 14, duration: 0.55, stagger: 0.07 },
          "-=0.6",
        );
    },
    { scope: rootRef },
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const errors = state?.success === false ? state.fieldErrors : null;

  return (
    <div ref={rootRef} className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="contact-terminal overflow-hidden rounded-sm border border-line-strong bg-[#0a0a09] shadow-[0_30px_90px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-foreground/15" />
            <span className="size-2 rounded-full bg-accent/80" />
          </div>
          <span className="font-mono text-[0.55rem] tracking-[0.12em] text-muted uppercase">
            kevin@dev: ~/contact — zsh
          </span>
          <Terminal className="size-3.5 text-muted" />
        </div>

        <form ref={formRef} action={action} className="space-y-6 p-5 md:p-7">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[0.6rem] tracking-[0.06em] text-muted">
            <span className="text-accent">➜</span>
            <span className="text-foreground/70">~</span>
            <span className="contact-prompt-text inline-block">
              ssh {siteConfig.email}
            </span>
            <span className="inline-block h-3.5 w-1.5 animate-caret bg-accent" />
          </div>

          <input
            type="text"
            name="honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Identifier / Name"
              name="name"
              placeholder="your_name"
              autoComplete="name"
              errors={errors?.name}
            />
            <Field
              label="Return_Address / Email"
              name="email"
              type="email"
              placeholder="you@domain.dev"
              autoComplete="email"
              errors={errors?.email}
            />
          </div>

          <div className="contact-form-field space-y-2">
            <label
              htmlFor="message"
              className="flex items-center justify-between font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase"
            >
              <span>
                <span className="text-accent">03.</span> Packet_Payload /
                Message
              </span>
              <span className="text-[0.5rem] text-muted/50">max 5000</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              minLength={10}
              maxLength={5000}
              placeholder="> describe the project, timeline, and stack…"
              aria-invalid={Boolean(errors?.message)}
              aria-describedby={errors?.message ? "message-error" : undefined}
              className="w-full resize-y rounded-sm border border-line bg-background/60 px-3 py-2.5 font-mono text-sm leading-relaxed outline-none transition-colors placeholder:text-muted/40 focus:border-accent"
            />
            {errors?.message ? (
              <p
                id="message-error"
                className="font-mono text-[0.6rem] text-danger"
              >
                {errors.message[0]}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <p className="font-mono text-[0.52rem] tracking-[0.08em] text-muted/60 uppercase">
              encrypted in transit · stored in postgres
            </p>
            <button
              type="submit"
              disabled={pending}
              data-cursor
              data-cursor-label="send"
              className={cn(
                "group inline-flex h-11 items-center gap-2.5 rounded-sm px-6 font-mono text-[0.62rem] tracking-[0.16em] uppercase transition-colors",
                pending
                  ? "cursor-wait bg-muted text-background"
                  : "bg-accent text-accent-foreground hover:bg-foreground",
              )}
            >
              {pending ? "transmitting…" : "execute_send"}
              <Send className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div aria-live="polite" className="min-h-5">
            {state?.success ? (
              <p
                ref={successRef}
                className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.04em] text-accent"
              >
                <Check className="size-3.5" />
                [200 OK] payload delivered — expect a reply within 48h.
              </p>
            ) : null}
            {state?.success === false ? (
              <p className="font-mono text-[0.62rem] text-danger">
                [500] {state.error}
              </p>
            ) : null}
          </div>
        </form>
      </div>

      <div className="space-y-6">
        <div className="contact-card rounded-sm border border-line bg-surface/40 p-5">
          <p className="terminal-line">direct_channel</p>
          <button
            type="button"
            onClick={copyEmail}
            className="mt-3 flex w-full items-center justify-between gap-3 border-b border-line pb-3 text-left transition-colors hover:border-accent hover:text-accent"
          >
            <span className="font-mono text-sm">{siteConfig.email}</span>
            {copied ? (
              <Check className="size-4 text-accent" />
            ) : (
              <Copy className="size-4 text-muted" />
            )}
          </button>
          <p className="mt-3 font-mono text-[0.58rem] leading-relaxed tracking-[0.04em] text-muted">
            Prefer email? Copy the address above. For project inquiries include
            scope, timeline, and budget range.
          </p>
        </div>

        <div className="contact-card rounded-sm border border-line bg-surface/40 p-5 font-mono text-[0.58rem] leading-loose tracking-[0.04em] text-muted">
          <p className="text-accent">$ ping kevin</p>
          <p>PING kevin (10.0.0.1): 56 data bytes</p>
          <p>64 bytes from kevin: icmp_seq=0 ttl=64 time=0.42 ms</p>
          <p>64 bytes from kevin: icmp_seq=1 ttl=64 time=0.38 ms</p>
          <p className="text-foreground/70">--- kevin ping statistics ---</p>
          <p>2 packets transmitted, 2 received, 0% packet loss</p>
          <p className="mt-2 text-accent">
            ↳ open to remote contracts, collaborations, and OSS.
          </p>
        </div>

        <div className="contact-card rounded-sm border border-line bg-surface/40 p-5">
          <p className="terminal-line">availability</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">
            {siteConfig.status}
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  errors,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  errors?: string[];
}) {
  return (
    <div className="contact-form-field space-y-2">
      <label
        htmlFor={name}
        className="flex items-center justify-between font-mono text-[0.58rem] tracking-[0.14em] text-muted uppercase"
      >
        <span>{label}</span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(errors)}
        aria-describedby={errors ? `${name}-error` : undefined}
        className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors placeholder:text-muted/40 focus:border-accent"
      />
      {errors ? (
        <p id={`${name}-error`} className="font-mono text-[0.6rem] text-danger">
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}
