interface Props {
  label: string;
  value: string | number;
  unit?: string;
  color?: "green" | "yellow" | "red" | "neutral";
}

const colorMap = {
  green: "text-emerald-600 dark:text-emerald-400",
  yellow: "text-amber-500 dark:text-amber-400",
  red: "text-red-500 dark:text-red-400",
  neutral: "text-neutral-900 dark:text-white",
};

export default function MetricCard({
  label,
  value,
  unit,
  color = "neutral",
}: Props) {
  return (
    <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
      <p className="text-xs font-medium uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
        {label}
      </p>
      <p className={`mt-2 text-3xl font-bold tabular-nums ${colorMap[color]}`}>
        {value}
        {unit && (
          <span className="ml-1 text-base font-normal text-neutral-400">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
}
