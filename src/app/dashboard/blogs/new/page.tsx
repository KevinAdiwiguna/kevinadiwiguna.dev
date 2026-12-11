import { BlogForm } from "@/components/dashboard/blog-form";
import { DashboardPageHeader } from "@/components/dashboard/page-header";

export default function NewBlogPage() {
  return (
    <div>
      <DashboardPageHeader
        index="05"
        title="New article"
        description="Compose in Tiptap. Content is stored as JSON in PostgreSQL."
      />
      <BlogForm />
    </div>
  );
}
