"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GamePreview } from "@/types/gamePreview";
import { Arrow } from "@/components/ui/Arrow";
const QuickLookDialog = dynamic(
  () => import("./QuickLookDialog").then((module) => module.QuickLookDialog),
  {
    ssr: false,
    loading: () => (
      <span role="status" className="sr-only">
        Opening game preview…
      </span>
    ),
  },
);
export function QuickLook({ game }: { game: GamePreview }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => {
      const button = trigger.current;
      // Un-saving a game from its dialog under the Saved filter hides this
      // tile. A hidden button can't take focus, so fall back to the active
      // filter, or the library itself.
      if (button && button.getClientRects().length > 0)
        button.focus({ preventScroll: true });
      else
        (
          document.querySelector<HTMLElement>(
            "#library [aria-pressed='true']",
          ) ?? document.getElementById("library")
        )?.focus({ preventScroll: true });
    });
  };
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="quick-look-trigger"
        aria-label={`Quick look: ${game.title}`}
        onClick={() => setOpen(true)}
      >
        Quick look <Arrow />
      </button>
      {/* Rendered at <body>, not inside the tile: filters hide tiles with
          display: none, and a modal inside a hidden tile would vanish while
          still making the rest of the page inert. */}
      {open &&
        createPortal(
          <QuickLookDialog game={game} onClose={close} />,
          document.body,
        )}
    </>
  );
}
