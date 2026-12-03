import type { BankSummary, Question, Subtest } from "@/types/exam";

export type CacheStatus = "HIT" | "MISS";

export interface CachedQuestionItem {
  bankCode: string;
  question: Question;
}

export interface CachedBankSnapshot {
  items: CachedQuestionItem[];
  summary: BankSummary;
  subtestQuotas: Record<Subtest, number>;
  loadedAt: string;
  expiresAt: number;
}

export interface CacheStats {
  active: boolean;
  loadedAt: string | null;
  expiresAt: string | null;
  ttlSeconds: number;
  hitCount: number;
  missCount: number;
}

interface QuestionCacheStore {
  snapshot: CachedBankSnapshot | null;
  inFlight: Promise<CachedBankSnapshot> | null;
  hitCount: number;
  missCount: number;
}

const DEFAULT_TTL_MS = 60 * 60 * 1000; // 1 jam

function getConfiguredTtlMs(): number {
  const raw = process.env.QUESTION_CACHE_TTL_MS;
  if (!raw) return DEFAULT_TTL_MS;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1000) return DEFAULT_TTL_MS;
  return parsed;
}

declare global {
  var __catQuestionCacheStore: QuestionCacheStore | undefined;
}

function getStore(): QuestionCacheStore {
  if (!globalThis.__catQuestionCacheStore) {
    globalThis.__catQuestionCacheStore = {
      snapshot: null,
      inFlight: null,
      hitCount: 0,
      missCount: 0,
    };
  }
  return globalThis.__catQuestionCacheStore;
}

/**
 * Mengambil snapshot bank soal dari RAM server (cache HIT) atau memuat dari loader
 * PostgreSQL (cache MISS) dengan request coalescing agar tidak terjadi cache stampede.
 */
export async function getOrLoadQuestionSnapshot(
  loader: () => Promise<{
    items: CachedQuestionItem[];
    summary: BankSummary;
    subtestQuotas: Record<Subtest, number>;
  }>
): Promise<{ snapshot: CachedBankSnapshot; cacheStatus: CacheStatus }> {
  const store = getStore();
  const now = Date.now();

  if (store.snapshot && now < store.snapshot.expiresAt) {
    store.hitCount += 1;
    return { snapshot: store.snapshot, cacheStatus: "HIT" };
  }

  // Jika sudah ada proses load ke PostgreSQL yang sedang berjalan, tunggu hasil yang sama
  if (store.inFlight) {
    const snapshot = await store.inFlight;
    store.hitCount += 1;
    return { snapshot, cacheStatus: "HIT" };
  }

  store.missCount += 1;
  const ttlMs = getConfiguredTtlMs();

  const loadPromise = loader()
    .then((loaded) => {
      const loadedAt = new Date().toISOString();
      const snapshot: CachedBankSnapshot = {
        ...loaded,
        loadedAt,
        expiresAt: Date.now() + ttlMs,
      };
      // Hanya simpan ke cache jika koneksi sukses dan bank soal tidak kosong
      if (loaded.summary.connected && loaded.items.length > 0) {
        store.snapshot = snapshot;
      }
      return snapshot;
    })
    .finally(() => {
      store.inFlight = null;
    });

  store.inFlight = loadPromise;
  const snapshot = await loadPromise;
  return { snapshot, cacheStatus: "MISS" };
}

export function invalidateQuestionCache(): {
  cleared: boolean;
  previousLoadedAt: string | null;
} {
  const store = getStore();
  const previousLoadedAt = store.snapshot?.loadedAt ?? null;
  store.snapshot = null;
  store.inFlight = null;
  return { cleared: true, previousLoadedAt };
}

export function getQuestionCacheStats(): CacheStats {
  const store = getStore();
  const now = Date.now();
  const active = Boolean(store.snapshot && now < store.snapshot.expiresAt);
  return {
    active,
    loadedAt: store.snapshot?.loadedAt ?? null,
    expiresAt: store.snapshot
      ? new Date(store.snapshot.expiresAt).toISOString()
      : null,
    ttlSeconds: Math.round(getConfiguredTtlMs() / 1000),
    hitCount: store.hitCount,
    missCount: store.missCount,
  };
}
