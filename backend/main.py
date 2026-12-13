"""Backend FastAPI untuk benchmark Merge Sort Iteratif vs Rekursif pada dataset siswa."""

import csv
import random
import statistics
import time
from pathlib import Path
from typing import Any, Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from merge_sort import merge_sort_iterative, merge_sort_recursive

DATA_PATH = Path(__file__).parent / "StudentsPerformance.csv"

app = FastAPI(
    title="Merge Sort Complexity Analyzer API",
    description="API perbandingan Merge Sort Rekursif (Top-Down) dan Iteratif (Bottom-Up)",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def load_students() -> list[dict[str, Any]]:
    """Memuat dataset StudentsPerformance.csv dan menghitung nilai akhir rata-rata."""
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Dataset tidak ditemukan di {DATA_PATH}")

    students: list[dict[str, Any]] = []
    with DATA_PATH.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for idx, row in enumerate(reader, start=1):
            math_score = int(row["math score"])
            reading_score = int(row["reading score"])
            writing_score = int(row["writing score"])
            final_score = round((math_score + reading_score + writing_score) / 3.0, 2)
            students.append(
                {
                    "id": idx,
                    "gender": row["gender"],
                    "race_ethnicity": row["race/ethnicity"],
                    "parental_education": row["parental level of education"],
                    "lunch": row["lunch"],
                    "test_prep": row["test preparation course"],
                    "math": math_score,
                    "reading": reading_score,
                    "writing": writing_score,
                    "final_score": final_score,
                }
            )
    return students


STUDENTS_DATA = load_students()

SORT_KEYS = {
    "final_score": lambda s: s["final_score"],
    "math": lambda s: s["math"],
    "reading": lambda s: s["reading"],
    "writing": lambda s: s["writing"],
}


class BenchmarkRequest(BaseModel):
    mode: Literal["both", "iterative", "recursive"] = "both"
    sizes: list[int] = Field(
        default=[1, 10, 50, 100, 250, 500, 750, 1000],
        min_length=1,
        max_length=30,
    )
    sort_by: Literal["final_score", "math", "reading", "writing"] = "final_score"
    order: Literal["desc", "asc"] = "desc"
    repeats: int = Field(default=5, ge=1, le=20)


def build_dataset_slice(n: int) -> tuple[list[dict[str, Any]], bool]:
    """Mengambil n data asli jika n <= 1000, atau oversampling deterministik jika n > 1000."""
    total = len(STUDENTS_DATA)
    if n <= total:
        return [dict(item) for item in STUDENTS_DATA[:n]], False

    rng = random.Random(42)
    sampled = rng.choices(STUDENTS_DATA, k=n)
    return [dict(item, id=i + 1) for i, item in enumerate(sampled)], True


def measure_algorithm(
    base_data: list[dict[str, Any]],
    algo: Literal["iterative", "recursive"],
    sort_by: str,
    descending: bool,
    repeats: int,
) -> tuple[float, list[dict[str, Any]]]:
    """Mengukur median running time (dalam milidetik) dan mengembalikan hasil terurut."""
    key_fn = SORT_KEYS[sort_by]
    n = len(base_data)
    timings_ns: list[int] = []
    last_sorted: list[dict[str, Any]] = []

    for _ in range(repeats):
        arr = base_data.copy()
        start_ns = time.perf_counter_ns()
        if algo == "iterative":
            merge_sort_iterative(arr, n, key_fn, descending)
        else:
            merge_sort_recursive(arr, 0, n - 1, key_fn, descending)
        elapsed_ns = time.perf_counter_ns() - start_ns
        timings_ns.append(elapsed_ns)
        last_sorted = arr

    median_ms = statistics.median(timings_ns) / 1_000_000.0
    return round(median_ms, 4), last_sorted


@app.get("/api/health")
def health_check() -> dict[str, Any]:
    """Mengembalikan status backend dan ringkasan statistik dataset asli."""
    scores = [s["final_score"] for s in STUDENTS_DATA]
    return {
        "status": "ok",
        "dataset": {
            "filename": DATA_PATH.name,
            "total_rows": len(STUDENTS_DATA),
            "avg_final_score": round(sum(scores) / len(scores), 2),
            "max_final_score": max(scores),
            "min_final_score": min(scores),
        },
    }


@app.post("/api/benchmark")
def run_benchmark(req: BenchmarkRequest) -> dict[str, Any]:
    """Menjalankan benchmark Merge Sort Iteratif dan/atau Rekursif untuk daftar ukuran n."""
    clean_sizes = sorted(set(req.sizes))
    if not clean_sizes or clean_sizes[0] < 1 or clean_sizes[-1] > 50000:
        raise HTTPException(
            status_code=400,
            detail="Setiap ukuran input n harus bernilai antara 1 hingga 50.000.",
        )

    descending = req.order == "desc"
    results: list[dict[str, Any]] = []
    preview_sorted: list[dict[str, Any]] = []
    largest_n = clean_sizes[-1]

    for n in clean_sizes:
        base_data, is_oversampled = build_dataset_slice(n)
        iter_ms: float | None = None
        rec_ms: float | None = None
        sorted_arr: list[dict[str, Any]] = []

        if req.mode in ("both", "iterative"):
            iter_ms, sorted_arr = measure_algorithm(
                base_data, "iterative", req.sort_by, descending, req.repeats
            )

        if req.mode in ("both", "recursive"):
            rec_ms, sorted_arr = measure_algorithm(
                base_data, "recursive", req.sort_by, descending, req.repeats
            )

        faster: str | None = None
        diff_percent: float | None = None
        if iter_ms is not None and rec_ms is not None:
            if iter_ms < rec_ms:
                faster = "Iteratif"
                diff_percent = round(((rec_ms - iter_ms) / rec_ms) * 100, 2) if rec_ms > 0 else 0.0
            elif rec_ms < iter_ms:
                faster = "Rekursif"
                diff_percent = round(((iter_ms - rec_ms) / iter_ms) * 100, 2) if iter_ms > 0 else 0.0
            else:
                faster = "Seimbang"
                diff_percent = 0.0

        results.append(
            {
                "n": n,
                "iterative_ms": iter_ms,
                "recursive_ms": rec_ms,
                "faster": faster,
                "diff_percent": diff_percent,
                "is_oversampled": is_oversampled,
            }
        )

        if n == largest_n:
            preview_sorted = sorted_arr[:1000]

    return {
        "mode": req.mode,
        "sort_by": req.sort_by,
        "order": req.order,
        "repeats": req.repeats,
        "largest_n": largest_n,
        "results": results,
        "sorted_students": preview_sorted,
    }
