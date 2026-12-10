import { ArrowLeft, Briefcase, Building2, Calendar, MapPin, Send } from "lucide-react";
import type { Job } from "../types/job";

interface JobDetailViewProps {
  job: Job;
  onBack: () => void;
  onApply: () => void;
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

export function JobDetailView({ job, onBack, onApply }: JobDetailViewProps) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-700 shadow-xs transition hover:bg-zinc-100 hover:text-zinc-950"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to jobs</span>
      </button>

      <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
              {job.id}
            </span>
            <h2 className="break-words text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
              {job.title}
            </h2>
          </div>

          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {job.experience}
          </span>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-zinc-100 py-4 text-sm text-zinc-600 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 shrink-0 text-zinc-400" />
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Company</dt>
              <dd className="font-medium text-zinc-900">{job.company}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-zinc-400" />
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Location</dt>
              <dd className="font-medium text-zinc-900">{job.city}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-zinc-400" />
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Posted on</dt>
              <dd className="font-medium text-zinc-900">{formatDate(job.posted_on)}</dd>
            </div>
          </div>
        </dl>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-600">
          <div className="flex items-center gap-2 font-medium text-zinc-900">
            <Briefcase className="h-4 w-4 text-zinc-400" />
            <span>Role Overview</span>
          </div>
          <p>
            {job.company} is hiring a <strong className="font-medium text-zinc-900">{job.title}</strong> in{" "}
            <strong className="font-medium text-zinc-900">{job.city}</strong> ({job.experience}).
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onApply}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-medium text-white shadow-xs transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900/20"
          >
            <Send className="h-4 w-4" />
            <span>Apply now</span>
          </button>
        </div>
      </article>
    </div>
  );
}
