"use client";
import Image from "next/image";
import { useState } from "react";
import type { GameImage, GameTrailer } from "@/types/game";
import { Arrow } from "@/components/ui/Arrow";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Keycap } from "@/components/ui/Keycap";
import { catalogNumber } from "@/lib/format";
import { Trailer } from "@/components/games/Trailer";

const LEAD_SIZES = "(min-width: 1440px) 900px, (min-width: 1024px) 62vw, 100vw";

/**
 * Screenshot grid with a lightbox. The first image runs full width. The
 * lightbox is a native modal dialog: ← → step through images, Esc closes,
 * and focus returns to the thumbnail that opened it. With a trailer, the first
 * image is its poster: a play button plays it in place, and a link below still
 * enlarges the image.
 */
export function Gallery({
  images,
  title,
  trailer,
}: {
  images: GameImage[];
  /** The game's title, for the trailer's accessible names. */
  title: string;
  /** Plays over the first image. */
  trailer?: GameTrailer;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  if (!images.length) return null;
  const index = selected ?? 0;
  const current = images[index];
  const step = (delta: number) =>
    setSelected(
      (value) => ((value ?? 0) + delta + images.length) % images.length,
    );

  return (
    <section aria-labelledby="gallery-title" className="defer-render">
      <div className="flex items-baseline justify-between gap-4 border-t border-line-strong pt-3">
        <h2 id="gallery-title" className="label">
          Gallery
        </h2>
        <p className="label text-muted">
          {images.length} {images.length === 1 ? "image" : "images"}
        </p>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {images.map((image, position) =>
          position === 0 && trailer ? (
            <li key={image.src} className="sm:col-span-2">
              <div className="relative aspect-video overflow-hidden rounded-[10px] border border-line bg-sunken">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={LEAD_SIZES}
                  className="object-cover"
                />
                <Trailer trailer={trailer} title={title} poster={image.src} />
              </div>
              <div className="mt-2 flex justify-between gap-4 font-mono text-xs text-muted">
                <span>
                  {catalogNumber(1)} — {trailer.caption}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(0)}
                  // A 44px target that keeps the caption row as tall as the others.
                  className="-my-3.5 inline-flex min-h-11 shrink-0 items-center whitespace-nowrap transition-colors duration-100 hover:text-ink"
                >
                  <span className="sr-only">Enlarge: {image.alt}. </span>
                  <span aria-hidden="true">
                    Enlarge <Arrow />
                  </span>
                </button>
              </div>
              {trailer.credit && (
                <p className="font-mono text-xs text-muted">
                  {trailer.credit.url ? (
                    // py-1 gives the line a 24px tap target on touch screens.
                    <a
                      href={trailer.credit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1 underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                    >
                      {trailer.credit.text}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    trailer.credit.text
                  )}
                </p>
              )}
            </li>
          ) : (
            <li
              key={image.src}
              className={position === 0 ? "sm:col-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setSelected(position)}
                className="group block w-full text-left"
              >
                <span className="relative block aspect-video overflow-hidden rounded-[10px] border border-line bg-sunken transition-colors duration-100 group-hover:border-game">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes={
                      position === 0
                        ? LEAD_SIZES
                        : "(min-width: 1440px) 450px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-2 flex justify-between gap-4 font-mono text-xs text-muted">
                  <span>
                    <span className="sr-only">Enlarge: {image.alt}. </span>
                    {catalogNumber(position + 1)} — {image.caption}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 whitespace-nowrap"
                  >
                    Enlarge <Arrow />
                  </span>
                </span>
              </button>
            </li>
          ),
        )}
      </ul>

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        labelId="lightbox-title"
        // Sized to the image, with no side bands: every gallery image is 16:9,
        // so the frame is the widest 16:9 box that fits the screen less 1rem
        // margins, and whose height plus the two 48px bars and the 1px borders
        // (6.25rem) stays within the dialog's 88dvh cap. Never wider than the
        // 1920px source.
        className="w-[min(calc(100%-2rem),calc((88dvh-6.25rem)*16/9),120rem)]"
        // On the dialog, not an inner element: clicking the image focuses the
        // <dialog> itself, and the arrows must still step through images.
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div>
          <div className="flex h-12 items-center justify-between gap-4 border-b border-line px-4 sm:px-6">
            <h2 id="lightbox-title" className="label min-w-0 truncate">
              {catalogNumber(index + 1)} — {current.caption}
            </h2>
            <button
              type="button"
              autoFocus
              data-initial-focus
              onClick={() => setSelected(null)}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold"
            >
              Close <Keycap>Esc</Keycap>
            </button>
          </div>
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(min-width: 1952px) 1920px, calc(100vw - 2rem)"
            className="block aspect-video w-full object-cover"
          />
          <div className="flex h-12 items-center justify-between gap-4 border-t border-line px-2 sm:px-4">
            <Button variant="text" onClick={() => step(-1)}>
              <span aria-hidden="true">←</span> Previous
            </Button>
            <p aria-live="polite" className="font-mono text-xs text-muted">
              {index + 1} / {images.length}
            </p>
            <Button variant="text" onClick={() => step(1)}>
              Next <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
