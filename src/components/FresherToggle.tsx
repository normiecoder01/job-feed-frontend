interface FresherToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function FresherToggle({ checked, onChange }: FresherToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl border px-3.5 text-sm font-medium transition ${
        checked
          ? "border-zinc-900 bg-zinc-900 text-white shadow-xs"
          : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
      }`}
    >
      <span
        aria-hidden="true"
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-emerald-500" : "bg-zinc-300"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${
            checked ? "translate-x-4.5" : "translate-x-1"
          }`}
        />
      </span>
      <span className="whitespace-nowrap">Freshers only</span>
    </button>
  );
}
