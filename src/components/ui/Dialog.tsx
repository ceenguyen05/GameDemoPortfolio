"use client";
import { useRef } from "react";
import { useDialog } from "@/hooks/useDialog";

/** True when a pointer event on the <dialog> element landed on its backdrop. */
function onBackdrop(event: React.MouseEvent<HTMLDialogElement>): boolean {
  // Events from the dialog's content have a child as their target.
  if (event.target !== event.currentTarget) return false;
  const box = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  );
}

/**
 * Native <dialog> shown modally: the browser handles focus containment,
 * Escape, the inert background, and returning focus to the opener.
 */
export function Dialog({
  open,
  onClose,
  labelId,
  children,
  className = "w-[min(40rem,calc(100%-2rem))]",
  onKeyDown,
}: {
  open: boolean;
  onClose: () => void;
  labelId: string;
  children: React.ReactNode;
  className?: string;
  /** On the <dialog> itself, so keys work even when the dialog element has focus. */
  onKeyDown?: React.KeyboardEventHandler<HTMLDialogElement>;
}) {
  const ref = useDialog(open);
  // Whether the current press started on the backdrop. A drag that begins
  // inside (selecting text, say) and ends outside still fires `click` on the
  // <dialog>, and must not close it.
  const pressedBackdrop = useRef(false);
  return (
    <dialog
      ref={ref}
      aria-labelledby={labelId}
      onKeyDown={onKeyDown}
      className={`m-auto max-h-[88dvh] overflow-auto rounded-[14px] border border-line bg-surface p-0 text-ink backdrop:bg-black/80 ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        // The browser fires `close` a moment after the dialog closes. If it has
        // been reopened in between, that late event must not close it again.
        if (!event.currentTarget.open) onClose();
      }}
      onPointerDown={(event) => {
        pressedBackdrop.current = onBackdrop(event);
      }}
      onClick={(event) => {
        // Close only when both the press and the release were on the backdrop.
        const started = pressedBackdrop.current;
        pressedBackdrop.current = false;
        if (started && onBackdrop(event)) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
