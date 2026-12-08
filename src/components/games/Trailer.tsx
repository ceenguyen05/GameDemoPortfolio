"use client";
import { useEffect, useRef, useState } from "react";
import type { GameTrailer } from "@/types/game";

/** 27.5 → "0:28" */
function formatDuration(seconds: number): string {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/**
 * A game's trailer, laid over its cover. Until played it is only a play
 * button: the video (and its download) starts on the visitor's click, with
 * sound and native controls. When it ends, the cover and the button return.
 * Place it inside a positioned frame; it fills the frame.
 */
export function Trailer({
  trailer,
  title,
  poster,
  onPlayingChange,
}: {
  trailer: GameTrailer;
  /** The game's title, for the accessible names. */
  title: string;
  /** The cover the trailer sits on, shown before the first frame decodes. */
  poster: string;
  onPlayingChange?: (playing: boolean) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const change = useRef(onPlayingChange);
  useEffect(() => {
    change.current = onPlayingChange;
  });
  // The parent unmounts the trailer when another preview is chosen; tell it
  // playback stopped so its slideshow can resume.
  useEffect(() => {
    const latest = change; // the ref itself; .current is read at unmount
    return () => latest.current?.(false);
  }, []);
  useEffect(() => {
    if (playing) video.current?.focus({ preventScroll: true });
    else if (restoreFocus.current) {
      restoreFocus.current = false;
      button.current?.focus({ preventScroll: true });
    }
  }, [playing]);

  const set = (next: boolean) => {
    setPlaying(next);
    change.current?.(next);
  };
  const length = formatDuration(trailer.duration);

  if (playing)
    return (
      <video
        ref={video}
        className="trailer-video"
        src={trailer.src}
        poster={poster}
        aria-label={`${title} trailer`}
        // Focusable in every browser, so focus can move here from the button.
        tabIndex={0}
        controls
        autoPlay
        playsInline
        preload="auto"
        onEnded={() => {
          restoreFocus.current = video.current === document.activeElement;
          set(false);
        }}
      />
    );
  return (
    <button
      ref={button}
      type="button"
      className="trailer-play"
      aria-label={`Play the ${title} trailer, ${length}`}
      onClick={() => set(true)}
    >
      <span className="trailer-play-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="m5 3 8 5-8 5Z" />
        </svg>
      </span>
      <span className="trailer-play-text" aria-hidden="true">
        Play trailer
        <span className="trailer-play-time">{length}</span>
      </span>
    </button>
  );
}
