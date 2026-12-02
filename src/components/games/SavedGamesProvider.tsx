"use client";
import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const KEY = "playroom-saved-games";
const EVENT = "playroom-saved-games-change";
let memory = "[]";
let sessionOnly = false;

function snapshot(): string {
  if (sessionOnly) return memory;
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return memory;
  }
}
function subscribe(update: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) update();
  };
  window.addEventListener(EVENT, update);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(EVENT, update);
    window.removeEventListener("storage", storage);
  };
}
function readPicks(raw: string, slugs: ReadonlyMap<string, string>): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    const picks = new Set<string>();
    if (Array.isArray(value)) {
      for (const item of value) {
        const slug = slugs.get(item);
        if (slug) picks.add(slug);
      }
    }
    return [...picks];
  } catch {
    return [];
  }
}
const SavedGames = createContext<{
  saved: string[];
  toggle: (slug: string) => void;
  sessionOnly: boolean;
} | null>(null);

export function SavedGamesProvider({
  slugs,
  children,
}: {
  slugs: ReadonlyMap<string, string>;
  children: React.ReactNode;
}) {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const saved = useMemo(() => readPicks(raw, slugs), [raw, slugs]);
  function toggle(slug: string) {
    const current = readPicks(snapshot(), slugs);
    memory = JSON.stringify(
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
    try {
      localStorage.setItem(KEY, memory);
      sessionOnly = false;
    } catch {
      sessionOnly = true;
    }
    window.dispatchEvent(new Event(EVENT));
  }
  return (
    <SavedGames value={{ saved, toggle, sessionOnly }}>{children}</SavedGames>
  );
}

export function useSavedGames() {
  const picks = useContext(SavedGames);
  if (!picks) throw new Error("Saved games require a SavedGamesProvider");
  return picks;
}
