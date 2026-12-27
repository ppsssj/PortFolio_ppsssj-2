const CACHE_KEY = "marketplace-stats-v1";
const MAX_AGE = 5 * 60 * 1000;
type Stats = { updatedAt: string; summary: object; extensions: Record<string, unknown> };
type Result = { data: Stats; stale: boolean };
let cached: { data: Stats; fetchedAt: number } | null = null;
let pending: Promise<Result> | null = null;

function valid(value: unknown): value is Stats {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<Stats>;
  return typeof data.updatedAt === "string" && !!data.summary && !!data.extensions && typeof data.extensions === "object";
}

function saved(): Stats | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null");
    return valid(value) ? value : null;
  } catch { return null; }
}

export function loadMarketplaceStats<T>(): Promise<{ data: T; stale: boolean }> {
  if (cached && Date.now() - cached.fetchedAt < MAX_AGE) {
    return Promise.resolve({ data: cached.data as T, stale: false });
  }
  if (!pending) {
    pending = (async (): Promise<Result> => {
      try {
        const response = await fetch("/api/marketplace-stats");
        if (!response.ok) throw new Error("Marketplace data unavailable");
        const data: unknown = await response.json();
        if (!valid(data)) throw new Error("Invalid Marketplace data");
        cached = { data, fetchedAt: Date.now() };
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch { /* storage may be unavailable */ }
        return { data, stale: false };
      } catch (error) {
        const data = cached?.data ?? saved();
        if (data) return { data, stale: true };
        throw error;
      } finally { pending = null; }
    })();
  }
  return pending as Promise<{ data: T; stale: boolean }>;
}
