// API response envelope
export interface ApiResponse<T> {
  data: T;
  error?: string;
}

// Projects
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

// Blog (frontmatter shape)
export interface PostFrontmatter {
  title: string;
  date: string; // ISO 8601 e.g. "2025-03-25"
  summary: string;
  tags?: string[];
  draft?: boolean;
}

export interface Post extends PostFrontmatter {
  slug: string;
  readingTime: string; // e.g. "4 min read"
}

// Health / Whoop
export interface WhoopMetric {
  date: string;
  recoveryScore: number; // 0-100
  strainScore: number; // 0-21
  sleepPerformance: number; // 0-100
  hrv: number; // ms
  restingHeartRate: number; // bpm
}

export interface HealthSummary {
  latest: WhoopMetric;
  history: WhoopMetric[];
  lastUpdated: string;
  isPlaceholder: boolean; // flags mock data clearly
}
