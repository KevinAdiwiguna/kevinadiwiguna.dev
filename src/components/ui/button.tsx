import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-mono text-xs uppercase tracking-[0.16em] transition-[background,color,border-color,transform] duration-300 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-accent-foreground hover:bg-foreground hover:text-background",
        outline:
          "border border-line-strong bg-transparent text-foreground hover:border-accent hover:text-accent",
        ghost: "bg-transparent text-muted hover:text-foreground",
        danger:
          "border border-danger/40 bg-danger/10 text-danger hover:bg-danger hover:text-background",
      },
      size: {
        sm: "h-8 px-3",
        md: "h-11 px-5",
        lg: "h-13 px-7 text-[0.8rem]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
