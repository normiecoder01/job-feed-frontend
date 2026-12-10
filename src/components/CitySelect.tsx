import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown, MapPin } from "lucide-react";

interface CitySelectProps {
  cities: string[];
  value: string;
  onChange: (city: string) => void;
}

const ALL_CITIES_VALUE = "__all__";

export function CitySelect({ cities, value, onChange }: CitySelectProps) {
  const selectValue = value || ALL_CITIES_VALUE;

  return (
    <Select.Root
      value={selectValue}
      onValueChange={(val) => onChange(val === ALL_CITIES_VALUE ? "" : val)}
    >
      <Select.Trigger
        aria-label="Filter by city"
        className="inline-flex min-h-11 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 text-sm font-medium text-zinc-900 shadow-xs transition hover:border-zinc-300 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
      >
        <span className="flex min-w-0 items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-zinc-400" />
          <span className="truncate">
            <Select.Value placeholder="All cities" />
          </span>
        </span>
        <Select.Icon className="shrink-0 text-zinc-400">
          <ChevronDown className="h-4 w-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          className="z-50 max-h-72 w-[var(--radix-select-trigger-width)] min-w-[11rem] overflow-hidden rounded-xl border border-zinc-200 bg-white p-1 shadow-lg"
        >
          <Select.Viewport className="max-h-68 overflow-y-auto">
            <CityOption value={ALL_CITIES_VALUE} label="All cities" />
            {cities.map((city) => (
              <CityOption key={city} value={city} label={city} />
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

function CityOption({ value, label }: { value: string; label: string }) {
  return (
    <Select.Item
      value={value}
      className="relative flex min-h-10 cursor-pointer select-none items-center justify-between rounded-lg px-3 py-2 text-sm text-zinc-700 outline-none data-[highlighted]:bg-zinc-100 data-[highlighted]:text-zinc-950 data-[state=checked]:font-medium data-[state=checked]:text-zinc-950"
    >
      <Select.ItemText>{label}</Select.ItemText>
      <Select.ItemIndicator className="text-zinc-900">
        <Check className="h-4 w-4" />
      </Select.ItemIndicator>
    </Select.Item>
  );
}
