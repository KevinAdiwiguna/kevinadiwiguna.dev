import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { getExperiences } from "@/lib/data/experiences";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional timeline of Kevin Adiwiguna — BPU Universitas Mataram, KitaCode, Nusantaradata, Unboxlabs, and community work.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        index="06"
        label="experience"
        title={
          <>
            The full
            <br />
            history.
          </>
        }
        description="A scrollytelling timeline of roles and communities. Pin the index on the left while the chronology moves — or jump directly to an entry."
        meta={["2021 — now", "6 entries", "mataram / remote"]}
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
