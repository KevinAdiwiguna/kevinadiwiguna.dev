import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ExperienceForm } from "@/components/dashboard/experience-form";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { getAdminExperience } from "@/lib/data/admin";

type EditExperiencePageProps = {
  params: Promise<{ id: string }>;
};

export default function EditExperiencePage({
  params,
}: EditExperiencePageProps) {
  return (
    <Suspense fallback={<EditExperienceSkeleton />}>
      <EditExperience params={params} />
    </Suspense>
  );
}

async function EditExperience({ params }: EditExperiencePageProps) {
  const { id } = await params;
  const experience = await getAdminExperience(id);
  if (!experience) notFound();

  return (
    <div>
      <DashboardPageHeader
        index="06"
        title={`Edit: ${experience.company}`}
        description={`${experience.role} — order ${experience.order}`}
      />
      <ExperienceForm experience={experience} />
    </div>
  );
}

function EditExperienceSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-64 animate-pulse rounded-sm bg-surface-2" />
      <div className="h-96 animate-pulse rounded-sm border border-line bg-surface/40" />
    </div>
  );
}
