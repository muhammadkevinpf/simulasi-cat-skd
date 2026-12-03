import type { TryoutHistoryEntry } from "@/types/exam";

const STORAGE_KEY = "cat_cpns_2026_tryout_history_v1";
const MAX_ENTRIES = 50;
const EMPTY_HISTORY: TryoutHistoryEntry[] = [];

let cachedRaw: string | null = null;
let cachedParsed: TryoutHistoryEntry[] = EMPTY_HISTORY;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

export function getServerTryoutHistorySnapshot(): TryoutHistoryEntry[] {
  return EMPTY_HISTORY;
}

export function getTryoutHistorySnapshot(): TryoutHistoryEntry[] {
  if (typeof window === "undefined") return EMPTY_HISTORY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_HISTORY;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? (parsed as TryoutHistoryEntry[])
      : EMPTY_HISTORY;
    return cachedParsed;
  } catch {
    return EMPTY_HISTORY;
  }
}

export function subscribeTryoutHistory(callback: () => void): () => void {
  listeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cachedRaw = null;
      callback();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function saveTryoutHistoryEntry(entry: TryoutHistoryEntry): void {
  if (typeof window === "undefined") return;
  const current = getTryoutHistorySnapshot();
  const next = [entry, ...current].slice(0, MAX_ENTRIES);
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = next;
    notifyListeners();
  } catch {
    // Abaikan jika kuota localStorage penuh atau diblokir
  }
}

export function deleteTryoutHistoryEntry(id: string): void {
  if (typeof window === "undefined") return;
  const next = getTryoutHistorySnapshot().filter((item) => item.id !== id);
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = next;
    notifyListeners();
  } catch {
    // Abaikan error storage
  }
}

export function clearTryoutHistory(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    cachedRaw = null;
    cachedParsed = EMPTY_HISTORY;
    notifyListeners();
  } catch {
    // Abaikan error storage
  }
}
