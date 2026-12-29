"use client";

import { ImagePlus, Loader2, X } from "lucide-react";
import { useRef, useState } from "react";
import { uploadFile } from "@/lib/upload-client";

export function ImageUploader({
  folder,
  label,
  nameKey,
  nameUrl,
  initialKey,
  initialUrl,
}: {
  folder: "projects" | "blogs";
  label: string;
  nameKey: string;
  nameUrl: string;
  initialKey?: string | null;
  initialUrl?: string | null;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState<{ key: string; url: string } | null>(
    initialUrl ? { key: initialKey ?? "", url: initialUrl } : null,
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSelect = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setPending(true);
    try {
      const uploaded = await uploadFile(file, folder);
      setImage({ key: uploaded.key, url: uploaded.publicUrl });
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Upload failed.",
      );
    } finally {
      setPending(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
          {label}
        </span>
        <span className="font-mono text-[0.5rem] tracking-[0.08em] text-muted/50 uppercase">
          presigned PUT → R2
        </span>
      </div>

      <input type="hidden" name={nameKey} value={image?.key ?? ""} />
      <input type="hidden" name={nameUrl} value={image?.url ?? ""} />

      {image ? (
        <div className="relative overflow-hidden rounded-sm border border-line">
          {/* biome-ignore lint/performance/noImgElement: uploaded R2 preview */}
          <img
            src={image.url}
            alt="Upload preview"
            className="aspect-[16/9] w-full object-cover"
          />
          <button
            type="button"
            onClick={() => setImage(null)}
            className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-sm border border-line bg-background/80 text-muted backdrop-blur transition-colors hover:border-danger hover:text-danger"
            aria-label="Remove image"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={pending}
          className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-line-strong bg-surface/30 transition-colors hover:border-accent/50 hover:text-accent disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <ImagePlus className="size-5" />
          )}
          <span className="font-mono text-[0.55rem] tracking-[0.08em] uppercase">
            {pending ? "uploading…" : "select image"}
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        className="hidden"
        onChange={(event) => void onSelect(event.target.files?.[0])}
      />

      {error ? (
        <p className="font-mono text-[0.58rem] text-danger">{error}</p>
      ) : null}
    </div>
  );
}
