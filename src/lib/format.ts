import { createElement, type ReactNode } from "react";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-11-09" → "Nov 9, 2026" */
export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(`${isoDate}T00:00:00Z`));
}

/** 1 → "01" */
export function catalogNumber(position: number): string {
  return String(position).padStart(2, "0");
}

/** "https://aci-series1.vercel.app/" → "aci-series1.vercel.app" */
export function hostname(url: string): string {
  return new URL(url).hostname;
}

/**
 * "https://github.com/ceenguyen05/ACI-Series1" → "github.com/ceenguyen05/ACI-Series1".
 * Keeps a non-default port ("localhost:3000/play/x"), so local links display as they work.
 */
export function displayUrl(url: string): string {
  const { host, pathname } = new URL(url);
  return `${host}${pathname === "/" ? "" : pathname}`;
}

/** Lets long URLs wrap after each slash instead of mid-word. */
export function breakAtSlashes(text: string): ReactNode[] {
  return text
    .split("/")
    .flatMap((part, index) =>
      index === 0 ? [part] : ["/", createElement("wbr", { key: index }), part],
    );
}
