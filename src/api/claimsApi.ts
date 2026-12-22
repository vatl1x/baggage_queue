import type { ApiMode, Filter, RequestItem } from "../types";

const MOCK_CLAIMS: RequestItem[] = [
  { id: "BAG-101", topic: "Чемодан не выдан после прилёта", status: "new" },
  {
    id: "BAG-102",
    topic: "Уточнить адрес доставки найденного багажа",
    status: "in_progress",
  },
  {
    id: "BAG-103",
    topic: "Проверить обращение о повреждении чемодана",
    status: "in_progress",
  },
];

const DELAYS = {
  all: 150,
  new: 800,
  in_progress: 100,
  errorOnce: 800,
} as const;

let hasFailedOnce = false;

export function resetService(): void {
  hasFailedOnce = false;
}

export function getApiModeFromUrl(): ApiMode {
  const mode = new URLSearchParams(window.location.search).get("mode");
  if (mode === "empty" || mode === "errorOnce") {
    return mode;
  }
  return "normal";
}

export function fetchRequests(
  filter: Filter,
  apiMode: ApiMode,
  signal?: AbortSignal,
): Promise<RequestItem[]> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const shouldFail =
      apiMode === "errorOnce" && !hasFailedOnce && filter !== "in_progress";
    const delay = shouldFail ? DELAYS.errorOnce : DELAYS[filter];

    const timerId = setTimeout(() => {
      if (shouldFail) {
        hasFailedOnce = true;
        reject(new Error("Не удалось загрузить обращения"));
        return;
      }

      if (apiMode === "empty") {
        resolve([]);
        return;
      }

      const items = MOCK_CLAIMS.filter(
        (item) => filter === "all" || item.status === filter,
      );
      resolve(items.map((item) => ({ ...item })));
    }, delay);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timerId);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}
