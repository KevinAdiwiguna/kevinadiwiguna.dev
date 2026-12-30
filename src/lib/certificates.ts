export type Certificate = {
  /** Title printed on the certificate */
  title: string;
  issuer: string;
  issued: string;
  /** Official PDF download URL */
  pdfUrl: string;
  /** Rendered page image shown inline in the article */
  imageUrl: string;
  width: number;
  height: number;
};

/**
 * Certificates of appreciation from UPT. PUSTIK Universitas Mataram for
 * coordinated, ethical vulnerability disclosures. Keyed by blog post slug.
 */
export const certificatesBySlug: Record<string, Certificate> = {
  "reflected-xss-reset-password-sia-unram": {
    title: "Cross-Site Scripting (XSS) pada sia.unram.ac.id",
    issuer: "UPT. PUSTIK Universitas Mataram",
    issued: "2026",
    pdfUrl:
      "https://cert.if.unram.ac.id/pustik-bug-bounty/download/ee5bec9ad8a0de835055a5e655543b67.pdf",
    imageUrl: "/certificates/xss-sia-unram.webp",
    width: 1754,
    height: 1240,
  },
  "sqli-e-pay-unram": {
    title: "SQL Injection pada e-pay.unram.ac.id",
    issuer: "UPT. PUSTIK Universitas Mataram",
    issued: "2026",
    pdfUrl:
      "https://cert.if.unram.ac.id/pustik-bug-bounty/download/9ec0cb61431eb455af57cf03b11c71cc.pdf",
    imageUrl: "/certificates/sqli-e-pay-unram.webp",
    width: 1754,
    height: 1240,
  },
};

export function getCertificateBySlug(slug: string): Certificate | null {
  return certificatesBySlug[slug] ?? null;
}
