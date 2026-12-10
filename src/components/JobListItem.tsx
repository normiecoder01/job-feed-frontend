import { Building2, Calendar, ChevronRight, MapPin } from "lucide-react";
import type { Job } from "../types/job";

interface JobListItemProps {
  job: Job;
  onSelect: (job: Job) => void;
}

function formatDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function JobListItem({ job, onSelect }: JobListItemProps) {
  return (
    <li className="group border-b border-zinc-200/80 last:border-b-0">
      <button
        type="button"
        onClick={() => onSelect(job)}
        className="flex w-full flex-col gap-2.5 px-3.5 py-4 text-left transition hover:bg-zinc-100/70 focus-visible:bg-zinc-100 focus-visible:outline-none sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
      >
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-start justify-between gap-2 sm:justify-start">
            <h2 className="min-w-0 break-words text-[15px] font-semibold leading-snug text-zinc-900 group-hover:text-zinc-950">
              {job.title}
            </h2>
            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-900 sm:hidden" />
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-zinc-600">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-zinc-700">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              <span className="truncate">{job.company}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              <span>{job.city}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-500">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              <span>{formatDate(job.posted_on)}</span>
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            {job.experience}
          </span>
          <ChevronRight className="hidden h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-900 sm:block" />
        </div>
      </button>
    </li>
  );
}
