import { ArrowLeft, Clock } from "lucide-react";

interface ComingSoonViewProps {
  jobTitle?: string;
  onBackToJob: () => void;
  onBackToFeed: () => void;
}

export function ComingSoonView({
  jobTitle,
  onBackToJob,
  onBackToFeed,
}: ComingSoonViewProps) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBackToJob}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-700 shadow-xs transition hover:bg-zinc-100 hover:text-zinc-950"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to job</span>
      </button>

      <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center shadow-xs sm:px-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-700">
          <Clock className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950">
          Coming soon
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
          {jobTitle
            ? `In-app applications for "${jobTitle}" are currently under construction.`
            : "In-app job applications are currently under construction."}
        </p>
        <button
          type="button"
          onClick={onBackToFeed}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-zinc-900 px-5 text-sm font-medium text-white transition hover:bg-zinc-800"
        >
          Back to job feed
        </button>
      </div>
    </div>
  );
}
