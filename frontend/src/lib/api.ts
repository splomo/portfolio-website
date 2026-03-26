import type { ApiResponse } from "@portfolio/types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export async function apiFetch<T>(
  path: string,
  options?: { revalidate?: number }
): Promise<T> {
  console.log(`${BASE_URL}${path}`);
  const res = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: options?.revalidate ?? 3600 },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${path}`);
  }

  const json: ApiResponse<T> = await res.json();
  return json.data;
}
