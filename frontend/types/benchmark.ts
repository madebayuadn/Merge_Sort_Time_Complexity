export type AlgoMode = "both" | "iterative" | "recursive";
export type SortBy = "final_score" | "math" | "reading" | "writing";
export type SortOrder = "desc" | "asc";

export interface DatasetSummary {
  filename: string;
  total_rows: number;
  avg_final_score: number;
  max_final_score: number;
  min_final_score: number;
}

export interface BenchmarkPoint {
  n: number;
  iterative_ms: number | null;
  recursive_ms: number | null;
  faster: string | null;
  diff_percent: number | null;
  is_oversampled: boolean;
}

export interface StudentRecord {
  id: number;
  gender: string;
  race_ethnicity: string;
  parental_education: string;
  lunch: string;
  test_prep: string;
  math: number;
  reading: number;
  writing: number;
  final_score: number;
}

export interface BenchmarkResponse {
  mode: AlgoMode;
  sort_by: SortBy;
  order: SortOrder;
  repeats: number;
  largest_n: number;
  results: BenchmarkPoint[];
  sorted_students: StudentRecord[];
}
