"use client";

import { useEffect, useRef } from "react";

const GLYPHS = " .:-=+*#%@";
const IMAGE_SRC = "/portrait.jpg";

const COLORS = Array.from({ length: GLYPHS.length }, (_, index) => {
  const t = index / (GLYPHS.length - 1);
  const bright = Math.max(0, (t - 0.72) / 0.28);
  const r = Math.round(200 + 42 * bright);
  const g = Math.round(247 - 5 * bright);
  const b = Math.round(81 + 155 * bright);
  const alpha = 0.3 + t * 0.7;
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
});

export function AsciiPortrait() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let disposed = false;
    let frame = 0;
    let lastPaint = 0;
    let base: HTMLCanvasElement | null = null;
    let pixelRatio = 1;
    const grid = { cols: 0, rows: 0, charW: 0, cell: 0 };
    let rebuildTimer: number | undefined;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const drawPortrait = () => {
      const image = new Image();
      image.decoding = "async";
      image.src = IMAGE_SRC;

      const build = () => {
        if (disposed) return;

        const rect = wrapper.getBoundingClientRect();
        const width = Math.max(1, Math.round(rect.width));
        const height = Math.max(1, Math.round(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        pixelRatio = dpr;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        const targetCols = Math.max(96, Math.min(220, Math.round(width / 3.7)));
        const charW = width / targetCols;
        const cell = charW / 0.6;
        const cols = Math.ceil(width / charW);
        const rows = Math.ceil(height / cell);

        grid.cols = cols;
        grid.rows = rows;
        grid.charW = charW;
        grid.cell = cell;

        const scale =
          Math.max(width / image.naturalWidth, height / image.naturalHeight) *
          1.22;
        const cropW = width / scale;
        const cropH = height / scale;
        const cropX = (image.naturalWidth - cropW) / 2;
        const cropY = (image.naturalHeight - cropH) * 0.4;

        const source = document.createElement("canvas");
        source.width = cols;
        source.height = rows;
        const sourceCtx = source.getContext("2d", {
          willReadFrequently: true,
        });
        if (!sourceCtx) return;
        sourceCtx.imageSmoothingEnabled = true;
        sourceCtx.imageSmoothingQuality = "high";
        sourceCtx.drawImage(
          image,
          cropX,
          cropY,
          cropW,
          cropH,
          0,
          0,
          cols,
          rows,
        );
        const pixels = sourceCtx.getImageData(0, 0, cols, rows).data;

        base = document.createElement("canvas");
        base.width = canvas.width;
        base.height = canvas.height;
        const baseCtx = base.getContext("2d");
        if (!baseCtx) return;
        baseCtx.scale(dpr, dpr);
        baseCtx.font = `${(cell * 0.98).toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
        baseCtx.textBaseline = "middle";

        const luminanceGrid = new Float32Array(cols * rows).fill(-1);

        for (let row = 0; row < rows; row += 1) {
          for (let col = 0; col < cols; col += 1) {
            const offset = (row * cols + col) * 4;
            const r = pixels[offset] ?? 0;
            const g = pixels[offset + 1] ?? 0;
            const b = pixels[offset + 2] ?? 0;

            const redBackdrop = r > 45 && g < r * 0.46 && b < r * 0.58;
            if (redBackdrop) continue;

            const luminance = Math.min(
              1,
              Math.max(
                0,
                ((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 - 0.05) / 0.68,
              ),
            );
            luminanceGrid[row * cols + col] = luminance ** 0.82;
          }
        }

        for (let row = 0; row < rows; row += 1) {
          for (let col = 0; col < cols; col += 1) {
            const luminance = luminanceGrid[row * cols + col] ?? -1;
            if (luminance < 0) continue;

            let level = Math.round(luminance * (GLYPHS.length - 1));

            if (luminance > 0.16) {
              const left =
                col > 0 ? (luminanceGrid[row * cols + col - 1] ?? -1) : -1;
              const right =
                col < cols - 1
                  ? (luminanceGrid[row * cols + col + 1] ?? -1)
                  : -1;
              const up =
                row > 0 ? (luminanceGrid[(row - 1) * cols + col] ?? -1) : -1;
              const down =
                row < rows - 1
                  ? (luminanceGrid[(row + 1) * cols + col] ?? -1)
                  : -1;

              let gx = 0;
              let gy = 0;
              if (left >= 0 && right >= 0) gx = (right - left) / 2;
              if (up >= 0 && down >= 0) gy = (down - up) / 2;
              const edge = Math.hypot(gx, gy);

              if (edge > 0.12) {
                level = Math.min(
                  GLYPHS.length - 1,
                  level + (edge > 0.24 ? 3 : 2),
                );
              }
            }

            if (level <= 0) continue;

            baseCtx.fillStyle = COLORS[level] ?? COLORS[COLORS.length - 1];
            baseCtx.fillText(
              GLYPHS[level] ?? " ",
              col * charW,
              row * cell + cell / 2,
            );
          }
        }
      };

      image.addEventListener("load", build, { once: true });
      image.addEventListener(
        "error",
        () => {
          base = null;
        },
        { once: true },
      );
    };

    const paint = (time: number) => {
      if (disposed) return;

      if (time - lastPaint < 33) {
        frame = window.requestAnimationFrame(paint);
        return;
      }
      lastPaint = time;

      if (base) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const glitching = !reduced && time % 6100 < 130;

        if (glitching) {
          let y = 0;
          while (y < canvas.height) {
            const slice = Math.max(
              3,
              Math.floor(Math.random() * 20 * (canvas.height / 900)),
            );
            const offset = (Math.random() - 0.5) * 26;
            ctx.drawImage(
              base,
              0,
              y,
              canvas.width,
              slice,
              offset,
              y,
              canvas.width,
              slice,
            );
            y += slice;
          }
        } else {
          ctx.drawImage(base, 0, 0);
        }

        if (!reduced && grid.rows > 0) {
          const dpr = pixelRatio;
          const bandRow = ((time % 4800) / 4800) * (grid.rows + 8) - 4;
          const bandStart = Math.max(0, Math.floor(bandRow));
          const bandEnd = Math.min(grid.rows - 1, bandStart + 4);

          ctx.font = `${(grid.cell * 0.98 * dpr).toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`;
          ctx.textBaseline = "middle";

          for (let row = bandStart; row <= bandEnd; row += 1) {
            for (let col = 0; col < grid.cols; col += 1) {
              if (Math.random() > 0.55) continue;
              const glyph =
                GLYPHS[1 + Math.floor(Math.random() * (GLYPHS.length - 1))] ??
                "#";
              ctx.fillStyle = `rgba(200, 247, 81, ${(0.2 + Math.random() * 0.65).toFixed(2)})`;
              ctx.fillText(
                glyph,
                col * grid.charW * dpr,
                (row * grid.cell + grid.cell / 2) * dpr,
              );
            }
          }

          const bandHeight = canvas.height * 0.14;
          const progress = (time % 7200) / 7200;
          const bandY = progress * (canvas.height + bandHeight) - bandHeight;
          const gradient = ctx.createLinearGradient(
            0,
            bandY,
            0,
            bandY + bandHeight,
          );
          gradient.addColorStop(0, "rgba(200, 247, 81, 0)");
          gradient.addColorStop(0.5, "rgba(200, 247, 81, 0.09)");
          gradient.addColorStop(1, "rgba(200, 247, 81, 0)");
          ctx.fillStyle = gradient;
          ctx.fillRect(0, bandY, canvas.width, bandHeight);
          ctx.fillStyle = "rgba(200, 247, 81, 0.28)";
          ctx.fillRect(
            0,
            bandY + bandHeight * 0.5,
            canvas.width,
            1 * (canvas.height / 900),
          );

          pointer.x += (pointer.tx - pointer.x) * 0.045;
          pointer.y += (pointer.ty - pointer.y) * 0.045;
          const bob = Math.sin(time * 0.00055) * 5;
          canvas.style.transform = `translate3d(${pointer.x.toFixed(2)}px, ${(pointer.y + bob).toFixed(2)}px, 0)`;
        }
      }

      frame = window.requestAnimationFrame(paint);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return;
      const rect = wrapper.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(rebuildTimer);
      rebuildTimer = window.setTimeout(() => drawPortrait(), 160);
    });

    drawPortrait();
    resizeObserver.observe(wrapper);
    frame = window.requestAnimationFrame(paint);

    if (!reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(rebuildTimer);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        ref={wrapperRef}
        className="absolute inset-y-[2%] right-[-6%] w-[92%] sm:right-[-2%] sm:w-[76%] lg:inset-y-[4%] lg:right-[1%] lg:w-[57%]"
      >
        <canvas
          ref={canvasRef}
          className="ascii-reveal size-full opacity-70 [mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_100%)] drop-shadow-[0_0_18px_rgba(200,247,81,0.18)] md:opacity-85 lg:opacity-100"
        />
      </div>
    </div>
  );
}
