import { useEffect, useMemo, useState } from "react";
import { Footprints, RotateCcw, Sparkles } from "lucide-react";
import { CitySelect } from "./components/CitySelect";
import { ComingSoonView } from "./components/ComingSoonView";
import { FresherToggle } from "./components/FresherToggle";
import { JobDetailView } from "./components/JobDetailView";
import { JobListItem } from "./components/JobListItem";
import { Pagination } from "./components/Pagination";
import { SearchInput } from "./components/SearchInput";
import { useCanonicalFilters } from "./hooks/useCanonicalFilters";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { fetchJobs } from "./lib/feed";
import type { Job } from "./types/job";

const PAGE_SIZE = 15;

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showComingSoon, setShowComingSoon] = useState(false);

  const { filters, setCity, setQuery, setFresherOnly, setPage, resetFilters } =
    useCanonicalFilters();

  const debouncedQuery = useDebouncedValue(filters.q, 300);

  // Load full city list once from unfiltered backend /jobs
  useEffect(() => {
    const controller = new AbortController();
    fetchJobs({ fresherOnly: false, signal: controller.signal })
      .then((allJobs) => {
        const unique = new Set(allJobs.map((j) => j.city).filter(Boolean));
        setCities(Array.from(unique).sort((a, b) => a.localeCompare(b)));
      })
      .catch(() => {
        // Main query effect surfaces connection errors
      });
    return () => controller.abort();
  }, []);

  // Fetch filtered & fuzzy-searched jobs from FastAPI backend (300ms debounced on q)
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchJobs({
      city: filters.city,
      q: debouncedQuery,
      fresherOnly: filters.fresherOnly,
      signal: controller.signal,
    })
      .then((data) => {
        setJobs(data);
        setCities((prev) => {
          if (prev.length > 0) return prev;
          const unique = new Set(data.map((j) => j.city).filter(Boolean));
          return Array.from(unique).sort((a, b) => a.localeCompare(b));
        });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to reach the jobs API. Make sure the backend is running."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [filters.city, debouncedQuery, filters.fresherOnly]);

  const totalPages = Math.max(1, Math.ceil(jobs.length / PAGE_SIZE));
  const safePage = Math.min(filters.page, totalPages);

  useEffect(() => {
    if (!loading && filters.page > totalPages) {
      setPage(totalPages);
    }
  }, [loading, filters.page, totalPages, setPage]);

  const paginatedJobs = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return jobs.slice(start, start + PAGE_SIZE);
  }, [jobs, safePage]);

  const hasActiveFilters = Boolean(
    filters.city || filters.q || !filters.fresherOnly
  );

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900">
      <header className="border-b border-zinc-200/80 bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-3.5 py-4 sm:px-6 sm:py-5">
          <button
            type="button"
            onClick={() => {
              setSelectedJob(null);
              setShowComingSoon(false);
            }}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-emerald-400 shadow-xs">
              <Footprints className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold tracking-tight text-zinc-950 sm:text-lg">
                Pehla Kadam
              </h1>
              <p className="truncate text-xs text-zinc-500">
                {filters.fresherOnly
                  ? "0–1 yr & internship roles, sorted newest first"
                  : "All experience levels, sorted newest first"}
              </p>
            </div>
          </button>

          {!loading && !error && !selectedJob && !showComingSoon && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              {jobs.length} {jobs.length === 1 ? "role" : "roles"}
            </span>
          )}
        </div>
      </header>

      {!selectedJob && !showComingSoon && (
        <div className="sticky top-0 z-30 border-b border-zinc-200/80 bg-zinc-50/90 backdrop-blur-md">
          <div className="mx-auto max-w-4xl px-3.5 py-3 sm:px-6">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
                <div className="min-w-0 flex-1 sm:w-48 sm:flex-none">
                  <CitySelect cities={cities} value={filters.city} onChange={setCity} />
                </div>
                <FresherToggle
                  checked={filters.fresherOnly}
                  onChange={setFresherOnly}
                />
              </div>

              <SearchInput value={filters.q} onChange={setQuery} />

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-4xl px-3.5 py-4 sm:px-6 sm:py-6">
        {showComingSoon ? (
          <ComingSoonView
            jobTitle={selectedJob?.title}
            onBackToJob={() => setShowComingSoon(false)}
            onBackToFeed={() => {
              setShowComingSoon(false);
              setSelectedJob(null);
            }}
          />
        ) : selectedJob ? (
          <JobDetailView
            job={selectedJob}
            onBack={() => setSelectedJob(null)}
            onApply={() => setShowComingSoon(true)}
          />
        ) : loading ? (
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse border-b border-zinc-100 px-4 py-4 last:border-b-0 sm:px-5"
              >
                <div className="h-4 w-2/3 rounded bg-zinc-200" />
                <div className="mt-2.5 h-3 w-1/2 rounded bg-zinc-100" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50/60 p-6 text-center">
            <p className="text-sm font-medium text-red-800">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-3 inline-flex min-h-10 items-center rounded-xl bg-red-700 px-4 text-xs font-medium text-white hover:bg-red-800"
            >
              Try again
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-zinc-900">No matching roles</p>
            <p className="mt-1 text-xs text-zinc-500">
              Try clearing your filters or searching a broader title.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-xs font-medium text-white hover:bg-zinc-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <>
            <ul className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs">
              {paginatedJobs.map((job) => (
                <JobListItem
                  key={job.id}
                  job={job}
                  onSelect={(clicked) => {
                    setSelectedJob(clicked);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              ))}
            </ul>

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={jobs.length}
              pageSize={PAGE_SIZE}
              onPageChange={(page) => {
                setPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </>
        )}
      </main>
    </div>
  );
}
