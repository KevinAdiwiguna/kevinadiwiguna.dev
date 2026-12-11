import { ExperienceForm } from "@/components/dashboard/experience-form";
import { DashboardPageHeader } from "@/components/dashboard/page-header";

export default function NewExperiencePage() {
  return (
    <div>
      <DashboardPageHeader
        index="06"
        title="New experience"
        description="Add a role or community contribution to the timeline."
      />
      <ExperienceForm />
    </div>
  );
}
