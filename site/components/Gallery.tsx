"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { toneForImage } from "@/lib/placeholder";

type GalleryImage = {
  id: number;
  alt: string;
  caption: string | null;
  width: number;
  height: number;
};

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((i) => (i === null ? i : (i + dir + images.length) % images.length));
    },
    [images.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const current = openIndex !== null ? images[openIndex] : null;

  return (
    <>
      <div className="columns-2 gap-4 px-5 pb-7 md:columns-3 md:gap-4 md:px-12 md:pb-12">
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="mb-4 block w-full break-inside-avoid cursor-pointer text-left"
          >
            <PlaceholderPhoto
              tone={toneForImage(img.id)}
              label={img.caption ?? img.alt}
              className="w-full"
              style={{ aspectRatio: `${img.width} / ${img.height}` }}
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption ?? current.alt}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--lightbox-overlay)]"
          onClick={close}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Закрыть"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-shell/40 text-shell"
          >
            ✕
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Предыдущее фото"
            className="absolute left-5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-shell/40 text-shell"
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Следующее фото"
            className="absolute right-5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-shell/40 text-shell"
          >
            →
          </button>
          <div onClick={(e) => e.stopPropagation()} className="h-[56%] w-[88%] md:h-[74%] md:w-[72%] md:max-w-[760px]">
            <PlaceholderPhoto
              tone={toneForImage(current.id)}
              label={current.caption ?? current.alt}
              className="h-full w-full"
            />
          </div>
          <div className="absolute bottom-6 left-0 right-0 text-center font-mono text-xs text-shell/80">
            {(current.caption ?? current.alt) + " · " + (openIndex! + 1) + " / " + images.length}
          </div>
        </div>
      )}
    </>
  );
}
