import { DashboardPageHeader } from "@/components/dashboard/page-header";
import { ProjectForm } from "@/components/dashboard/project-form";

export default function NewProjectPage() {
  return (
    <div>
      <DashboardPageHeader
        index="04"
        title="New project"
        description="Create a case study. Drafts stay private until published."
      />
      <ProjectForm />
    </div>
  );
}
