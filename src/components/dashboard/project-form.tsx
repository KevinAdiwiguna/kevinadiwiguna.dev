"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { saveProject } from "@/actions/projects";
import {
  FormField,
  FormSection,
  SubmitBar,
} from "@/components/dashboard/form-primitives";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { TiptapEditor } from "@/components/editor/tiptap-editor";
import type { ActionResult } from "@/lib/action-result";

type ProjectFormData = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: unknown;
  role: string;
  year: number;
  status: "DRAFT" | "PUBLISHED";
  featured: boolean;
  order: number;
  liveUrl: string | null;
  repoUrl: string | null;
  thumbnailKey: string | null;
  thumbnailUrl: string | null;
  tech: string[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProjectForm({ project }: { project?: ProjectFormData }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<
    ActionResult<{ id: string }> | null,
    FormData
  >(saveProject, null);

  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));

  useEffect(() => {
    if (state?.success) {
      router.push("/dashboard/projects");
      router.refresh();
    }
  }, [state, router]);

  const errors = state?.success === false ? state.fieldErrors : null;

  return (
    <form action={action} className="space-y-6">
      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
        <div className="space-y-6">
          <FormSection title="project.identity" command="required">
            <FormField label="Title" htmlFor="title" error={errors?.title}>
              <input
                id="title"
                name="title"
                required
                value={title}
                onChange={(event) => {
                  const value = event.target.value;
                  setTitle(value);
                  if (!slugTouched) setSlug(slugify(value));
                }}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 text-sm outline-none transition-colors focus:border-accent"
                placeholder="BPU UNRAM Portal"
              />
            </FormField>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Slug"
                htmlFor="slug"
                hint="lowercase-hyphen"
                error={errors?.slug}
              >
                <input
                  id="slug"
                  name="slug"
                  required
                  value={slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    setSlug(event.target.value);
                  }}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                  placeholder="bpu-unram-portal"
                />
              </FormField>
              <FormField label="Role" htmlFor="role" error={errors?.role}>
                <input
                  id="role"
                  name="role"
                  required
                  defaultValue={project?.role ?? ""}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Lead Full-Stack Developer"
                />
              </FormField>
            </div>

            <FormField
              label="Summary"
              htmlFor="summary"
              hint="max 320"
              error={errors?.summary}
            >
              <textarea
                id="summary"
                name="summary"
                required
                rows={3}
                defaultValue={project?.summary ?? ""}
                className="w-full resize-y rounded-sm border border-line bg-background/60 px-3 py-2.5 text-sm leading-relaxed outline-none transition-colors focus:border-accent"
              />
            </FormField>

            <FormField
              label="Tech stack"
              htmlFor="tech"
              hint="comma separated"
              error={errors?.tech}
            >
              <input
                id="tech"
                name="tech"
                defaultValue={project?.tech.join(", ") ?? ""}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                placeholder="Next.js, PostgreSQL, Prisma"
              />
            </FormField>
          </FormSection>

          <FormSection title="case.study" command="tiptap json → postgres">
            <TiptapEditor
              name="description"
              label="Description"
              folder="projects"
              initialContent={
                (project?.description as Record<string, unknown> | undefined) ??
                null
              }
            />
            {errors?.description ? (
              <p className="font-mono text-[0.58rem] text-danger">
                {errors.description[0]}
              </p>
            ) : null}
          </FormSection>
        </div>

        <div className="space-y-6">
          <FormSection title="publish.state">
            <FormField label="Status" htmlFor="status" error={errors?.status}>
              <select
                id="status"
                name="status"
                defaultValue={project?.status ?? "DRAFT"}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
              >
                <option value="DRAFT">DRAFT</option>
                <option value="PUBLISHED">PUBLISHED</option>
              </select>
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Year" htmlFor="year" error={errors?.year}>
                <input
                  id="year"
                  name="year"
                  type="number"
                  min={2000}
                  max={2100}
                  required
                  defaultValue={project?.year ?? new Date().getFullYear()}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                />
              </FormField>
              <FormField label="Order" htmlFor="order" error={errors?.order}>
                <input
                  id="order"
                  name="order"
                  type="number"
                  min={0}
                  max={999}
                  defaultValue={project?.order ?? 0}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                />
              </FormField>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-sm border border-line bg-background/40 px-3 py-2.5">
              <span className="font-mono text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                featured
              </span>
              <input
                type="checkbox"
                name="featured"
                defaultChecked={project?.featured ?? true}
                className="size-4 accent-[var(--accent)]"
              />
            </label>
          </FormSection>

          <FormSection title="links">
            <FormField
              label="Live URL"
              htmlFor="liveUrl"
              error={errors?.liveUrl}
            >
              <input
                id="liveUrl"
                name="liveUrl"
                type="url"
                defaultValue={project?.liveUrl ?? ""}
                placeholder="https://"
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
              />
            </FormField>
            <FormField
              label="Repository URL"
              htmlFor="repoUrl"
              error={errors?.repoUrl}
            >
              <input
                id="repoUrl"
                name="repoUrl"
                type="url"
                defaultValue={project?.repoUrl ?? ""}
                placeholder="https://github.com/…"
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
              />
            </FormField>
          </FormSection>

          <FormSection title="thumbnail">
            <ImageUploader
              folder="projects"
              label="Cover image"
              nameKey="thumbnailKey"
              nameUrl="thumbnailUrl"
              initialKey={project?.thumbnailKey}
              initialUrl={project?.thumbnailUrl}
            />
          </FormSection>
        </div>
      </div>

      <SubmitBar
        pending={pending}
        error={state?.success === false ? state.error : null}
        cancelHref="/dashboard/projects"
        submitLabel={project ? "update project" : "create project"}
      />
    </form>
  );
}
