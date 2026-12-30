import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { siteConfig } from "@/lib/content";
import { getExperiences } from "@/lib/data/experiences";
import { socialMeta } from "@/lib/seo";

const description =
  "Professional timeline of Kevin Adiwiguna — BPU Universitas Mataram, KitaCode, Nusantaradata, Unboxlabs, and community work.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  ...socialMeta({
    title: `Experience — ${siteConfig.shortName}`,
    description,
    path: "/experience",
  }),
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        index="06"
        label="Experience"
        title={
          <>
            The full{" "}
            <span className="font-serif-italic text-accent">history.</span>
          </>
        }
        description="A scrollytelling timeline of roles and communities. The index stays in view while the chronology moves — or jump directly to an entry."
        meta={["2021 — now", "6 entries", "Mataram / Remote"]}
      />
      <section className="container-site py-14 md:py-20">
        <Suspense
          fallback={
            <div className="h-[36rem] animate-pulse rounded-sm border border-line bg-surface/40" />
          }
        >
          <ExperienceArchive />
        </Suspense>
      </section>
    </>
  );
}

async function ExperienceArchive() {
  const experiences = await getExperiences();
  return <ExperienceTimeline experiences={experiences} />;
}
