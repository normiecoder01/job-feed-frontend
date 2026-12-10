import { useCallback, useEffect, useState } from "react";
import type { JobFilters } from "../types/job";

/**
 * Canonical URL query parameter sequence:
 *   1. city
 *   2. q
 *   3. fresher_only (omitted when true, which is default)
 *   4. page (omitted when 1)
 */
const PARAM_ORDER = ["city", "q", "fresher_only", "page"] as const;

export function buildCanonicalSearch(filters: JobFilters): string {
  const params = new URLSearchParams();

  for (const key of PARAM_ORDER) {
    if (key === "city" && filters.city.trim()) {
      params.set("city", filters.city.trim());
    } else if (key === "q" && filters.q.trim()) {
      params.set("q", filters.q.trim());
    } else if (key === "fresher_only" && !filters.fresherOnly) {
      params.set("fresher_only", "false");
    } else if (key === "page" && filters.page > 1) {
      params.set("page", String(filters.page));
    }
  }

  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

function parseSearch(search: string): JobFilters {
  const params = new URLSearchParams(search);
  const rawPage = Number(params.get("page") || "1");
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;
  const fresherParam = params.get("fresher_only");

  return {
    city: (params.get("city") ?? "").trim(),
    q: (params.get("q") ?? "").trim(),
    fresherOnly: fresherParam !== "false",
    page,
  };
}

export function useCanonicalFilters() {
  const [filters, setFilters] = useState<JobFilters>(() =>
    parseSearch(window.location.search)
  );

  const syncUrl = useCallback((next: JobFilters, replace = false) => {
    const nextSearch = buildCanonicalSearch(next);
    const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextUrl !== currentUrl) {
      if (replace) {
        window.history.replaceState(null, "", nextUrl);
      } else {
        window.history.pushState(null, "", nextUrl);
      }
    }
  }, []);

  useEffect(() => {
    syncUrl(filters, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onPopState = () => {
      setFilters(parseSearch(window.location.search));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setCity = useCallback(
    (city: string) => {
      setFilters((prev) => {
        const next: JobFilters = { ...prev, city, page: 1 };
        syncUrl(next);
        return next;
      });
    },
    [syncUrl]
  );

  const setQuery = useCallback(
    (q: string) => {
      setFilters((prev) => {
        const next: JobFilters = { ...prev, q, page: 1 };
        syncUrl(next, true);
        return next;
      });
    },
    [syncUrl]
  );

  const setFresherOnly = useCallback(
    (fresherOnly: boolean) => {
      setFilters((prev) => {
        const next: JobFilters = { ...prev, fresherOnly, page: 1 };
        syncUrl(next);
        return next;
      });
    },
    [syncUrl]
  );

  const setPage = useCallback(
    (page: number) => {
      setFilters((prev) => {
        const next: JobFilters = { ...prev, page: Math.max(1, page) };
        syncUrl(next);
        return next;
      });
    },
    [syncUrl]
  );

  const resetFilters = useCallback(() => {
    const next: JobFilters = { city: "", q: "", fresherOnly: true, page: 1 };
    setFilters(next);
    syncUrl(next);
  }, [syncUrl]);

  return {
    filters,
    setCity,
    setQuery,
    setFresherOnly,
    setPage,
    resetFilters,
  };
}
