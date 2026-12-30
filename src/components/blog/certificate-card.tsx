"use client";

import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import type { Certificate } from "@/lib/certificates";

export function CertificateCard({ certificate }: { certificate: Certificate }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(".cert-head > *", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
      }).from(".cert-frame", { y: 34, opacity: 0, duration: 0.85 }, "-=0.4");
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="sertifikat"
      aria-labelledby="certificate-title"
      className="mt-14 border-t border-line pt-10"
    >
      <div className="cert-head flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Sertifikat
          </p>
          <h2
            id="certificate-title"
            className="mt-3 text-2xl font-medium tracking-[-0.025em]"
          >
            Sertifikat{" "}
            <span className="font-serif-italic text-accent">Apresiasi.</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            {certificate.title} — diberikan oleh {certificate.issuer} (
            {certificate.issued}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Buka PDF
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href={certificate.pdfUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="size-4" />
            Unduh
          </a>
        </div>
      </div>

      <a
        href={certificate.pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buka sertifikat ${certificate.title} (PDF)`}
        className="cert-frame group mt-6 block overflow-hidden rounded-[20px] border border-line bg-[#f4f1ea] p-2 transition-colors hover:border-accent/50 sm:p-3"
      >
        <Image
          src={certificate.imageUrl}
          alt={`Sertifikat Apresiasi dari ${certificate.issuer} kepada Ida Bagus Kevin Adiwiguna untuk temuan ${certificate.title}`}
          width={certificate.width}
          height={certificate.height}
          sizes="(max-width: 768px) 100vw, 768px"
          className="h-auto w-full rounded-[12px]"
        />
      </a>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        Diberikan kepada Ida Bagus Kevin Adiwiguna atas koordinasi temuan
        kerentanan dan tindakan etis dengan melaporkannya kepada tim terkait.
        Klik sertifikat untuk membuka dokumen PDF resmi.
      </p>
    </section>
  );
}
