type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  label: string;
  options: Option<NoInfer<T>>[];
  value: T;
  onChange: (value: NoInfer<T>) => void;
  onDark?: boolean;
};

/** Row of choices. The picked one is filled. */
function Segmented<T extends string>({ label, options, value, onChange, onDark }: Props<T>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex w-full gap-2">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`min-h-[50px] flex-1 rounded-[10px] px-2 text-[16px] font-bold leading-tight ring-2 ring-inset transition-colors ${
              onDark
                ? active
                  ? "bg-sun text-slate ring-sun"
                  : "text-white ring-white/50"
                : active
                  ? "bg-slate text-white ring-slate"
                  : "bg-white text-slate ring-slate/25"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export default Segmented;
