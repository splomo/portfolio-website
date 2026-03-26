import type { HealthSummary } from "@portfolio/types";

// TODO: replace with real Whoop OAuth flow when credentials are available.
// The isPlaceholder flag lets the frontend show a "Demo data" banner automatically.
export async function getHealthSummary(): Promise<HealthSummary> {
  return {
    isPlaceholder: true,
    lastUpdated: new Date().toISOString(),
    latest: {
      date: new Date().toISOString().split("T")[0],
      recoveryScore: 72,
      strainScore: 11.4,
      sleepPerformance: 85,
      hrv: 52,
      restingHeartRate: 58,
    },
    history: [
      {
        date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
        recoveryScore: 65,
        strainScore: 14.2,
        sleepPerformance: 78,
        hrv: 48,
        restingHeartRate: 61,
      },
      {
        date: new Date(Date.now() - 172800000).toISOString().split("T")[0],
        recoveryScore: 88,
        strainScore: 8.1,
        sleepPerformance: 92,
        hrv: 61,
        restingHeartRate: 55,
      },
    ],
  };
}
