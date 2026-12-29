"use client";

import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Code2,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useRef, useState } from "react";
import { uploadFile } from "@/lib/upload-client";
import { cn } from "@/lib/utils";

export function TiptapEditor({
  name,
  initialContent,
  label = "Content",
  folder = "blogs",
}: {
  name: string;
  initialContent: Record<string, unknown> | null;
  label?: string;
  folder?: "blogs" | "projects";
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [json, setJson] = useState(() =>
    JSON.stringify(initialContent ?? { type: "doc", content: [] }),
  );
  const [words, setWords] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: {
          openOnClick: false,
          HTMLAttributes: {
            rel: "noopener noreferrer",
            target: "_blank",
          },
        },
      }),
      Image.configure({ inline: false }),
      Placeholder.configure({
        placeholder: "Start writing. Use ## for headings, ``` for code…",
      }),
    ],
    content: initialContent ?? { type: "doc", content: [] },
    editorProps: {
      attributes: {
        "aria-label": label,
        class:
          "tiptap-editor min-h-[26rem] max-w-none px-4 py-4 outline-none md:px-5",
      },
    },
    onUpdate: ({ editor: instance }) => {
      setJson(JSON.stringify(instance.getJSON()));
      const text = instance.getText().trim();
      setWords(text ? text.split(/\s+/).length : 0);
    },
    onCreate: ({ editor: instance }) => {
      const text = instance.getText().trim();
      setWords(text ? text.split(/\s+/).length : 0);
    },
  });

  const handleImage = async (file: File | undefined) => {
    if (!file || !editor) return;
    setError(null);
    setUploading(true);

    try {
      const uploaded = await uploadFile(file, folder);
      editor.chain().focus().setImage({ src: uploaded.publicUrl }).run();
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Upload failed.",
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL", previous ?? "https://");
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    if (!/^(https?:\/\/|mailto:|#)/.test(url.trim())) {
      setError("Links must start with https://, http://, mailto:, or #.");
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
          {label}
        </span>
        <span className="font-mono text-[0.5rem] tracking-[0.1em] text-muted/60 uppercase">
          {words} words · tiptap json
        </span>
      </div>

      <div className="overflow-hidden rounded-sm border border-line bg-surface/40 focus-within:border-accent/50">
        <div className="flex flex-wrap items-center gap-0.5 border-b border-line bg-surface px-2 py-1.5">
          <ToolbarButton
            label="Bold"
            active={editor?.isActive("bold")}
            onClick={() => editor?.chain().focus().toggleBold().run()}
          >
            <Bold className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Italic"
            active={editor?.isActive("italic")}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          >
            <Italic className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Strikethrough"
            active={editor?.isActive("strike")}
            onClick={() => editor?.chain().focus().toggleStrike().run()}
          >
            <Strikethrough className="size-3.5" />
          </ToolbarButton>
          <Separator />
          <ToolbarButton
            label="Heading 2"
            active={editor?.isActive("heading", { level: 2 })}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 2 }).run()
            }
          >
            <Heading2 className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Heading 3"
            active={editor?.isActive("heading", { level: 3 })}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level: 3 }).run()
            }
          >
            <Heading3 className="size-3.5" />
          </ToolbarButton>
          <Separator />
          <ToolbarButton
            label="Bullet list"
            active={editor?.isActive("bulletList")}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            <List className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Ordered list"
            active={editor?.isActive("orderedList")}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Quote"
            active={editor?.isActive("blockquote")}
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          >
            <Quote className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Code block"
            active={editor?.isActive("codeBlock")}
            onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
          >
            <Code2 className="size-3.5" />
          </ToolbarButton>
          <Separator />
          <ToolbarButton label="Link" onClick={setLink}>
            <Link2 className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Upload image"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <ImagePlus className="size-3.5" />
            )}
          </ToolbarButton>
          <Separator />
          <ToolbarButton
            label="Undo"
            onClick={() => editor?.chain().focus().undo().run()}
            disabled={!editor?.can().undo()}
          >
            <Undo2 className="size-3.5" />
          </ToolbarButton>
          <ToolbarButton
            label="Redo"
            onClick={() => editor?.chain().focus().redo().run()}
            disabled={!editor?.can().redo()}
          >
            <Redo2 className="size-3.5" />
          </ToolbarButton>
        </div>

        <EditorContent editor={editor} />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          className="hidden"
          onChange={(event) => void handleImage(event.target.files?.[0])}
        />
        <input type="hidden" name={name} value={json} />
      </div>

      {uploading ? (
        <p className="font-mono text-[0.58rem] text-accent">
          uploading to Cloudflare R2…
        </p>
      ) : null}
      {error ? (
        <p className="font-mono text-[0.58rem] text-danger">{error}</p>
      ) : null}
    </div>
  );
}

function ToolbarButton({
  label,
  active,
  onClick,
  disabled,
  children,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex size-7 items-center justify-center rounded-sm transition-colors disabled:opacity-30",
        active
          ? "bg-accent text-accent-foreground"
          : "text-muted hover:bg-surface-2 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Separator() {
  return <span className="mx-1 h-4 w-px bg-line" aria-hidden />;
}
