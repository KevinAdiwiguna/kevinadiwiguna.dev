"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { saveExperience } from "@/actions/experience";
import {
  FormField,
  FormSection,
  SubmitBar,
} from "@/components/dashboard/form-primitives";
import type { ActionResult } from "@/lib/action-result";

type ExperienceFormData = {
  id: string;
  company: string;
  role: string;
  location: string | null;
  startDate: Date;
  endDate: Date | null;
  current: boolean;
  description: string;
  highlights: string[];
  url: string | null;
  order: number;
};

function toMonthInput(date: Date | null | undefined) {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 7);
}

export function ExperienceForm({
  experience,
}: {
  experience?: ExperienceFormData;
}) {
  const router = useRouter();
  const [state, action, pending] = useActionState<
    ActionResult<{ id: string }> | null,
    FormData
  >(saveExperience, null);

  useEffect(() => {
    if (state?.success) {
      router.push("/dashboard/experience");
      router.refresh();
    }
  }, [state, router]);

  const errors = state?.success === false ? state.fieldErrors : null;

  return (
    <form action={action} className="space-y-6">
      {experience ? (
        <input type="hidden" name="id" value={experience.id} />
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <FormSection title="role.identity" command="required">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Company"
                htmlFor="company"
                error={errors?.company}
              >
                <input
                  id="company"
                  name="company"
                  required
                  defaultValue={experience?.company ?? ""}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="BPU Universitas Mataram"
                />
              </FormField>
              <FormField label="Role" htmlFor="role" error={errors?.role}>
                <input
                  id="role"
                  name="role"
                  required
                  defaultValue={experience?.role ?? ""}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Lead Full-Stack Developer"
                />
              </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Location"
                htmlFor="location"
                error={errors?.location}
              >
                <input
                  id="location"
                  name="location"
                  defaultValue={experience?.location ?? ""}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 text-sm outline-none transition-colors focus:border-accent"
                  placeholder="Mataram / Remote"
                />
              </FormField>
              <FormField label="Website" htmlFor="url" error={errors?.url}>
                <input
                  id="url"
                  name="url"
                  type="url"
                  defaultValue={experience?.url ?? ""}
                  className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
                  placeholder="https://"
                />
              </FormField>
            </div>

            <FormField
              label="Description"
              htmlFor="description"
              error={errors?.description}
            >
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                defaultValue={experience?.description ?? ""}
                className="w-full resize-y rounded-sm border border-line bg-background/60 px-3 py-2.5 text-sm leading-relaxed outline-none transition-colors focus:border-accent"
              />
            </FormField>

            <FormField
              label="Highlights"
              htmlFor="highlights"
              hint="one per line"
              error={errors?.highlights}
            >
              <textarea
                id="highlights"
                name="highlights"
                rows={5}
                defaultValue={experience?.highlights.join("\n") ?? ""}
                className="w-full resize-y rounded-sm border border-line bg-background/60 px-3 py-2.5 font-mono text-[0.8rem] leading-relaxed outline-none transition-colors focus:border-accent"
                placeholder={
                  "Led portal delivery end-to-end\nEstablished release pipelines"
                }
              />
            </FormField>
          </FormSection>
        </div>

        <div className="space-y-6">
          <FormSection title="timeline">
            <FormField
              label="Start month"
              htmlFor="startDate"
              error={errors?.startDate}
            >
              <input
                id="startDate"
                name="startDate"
                type="month"
                required
                defaultValue={toMonthInput(experience?.startDate)}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
              />
            </FormField>
            <FormField
              label="End month"
              htmlFor="endDate"
              error={errors?.endDate}
            >
              <input
                id="endDate"
                name="endDate"
                type="month"
                defaultValue={toMonthInput(experience?.endDate)}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
              />
            </FormField>

            <label className="flex cursor-pointer items-center justify-between rounded-sm border border-line bg-background/40 px-3 py-2.5">
              <span className="font-mono text-[0.6rem] tracking-[0.1em] text-muted uppercase">
                current role
              </span>
              <input
                type="checkbox"
                name="current"
                defaultChecked={experience?.current ?? false}
                className="size-4 accent-[var(--accent)]"
              />
            </label>

            <FormField label="Order" htmlFor="order" error={errors?.order}>
              <input
                id="order"
                name="order"
                type="number"
                min={0}
                max={999}
                defaultValue={experience?.order ?? 0}
                className="h-11 w-full rounded-sm border border-line bg-background/60 px-3 font-mono text-sm outline-none transition-colors focus:border-accent"
              />
            </FormField>
          </FormSection>
        </div>
      </div>

      <SubmitBar
        pending={pending}
        error={state?.success === false ? state.error : null}
        cancelHref="/dashboard/experience"
        submitLabel={experience ? "update entry" : "create entry"}
      />
    </form>
  );
}
