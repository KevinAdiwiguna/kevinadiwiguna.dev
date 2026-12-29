"use client";

import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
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
          start: "top 80%",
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
          { y: 26, opacity: 0, duration: 0.7, stagger: 0.08 },
          "-=0.65",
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
    <div ref={rootRef}>
      <div className="contact-terminal overflow-hidden rounded-[28px] border border-line bg-surface/50 p-6 sm:p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="contact-card">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Start a conversation
            </p>
            <h3 className="display-xl mt-5 text-[clamp(1.9rem,3.4vw,2.6rem)]">
              Have a project in mind?{" "}
              <span className="font-serif-italic text-accent">
                Let&apos;s talk.
              </span>
            </h3>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-foreground/70">
              Share the scope, timeline, and budget range. I usually reply
              within 48 hours.
            </p>

            <div className="mt-9 space-y-3 text-[15px]">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-foreground transition-colors hover:text-accent"
                >
                  <Mail className="size-4 shrink-0 text-accent" />
                  <span className="truncate">{siteConfig.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? (
                    <Check className="size-4 text-accent" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </button>
              </div>
              <p className="flex items-center gap-3 border-b border-line pb-3 text-foreground/75">
                <MapPin className="size-4 shrink-0 text-accent" />
                {siteConfig.location}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs text-foreground/70 transition-colors hover:border-accent/60 hover:text-foreground"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-line bg-background/70 p-6 sm:p-7">
            <form ref={formRef} action={action} className="space-y-5">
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
                  label="Name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  errors={errors?.name}
                />
                <Field
                  label="Email"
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
                  className="flex items-center justify-between text-xs font-medium text-foreground/75"
                >
                  <span>Message</span>
                  <span className="font-mono text-[0.58rem] text-muted">
                    max 5000
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={5000}
                  placeholder="Tell me about the project, timeline, and stack…"
                  aria-invalid={Boolean(errors?.message)}
                  aria-describedby={
                    errors?.message ? "message-error" : undefined
                  }
                  className="w-full resize-y rounded-xl border border-line bg-surface/60 px-3.5 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                />
                {errors?.message ? (
                  <p
                    id="message-error"
                    className="font-mono text-[0.62rem] text-danger"
                  >
                    {errors.message[0]}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={pending}
                data-cursor
                data-cursor-label="send"
                className={cn(
                  "group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors",
                  pending
                    ? "cursor-wait bg-muted text-background"
                    : "bg-accent text-accent-foreground hover:opacity-90",
                )}
              >
                {pending ? "Sending…" : "Send message"}
                <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div aria-live="polite" className="min-h-5">
                {state?.success ? (
                  <p
                    ref={successRef}
                    className="flex items-center gap-2 text-xs text-accent"
                  >
                    <Check className="size-3.5" />
                    Message sent — I&apos;ll reply within 48 hours.
                  </p>
                ) : null}
                {state?.success === false ? (
                  <p className="font-mono text-[0.62rem] text-danger">
                    {state.error}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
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
      <label htmlFor={name} className="text-xs font-medium text-foreground/75">
        {label}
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
        className="h-11 w-full rounded-xl border border-line bg-surface/60 px-3.5 text-sm outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
      />
      {errors ? (
        <p
          id={`${name}-error`}
          className="font-mono text-[0.62rem] text-danger"
        >
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}
