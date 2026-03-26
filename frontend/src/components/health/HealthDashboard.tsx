import type { HealthSummary } from "@portfolio/types";
import MetricCard from "./MetricCard";

function recoveryColor(score: number): "green" | "yellow" | "red" {
  if (score >= 67) return "green";
  if (score >= 34) return "yellow";
  return "red";
}

interface Props {
  data: HealthSummary;
}

export default function HealthDashboard({ data }: Props) {
  const { latest } = data;

  return (
    <div className="flex flex-col gap-6">
      {data.isPlaceholder && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-400">
          Demo data — Whoop not connected yet. Real data coming soon.
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Recovery"
          value={latest.recoveryScore}
          unit="%"
          color={recoveryColor(latest.recoveryScore)}
        />
        <MetricCard
          label="Strain"
          value={latest.strainScore.toFixed(1)}
          color="neutral"
        />
        <MetricCard
          label="Sleep Performance"
          value={latest.sleepPerformance}
          unit="%"
          color={recoveryColor(latest.sleepPerformance)}
        />
        <MetricCard
          label="HRV"
          value={latest.hrv}
          unit="ms"
          color="neutral"
        />
        <MetricCard
          label="Resting HR"
          value={latest.restingHeartRate}
          unit="bpm"
          color="neutral"
        />
      </div>

      <p className="text-xs text-neutral-400 dark:text-neutral-500">
        Last updated:{" "}
        {new Date(data.lastUpdated).toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </p>
    </div>
  );
}
