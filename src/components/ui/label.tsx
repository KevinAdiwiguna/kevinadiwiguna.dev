import type * as React from "react";
import { cn } from "@/lib/utils";

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted",
        className,
      )}
      {...props}
    />
  );
}
