import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { ProjectForm } from "@/components/dashboard/project-form";
import { getAdminProject } from "@/lib/data/admin";

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default function EditProjectPage({ params }: EditProjectPageProps) {
  return (
    <Suspense fallback={<EditProjectSkeleton />}>
      <EditProject params={params} />
    </Suspense>
  );
}

async function EditProject({ params }: EditProjectPageProps) {
  const { id } = await params;
  const project = await getAdminProject(id);
  if (!project) notFound();

  return (
    <div>
      <DashboardPageHeader
        index="04"
        title={`Edit: ${project.title}`}
        description={`Last updated ${project.updatedAt.toISOString().slice(0, 10)} — changes revalidate public pages.`}
      />
      <ProjectForm project={project} />
    </div>
  );
}

function EditProjectSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-64 animate-pulse rounded-sm bg-surface-2" />
      <div className="h-96 animate-pulse rounded-sm border border-line bg-surface/40" />
    </div>
  );
}
