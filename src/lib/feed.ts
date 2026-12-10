import type { Job } from "../types/job";

const DEFAULT_API_BASE = "http://127.0.0.1:8000";

function getApiBase(): string {
  const configured = import.meta.env.VITE_API_BASE_URL as string | undefined;
  return (configured || DEFAULT_API_BASE).replace(/\/+$/, "");
}

export interface FetchJobsParams {
  city?: string;
  q?: string;
  fresherOnly?: boolean;
  signal?: AbortSignal;
}

export async function fetchJobs({
  city,
  q,
  fresherOnly = false,
  signal,
}: FetchJobsParams = {}): Promise<Job[]> {
  const params = new URLSearchParams();
  if (city?.trim()) params.set("city", city.trim());
  if (q?.trim()) params.set("q", q.trim());
  if (fresherOnly) params.set("fresher_only", "true");

  const query = params.toString();
  const url = `${getApiBase()}/jobs${query ? `?${query}` : ""}`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { detail?: string };
      if (body?.detail) message = body.detail;
    } catch {
      // ignore non-JSON error bodies
    }
    throw new Error(message);
  }

  return (await res.json()) as Job[];
}
