"use client";

import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Database,
  Play,
  RefreshCw,
  TrendingDown,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import BenchmarkChart from "@/components/BenchmarkChart";
import ComparisonTable from "@/components/ComparisonTable";
import StudentsTable from "@/components/StudentsTable";
import TheorySection from "@/components/TheorySection";
import type {
  AlgoMode,
  BenchmarkResponse,
  DatasetSummary,
  SortBy,
  SortOrder,
} from "@/types/benchmark";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

const PRESET_ASLI = "1, 10, 50, 100, 250, 500, 750, 1000";
const PRESET_PDF = "1, 10, 50, 100, 500, 1000, 2500, 5000, 10000";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"experiment" | "theory">("experiment");
  const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">(
    "checking"
  );
  const [datasetInfo, setDatasetInfo] = useState<DatasetSummary | null>(null);

  const [mode, setMode] = useState<AlgoMode>("both");
  const [inputType, setInputType] = useState<"multi" | "single">("multi");
  const [multiInput, setMultiInput] = useState<string>(PRESET_ASLI);
  const [singleInput, setSingleInput] = useState<string>("1000");
  const [sortBy, setSortBy] = useState<SortBy>("final_score");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [repeats, setRepeats] = useState<number>(5);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [benchmarkData, setBenchmarkData] = useState<BenchmarkResponse | null>(null);

  const parseSizes = useCallback((): number[] => {
    if (inputType === "single") {
      const val = Number.parseInt(singleInput.trim(), 10);
      if (Number.isNaN(val) || val < 1 || val > 50000) {
        throw new Error("Ukuran input n harus berupa angka antara 1 hingga 50.000.");
      }
      return [val];
    }

    const parts = multiInput
      .split(",")
      .map((s) => Number.parseInt(s.trim(), 10))
      .filter((num) => !Number.isNaN(num));

    if (parts.length === 0) {
      throw new Error("Masukkan minimal satu angka ukuran input n yang valid.");
    }
    if (parts.some((num) => num < 1 || num > 50000)) {
      throw new Error("Semua nilai n harus berada di rentang 1 hingga 50.000.");
    }
    return Array.from(new Set(parts)).sort((a, b) => a - b);
  }, [inputType, multiInput, singleInput]);

  const runAnalysis = useCallback(
    async (overrideSizes?: number[]) => {
      setErrorMsg(null);
      let sizes: number[];
      try {
        sizes = overrideSizes ?? parseSizes();
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Input ukuran n tidak valid.");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/benchmark`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            sizes,
            sort_by: sortBy,
            order,
            repeats,
          }),
        });
        if (!res.ok) {
          const payload = await res.json().catch(() => ({}));
          throw new Error(payload.detail ?? "Gagal menjalankan benchmark di backend.");
        }
        const data: BenchmarkResponse = await res.json();
        setBenchmarkData(data);
        setBackendStatus("online");
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "Tidak dapat terhubung ke backend Python (port 8000)."
        );
      } finally {
        setLoading(false);
      }
    },
    [mode, order, parseSizes, repeats, sortBy]
  );

  const checkHealth = useCallback(async () => {
    setBackendStatus("checking");
    try {
      const res = await fetch(`${API_BASE}/api/health`);
      if (!res.ok) throw new Error("Backend tidak merespons.");
      const data = await res.json();
      setDatasetInfo(data.dataset);
      setBackendStatus("online");
      return true;
    } catch {
      setBackendStatus("offline");
      return false;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const ok = await checkHealth();
      if (ok && mounted) {
        await runAnalysis([1, 10, 50, 100, 250, 500, 750, 1000]);
      }
    })();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
                <BarChart3 className="h-4 w-4" />
              </span>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Analisis Kompleksitas Merge Sort
              </h1>
            </div>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Perbandingan <span className="font-medium text-sky-700">Iteratif (Bottom-Up)</span>{" "}
              vs <span className="font-medium text-orange-700">Rekursif (Top-Down)</span> — Studi
              Kasus: <em>Students Performance in Exams</em>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
              Teoritis: Θ(n log n)
            </span>

            {backendStatus === "online" && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Backend Python Online
              </span>
            )}
            {backendStatus === "checking" && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                <RefreshCw className="h-3 w-3 animate-spin" />
                Memeriksa Backend...
              </span>
            )}
            {backendStatus === "offline" && (
              <button
                type="button"
                onClick={checkHealth}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100"
              >
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                Backend Offline (Coba Lagi)
              </button>
            )}
          </div>
        </div>

        {/* Tab Menu Navigasi */}
        <nav className="mx-auto flex max-w-7xl gap-2 border-t border-slate-100 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveTab("experiment")}
            className={`inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
              activeTab === "experiment"
                ? "border-sky-600 text-sky-700"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            Eksperimen &amp; Grafik
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("theory")}
            className={`inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
              activeTab === "theory"
                ? "border-sky-600 text-sky-700"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Pseudocode, Matematis &amp; Kesimpulan
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {activeTab === "theory" ? (
          <TheorySection benchmarkData={benchmarkData} />
        ) : (
          <>
        {backendStatus === "offline" && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800 sm:text-sm">
            <strong>Backend Python belum aktif.</strong> Jalankan{" "}
            <code className="rounded bg-rose-100 px-1.5 py-0.5 font-mono">start.bat</code> atau
            jalankan{" "}
            <code className="rounded bg-rose-100 px-1.5 py-0.5 font-mono">
              uvicorn main:app --reload
            </code>{" "}
            di folder <code className="rounded bg-rose-100 px-1.5 py-0.5 font-mono">backend</code>,
            lalu klik <strong>Backend Offline (Coba Lagi)</strong>.
          </div>
        )}

        {/* Kartu Ringkasan Dataset */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Total Data Asli</span>
              <Users className="h-4 w-4 text-sky-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {datasetInfo ? datasetInfo.total_rows.toLocaleString("id-ID") : "1.000"}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {datasetInfo?.filename ?? "StudentsPerformance.csv"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Rata-rata Nilai Akhir</span>
              <Activity className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {datasetInfo ? datasetInfo.avg_final_score.toFixed(2) : "-"}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">(Math + Reading + Writing) / 3</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Nilai Tertinggi</span>
              <Award className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {datasetInfo ? datasetInfo.max_final_score.toFixed(2) : "-"}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">Skala maksimal 100.00</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Nilai Terendah</span>
              <TrendingDown className="h-4 w-4 text-orange-600" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
              {datasetInfo ? datasetInfo.min_final_score.toFixed(2) : "-"}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">Dari 1.000 siswa asli</p>
          </div>
        </section>

        {/* Panel Kontrol Eksperimen */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Database className="h-4 w-4 text-slate-600" />
            <h2 className="text-base font-semibold text-slate-900">Panel Kontrol Eksperimen</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Pilih Algoritma */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Algoritma
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as AlgoMode)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
              >
                <option value="both">Bandingkan Keduanya</option>
                <option value="iterative">Iteratif (Bottom-Up)</option>
                <option value="recursive">Rekursif (Top-Down)</option>
              </select>
            </div>

            {/* Kriteria Nilai */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Acuan Pengurutan
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
              >
                <option value="final_score">Nilai Akhir (Rata-rata)</option>
                <option value="math">Math Score</option>
                <option value="reading">Reading Score</option>
                <option value="writing">Writing Score</option>
              </select>
            </div>

            {/* Urutan */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">Urutan</label>
              <select
                value={order}
                onChange={(e) => setOrder(e.target.value as SortOrder)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
              >
                <option value="desc">Tertinggi ke Terendah (Desc)</option>
                <option value="asc">Terendah ke Tertinggi (Asc)</option>
              </select>
            </div>

            {/* Pengulangan */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Pengulangan Timer (Median)
              </label>
              <select
                value={repeats}
                onChange={(e) => setRepeats(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
              >
                <option value={1}>1× (Tunggal)</option>
                <option value={3}>3× Median</option>
                <option value={5}>5× Median (Disarankan)</option>
                <option value={10}>10× Median (Paling Stabil)</option>
              </select>
            </div>
          </div>

          {/* Pengaturan Input Size n */}
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="radio"
                    name="inputType"
                    checked={inputType === "multi"}
                    onChange={() => setInputType("multi")}
                    className="accent-sky-600"
                  />
                  Multi-n (Untuk Grafik)
                </label>
                <label className="flex cursor-pointer items-center gap-1.5">
                  <input
                    type="radio"
                    name="inputType"
                    checked={inputType === "single"}
                    onChange={() => setInputType("single")}
                    className="accent-sky-600"
                  />
                  Single n (Satu Ukuran)
                </label>
              </div>

              {inputType === "multi" && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500">Preset:</span>
                  <button
                    type="button"
                    onClick={() => setMultiInput(PRESET_ASLI)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                      multiInput === PRESET_ASLI
                        ? "border-sky-300 bg-sky-50 text-sky-700"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    Data Asli (1..1000)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMultiInput(PRESET_PDF)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                      multiInput === PRESET_PDF
                        ? "border-sky-300 bg-sky-50 text-sky-700"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    Skala PDF (1..10000)
                  </button>
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              {inputType === "multi" ? (
                <input
                  type="text"
                  value={multiInput}
                  onChange={(e) => setMultiInput(e.target.value)}
                  placeholder="Contoh: 1, 10, 50, 100, 500, 1000"
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
                />
              ) : (
                <input
                  type="number"
                  min={1}
                  max={50000}
                  value={singleInput}
                  onChange={(e) => setSingleInput(e.target.value)}
                  placeholder="Masukkan nilai n (1 - 50000)"
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-800 focus:border-sky-500 focus:outline-none"
                />
              )}

              <button
                type="button"
                onClick={() => runAnalysis()}
                disabled={loading || backendStatus === "offline"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                {loading ? "Menghitung..." : "Jalankan Analisis"}
              </button>
            </div>

            {errorMsg && (
              <p className="mt-2 text-xs font-medium text-rose-600">{errorMsg}</p>
            )}
          </div>
        </section>

        {/* Grafik & Tabel Perbandingan */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BenchmarkChart
              results={benchmarkData?.results ?? []}
              mode={benchmarkData?.mode ?? mode}
            />
          </div>
          <div className="lg:col-span-5">
            <ComparisonTable
              results={benchmarkData?.results ?? []}
              mode={benchmarkData?.mode ?? mode}
            />
          </div>
        </section>

        {/* Tabel Hasil Pengurutan Siswa */}
        <section>
          <StudentsTable
            students={benchmarkData?.sorted_students ?? []}
            largestN={benchmarkData?.largest_n ?? 0}
            sortBy={benchmarkData?.sort_by ?? sortBy}
          />
        </section>
          </>
        )}
      </main>
    </div>
  );
}
