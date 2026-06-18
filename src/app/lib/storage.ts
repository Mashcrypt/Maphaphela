const COLLECTION_PREFIX = "maphaphela-lounge";

function getKey(collection: string) {
  return `${COLLECTION_PREFIX}:${collection}`;
}

export function readCollection<T>(collection: string, fallback: T[] = []): T[] {
  if (typeof window === "undefined") {
    return fallback;
  }

  const raw = window.localStorage.getItem(getKey(collection));
  if (!raw) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function writeCollection<T>(collection: string, data: T[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(getKey(collection), JSON.stringify(data));
}

export function createId(prefix: string) {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }

  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
