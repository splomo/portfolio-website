import type { Metadata } from "next";
import type { HealthSummary } from "@portfolio/types";
import { apiFetch } from "@/lib/api";
import HealthDashboard from "@/components/health/HealthDashboard";

export const metadata: Metadata = {
  title: "Health",
  description: "My Whoop recovery, strain, and sleep data.",
};

export default async function HealthPage() {
  let data: HealthSummary;

  try {
    data = await apiFetch<HealthSummary>("/api/health/summary");
  } catch {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Health
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Could not load health data. Make sure the backend is running.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Health
        </h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          Whoop recovery, strain, and sleep metrics.
        </p>
      </div>

      <HealthDashboard data={data} />
    </div>
  );
}
