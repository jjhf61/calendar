type ChipProps = {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  dotClassName?: string;
};

export function Chip({ label, selected = false, onClick, dotClassName }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${
        selected
          ? "border-slate-900 bg-slate-900 text-white"
          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
      {dotClassName ? (
        <span className={`h-2 w-2 rounded-full ${dotClassName}`} aria-hidden="true" />
      ) : null}
      {label}
    </button>
  );
}
