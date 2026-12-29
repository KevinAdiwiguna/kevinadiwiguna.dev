import type { ReactNode } from "react";
import type { TiptapDoc, TiptapNode } from "@/lib/seed-data";
import { cn } from "@/lib/utils";

type RenderableNode = TiptapNode & {
  content?: TiptapNode[];
  text?: string;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
};

function isNode(value: unknown): value is RenderableNode {
  return (
    typeof value === "object" &&
    value !== null &&
    "type" in value &&
    typeof (value as { type?: unknown }).type === "string"
  );
}

function renderMarks(node: RenderableNode, key: string, children: ReactNode) {
  let output = children;

  for (const mark of node.marks ?? []) {
    switch (mark.type) {
      case "bold":
        output = (
          <strong className="font-semibold text-foreground">{output}</strong>
        );
        break;
      case "italic":
        output = <em>{output}</em>;
        break;
      case "strike":
        output = <s>{output}</s>;
        break;
      case "code":
        output = (
          <code className="rounded-[2px] border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
            {output}
          </code>
        );
        break;
      case "link": {
        const href =
          typeof mark.attrs?.href === "string" ? mark.attrs.href : "#";
        const safe = /^(https?:\/\/|mailto:|#)/.test(href) ? href : "#";
        output = (
          <a
            key={key}
            href={safe}
            target={safe.startsWith("http") ? "_blank" : undefined}
            rel={safe.startsWith("http") ? "noopener noreferrer" : undefined}
            className="border-b border-accent/40 text-accent transition-colors hover:border-accent"
          >
            {output}
          </a>
        );
        break;
      }
      default:
        break;
    }
  }

  return output;
}

function renderNode(node: TiptapNode, key: string): ReactNode {
  if (!isNode(node)) return null;

  const children = node.content?.map((child, index) =>
    renderNode(child, `${key}-${index}`),
  );

  switch (node.type) {
    case "doc":
      return <div key={key}>{children}</div>;
    case "paragraph":
      return (
        <p key={key} className="mb-5 text-[0.95rem] leading-[1.85] text-muted">
          {children}
        </p>
      );
    case "heading": {
      const level =
        typeof node.attrs?.level === "number" ? node.attrs.level : 2;
      if (level === 1) {
        return (
          <h1
            key={key}
            className="mt-12 mb-5 text-3xl font-medium tracking-tight text-foreground"
          >
            {children}
          </h1>
        );
      }
      if (level === 3) {
        return (
          <h3
            key={key}
            className="mt-9 mb-3 text-lg font-medium tracking-tight text-foreground"
          >
            {children}
          </h3>
        );
      }
      if (level === 4) {
        return (
          <h4
            key={key}
            className="mt-8 mb-2 font-mono text-sm tracking-[0.08em] text-foreground uppercase"
          >
            {children}
          </h4>
        );
      }
      return (
        <h2
          key={key}
          className="mt-12 mb-4 flex items-baseline gap-3 text-2xl font-medium tracking-tight text-foreground"
        >
          <span className="font-mono text-xs text-accent">##</span>
          {children}
        </h2>
      );
    }
    case "bulletList":
      return (
        <ul key={key} className="mb-6 space-y-2.5">
          {node.content?.map((item, index) => {
            const itemKey = `${key}-li-${index}`;
            return (
              <li
                key={itemKey}
                className="flex gap-3 text-[0.92rem] leading-relaxed text-muted [&>p]:mb-0"
              >
                <span aria-hidden className="mt-2 size-1 shrink-0 bg-accent" />
                <span>{renderNode(item, itemKey)}</span>
              </li>
            );
          })}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key} className="mb-6 list-decimal space-y-2.5 pl-5">
          {node.content?.map((item, index) => {
            const itemKey = `${key}-oli-${index}`;
            return (
              <li
                key={itemKey}
                className="pl-1 text-[0.92rem] leading-relaxed text-muted"
              >
                {renderNode(item, itemKey)}
              </li>
            );
          })}
        </ol>
      );
    case "listItem":
      return <span key={key}>{children}</span>;
    case "blockquote":
      return (
        <blockquote
          key={key}
          className="my-7 border-l-2 border-accent bg-surface/40 px-5 py-4 text-[0.95rem] leading-relaxed text-foreground/80 italic"
        >
          {children}
        </blockquote>
      );
    case "codeBlock": {
      const text =
        node.content?.map((child) => child.text ?? "").join("") ?? "";
      return (
        <pre
          key={key}
          className="my-7 overflow-x-auto rounded-sm border border-line bg-[#0a0a09] p-4 font-mono text-[0.78rem] leading-relaxed text-foreground/85"
        >
          <code>{text}</code>
        </pre>
      );
    }
    case "horizontalRule":
      return <hr key={key} className="my-10 border-line" />;
    case "hardBreak":
      return <br key={key} />;
    case "image": {
      const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      if (!/^(https?:\/\/|\/)/.test(src)) return null;
      return (
        // biome-ignore lint/performance/noImgElement: Tiptap images are remote R2 URLs with unknown dimensions
        <img
          key={key}
          src={src}
          alt={alt}
          loading="lazy"
          className="my-7 w-full rounded-sm border border-line"
        />
      );
    }
    case "text":
      return <span key={key}>{renderMarks(node, key, node.text ?? "")}</span>;
    default:
      return <span key={key}>{children}</span>;
  }
}

export function TiptapRenderer({
  content,
  className,
}: {
  content: unknown;
  className?: string;
}) {
  if (
    typeof content !== "object" ||
    content === null ||
    (content as { type?: unknown }).type !== "doc"
  ) {
    return null;
  }

  const doc = content as TiptapDoc;
  return (
    <div className={cn("max-w-none", className)}>{renderNode(doc, "doc")}</div>
  );
}
